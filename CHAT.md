# Site chat assistant

A floating "Ask our AI" chat window on the home page. Visitors can ask what Taylored AI does, what the founder's expertise is, and how to get help with their AI journey.

## How it works
- `src/components/ChatWidget.astro`: launcher button, chat panel, and the browser script that streams the reply.
- `worker/chat.mjs`: the `POST /api/chat` handler. It validates and trims history, prepends the system prompt, and calls `env.AI.run(model, { stream: true })`. The server-sent event stream goes straight to the browser.
- `src/chat-prompt.mjs`: the system prompt, greeting and suggested questions. Edit this file to change what the assistant knows or how it speaks.
- `wrangler.jsonc`: the `AI` binding, the `CHAT_MODEL` variable, the `CHAT_RATE` rate limit, and `/api/chat` in `run_worker_first`.

## Conversation history
The browser keeps the conversation in memory and sends the last 12 messages with each request. Nothing is stored on the server, and a page refresh starts a new chat. The Worker accepts only `user` and `assistant` roles, so a visitor cannot inject a system message. It keeps at most 12 recent messages and 6,000 characters.

## Production hardening (defaults)
- Same-origin check against tayloredai.com, JSON content type required, 16 KB body cap.
- Per-message cap of 1,000 characters. Output capped at 400 tokens.
- Rate limit of 10 messages per minute per IP (`CHAT_RATE`).
- Generic error responses. Conversation text is never logged.
- The system prompt tells the model to stay on topic, not invent pricing or facts, and not reveal its instructions.

## Change the model
Set `CHAT_MODEL` in `wrangler.jsonc` to any Workers AI text model that supports streaming. The browser reads both `{"response":"..."}` and OpenAI-style `choices[].delta.content` events.

## Local testing
`npm run build`, then `npx wrangler dev` with Node 22 or later. The AI binding uses your Cloudflare account and may incur usage charges even in local dev. Set `ASSESSMENT_LOCAL_DEV=1` as a local variable to allow localhost origins.

## Go-live checklist
1. Merge the pull request. The existing Cloudflare deployment builds the Worker, and the `AI` and `CHAT_RATE` bindings come from `wrangler.jsonc`.
2. Confirm Workers AI is enabled on the Cloudflare account.
3. Open tayloredai.com, ask a question, and confirm the reply streams.
