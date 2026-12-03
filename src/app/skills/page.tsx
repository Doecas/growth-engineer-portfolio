import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { skillCategories } from "@/content/skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical skills for Nehema Dorcas: demonstrated experience and portfolio stack currently being applied.",
};

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <PageHeader
        eyebrow="Skills"
        title="Capability map without vanity scores"
        description="Demonstrate = used in real engineering work or personal projects I can discuss. Applying = used on this portfolio or actively deepening—not claimed as long-standing mastery."
      />
      <div className="grid gap-10">
        {skillCategories.map((category) => (
          <section key={category.id} className="border-t border-[var(--border)] pt-8">
            <h2 className="font-[family-name:var(--font-display)] text-2xl tracking-tight">
              {category.title}
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">{category.description}</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium">{skill.name}</span>
                    <Badge tone={skill.status === "demonstrate" ? "accent" : "neutral"}>
                      {skill.status === "demonstrate" ? "Demonstrate" : "Applying"}
                    </Badge>
                  </div>
                  {skill.note ? (
                    <p className="mt-2 text-xs text-[var(--muted)]">{skill.note}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
