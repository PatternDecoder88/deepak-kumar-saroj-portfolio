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
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-slate-900">
        <Navbar />
        <main id="main-content" className="flex-1">
          <AgenticReveal agentLabel="Layout" accentColor="#4338CA" specTag="HERO · STUDIO">
            <HeroSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="Backend" accentColor="#0D9488" specTag="WORK · 06 SYSTEMS">
            <ProjectsSection />
          </AgenticReveal>
          <TechMarquee />
          <AgenticReveal agentLabel="Mobile" accentColor="#EA580C" specTag="TRACK RECORD">
            <TrackRecordSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="AI-Ops" accentColor="#2563EB" specTag="AI LAB · 3 LIVE APIS">
            <AiLabSection />
          </AgenticReveal>
          <AgenticReveal agentLabel="Type" accentColor="#7C3AED" specTag="ABOUT · EDUCATION">
            <AboutBentoSection />
          </AgenticReveal>
        </main>
        <AgenticReveal agentLabel="Layout" accentColor="#4338CA" specTag="CONTACT">
          <ContactSection />
        </AgenticReveal>
      </div>
    </AgenticBuildLayer>
  );
}
