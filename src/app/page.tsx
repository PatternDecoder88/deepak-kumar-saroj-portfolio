import AboutBentoSection from "@/components/AboutBentoSection";
import AgenticBuildLayer from "@/components/AgenticBuildLayer";
import AgenticReveal from "@/components/AgenticReveal";
import AiLabSection from "@/components/AiLabSection";
import ArchitectureGallerySection from "@/components/ArchitectureGallerySection";
import ContactSection from "@/components/ContactSection";
import EcosystemSection from "@/components/EcosystemSection";
import EngineeringNotesSection from "@/components/EngineeringNotesSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import ProjectsSection from "@/components/ProjectsSection";
import TechMarquee from "@/components/TechMarquee";
import TrackRecordSection from "@/components/TrackRecordSection";

export default function HomePage() {
  return (
    <AgenticBuildLayer>
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-slate-900">
        <Navbar />
        <main id="main-content" className="flex-1">
          <AgenticReveal agentLabel="Layout" accentColor="#4338CA" specTag="HERO · COMMAND CENTER">
            <HeroSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="Backend" accentColor="#0D9488" specTag="01 · WORK (06)">
            <ProjectsSection />
          </AgenticReveal>
          <TechMarquee />
          <AgenticReveal agentLabel="AI-Ops" accentColor="#2563EB" specTag="02 · AI LAB">
            <AiLabSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="RAG" accentColor="#7C3AED" specTag="03 · ECOSYSTEM">
            <EcosystemSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="Architect" accentColor="#0D9488" specTag="04 · ARCHITECTURE (07)">
            <ArchitectureGallerySection />
          </AgenticReveal>
          <AgenticReveal agentLabel="Notes" accentColor="#4338CA" specTag="05 · NOTES (08)">
            <EngineeringNotesSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="IoT" accentColor="#4F46E5" specTag="06 · 3D CONSTELLATION">
            <ExpertiseSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="Mobile" accentColor="#EA580C" specTag="07 · EXPERIENCE">
            <TrackRecordSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="Type" accentColor="#0D9488" specTag="08 · ABOUT & EDU">
            <AboutBentoSection />
          </AgenticReveal>
        </main>
        <AgenticReveal agentLabel="Layout" accentColor="#4338CA" specTag="09 · CONTACT">
          <ContactSection />
        </AgenticReveal>
      </div>
    </AgenticBuildLayer>
  );
}
