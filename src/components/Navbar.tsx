"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "projects", label: "Work" },
  { id: "ai-lab", label: "AI Lab" },
  { id: "experience", label: "Experience" },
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
      {/* Rich gradient scroll progress hairline */}
      {!prefersReducedMotion && (
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-indigo-600 via-teal-500 to-orange-500 origin-left z-[60]"
          aria-hidden="true"
        />
      )}

      {/* Centered Frosted Light-Glass Floating Nav Pill */}
      <div className="max-w-fit mx-auto pointer-events-auto">
        <div className="glass-nav rounded-full px-2.5 py-1.5 flex items-center gap-2 sm:gap-3">
          <a
            href="#hero"
            className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-700 to-teal-600 text-white font-display font-bold text-xs tracking-wider flex items-center justify-center hover:scale-105 transition-transform shadow-sm shrink-0"
            aria-label="Deepak Kumar Saroj — Home"
          >
            {PROFILE.initials}
          </a>

          <nav
            className="hidden md:flex items-center gap-0.5"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    active ? "text-indigo-800" : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-bubble"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 30 }
                      }
                      className="absolute inset-0 rounded-full bg-indigo-50 border border-indigo-200/80 -z-10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <a
            href={PROFILE.resumePath}
            download="Deepak_Kumar_Saroj_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900 text-white text-xs font-medium hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <Download className="w-3 h-3" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-900 hover:bg-slate-200 transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Smooth Spring Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="md:hidden max-w-xs mx-auto mt-2.5 pointer-events-auto"
          >
            <nav
              className="glass-nav rounded-2xl p-3 flex flex-col gap-1"
              aria-label="Mobile navigation"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeId === item.id
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={PROFILE.resumePath}
                download="Deepak_Kumar_Saroj_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="mt-1.5 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-center text-sm font-medium hover:bg-indigo-700 transition-colors"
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
