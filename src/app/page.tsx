import AboutBentoSection from "@/components/AboutBentoSection";
import AgenticBuildLayer from "@/components/AgenticBuildLayer";
import AgenticReveal from "@/components/AgenticReveal";
import AiLabSection from "@/components/AiLabSection";
import ContactSection from "@/components/ContactSection";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import ProjectsSection from "@/components/ProjectsSection";
import TechMarquee from "@/components/TechMarquee";
import TrackRecordSection from "@/components/TrackRecordSection";

export default function HomePage() {
  return (
    <AgenticBuildLayer>
      <div className="min-h-screen flex flex-col bg-[#080809] text-slate-100">
        <Navbar />
        <main id="main-content" className="flex-1">
          <AgenticReveal agentLabel="Layout" accentColor="#FF4D29" specTag="HERO · PORTFOLIO">
            <HeroSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="Backend" accentColor="#FF4D29" specTag="WORK THAT SHIPS · 06">
            <ProjectsSection />
          </AgenticReveal>
          <TechMarquee />
          <AgenticReveal agentLabel="Mobile" accentColor="#D97706" specTag="TRACK RECORD">
            <TrackRecordSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="AI-Ops" accentColor="#0D9488" specTag="LIVE AI LAB · 3 APIS">
            <AiLabSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="Type" accentColor="#7C3AED" specTag="ABOUT · EDUCATION · SKILLS">
            <AboutBentoSection />
          </AgenticReveal>
        </main>
        <AgenticReveal agentLabel="Layout" accentColor="#FF4D29" specTag="CONTACT · SHIP IT">
          <ContactSection />
        </AgenticReveal>
      </div>
    </AgenticBuildLayer>
  );
}
