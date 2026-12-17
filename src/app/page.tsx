import AboutSection from "@/components/AboutSection";
import AgenticBuildLayer from "@/components/AgenticBuildLayer";
import AgenticReveal from "@/components/AgenticReveal";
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
import TechMarquee from "@/components/TechMarquee";

export default function HomePage() {
  return (
    <AgenticBuildLayer>
      <div className="min-h-screen flex flex-col bg-canvas text-ink pb-16 sm:pb-0">
        <Navbar />
        <main id="main-content" className="flex-1">
          <AgenticReveal agentLabel="Layout" accentColor="#FF4D29" specTag="HERO · 12-COL">
            <HeroSection />
          </AgenticReveal>
          <TechMarquee />
          <AgenticReveal agentLabel="AI-Ops" accentColor="#0D9488" specTag="LAB · 3 LIVE APIS">
            <AiLabSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="RAG" accentColor="#7C3AED" specTag="ECOSYSTEM · 22 TOOLS">
            <EcosystemSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="Backend" accentColor="#FF4D29" specTag="WORK THAT SHIPS · 06">
            <ProjectsSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="MCP" accentColor="#059669" specTag="ROADMAP · 06">
            <RoadmapSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="IoT" accentColor="#4F46E5" specTag="3D CONSTELLATION">
            <ExpertiseSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="Type" accentColor="#0284C7" specTag="ENGINEERING STORY">
            <AboutSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="Mobile" accentColor="#E11D48" specTag="EXPERIENCE">
            <ExperienceSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="QA" accentColor="#D97706" specTag="EDUCATION">
            <EducationSection />
          </AgenticReveal>
        </main>
        <AgenticReveal agentLabel="Layout" accentColor="#FF4D29" specTag="CONTACT">
          <ContactSection />
        </AgenticReveal>
      </div>
    </AgenticBuildLayer>
  );
}
