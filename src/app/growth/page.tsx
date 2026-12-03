import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Growth Engineering",
  description:
    "Funnels, event tracking, experimentation, and dashboards that connect engineering changes to business learning.",
};

export default function GrowthPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <PageHeader
        eyebrow="Growth engineering"
        title="Measure, learn, then change the product"
        description="Growth work here is complementary to software engineering: instrumentation, funnels, and experiments that inform what to build next."
      />
      <div className="grid gap-8 md:grid-cols-2">
        <article className="border-t border-[var(--border)] pt-5">
          <h2 className="text-lg font-semibold">Analytics dashboard</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Synthetic events with funnel, retention, attribution, and metric definitions.
            All data is labeled as demonstration.
          </p>
          <Link
            href="/demos/growth-dashboard"
            className="mt-4 inline-flex text-sm font-medium text-[var(--accent)]"
          >
            Open dashboard →
          </Link>
        </article>
        <article className="border-t border-[var(--border)] pt-5">
          <h2 className="text-lg font-semibold">Conversion lab</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Two variants, tracked funnel steps, documented hypotheses, and a simulated
            readout—never presented as a measured production win.
          </p>
          <Link
            href="/demos/conversion-lab"
            className="mt-4 inline-flex text-sm font-medium text-[var(--accent)]"
          >
            Open lab →
          </Link>
        </article>
      </div>
    </div>
  );
}
