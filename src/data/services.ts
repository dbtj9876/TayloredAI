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
    metaTitle: 'AI Agents and Automation for Small and Mid-Sized Businesses — Taylored AI',
    metaDescription:
      'AI solution design and implementation for small and mid-sized businesses: agents, automations, and Copilot solutions built around your tools, with your team approving the work.',
    intro:
      'AI solution design and implementation means building AI that does real work inside the tools your team already uses. We design and build agents, automations, and Microsoft Copilot solutions for companies of roughly 20 to 100 people, starting from one specific, measurable task rather than a demo looking for a use case. Every workflow uses human-in-the-loop guardrails: agents draft and organize the work, and your team approves before anything goes out. You own the documentation and runbook, and your team can operate it without us.',
    sections: [
      {
        heading: 'How agents differ from chatbots',
        body: 'Chatbots answer questions. Agents do work. An AI agent completes multi-step tasks across your existing software. Examples of the kind of work an agent can take on:',
        bullets: [
          'Drafting a quote or a booking entry from an incoming email',
          'Reconciling invoices against purchase orders',
          'Chasing follow-ups on quotes or open requests',
          'Assembling a weekly report from several sources',
          'Answering staff questions from your own documents',
        ],
      },
      {
        heading: 'Is this the right step?',
        body: 'Building usually makes sense when:',
        bullets: [
          'You have a repeatable task that eats hours every week.',
          'The task follows rules a person could write down.',
          'The information the task needs already lives in tools you use (such as Outlook, QuickBooks, your CRM, or shared spreadsheets).',
          'You know what a good result looks like and can measure it.',
        ],
      },
      {
        heading: 'What we do not build in a first project',
        body:
          'To keep risk low and results clear, we do not start with full-company platform replacements, open-ended chatbots without clear rules, or unmonitored agents that send external messages and move money without human review. If you are not sure which tasks fit best, an AI Readiness Audit comes first and ranks them.',
      },
      {
        heading: 'What we build',
        body: 'Every project starts from one specific task. Typical solutions include:',
        bullets: [
          'Workflow agents — agents that read, extract, and route information across email, your CRM, accounting software, and documents.',
          'Document answers (RAG) — staff or customers get instant, cited answers drawn strictly from your own documents and knowledge base.',
          'Custom Copilots and skills — Microsoft Copilot, Copilot Studio agents, and Power Automate flows tuned to your specific workflows.',
          'Multi-source reporting and data prep — automated summaries and status reports pulled from multiple systems into one consistent format.',
          'Private AI where it fits — if you need AI running on hardware or cloud infrastructure you control, see Private AI & Custom Models below.',
        ],
      },
      {
        heading: 'An illustrative example',
        body: 'Illustrative scenario, not a client case: a small rental business has a dispatcher copying details from incoming emails into a booking system dozens of times a day. An agent reads each email, drafts the booking entry, and flags unclear or incomplete messages for manual review instead of guessing. The dispatcher checks the draft and confirms with one click. Real results vary, and we measure the workflow against your baseline during the pilot.',
      },
      {
        heading: 'How it works',
        body: 'Most focused, single-task builds take a few weeks from kickoff to handover, depending on tool access and complexity. We provide a specific estimate after the consult. Governance and training are separate services, and we can bundle them when that makes the most sense for you.',
        bullets: [
          'Free 30-minute consult — we learn which task you want to improve and what a good result looks like.',
          'NDA — we sign a mutual NDA with you before reviewing your systems or data.',
          'Design — we define the task, the data it needs, the tools it touches, who approves what, and the metrics used to evaluate success.',
          'Build and test — we build a working version and test it on real examples alongside your team.',
          'Pilot — your team uses the agent with human review while we track agreed success metrics against your baseline.',
          'Handover — we deliver the working solution, runbook, and team training. Optional ongoing support is available as a monthly plan.',
        ],
      },
    ],
    deliverables: [
      'Working agent(s) or automation running in your environment',
      'Complete documentation and a step-by-step runbook',
      'Activity logs and error alerts so you know the workflow is running as expected',
      'Handover training for your team',
    ],
    faq: [
      {
        q: 'What is an AI agent?',
        a: 'An AI agent is software that uses AI to complete a multi-step task—such as reading an email, looking up a record, and drafting a reply—rather than only answering a prompt. Ours are scoped to narrow tasks with human approval built in.',
      },
      {
        q: 'What is the difference between an AI agent and a chatbot?',
        a: 'A chatbot answers questions in a conversation. An agent takes actions across your tools to finish a task, such as filling in a booking entry, drafting a quote, or compiling a report.',
      },
      {
        q: 'Do we need to change our systems?',
        a: 'Rarely. Agents work best when they meet your existing tools where they are, including Microsoft 365, Outlook, QuickBooks, your CRM, and spreadsheets. Replacing your core software is almost never required.',
      },
      {
        q: 'What about errors or hallucinations?',
        a: 'We prevent costly mistakes in three ways: scoping agents to narrow, verifiable tasks; grounding answers strictly in your own data; and requiring human approval before high-impact actions happen.',
      },
      {
        q: 'Will you need access to our sensitive data?',
        a: 'We sign an NDA before starting work and define exact data permissions before we build. The agent only accesses the specific folders, inboxes, or records required for its task, following your governance rules.',
      },
      {
        q: 'Can you build on Microsoft Copilot?',
        a: 'Yes. Microsoft Copilot, Copilot Studio, and Power Automate are core specialties. We also build with other platforms when they fit your stack better.',
      },
      {
        q: 'How do we know it works?',
        a: 'We define clear success criteria before building, track those metrics against your pre-build baseline during the pilot, and review edge cases with your team before handover.',
      },
      {
        q: 'Do we own what you build?',
        a: 'Yes. Once the project is complete, you own the custom configurations, prompts, documentation, and runbook built for your environment (subject to standard third-party platform licensing).',
      },
      {
        q: 'Do we have to keep paying you after it is built?',
        a: 'No. There is no required retainer. If you want ongoing monitoring, updates, or new tasks added later, optional monthly support is available.',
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
    metaTitle: 'AI Training and Adoption for Small and Mid-Sized Businesses — Taylored AI',
    metaDescription:
      'Hands-on AI training for small and mid-sized businesses: Copilot and AI workshops built on your real work, with follow-up so the habit sticks after the session ends.',
    intro:
      'AI training and adoption is hands-on instruction that helps your team use AI in their daily work, plus the follow-up that makes the habit stick. We train people at companies of roughly 20 to 100 people on their own emails, reports, and spreadsheets, not generic webinar examples. Sessions are practical, fast, and honest about what AI does badly. We have deep expertise in Microsoft Copilot and work across the broader AI landscape.',
    sections: [
      {
        heading: 'Why training alone often does not stick',
        body: 'A one-off session can introduce a tool. Adoption means that when a familiar task comes up next week, someone knows when to reach for AI, what to ask it, and how to check the result. Common signs your team needs more than another class:',
        bullets: [
          'You rolled out Copilot or another AI tool and usage dropped after the first few weeks.',
          'Some people use AI heavily and others never touch it.',
          'Staff are unsure what they are allowed to put into AI tools.',
          'People tried it once, got a poor result, and decided it does not work.',
          'Leaders want proof that the licenses you pay for are being used.',
        ],
      },
      {
        heading: 'What we do',
        body: 'Training built around your real work, delivered in 1 to 4 hour sessions your team will not sleep through.',
        bullets: [
          'Executive briefings — what AI means for your business and your industry, with no hype.',
          'Advanced prompting workshops — structured techniques for real tasks, practiced on your own examples.',
          'Tool and skill building — custom GPTs, Copilot skills, and prompt libraries for your workflows.',
          'Adoption programs — role-based practice, short follow-ups, and a named owner on your team so usage does not depend on us.',
        ],
      },
      {
        heading: 'Who it is for',
        body:
          'This is really for everyone, but skeptical team members benefit more. Sessions are safe, hands-on, and honest about what AI does badly, which, counterintuitively, is what earns trust and drives adoption. They are designed for operational staff and managers, not engineers.',
      },
      {
        heading: 'How it works',
        body: 'Timelines and group sizes vary widely and depend on your team, your roles, and where you are in your AI journey, so we give you an estimate after the consult. Governance and solution design are separate services, and we can bundle them when that makes the most sense for you.',
        bullets: [
          'Free 30-minute consult — we learn what your team does, which tools you have, and what has or has not worked so far.',
          'NDA — we sign an NDA with you before reviewing your materials or examples.',
          'Design — we pick one recurring task per role and build the curriculum around it, using examples you approve.',
          'Train — we run hands-on sessions where everyone practices the task, compares the draft with what they would actually send, and learns how to check the result.',
          'Follow up (included if you want it) — we come back after people have tried it at work to see what they reused, where they got stuck, and what needs fixing.',
          'Hand over — you keep the prompt library, recordings, and checkpoints. Optional ongoing support is available as a monthly plan.',
        ],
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
        q: 'What is AI training and adoption?',
        a: 'It is hands-on instruction that teaches your team to use AI tools on their real work, plus follow-up that turns a one-time session into a habit.',
      },
      {
        q: 'Our team is not technical. Is that a problem?',
        a: 'No. Sessions are designed for operational staff, not engineers. If you can write an email, you can do this.',
      },
      {
        q: 'Do you train on tools other than Microsoft Copilot?',
        a: 'Yes. Copilot is a specialty, but we work across the tools your team will actually use, including the free ones.',
      },
      {
        q: 'Why did our earlier AI training not stick?',
        a: 'Most often the training stopped at a tour of the tool. Adoption usually needs one recurring task per role, practice on a safe example during the session, a follow-up after people have tried it at work, and repetition, because repetition builds the habit.',
      },
      {
        q: 'How do you measure whether training worked?',
        a: 'Attendance only tells you who showed up. We check whether people used AI again on the task they practiced, whether the draft was useful after review, and what would stop them from using it next time. Post-training checkpoints give you something concrete to look at.',
      },
      {
        q: 'How long are the sessions, and how many people can attend?',
        a: 'We deliver in 1 to 4 hour sessions. Group size and the number of sessions can vary a lot and depend on your team, roles, and tools, so we plan them with you after the consult.',
      },
      {
        q: 'What if some people are skeptical of AI?',
        a: 'Skeptics are welcome. We are honest about what AI does badly and show people how to check its work, which is what earns trust.',
      },
      {
        q: 'Will you teach our team what they can and cannot put into AI tools?',
        a: 'Yes. Sessions include which information is approved for use and what still needs human review, following your governance rules. If you do not have rules yet, our governance service can set them first or alongside the training.',
      },
      {
        q: 'Do we have to keep paying you after the training?',
        a: 'No. There is no required retainer. If you want ongoing coaching, new roles added, or refreshers, optional monthly support is available.',
      },
    ],
  },

];
