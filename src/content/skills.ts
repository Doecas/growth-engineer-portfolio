export type SkillStatus = "demonstrate" | "applying";

export type Skill = {
  name: string;
  status: SkillStatus;
  note?: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Interfaces and product experiences.",
    skills: [
      { name: "React.js", status: "demonstrate" },
      { name: "HTML", status: "demonstrate" },
      { name: "CSS", status: "demonstrate" },
      { name: "JavaScript", status: "demonstrate" },
      {
        name: "Next.js (App Router)",
        status: "applying",
        note: "Used to build this portfolio",
      },
      {
        name: "TypeScript",
        status: "applying",
        note: "Used to build this portfolio",
      },
      {
        name: "Tailwind CSS",
        status: "applying",
        note: "Used to build this portfolio",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    description: "Services, contracts, and integration.",
    skills: [
      { name: "Node.js", status: "demonstrate" },
      { name: "Express.js", status: "demonstrate" },
      { name: "REST API design", status: "demonstrate" },
      { name: "Python", status: "demonstrate" },
      { name: "Go", status: "demonstrate" },
      { name: "Reactive Spring", status: "demonstrate" },
      { name: "API-first design", status: "demonstrate" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Relational modeling and application data.",
    skills: [
      { name: "PostgreSQL", status: "demonstrate" },
      { name: "SQLite", status: "demonstrate" },
      { name: "Microsoft SQL Server", status: "demonstrate" },
      {
        name: "Production migrations",
        status: "applying",
        note: "Confirm before claiming production ops depth",
      },
    ],
  },
  {
    id: "ai",
    title: "AI & Automation",
    description: "Practical LLM integration into workflows.",
    skills: [
      { name: "LLM integration", status: "demonstrate" },
      {
        name: "AI agents & automation systems",
        status: "applying",
        note: "Demonstrated via portfolio prototypes",
      },
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Distributed Systems",
    description: "Resilient, observable, workflow-oriented systems.",
    skills: [
      { name: "Event-driven architecture", status: "demonstrate" },
      { name: "Kafka / RabbitMQ-class messaging", status: "demonstrate" },
      { name: "Temporal workflow engine", status: "demonstrate" },
      { name: "Workflow orchestration", status: "demonstrate" },
      { name: "Resilience & observability", status: "demonstrate" },
      { name: "Microsoft Azure", status: "demonstrate" },
    ],
  },
  {
    id: "growth",
    title: "Analytics & Growth",
    description: "Measurement connected to product decisions.",
    skills: [
      {
        name: "Product analytics concepts",
        status: "applying",
        note: "Demo dashboard with labeled sample data",
      },
      {
        name: "PostHog",
        status: "applying",
        note: "Optional env-gated integration",
      },
      {
        name: "A/B testing & experimentation",
        status: "applying",
        note: "Conversion Lab demonstration",
      },
    ],
  },
  {
    id: "quality",
    title: "Testing, Delivery & Tooling",
    description: "Quality and delivery practices used on this portfolio.",
    skills: [
      { name: "Vitest", status: "applying" },
      { name: "Playwright", status: "applying" },
      { name: "Docker / Compose", status: "applying" },
      { name: "GitHub Actions", status: "applying" },
      { name: "shadcn/ui-style components", status: "applying" },
    ],
  },
  {
    id: "leadership",
    title: "Technical Leadership & Documentation",
    description: "Clarity for teams without requiring managerial authority.",
    skills: [
      { name: "Technical documentation", status: "demonstrate" },
      { name: "RFC writing", status: "demonstrate" },
      { name: "Software design documents", status: "demonstrate" },
      { name: "Architecture decisions & trade-offs", status: "demonstrate" },
      { name: "Technical proposal communication", status: "demonstrate" },
    ],
  },
  {
    id: "creative",
    title: "Creative Tools",
    description: "Audiovisual work remains asset-gated until samples are provided.",
    skills: [
      {
        name: "DaVinci Resolve / AV production",
        status: "applying",
        note: "Do not claim mastery until samples are shared",
      },
    ],
  },
];
