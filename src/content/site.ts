export const site = {
  name: "Nehema Dorcas",
  shortName: "Nehema",
  title: "Full Stack Software Engineer | AI & Growth Engineering",
  headline: "Building Intelligent Products and Growth Systems.",
  description:
    "I combine full stack engineering, AI-powered automation, product analytics, and growth strategy to build digital solutions that solve real business problems.",
  email: "dorcasnehema06@gmail.com",
  location: "Kinshasa, Democratic Republic of the Congo",
  timezone: "CAT (UTC+2)",
  experienceYears: "6+",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  links: {
    github: "https://github.com/Doecas",
    linkedin: "https://www.linkedin.com/in/dorcas-nehema-0b29a629a",
  },
  resumeAvailable: false,
  resumePath: "/documents/resume.pdf",
} as const;

export const navItems = [
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/architecture", label: "Architecture" },
  { href: "/ai", label: "AI" },
  { href: "/growth", label: "Growth" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const inquiryTypes = [
  { value: "employment", label: "Employment opportunity" },
  { value: "freelance", label: "Freelance project" },
  { value: "consulting", label: "Technical consulting" },
  { value: "partnership", label: "Partnership" },
  { value: "other", label: "Other" },
] as const;
