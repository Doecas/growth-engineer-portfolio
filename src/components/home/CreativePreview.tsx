import Link from "next/link";

export function CreativePreview() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
        Creative Lab
      </p>
      <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl tracking-tight sm:text-4xl">
        Audiovisual work, when assets are available
      </h2>
      <p className="mt-4 max-w-2xl text-[var(--muted)]">
        Creative production supports product stories and campaigns. This section stays
        intentionally light until real videos or stills are provided—no placeholder
        reels or invented tool mastery.
      </p>
      <Link
        href="/creative-lab"
        className="mt-6 inline-flex text-sm font-medium text-[var(--accent)]"
      >
        Visit Creative Lab →
      </Link>
    </section>
  );
}
