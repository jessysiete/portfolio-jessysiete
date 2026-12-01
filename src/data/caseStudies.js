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
    subtitle: "Product Management · Requirements & Delivery",
    lede: "Stood up a new international marketplace (Amazon Ireland) and gave the team real-time visibility into Buy Box win rate — turning scattered, region-specific requirements into one shipped launch.",
    tags: ["Product Management", "Requirements", "Marketplace Launch", "Dashboards"],
    metrics: [
      { value: "Amazon IE", label: "new marketplace launched" },
      { value: "Buy Box %", label: "real-time visibility dashboard shipped" },
      { value: "Cross-functional", label: "marketing · catalog · operations aligned" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Expanding into a new region meant requirements were fragmented across marketing, catalog, and operations — each with its own view of the work and no shared definition of “done” for the launch.",
        ],
      },
      {
        heading: "The approach",
        body: [
          "I gathered and reconciled requirements across those functions, sequenced them into a phased rollout, and coordinated the cross-team delivery so dependencies surfaced early instead of at launch.",
        ],
      },
      {
        heading: "The artifact",
        body: [
          "A consolidated requirements and launch plan, plus a Buy Box % dashboard that made marketplace competitiveness legible at a glance. Shown here as an original mockup.",
        ],
      },
      {
        heading: "The outcome",
        body: [
          "The Amazon Ireland marketplace went live, and the Buy Box dashboard gave the team ongoing visibility into where listings were winning or losing the sale.",
        ],
      },
      {
        heading: "What I'd do next",
        body: [
          "Templatize the launch into a repeatable playbook so the next marketplace starts from a known checklist rather than from scratch.",
        ],
      },
    ],
    note: SANITIZED_NOTE,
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
