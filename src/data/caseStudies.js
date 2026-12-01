/**
 * Case-study detail content (JS7-104 / JS7-401).
 *
 * Keyed by slug → rendered by <CaseStudyPage>. Each study follows the brief's
 * structure: Problem → Approach → Artifact → Outcome → What's next, leading
 * with the outcome. Per PORTFOLIO_CONTEXT.MD hard rules, everything here is
 * sanitized: rounded/relative metrics only (the defensible set), original
 * mockups, and no confidential system specifics.
 */

const SANITIZED_NOTE =
  "From an enterprise-platforms product role. Visuals are original mockups and metrics are rounded or relative — no confidential data.";

export const CASE_STUDY_DETAILS = {
  "inbox-insight": {
    slug: "inbox-insight",
    title: "From Inbox Chaos to Structured Insight",
    subtitle: "Product Operations · Process Design",
    lede: "A sprawling email intake became a structured service desk — and the same team moved ~46% more work per month, with high-priority requests finally flagged as such (4% → 42%).",
    tags: ["Product Ops", "Jira Service Management", "Taxonomy", "Prioritization"],
    metrics: [
      { value: "+46%", label: "monthly throughput, same team (~72 → ~106 tickets/mo)" },
      { value: "4% → 42%", label: "requests correctly prioritized (high / critical)" },
      { value: "37% → 62%", label: "service-desk completion rate" },
      { value: "13 + 125", label: "stalled initiatives & aged tickets cleared" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Requests arrived as unstructured email. There was no standard intake, no shared definition of priority, and no way to see load or aging — so urgent and trivial looked identical, and work quietly fell through the cracks.",
        ],
      },
      {
        heading: "The approach",
        body: [
          "I designed a structured intake portal in Jira Service Management, backed by a request taxonomy and a priority framework. Every request now enters the same front door and captures the fields needed to route, rank, and track it.",
        ],
      },
      {
        heading: "The artifact",
        body: [
          "An intake-flow redesign paired with a work-classification schema — a decision path from “what kind of request is this?” to owner, priority, and SLA. Rebuilt here as an original mockup.",
        ],
      },
      {
        heading: "The outcome",
        body: [
          "With the same team, monthly throughput rose about 46% (~72 → ~106 tickets). Correctly prioritized requests went from 4% to 42%, and service-desk completion climbed from 37% to 62%. The structure also surfaced long-buried work: 13 stalled initiatives and 125 aged tickets were finally cleared.",
        ],
      },
      {
        heading: "What I'd do next",
        body: [
          "Push triage earlier by auto-classifying requests on submit, and feed the taxonomy into reporting so capacity planning becomes proactive rather than reactive.",
        ],
      },
    ],
    note: SANITIZED_NOTE,
  },

  "global-marketing": {
    slug: "global-marketing",
    title: "Bridging the Global Marketing Gap",
    subtitle: "Product Management · Requirements & Marketplace Launch",
    draft: true,
    lede: "Scoped and sequenced the launch of 13 new TikTok Shop marketplaces on Piping Rock's marketplace-management platform — one place for marketing managers to run product listings, ad spend, SEO, and inventory across branded US and EU stores. [[Add the single headline outcome here once numbers are confirmed — e.g. time-to-first-launch, revenue, or adoption.]]",
    tags: ["Product Management", "Requirements", "Marketplace Launch", "TikTok Shop", "US + EU"],
    metrics: [
      { value: "13", label: "new TikTok marketplaces scoped (US + EU brands)" },
      { value: "4", label: "existing marketplaces audited — Amazon, Walmart, eBay, Target" },
      { value: "3", label: "stakeholder deep-work sessions" },
      { value: "—", label: "[ add a headline metric: revenue · time-to-launch · SKUs live ]", placeholder: true },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Piping Rock already sold across several marketplaces, but TikTok Shop was a brand-new channel with no support in the company's marketplace-management platform. Marketing managers had nowhere to run TikTok product listings, ad spend, SEO, or inventory for the branded US and EU stores — and the first launch needed a defensible MVP, not a guess.",
          "[[Add the business context: why TikTok, why now, and what the gap was costing — missed revenue, manual workarounds, etc.]]",
        ],
      },
      {
        heading: "The approach",
        body: [
          "I owned requirements for the first marketplace launch. To ground the MVP in what already worked, I audited and logged the features available across the standing marketplaces — Amazon, Walmart, eBay, and Target — then partnered with the Software Engineering lead to research TikTok's dual-API model and its endpoints, mapping what was technically possible against what already existed.",
          "From there I handed stakeholders a concrete starting list of candidate features to react to, rather than a blank page. [[Note any constraints that shaped scope — timeline, eng capacity, API limits.]]",
        ],
      },
      {
        heading: "The artifact",
        body: [
          "Across three deep-work sessions with stakeholders, I produced a Requirements document that categorized every feature and report by user impact, priority, and dependencies — and split the first rollout into phased MVP deployments.",
          "The MVP scope included competitor pricing intelligence, a copywriting assistant, multi-image upload with automatic metadata generation, and an integration with our internal warehouse-management platform. [[List the full MVP feature set, and add an original mockup of the requirements matrix / phased-rollout board — no internal screenshots.]]",
        ],
      },
      {
        heading: "The outcome",
        body: [
          "I turned an open-ended “launch TikTok” ask into a sequenced, phased plan. The rollout order for the 13 marketplaces mirrored revenue — largest brand/store first, down to the smallest — and deliberately built in room for bug fixes and maintenance between launches before committing to the next one.",
          "[[Add concrete outcomes once confirmed: marketplaces live to date, launch cadence, adoption by marketing managers, revenue, defects caught by the buffer approach.]]",
        ],
      },
      {
        heading: "What I'd do next",
        body: [
          "[[Reflect here: what shipped vs. what was planned, what you'd change about the phasing, and the biggest lesson from running a revenue-ordered rollout.]]",
        ],
      },
    ],
    note: "Draft — from my work at Piping Rock. Before publishing: confirm what's OK to name publicly (employer and internal platform / system names), replace the highlighted placeholders with final, defensible numbers, and use original mockups rather than internal visuals.",
  },

  "source-of-truth": {
    slug: "source-of-truth",
    title: "The Single Source of Truth",
    subtitle: "Technical Product · Automation & AI",
    lede: "A work-classification architecture plus an AI-assisted delivery pipeline turned ad-hoc requests into structured engineering work — automation now auto-creates 56% of engineering tickets straight from intake.",
    tags: ["Technical PM", "Automation", "AI / MCP", "Documentation"],
    metrics: [
      { value: "56%", label: "of engineering tickets auto-created from intake" },
      { value: "60% → 95%", label: "first-attempt delivery success (passed UAT, no rework)" },
      { value: "~713", label: "tickets delivered across two platforms (2025)" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Knowledge lived in people's heads and scattered documents. Work wasn't classified consistently, and release notes were rewritten by hand every cycle — slow, and easy to get wrong.",
        ],
      },
      {
        heading: "The approach",
        body: [
          "I built a shared work-classification architecture as the source of truth, then layered automation on top: custom AI agents and MCP integrations, plus a Claude-powered release-docs workflow that drafts notes from the structured work itself.",
        ],
      },
      {
        heading: "The artifact",
        body: [
          "A pipeline architecture diagram running intake → classification → automated ticket creation → release documentation. Drawn here as an original diagram with no proprietary specifics.",
        ],
      },
      {
        heading: "The outcome",
        body: [
          "Automation auto-created 56% of engineering tickets directly from intake, first-attempt delivery success rose from 60% to 95% (passed UAT without rework), and roughly 713 tickets shipped across two platforms in 2025.",
        ],
      },
      {
        heading: "What I'd do next",
        body: [
          "Expand agent coverage and close the loop from release notes back into the public changelog, so shipping and storytelling stay in sync.",
        ],
      },
    ],
    note: SANITIZED_NOTE,
  },
};

export const CASE_STUDY_SLUGS = Object.keys(CASE_STUDY_DETAILS);
