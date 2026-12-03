import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Architecture",
  description:
    "How Nehema Dorcas approaches API-first design, event-driven systems, workflow orchestration, and technical documentation.",
};

const pillars = [
  {
    title: "API-first design",
    body: "Contracts before UI flourishes. Clear resource boundaries, validation, and versioning habits keep products evolvable.",
  },
  {
    title: "Event-driven systems",
    body: "Messaging patterns (Kafka/RabbitMQ-class) for decoupling producers and consumers when workflows span services and time.",
  },
  {
    title: "Workflow orchestration",
    body: "Temporal and similar engines for durable, observable business processes—retries, timeouts, and human-in-the-loop steps.",
  },
  {
    title: "Resilience & observability",
    body: "Failures are expected. Design for timeouts, fallbacks, structured logs, and metrics that explain system health.",
  },
  {
    title: "Documentation as a product",
    body: "RFCs, design docs, and architecture decision records help teams align without needing managerial authority.",
  },
  {
    title: "Trade-off analysis",
    body: "Every choice has costs. I communicate options, risks, and recommendations so stakeholders can decide consciously.",
  },
];

export default function ArchitecturePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <PageHeader
        eyebrow="Architecture"
        title="Systems thinking for product delivery"
        description="Software engineering is the core. Architecture work translates business problems into maintainable APIs, workflows, and integrations."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {pillars.map((pillar) => (
          <article key={pillar.title} className="border-t border-[var(--border)] pt-5">
            <h2 className="text-lg font-semibold">{pillar.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{pillar.body}</p>
          </article>
        ))}
      </div>
      <section className="mt-14 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="font-[family-name:var(--font-display)] text-2xl">Portfolio architecture</h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
          This site uses Next.js App Router, typed content modules, feature folders for
          demos, Zod validation, and env-gated AI/analytics providers. Demo data stays
          in-memory or synthetic so recruiters can explore without operational setup.
          Postgres via Docker Compose is documented as an upgrade path for the lead system.
        </p>
      </section>
    </div>
  );
}
