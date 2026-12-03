import Link from "next/link";
import { site } from "@/content/site";

export function ContactCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--ink)] px-6 py-12 text-[var(--ink-foreground)] sm:px-10">
        <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight sm:text-4xl">
          Hiring for full stack, AI integration, or growth-minded product engineering?
        </h2>
        <p className="mt-4 max-w-2xl text-[var(--ink-muted)]">
          I am focused on remote roles with international teams—especially US-based
          companies. Founders and product teams are welcome for freelance or consulting
          conversations as well.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex h-12 items-center rounded-md bg-[var(--accent)] px-6 text-sm font-medium text-[var(--accent-foreground)]"
          >
            Get in touch
          </Link>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center rounded-md border border-white/20 px-6 text-sm"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
