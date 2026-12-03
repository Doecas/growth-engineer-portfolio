import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Flagship portfolio projects spanning full stack engineering, AI automation, analytics, and conversion systems.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <PageHeader
        eyebrow="Projects"
        title="Case studies and labeled demonstrations"
        description="Personal projects and prototypes are marked clearly. No fabricated client outcomes."
      />
      <div className="grid gap-8">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="border-t border-[var(--border)] pt-8 first:border-t-0 first:pt-0"
          >
            <div className="mb-3 flex flex-wrap gap-2">
              {project.labels.map((label) => (
                <Badge key={label} tone={label === "Demonstration" ? "warn" : "neutral"}>
                  {label}
                </Badge>
              ))}
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight">
              <Link href={`/projects/${project.slug}`} className="hover:text-[var(--accent)]">
                {project.name}
              </Link>
            </h2>
            <p className="mt-2 max-w-3xl text-[var(--muted)]">{project.tagline}</p>
            <p className="mt-3 text-sm text-[var(--muted)]">
              {project.technologies.join(" · ")}
            </p>
            <div className="mt-4 flex gap-4 text-sm font-medium">
              <Link href={`/projects/${project.slug}`} className="text-[var(--accent)]">
                Case study
              </Link>
              {project.demoHref ? (
                <Link href={project.demoHref} className="text-[var(--muted)]">
                  Demo
                </Link>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
