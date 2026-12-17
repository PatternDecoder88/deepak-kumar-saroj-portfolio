"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "ai-lab", label: "AI Lab" },
  { id: "ecosystem", label: "Ecosystem" },
  { id: "projects", label: "Projects" },
  { id: "roadmap", label: "Roadmap" },
  { id: "expertise", label: "Skills" },
  { id: "about", label: "About" },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 160;
      let current = "hero";
      for (const item of [...NAV_ITEMS, { id: "contact", label: "Contact" }]) {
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
    <header className="sticky top-0 z-50 w-full">
      {/* Hairline scroll progress bar */}
      {!prefersReducedMotion && (
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-accent via-electric-accent to-teal-accent origin-left z-[60]"
          aria-hidden="true"
        />
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-3">
        <div
          className={`h-14 sm:h-15 px-3 sm:px-4 rounded-2xl flex items-center justify-between gap-3 transition-all duration-300 ${
            scrolled
              ? "glass-nav"
              : "bg-canvas/70 backdrop-blur-md border border-border/60"
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group focus-visible:rounded-lg shrink-0"
            aria-label="Deepak Kumar Saroj — Back to top"
          >
            <span className="w-8 h-8 rounded-xl bg-ink text-canvas font-display font-bold text-xs tracking-wider flex items-center justify-center group-hover:bg-teal-accent transition-colors shadow-subtle">
              {PROFILE.initials}
            </span>
            <span className="font-display font-semibold text-sm text-ink tracking-tight hidden sm:inline">
              {PROFILE.name}
            </span>
          </a>

          {/* Desktop Animated Pill Nav */}
          <nav
            className="hidden md:flex items-center gap-0.5 bg-pearl/70 border border-border/70 p-1 rounded-xl"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    isActive ? "text-ink" : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-lg bg-surface border border-border/90 shadow-subtle -z-10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PROFILE.resumePath}
              download="Deepak_Kumar_Saroj_Resume.pdf"
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-surface/90 text-xs font-medium text-ink-secondary hover:text-teal-accent hover:border-teal-accent transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <a
              href="#contact"
              className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                activeId === "contact"
                  ? "bg-teal-accent text-white"
                  : "bg-ink text-canvas hover:bg-teal-accent"
              }`}
            >
              <span>Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-border bg-surface text-ink hover:bg-surface-muted transition-colors"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden max-w-6xl mx-auto px-4 pt-2"
          >
            <nav
              className="glass-nav rounded-2xl p-4 flex flex-col gap-1"
              aria-label="Mobile navigation"
            >
              {[...NAV_ITEMS, { id: "contact", label: "Contact" }].map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-teal-soft text-teal-accent"
                        : "text-ink-secondary hover:bg-surface-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href={PROFILE.resumePath}
                download="Deepak_Kumar_Saroj_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-ink text-canvas text-sm font-medium hover:bg-teal-accent transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
