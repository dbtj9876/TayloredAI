// ============ Service offerings ============
// Edit services here; pages, homepage cards, and assessment recommendations all read from this.

export interface ServiceSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface Service {
  slug: string;
  tag: string;
  title: string;
  short: string;
  metaTitle?: string;
  metaDescription?: string;
  intro: string;
  sections: ServiceSection[];
  deliverables: string[];
  faq: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: 'audits',
    tag: 'Assess',
    title: 'AI Readiness Audit',
    short: 'A structured sweep of your operations to find where AI saves real hours and dollars — ranked by impact, effort, and risk.',
    metaTitle: 'AI Readiness Audit for Small and Mid-Sized Businesses — Taylored AI',
    metaDescription:
      'An AI readiness audit for small and mid-sized businesses: we map how work flows, rank the AI opportunities worth doing by impact, effort, and risk, and give you a costed 90-day plan.',
    intro:
      'An AI readiness audit is a structured review of how your business works today, to find where AI would save real time and money and where it would not. We map your workflows, check your data and tools, and return a ranked, costed plan for companies of roughly 20 to 100 people. You will know the two or three opportunities worth doing, in what order, and what to skip. You can run the plan with us or without us.',
    sections: [
      {
        heading: 'Is an audit the right first step?',
        body: 'An audit usually fits if:',
        bullets: [
          'You have read plenty of AI ideas but do not know which ones apply to your business.',
          'Several people have started using AI tools on their own, with mixed results.',
          'You are about to buy an AI tool, a Copilot license, or consulting help and want to spend in the right order.',
          'Your data lives in many places (email, spreadsheets, accounting, a CRM) and you are not sure it is ready for AI.',
          'Leadership wants AI but cannot say what success would look like.',
        ],
      },
      {
        heading: 'What we do',
        body: 'We look at how work actually flows through your business, sized for a small-business budget.',
        bullets: [
          'Workflow mapping — we trace the work across sales, delivery, admin, and finance.',
          'Time-and-error analysis — we find where hours and mistakes actually concentrate.',
          'Data and tool readiness — we check what data each opportunity would need, where it lives, and whether your current tools can support it.',
          'Prioritization — we score each candidate by impact, effort, and risk.',
          'Build, buy, or skip — for every candidate we recommend whether to build it, buy a tool, or leave it alone.',
        ],
      },
      {
        heading: 'The honest part',
        body:
          'Most audits find that one or two opportunities are genuinely worth pursuing, and several expensive-sounding ones are not. Telling you what to skip is often the most valuable deliverable. If the finding is that you are not ready yet, we tell you what has to be true first.',
      },
      {
        heading: 'How it works',
        body: 'Most audits complete within about two weeks, depending on the company and where it is in its AI journey.',
        bullets: [
          'Free 30-minute consult — we learn what you want from AI and where it hurts today. If you want a head start, the free AI readiness assessment gives you a quick score first.',
          'NDA — we sign an NDA with you before starting work.',
          'Discovery — a few interviews, access to some reports, and observation of how the work gets done.',
          'Analysis — we score the opportunities and test them against your data and tools.',
          'Readout — we walk you through the ranked plan and answer questions.',
          'Next steps — you run the plan yourself, with your team, or with us. Governance, solution design, and training are separate services, and we can bundle them when that makes the most sense for you.',
        ],
      },
    ],
    deliverables: [
      'Opportunity inventory scored by impact, effort, and risk',
      '90-day action plan sequenced for quick wins first',
      'Cost estimates and tool recommendations',
      'Executive readout for you (and your leadership team, if any)',
    ],
    faq: [
      {
        q: 'What is an AI readiness audit?',
        a: 'An AI readiness audit is a structured review of your workflows, data, tools, and team to find where AI will pay off and where it will not. It ends with a ranked, costed plan.',
      },
      {
        q: 'How is an audit different from the free AI readiness assessment?',
        a: 'The assessment is a quick 12-question score that points you toward your strongest opportunity. The audit goes deeper: we look at your actual workflows, data, and tools and give you a costed plan.',
      },
      {
        q: 'How much does it disrupt our operations?',
        a: 'Very little. It takes a few interviews, access to some reports, and some observation of how work is done.',
      },
      {
        q: 'How long does it take?',
        a: 'Most audits complete within about two weeks, depending on the company and where it is in its AI journey.',
      },
      {
        q: 'What if the audit says we are not ready?',
        a: 'Then that is the finding, and we tell you exactly what has to be true first. We would rather lose an engagement than sell you a failure.',
      },
      {
        q: 'Do we have to hire you to carry out the plan?',
        a: 'No. The plan is written so you can execute it with or without us.',
      },
      {
        q: 'Does the audit cover Microsoft Copilot and AI agents?',
        a: 'Yes. If you have or are considering Copilot, or want to know whether an agent could handle a task, we assess it alongside other options.',
      },
      {
        q: 'Will you need access to our sensitive data?',
        a: 'We sign an NDA before starting work. We begin with process-level information such as interviews, reports, and how the work flows. If a use case needs sensitive data, we agree what we may see and how it is handled before we look.',
      },
    ],
  },
  {
    slug: 'agents',
    tag: 'Build',
    title: 'AI Solution Design & Implementation',
    short: 'Agents and automations that handle real work — inbox triage, quoting, reporting — built around how your team already operates.',
    intro:
      'Chatbots answer questions. Agents do work. We build AI agents that complete multi-step tasks in the tools you already use — drafting quotes from your inbox, reconciling invoices, chasing follow-ups, assembling weekly reports — so your team spends its hours on the parts of the business that need a human.',
    sections: [
      {
        heading: 'What we do',
        body: 'Every agent starts from a specific, measurable task — never a demo looking for a use case.',
        bullets: [
          'Workflow agents that work across email, your CRM, accounting, and documents',
          'RAG: let staff (or customers) get instant answers from your own documents and knowledge base',
          'Custom Copilots and skills tuned to your workflows',
          'Human-in-the-loop design: agents draft, your team approves',
        ],
      },
      {
        heading: 'An illustrative example',
        body: 'Illustrative scenario, not a client case: a small rental business has a dispatcher copying details from emails into a booking system dozens of times a day. An agent can draft the entry from the email while the dispatcher confirms with one click. Real results vary, and we measure them before and after.',
      },
    ],
    deliverables: [
      'Working agent(s) running in your environment',
      'Documentation and runbook you own outright',
      'Monitoring so you know it is doing what it should',
      'Handover training for your team',
    ],
    faq: [
      {
        q: 'Do we need to change our systems?',
        a: 'Rarely. Agents work best when they meet your tools where they are — Outlook, QuickBooks, your CRM, spreadsheets. Rip-and-replace is almost never the answer.',
      },
      {
        q: 'What about errors or hallucinations?',
        a: 'Agents are scoped to narrow, verifiable tasks, grounded in your own data, and designed with human checkpoints wherever the cost of a mistake is real.',
      },
    ],
  },
  {
    slug: 'governance',
    tag: 'Govern',
    title: 'AI Governance & Ongoing Support',
    short: 'Practical guardrails that keep you compliant and your data safe — without a 60-page policy nobody reads.',
    metaTitle: 'AI Governance for Small and Mid-Sized Businesses — Taylored AI',
    metaDescription:
      'Practical AI governance for small and mid-sized businesses: plain-English acceptable-use rules, data guardrails, vendor standards, and ongoing support.',
    intro:
      'AI governance is the set of simple rules that decide how your team uses AI: which tools are approved, what data can go into them, who checks the output, and what happens when something goes wrong. We build right-sized governance for companies of roughly 20 to 100 people. It protects customer data and gives you a clear answer when a client or auditor asks, \"How do you handle AI?\" It comes without committees or a 60-page policy nobody reads. After setup, ongoing support is available as a monthly support plan.',
    sections: [
      {
        heading: 'Is your team already using AI without rules?',
        body: 'Most are. Common signs you need governance now:',
        bullets: [
          'Staff paste customer or financial information into free AI tools, and nobody has said whether that is allowed.',
          'Different people use different tools, and nobody can list them.',
          'A client, insurer, or auditor has asked about your AI practices and you do not have a written answer.',
          'You want to adopt AI agents or Copilot features but are not sure what is safe to turn on, or off.',
          'You are buying AI tools with no standard for how to evaluate them.',
        ],
      },
      {
        heading: 'What we put in place',
        body: 'We start from where you are and how your business actually runs, not from a template.',
        bullets: [
          'Acceptable-use guidelines — plain-English rules for what your team may and may not do with AI, written so people will follow them.',
          'Data guardrails — a quick-reference that sorts your information into what can go into AI tools and what never can, and what data connectors can be used.',
          'Vendor and tool standards — a checklist for evaluating any new AI purchase before you sign.',
          'Incident and escalation paths — who to tell, and what to do, when AI produces a bad result or exposes something it should not have.',
          'A team briefing — we walk your people through the rules and record the session so future hires get the same briefing.',
        ],
      },
      {
        heading: 'Why small businesses need a lighter kind of governance',
        body:
          'Enterprise governance assumes review boards, quarterly audits, and a compliance team for thousands of employees using tens of thousands of agents. A 20 to 100 person company needs the same protection at a fraction of the weight. We design governance that one owner or office manager can run without hiring a compliance officer.',
      },
      {
        heading: 'How it works',
        body: 'Most small-business engagements take 2 to 3 weeks, depending on the company and where it is in its AI journey.',
        bullets: [
          'Free 30-minute consult — we learn how your team uses AI today and what worries you.',
          'Review — we look at the tools in use, the data involved, and your client or industry obligations.',
          'Build — we draft the policy, quick-reference, and vendor checklist with you.',
          'Brief and hand over — we train your team and hand over documents you own outright.',
          'Optional ongoing support — a monthly support plan keeps the rules current as tools and risks change.',
        ],
      },
    ],
    deliverables: [
      'AI acceptable-use policy (2–3 pages, plain English)',
      'Data classification quick-reference for AI tools',
      'Vendor evaluation checklist',
      'Team briefing session (recorded for future hires)',
    ],
    faq: [
      {
        q: 'What is AI governance?',
        a: 'AI governance is the set of rules, roles, and checks that control how an organization uses AI. For a small business that means an acceptable-use policy, guidance on which data may go into AI tools, a way to vet new AI vendors, and a plan for when something goes wrong.',
      },
      {
        q: 'Do small businesses really need AI governance?',
        a: 'If your team uses AI tools and you handle customer data, financial records, or contracts, you have exposure whether or not you have written rules. Governance turns that unmanaged risk into a documented, defensible position.',
      },
      {
        q: 'Is this just for companies in regulated industries?',
        a: 'No. Regulated industries have more obligations, but any business that handles customer information or your own intellectual property benefits from clear rules.',
      },
      {
        q: 'Will this slow my team down?',
        a: 'It should speed them up. People use AI more, not less, once they know what is allowed.',
      },
      {
        q: 'How long does it take, and what do we need to provide?',
        a: 'Most small-business engagements take 2 to 3 weeks, depending on the company and where it is in its AI journey. We need a few conversations with your team and a list of the tools you use or plan to use.',
      },
      {
        q: 'What happens after the policy is written?',
        a: 'You own the documents. If you want help keeping them current as tools change, we offer a monthly support plan. It is optional.',
      },
      {
        q: 'Does governance cover AI agents and Microsoft Copilot?',
        a: 'Yes. Agents and copilots can reach your files and email, so we include what they may access and who approves new ones.',
      },
    ],
  },
  {
    slug: 'education',
    tag: 'Enable',
    title: 'AI Training & Adoption',
    short: 'Hands-on training that turns AI skepticism into daily usage — advanced prompting, tool and skill building for real workloads.',
    intro:
      'The best AI strategy fails if the team will not use the tools. We train your people on your actual work — their emails, their reports, their spreadsheets — not generic examples from a webinar. Sessions are practical, fast, and built around your existing tools (with deep expertise across Microsoft Copilot and the broader AI landscape).',
    sections: [
      {
        heading: 'What we do',
        body: 'Training built around your real work, delivered in half-day sessions your team will not sleep through.',
        bullets: [
          'Executive briefings: what AI means for your business and industry, no hype',
          'Advanced prompting workshops — structured techniques for real tasks',
          'Tool and skill building: custom GPTs, Copilot skills, prompt libraries for your workflows',
          'Adoption programs that make usage stick after the trainer leaves',
        ],
      },
      {
        heading: 'Who it is for',
        body:
          'Skeptical teams benefit most. Sessions are safe, hands-on, and honest about what AI does badly — which, counterintuitively, is what earns trust and drives adoption.',
      },
    ],
    deliverables: [
      'Customized workshop curriculum for your roles',
      'Prompt library and skill library for your workflows',
      'Post-training proficiency checkpoints',
      'Recorded sessions for onboarding future hires',
    ],
    faq: [
      {
        q: 'Our team is not technical. Is that a problem?',
        a: 'No — sessions are designed for operational staff, not engineers. If you can write an email, you can do this.',
      },
      {
        q: 'Do you train on tools other than Microsoft Copilot?',
        a: 'Yes. Copilot is a specialty, but we work across the tools your team will actually use — including the free ones.',
      },
    ],
  },
];
