import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { TechStackMarqueeSection } from '@/components/TechStackMarqueeSection';
import { AboutSection } from '@/components/AboutSection';
import { SkillsSection } from '@/components/SkillsSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ContactSection } from '@/components/ContactSection';

export default function Home() {
  return (
    <main className="w-full flex min-h-screen flex-col items-center">
      <Navbar />
      <HeroSection />
      <TechStackMarqueeSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}
