"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "projects", label: "Work" },
  { id: "ai-lab", label: "AI Lab" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + 180;
      let current = "hero";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 pointer-events-none px-4">
      {/* Hairline vermilion scroll progress bar */}
      {!prefersReducedMotion && (
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#FF4D29] origin-left z-[60]"
          aria-hidden="true"
        />
      )}

      {/* Centered Floating Glass Nav Pill (exact video composition) */}
      <div className="max-w-fit mx-auto pointer-events-auto">
        <div className="glass-nav rounded-full px-2.5 py-1.5 flex items-center gap-2 sm:gap-3">
          <a
            href="#hero"
            className="w-7 h-7 rounded-full bg-[#FF4D29] text-white font-condensed text-xs tracking-wider flex items-center justify-center hover:bg-[#e63e1c] transition-colors shrink-0"
            aria-label="Deepak Kumar Saroj — Home"
          >
            {PROFILE.initials}
          </a>

          <nav
            className="hidden sm:flex items-center gap-0.5"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href={PROFILE.resumePath}
            download="Deepak_Kumar_Saroj_Resume.pdf"
            className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-slate-300 hover:border-[#FF4D29] hover:text-white transition-colors"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="sm:hidden inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/10 text-white"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            className="sm:hidden max-w-xs mx-auto mt-2 pointer-events-auto"
          >
            <nav className="glass-nav rounded-2xl p-3 flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2 rounded-xl text-sm font-medium ${
                    activeId === item.id
                      ? "bg-[#FF4D29]/20 text-[#FF4D29]"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={PROFILE.resumePath}
                download="Deepak_Kumar_Saroj_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="mt-1 px-3 py-2 rounded-xl bg-[#FF4D29] text-white text-center text-sm font-medium"
              >
                Download Resume (PDF)
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
