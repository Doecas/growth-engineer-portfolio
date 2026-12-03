import { AboutPreview } from "@/components/home/AboutPreview";
import { ContactCta } from "@/components/home/ContactCta";
import { CreativePreview } from "@/components/home/CreativePreview";
import { Hero } from "@/components/home/Hero";
import { SelectedProjects } from "@/components/home/SelectedProjects";
import { SkillsPreview } from "@/components/home/SkillsPreview";
import { ValueProcess } from "@/components/home/ValueProcess";
import { WhatIBuild } from "@/components/home/WhatIBuild";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedProjects />
      <WhatIBuild />
      <ValueProcess />
      <SkillsPreview />
      <CreativePreview />
      <AboutPreview />
      <ContactCta />
    </>
  );
}
