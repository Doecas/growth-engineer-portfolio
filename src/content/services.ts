export const serviceOutcomes = [
  {
    id: "product-engineering",
    title: "Ship digital products that work",
    problem:
      "Teams need reliable web applications, APIs, and integrations—not disconnected prototypes.",
    deliverables: [
      "Product and technical discovery",
      "API-first architecture and implementation",
      "Frontend and backend delivery",
      "Documentation and handover",
    ],
    fits: "Startups and product teams hiring for full stack or backend-heavy roles; founders needing an MVP built with clear trade-offs.",
  },
  {
    id: "ai-automation",
    title: "Automate workflows with practical AI",
    problem:
      "Manual qualification, summarization, and support steps slow teams down without a safe automation path.",
    deliverables: [
      "Workflow mapping and automation opportunities",
      "LLM-backed features with fallbacks",
      "Human review and error handling",
      "Cost and quality guardrails",
    ],
    fits: "Companies exploring AI integration without rewriting their entire stack.",
  },
  {
    id: "growth-systems",
    title: "Connect engineering to measurable growth",
    problem:
      "Marketing and product changes ship without instrumentation, so learning is slow and anecdotal.",
    deliverables: [
      "Event taxonomy and funnel design",
      "Analytics dashboards (demo or production)",
      "Landing and conversion experiments",
      "Measurement plans and iteration loops",
    ],
    fits: "Growth and product teams that want engineering partners who speak in outcomes.",
  },
  {
    id: "consulting",
    title: "Clarify technical decisions",
    problem:
      "Stakeholders need architecture recommendations, RFCs, and prioritization before large builds.",
    deliverables: [
      "Technical discovery sessions",
      "Architecture and technology selection notes",
      "Design documents and RFCs",
      "MVP scoping and implementation roadmaps",
    ],
    fits: "Founders and engineering leaders who need clear proposals and trade-off analysis.",
  },
] as const;
