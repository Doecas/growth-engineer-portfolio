import Link from "next/link";
import type { Project } from "@/content/projects";
import { Badge } from "@/components/ui/badge";

export function ProjectCaseStudy({ project }: { project: Project }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 prose-case">
      <div className="mb-4 flex flex-wrap gap-2">
        {project.labels.map((label) => (
          <Badge key={label} tone={label.includes("Demo") || label === "Demonstration" ? "warn" : "neutral"}>
            {label}
          </Badge>
        ))}
      </div>
      <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight sm:text-5xl">
        {project.name}
      </h1>
      <p className="mt-4 text-lg text-[var(--muted)]">{project.tagline}</p>
      <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
        {project.demoHref ? (
          <Link href={project.demoHref} className="text-[var(--accent)]">
            Open live demo →
          </Link>
        ) : null}
        {project.repoHref ? (
          <a href={project.repoHref} target="_blank" rel="noreferrer" className="text-[var(--muted)]">
            Repository
          </a>
        ) : null}
      </div>
      <p className="mt-4 rounded-md bg-[var(--warn-soft)] px-3 py-2 text-sm text-[var(--warn)]">
        {project.resultsNote}
      </p>

      <Section title="1. Overview">{project.overview}</Section>
      <Section title="2. Business or user problem">{project.problem}</Section>
      <Section title="3. Target audience">{project.audience}</Section>
      <ListSection title="4. Project goals" items={project.goals} />
      <Section title="5. My role and responsibilities">{project.role}</Section>
      <ListSection title="6. User journey or workflow" items={project.workflow} />
      <ListSection title="7. Functional requirements" items={project.requirements} />
      <ListSection title="8. Architecture" items={project.architecture} />
      <h2>9. Technology choices and reasons</h2>
      <ul>
        {project.techChoices.map((item) => (
          <li key={item.choice}>
            <strong className="text-[var(--foreground)]">{item.choice}: </strong>
            {item.reason}
          </li>
        ))}
      </ul>
      {project.dataModel ? (
        <ListSection title="10. Database / data model" items={project.dataModel} />
      ) : (
        <Section title="10. Database / data model">Not applicable for this demonstration beyond in-memory structures.</Section>
      )}
      {project.apiDesign ? (
        <ListSection title="11. API design and integrations" items={project.apiDesign} />
      ) : (
        <Section title="11. API design and integrations">Documented in architecture notes.</Section>
      )}
      {project.aiAnalyticsMarketing ? (
        <ListSection
          title="12. AI, analytics, or marketing implementation"
          items={project.aiAnalyticsMarketing}
        />
      ) : null}
      <Section title="13. Screenshots and interface demonstrations">
        Use the live demo for interactive UI. Static screenshots can be added under{" "}
        <code>public/projects/{project.slug}/</code> when available.
      </Section>
      <ListSection title="14. Testing and quality assurance" items={project.testing} />
      <ListSection title="15. Challenges and trade-offs" items={project.challenges} />
      <ListSection title="16. Security and privacy considerations" items={project.security} />
      <ListSection title="17. Results and lessons learned" items={project.lessons} />
      <ListSection title="18. Future improvements" items={project.future} />
      <Section title="19. Links">
        {project.demoHref ? (
          <>
            Live demo: <Link href={project.demoHref}>{project.demoHref}</Link>
          </>
        ) : (
          "Demo link pending."
        )}
        {project.repoHref ? (
          <>
            {" "}
            Repository: <a href={project.repoHref}>{project.repoHref}</a>
          </>
        ) : (
          " Repository link can be added when published."
        )}
      </Section>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <h2>{title}</h2>
      <p className="text-[var(--muted)] leading-relaxed">{children}</p>
    </>
  );
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <>
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}
