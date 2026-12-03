import Link from "next/link";
import { skillCategories } from "@/content/skills";
import { Badge } from "@/components/ui/badge";

export function SkillsPreview() {
  const preview = skillCategories.slice(0, 4);

  return (
    <section className="border-y border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Technical skills
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl tracking-tight sm:text-4xl">
              Demonstrated experience vs portfolio stack
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[var(--muted)]">
              No proficiency percentages. Skills marked “Applying” are used on this
              portfolio or still being deepened—not claimed as long-standing mastery.
            </p>
          </div>
          <Link href="/skills" className="text-sm font-medium text-[var(--accent)]">
            Full skills →
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {preview.map((category) => (
            <div key={category.id}>
              <h3 className="font-semibold text-[var(--foreground)]">{category.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {category.skills.slice(0, 6).map((skill) => (
                  <li key={skill.name}>
                    <Badge tone={skill.status === "demonstrate" ? "accent" : "neutral"}>
                      {skill.name}
                      {skill.status === "applying" ? " · applying" : ""}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
