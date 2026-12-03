export type ProjectLabel =
  | "Personal Project"
  | "Prototype"
  | "Demonstration"
  | "In Progress";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  labels: ProjectLabel[];
  problem: string;
  solution: string;
  contribution: string;
  technologies: string[];
  resultsNote: string;
  featured: boolean;
  demoHref?: string;
  repoHref?: string;
  overview: string;
  audience: string;
  goals: string[];
  role: string;
  workflow: string[];
  requirements: string[];
  architecture: string[];
  techChoices: { choice: string; reason: string }[];
  dataModel?: string[];
  apiDesign?: string[];
  aiAnalyticsMarketing?: string[];
  testing: string[];
  challenges: string[];
  security: string[];
  lessons: string[];
  future: string[];
};

export const projects: Project[] = [
  {
    slug: "ai-lead-intelligence",
    name: "AI Lead Intelligence System",
    tagline: "Qualify and summarize inbound leads with resilient AI assistance.",
    labels: ["Personal Project", "Prototype", "Demonstration"],
    problem:
      "Sales and growth teams collect leads but struggle to prioritize them consistently without manual triage.",
    solution:
      "A full stack lead capture and pipeline demo with scoring rules, status management, activity history, and optional LLM summaries with offline fallback.",
    contribution:
      "Designed the workflow, data model, scoring logic, UI, and AI integration with explicit loading, error, and fallback states.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Zod",
      "In-memory store",
      "Optional OpenAI-compatible API",
    ],
    resultsNote:
      "Demonstration only—no client revenue or conversion claims. Evaluates UX, scoring transparency, and AI fallback behavior.",
    featured: true,
    demoHref: "/demos/lead-intelligence",
    overview:
      "A prototype that shows how engineering, light analytics events, and LLM assistance can support lead qualification without becoming useless when the AI provider is down.",
    audience:
      "Recruiters evaluating full stack + AI integration skills; founders exploring lead automation MVPs.",
    goals: [
      "Demonstrate end-to-end lead workflow UX",
      "Show configurable scoring and pipeline states",
      "Integrate LLM summaries with safe fallbacks",
      "Document architecture, security, and trade-offs honestly",
    ],
    role: "Sole designer and engineer (personal prototype).",
    workflow: [
      "Visitor or operator submits lead details",
      "System validates input and creates a record",
      "Scoring rules assign a priority band",
      "Optional AI generates a summary for human review",
      "Operator updates status and reviews activity history",
    ],
    requirements: [
      "Lead capture form with validation",
      "Contact/company fields and status management",
      "Search and filter by status/score",
      "AI summary with fallback text",
      "Activity history timeline",
    ],
    architecture: [
      "Next.js App Router UI",
      "Server Actions / route handlers for mutations",
      "In-memory repository (swap-ready for Postgres)",
      "AI client gated by environment variables",
      "Client dashboard for pipeline views",
    ],
    techChoices: [
      {
        choice: "In-memory store",
        reason: "Keeps the demo zero-ops for recruiters; persistence is a documented upgrade path.",
      },
      {
        choice: "Zod validation",
        reason: "Shared server-side validation for untrusted lead and contact input.",
      },
      {
        choice: "Optional LLM API",
        reason: "Shows real integration patterns without requiring a key to explore the product.",
      },
    ],
    dataModel: [
      "Lead: id, name, email, company, source, status, score, summary, createdAt, updatedAt",
      "Activity: id, leadId, type, message, createdAt",
    ],
    apiDesign: [
      "POST create lead",
      "GET list/filter leads",
      "PATCH update status",
      "POST request AI summary (falls back locally)",
    ],
    aiAnalyticsMarketing: [
      "LLM prompt produces a short qualification summary",
      "Human review required—AI text is labeled",
      "Analytics-style events recorded for create/status change (local demo)",
    ],
    testing: [
      "Unit tests for scoring and validation",
      "Manual UX checks for empty, loading, and error states",
    ],
    challenges: [
      "Avoiding fabricated business impact",
      "Keeping AI optional without splitting the product into two experiences",
      "Balancing demo completeness with maintainable scope",
    ],
    security: [
      "Server-side validation",
      "No secrets in client bundles",
      "AI prompts avoid sending unnecessary PII beyond demo fields",
    ],
    lessons: [
      "Fallbacks matter more than model choice for business trust",
      "Scoring rules should remain inspectable by operators",
    ],
    future: [
      "Postgres persistence via Docker Compose",
      "Webhook ingest from forms/CRM",
      "Cost metering for AI calls",
    ],
  },
  {
    slug: "product-analytics-dashboard",
    name: "Product Analytics & Growth Dashboard",
    tagline: "Funnel, activation, and attribution views on labeled demonstration data.",
    labels: ["Personal Project", "Demonstration"],
    problem:
      "Product and growth teams need a clear view of funnels and retention, but many portfolios show charts without metric definitions.",
    solution:
      "An interactive dashboard with synthetic product events, funnel visualization, retention, campaign attribution, and explicit metric definitions.",
    contribution:
      "Defined event taxonomy, built aggregations, and designed the dashboard UX with a prominent demonstration-data banner.",
    technologies: ["Next.js", "TypeScript", "Synthetic event fixtures", "Client charts"],
    resultsNote:
      "All metrics are synthetic demonstration data—not real business results.",
    featured: true,
    demoHref: "/demos/growth-dashboard",
    overview:
      "A growth engineering demonstration that shows how event definitions, funnels, and segments support product decisions.",
    audience: "Growth engineers, product managers, and hiring managers evaluating analytics literacy.",
    goals: [
      "Explain event definitions clearly",
      "Visualize funnel and retention concepts",
      "Show campaign attribution with synthetic data",
      "Document how insights would drive technical changes",
    ],
    role: "Sole designer and engineer (personal demonstration).",
    workflow: [
      "Load synthetic event dataset",
      "Filter by date range and segment",
      "Inspect funnel conversion between steps",
      "Review retention and attribution panels",
      "Read metric definitions and decision notes",
    ],
    requirements: [
      "Sample product event data",
      "Funnel visualization",
      "Activation and retention metrics",
      "Campaign attribution panel",
      "Date and segment filters",
      "Metric definition copy",
    ],
    architecture: [
      "Static/synthetic event fixtures",
      "Client-side aggregation utilities",
      "Dashboard React components",
      "Optional PostHog no-op client for future wiring",
    ],
    techChoices: [
      {
        choice: "Synthetic fixtures",
        reason: "Avoids leaking client data and makes the demo reproducible.",
      },
      {
        choice: "Client aggregations",
        reason: "Keeps the demo portable without a warehouse dependency.",
      },
    ],
    aiAnalyticsMarketing: [
      "Event names and properties documented in-app",
      "Notes on how a real team would validate collection and act on drops",
    ],
    testing: ["Unit tests for funnel aggregation helpers"],
    challenges: [
      "Communicating that charts are educational, not proof of past client impact",
    ],
    security: ["No real user data; fixtures only"],
    lessons: [
      "Metric definitions reduce misinterpretation more than extra charts",
    ],
    future: ["Warehouse-backed queries", "Live PostHog project when configured"],
  },
  {
    slug: "conversion-optimization-lab",
    name: "Conversion Optimization Lab",
    tagline: "Two landing variants, tracked funnel, and labeled experiment analysis.",
    labels: ["Personal Project", "Demonstration"],
    problem:
      "Engineering and marketing often ship landing changes without a shared hypothesis, instrumentation, or readout.",
    solution:
      "A small conversion lab with two design variants, event tracking, funnel steps, and a simulated experiment analysis clearly labeled as simulated.",
    contribution:
      "Wrote hypotheses, implemented variants, tracked funnel events, and documented how results would be interpreted in a real deployment.",
    technologies: ["Next.js", "TypeScript", "Local event log", "A/B simulation"],
    resultsNote:
      "Experiment results are simulated for demonstration. Not a measured production lift.",
    featured: true,
    demoHref: "/demos/conversion-lab",
    overview:
      "Shows the relationship between software engineering, marketing copy/layout, experimentation, and measurable outcomes.",
    audience: "Growth and product engineers; recruiters assessing experimentation literacy.",
    goals: [
      "Ship two clearly defined variants",
      "Track a conversion funnel",
      "Document hypotheses",
      "Present simulated analysis with honest labels",
    ],
    role: "Sole designer and engineer (personal demonstration).",
    workflow: [
      "Choose or assigned variant",
      "Progress through landing → CTA → signup intent",
      "Events recorded locally",
      "Review simulated experiment readout",
    ],
    requirements: [
      "Variant A and Variant B experiences",
      "Event tracking for funnel steps",
      "Hypothesis documentation",
      "Simulated results panel with labels",
    ],
    architecture: [
      "Variant routing via query/local preference",
      "Client event collector",
      "Analysis panel with fixed simulated dataset",
    ],
    techChoices: [
      {
        choice: "Simulated results",
        reason: "Honest demonstration of readout UX without fabricating a real experiment.",
      },
    ],
    aiAnalyticsMarketing: [
      "Hypotheses tied to messaging and layout",
      "Funnel steps mirror marketing objectives",
    ],
    testing: ["Unit tests for event helpers", "E2E smoke for variant pages"],
    challenges: ["Resisting fake uplift claims"],
    security: ["No PII collected in the lab"],
    lessons: ["Shared event names between eng and marketing prevent analysis debt"],
    future: ["Wire real experimentation tooling when a production surface exists"],
  },
  {
    slug: "integrated-campaign-system",
    name: "Integrated Marketing & Creative Campaign",
    tagline: "Campaign concept → landing → capture → measurement plan as one system.",
    labels: ["Personal Project", "Prototype"],
    problem:
      "Campaign work is often split across creative, landing pages, and analytics with no shared measurement plan.",
    solution:
      "A documented case study for an integrated campaign system: objective, landing structure, lead capture, events, and improvement recommendations. Creative assets remain placeholders until real work is provided.",
    contribution:
      "Authored the system design, landing structure, event plan, and measurement recommendations as a portfolio case study.",
    technologies: [
      "Next.js landing structure",
      "Form validation",
      "Event taxonomy",
      "Creative Lab placeholders",
    ],
    resultsNote:
      "Case study and prototype—no claimed campaign ROI. Creative assets pending.",
    featured: true,
    overview:
      "Demonstrates how technical implementation, digital marketing, and creative production can share one objective and measurement loop.",
    audience: "Founders and marketing-technology stakeholders; recruiters assessing cross-functional range.",
    goals: [
      "Show full campaign workflow documentation",
      "Connect creative intent to engineering deliverables",
      "Keep creative claims asset-gated",
    ],
    role: "Sole author of the case study prototype.",
    workflow: [
      "Define business objective",
      "Draft landing and capture flow",
      "Specify analytics events",
      "Outline creative needs",
      "Recommend iteration based on measurement",
    ],
    requirements: [
      "Campaign brief",
      "Landing page structure",
      "Lead capture form pattern",
      "Measurement plan",
      "Creative Lab hook for future assets",
    ],
    architecture: [
      "Static case study content",
      "Shared contact/lead form patterns",
      "Links to Creative Lab empty state",
    ],
    techChoices: [
      {
        choice: "Content-first case study",
        reason: "Avoids inventing video/creative proficiency before assets exist.",
      },
    ],
    aiAnalyticsMarketing: [
      "Measurement plan with primary and secondary metrics",
      "Email/CRM automation described as a future integration, not a live client system",
    ],
    testing: ["Content review for honesty labels"],
    challenges: ["Presenting multidisciplinary range without overclaiming creative tooling"],
    security: ["Forms reuse validated contact patterns"],
    lessons: ["Business objective must precede asset production"],
    future: ["Embed real videos and stills when provided", "CRM automation prototype"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured);
}
