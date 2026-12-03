import Link from "next/link";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 10% -10%, color-mix(in oklab, var(--accent) 18%, transparent), transparent 55%), radial-gradient(ellipse 50% 40% at 90% 10%, color-mix(in oklab, var(--ink) 8%, transparent), transparent 50%), linear-gradient(180deg, var(--background), color-mix(in oklab, var(--surface) 70%, var(--background)))",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div className="animate-fade-up">
          <p className="mb-4 text-sm font-medium text-[var(--accent)]">
            {site.name} · {site.title}
          </p>
          <h1 className="max-w-3xl font-[family-name:var(--font-display)] text-4xl leading-[1.05] tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
            {site.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
            {site.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex h-12 items-center rounded-md bg-[var(--accent)] px-6 text-sm font-medium text-[var(--accent-foreground)] transition hover:bg-[var(--accent-hover)]"
            >
              View My Projects
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center rounded-md border border-[var(--border)] bg-[var(--background)] px-6 text-sm font-medium text-[var(--foreground)] transition hover:bg-[var(--surface-hover)]"
            >
              Contact Me
            </Link>
            {site.resumeAvailable ? (
              <Link
                href="/resume"
                className="inline-flex h-12 items-center px-2 text-sm font-medium text-[var(--accent)] underline-offset-4 hover:underline"
              >
                Resume
              </Link>
            ) : (
              <Link
                href="/resume"
                className="inline-flex h-12 items-center px-2 text-sm text-[var(--muted)]"
              >
                Resume (coming soon)
              </Link>
            )}
          </div>
        </div>
        <aside className="animate-fade-up delay-150 rounded-2xl border border-[var(--border)] bg-[var(--background)]/80 p-6 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.45)]">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            Positioning
          </p>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--foreground)]">
            <li>Full stack products and API-first systems</li>
            <li>Practical AI integration with human review</li>
            <li>Growth systems that connect code to outcomes</li>
            <li>Remote-ready · {site.timezone}</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
