import { SYSTEM_PROMPT } from '../src/chat-prompt.mjs';

export const CHAT_PATH = '/api/chat';
export const DEFAULT_MODEL = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';

// Limits. Tune these here.
export const MAX_BODY_BYTES = 16 * 1024;   // request size
export const MAX_MESSAGES_KEPT = 12;       // history sent to the model (most recent)
export const MAX_MESSAGES_ACCEPTED = 40;   // reject absurd payloads outright
export const MAX_MESSAGE_CHARS = 1000;     // per message
export const MAX_HISTORY_CHARS = 6000;     // total history budget after trimming
export const MAX_OUTPUT_TOKENS = 400;

const VALID_HOSTS = new Set(['tayloredai.com', 'www.tayloredai.com']);
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

function json(body, status, extraHeaders = {}) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...extraHeaders },
  });
}

// Reads at most MAX_BODY_BYTES; returns undefined on overflow or bad JSON.
async function readJson(request) {
  const reader = request.body?.getReader();
  if (!reader) return;
  const bytes = new Uint8Array(MAX_BODY_BYTES);
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(0, size)));
      if (size + value.length > MAX_BODY_BYTES) {
        await reader.cancel();
        return;
      }
      bytes.set(value, size);
      size += value.length;
    }
  } catch {
    return;
  } finally {
    reader.releaseLock();
  }
}

// Validates client history and returns the trimmed list the model will see.
// Only user/assistant roles are accepted, so a client can never inject a system message.
// The conversation must end with a user message.
export function prepareHistory(input) {
  if (!Array.isArray(input) || input.length === 0 || input.length > MAX_MESSAGES_ACCEPTED) return;
  const clean = [];
  for (const m of input) {
    if (!m || typeof m !== 'object') return;
    if ((m.role !== 'user' && m.role !== 'assistant') || typeof m.content !== 'string') return;
    const content = m.content.trim();
    if (!content || content.length > MAX_MESSAGE_CHARS) return;
    clean.push({ role: m.role, content });
  }
  if (clean.at(-1).role !== 'user') return;
  // Keep the most recent messages within the count and character budgets.
  const kept = [];
  let chars = 0;
  for (let i = clean.length - 1; i >= 0 && kept.length < MAX_MESSAGES_KEPT; i--) {
    chars += clean[i].content.length;
    if (chars > MAX_HISTORY_CHARS && kept.length > 0) break;
    kept.unshift(clean[i]);
  }
  // Start on a user turn so roles alternate cleanly.
  while (kept.length > 1 && kept[0].role !== 'user') kept.shift();
  return kept;
}

export async function handleChat(request, env, url) {
  if (request.method !== 'POST') return json({ error: 'method' }, 405, { Allow: 'POST' });
  const live = url.protocol === 'https:' && VALID_HOSTS.has(url.hostname);
  const local = env.ASSESSMENT_LOCAL_DEV === '1' && LOCAL_HOSTS.has(url.hostname);
  if ((!live && !local) || request.headers.get('Origin') !== url.origin) {
    return json({ error: 'origin' }, 403);
  }
  if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return json({ error: 'content_type' }, 415);
  }
  if (Number(request.headers.get('Content-Length')) > MAX_BODY_BYTES) {
    return json({ error: 'size' }, 413);
  }

  try {
    if (env.CHAT_RATE) {
      const ip = request.headers.get('CF-Connecting-IP') || 'local';
      const { success } = await env.CHAT_RATE.limit({ key: ip });
      if (!success) return json({ error: 'rate' }, 429, { 'Retry-After': '60' });
    }

    const body = await readJson(request);
    const history = prepareHistory(body?.messages);
    if (!history) return json({ error: 'messages' }, 400);

    if (!env.AI) throw new Error('AI binding missing');
    const stream = await env.AI.run(env.CHAT_MODEL || DEFAULT_MODEL, {
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...history],
      stream: true,
      max_tokens: MAX_OUTPUT_TOKENS,
      temperature: 0.5,
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        'X-Accel-Buffering': 'no',
      },
    });
  } catch (err) {
    // Log only the error type and a short message (never the conversation) so failures can be
    // diagnosed in Cloudflare Workers Logs. Nothing is returned to the browser.
    console.error('Chat unavailable:', err?.name, String(err?.message ?? err).slice(0, 300));
    return json({ error: 'unavailable' }, 503);
  }
}
