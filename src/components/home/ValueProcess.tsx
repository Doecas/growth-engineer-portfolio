import { valueProcess } from "@/content/process";

export function ValueProcess() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
        How I create business value
      </p>
      <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl tracking-tight sm:text-4xl">
        From problem clarity to measured improvement
      </h2>
      <ol className="mt-12 grid gap-6 md:grid-cols-5">
        {valueProcess.map((item) => (
          <li key={item.step} className="relative">
            <span className="font-[family-name:var(--font-display)] text-4xl text-[var(--accent)]/30">
              {String(item.step).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-base font-semibold text-[var(--foreground)]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
