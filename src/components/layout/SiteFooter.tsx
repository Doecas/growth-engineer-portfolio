import Link from "next/link";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-[family-name:var(--font-display)] text-xl text-[var(--foreground)]">
            {site.name}
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
            {site.title}. Based in {site.location}. Open to remote roles with
            international teams.
          </p>
        </div>
        <div>
          <p className="text-sm font-medium text-[var(--foreground)]">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
            <li>
              <Link href="/projects" className="hover:text-[var(--foreground)]">
                Projects
              </Link>
            </li>
            <li>
              <Link href="/skills" className="hover:text-[var(--foreground)]">
                Skills
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-[var(--foreground)]">
                Services
              </Link>
            </li>
            <li>
              <Link href="/creative-lab" className="hover:text-[var(--foreground)]">
                Creative Lab
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-[var(--foreground)]">Connect</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
            <li>
              <a href={site.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={site.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <Link href="/resume" className="hover:text-[var(--foreground)]">
                Resume
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border)] px-4 py-4 text-center text-xs text-[var(--muted)] sm:px-6">
        © {new Date().getFullYear()} {site.name}. Built as a portfolio demonstration.
      </div>
    </footer>
  );
}
