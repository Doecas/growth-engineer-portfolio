import Link from "next/link";
import { site } from "@/content/site";

export function AboutPreview() {
  return (
    <section className="border-y border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:grid lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            About
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl tracking-tight sm:text-4xl">
            Engineering with commercial awareness
          </h2>
        </div>
        <div className="mt-6 space-y-4 text-[var(--muted)] lg:mt-0">
          <p>
            I am a full stack software engineer with {site.experienceYears} years of
            experience building and integrating digital systems. I care about clear
            APIs, resilient workflows, practical AI, and measuring whether a change
            actually helped the business.
          </p>
          <p>
            Growth engineering and creative production expand what I can deliver—they
            do not replace software engineering as the core of how I work.
          </p>
          <Link href="/about" className="inline-flex text-sm font-medium text-[var(--accent)]">
            More about my approach →
          </Link>
        </div>
      </div>
    </section>
  );
}
