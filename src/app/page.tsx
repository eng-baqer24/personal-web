import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SocialSection } from "@/components/sections/social-section";
import {
  getProjects,
  getSkills,
  getSocialProfiles,
} from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [projects, skills, socials] = await Promise.all([
    getProjects(),
    getSkills(),
    getSocialProfiles(),
  ]);

  return (
    <>
      <HeroSection />
      <AboutSection skills={skills} />
      <ProjectsSection projects={projects} />
      <SocialSection profiles={socials} />
      <ContactSection />
    </>
  );
}
