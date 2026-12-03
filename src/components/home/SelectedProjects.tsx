import Link from "next/link";
import { getFeaturedProjects } from "@/content/projects";
import { Badge } from "@/components/ui/badge";

export function SelectedProjects() {
  const projects = getFeaturedProjects().slice(0, 4);

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Selected projects
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl tracking-tight sm:text-4xl">
            Work that connects engineering to outcomes
          </h2>
        </div>
        <Link href="/projects" className="text-sm font-medium text-[var(--accent)]">
          All projects →
        </Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col border-t border-[var(--border)] pt-6 transition"
          >
            <div className="mb-3 flex flex-wrap gap-2">
              {project.labels.map((label) => (
                <Badge key={label} tone={label.includes("Demo") ? "warn" : "neutral"}>
                  {label}
                </Badge>
              ))}
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-2xl tracking-tight group-hover:text-[var(--accent)]">
              <Link href={`/projects/${project.slug}`}>{project.name}</Link>
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)]">
              <span className="font-medium text-[var(--foreground)]">Problem: </span>
              {project.problem}
            </p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              <span className="font-medium text-[var(--foreground)]">Solution: </span>
              {project.solution}
            </p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              <span className="font-medium text-[var(--foreground)]">Contribution: </span>
              {project.contribution}
            </p>
            <p className="mt-3 text-xs text-[var(--muted)]">{project.technologies.join(" · ")}</p>
            <p className="mt-3 text-xs italic text-[var(--warn)]">{project.resultsNote}</p>
            <div className="mt-4 flex gap-4 text-sm font-medium">
              <Link href={`/projects/${project.slug}`} className="text-[var(--accent)]">
                Case study
              </Link>
              {project.demoHref ? (
                <Link href={project.demoHref} className="text-[var(--muted)] hover:text-[var(--foreground)]">
                  Live demo
                </Link>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
