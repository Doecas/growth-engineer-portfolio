import { capabilityGroups } from "@/content/process";

export function WhatIBuild() {
  return (
    <section className="border-y border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          What I build
        </p>
        <h2 className="mt-2 max-w-2xl font-[family-name:var(--font-display)] text-3xl tracking-tight sm:text-4xl">
          One idea: digital systems that produce measurable business results
        </h2>
        <p className="mt-4 max-w-2xl text-[var(--muted)]">
          These areas are not disconnected services. Engineering ships the product;
          AI and automation remove friction; growth systems measure and improve;
          marketing technology and creative work support acquisition when relevant.
        </p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {capabilityGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-lg font-semibold text-[var(--foreground)]">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {group.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
