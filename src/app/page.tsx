import AboutSection from "@/components/AboutSection";
import AiLabSection from "@/components/AiLabSection";
import ContactSection from "@/components/ContactSection";
import EcosystemSection from "@/components/EcosystemSection";
import EducationSection from "@/components/EducationSection";
import ExperienceSection from "@/components/ExperienceSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import ProjectsSection from "@/components/ProjectsSection";
import RoadmapSection from "@/components/RoadmapSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AiLabSection />
        <EcosystemSection />
        <ProjectsSection />
        <RoadmapSection />
        <ExpertiseSection />
        <AboutSection />
        <ExperienceSection />
        <EducationSection />
      </main>
      <ContactSection />
    </div>
  );
}
