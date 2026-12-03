import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "AI & Automation",
  description:
    "Practical LLM integration patterns: lead summaries, fallbacks, human review, and workflow automation.",
};

export default function AiPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <PageHeader
        eyebrow="AI & automation"
        title="Intelligent workflows that stay useful offline"
        description="I integrate LLMs into business processes with validation, human review, cost awareness, and fallbacks—not demo-only chat UIs."
      />
      <div className="grid gap-8 md:grid-cols-2">
        <article className="border-t border-[var(--border)] pt-5">
          <h2 className="text-lg font-semibold">Lead intelligence demo</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Capture, score, summarize, and manage pipeline state. AI summaries are
            optional and labeled; scoring works without a model key.
          </p>
          <Link
            href="/demos/lead-intelligence"
            className="mt-4 inline-flex text-sm font-medium text-[var(--accent)]"
          >
            Open demo →
          </Link>
        </article>
        <article className="border-t border-[var(--border)] pt-5">
          <h2 className="text-lg font-semibold">Principles</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
            <li>Never claim custom model training unless it was actually done.</li>
            <li>Prefer structured outputs and review queues over unchecked generation.</li>
            <li>Design for provider outages and empty keys.</li>
            <li>Keep PII minimization and prompt hygiene in scope.</li>
          </ul>
        </article>
      </div>
      <p className="mt-10 text-sm text-[var(--muted)]">
        Case study:{" "}
        <Link href="/projects/ai-lead-intelligence" className="text-[var(--accent)]">
          AI Lead Intelligence System
        </Link>
      </p>
    </div>
  );
}
