"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Download,
  Github,
  Linkedin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const HERO_METRICS = [
  { value: "06", label: "Shipped Systems", accent: "text-indigo-700" },
  { value: "02", label: "Production Roles", accent: "text-teal-600" },
  { value: "13/13", label: "AI Eval Pass", accent: "text-orange-600" },
];

export default function HeroSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="hero"
      className="relative hero-aurora border-b border-slate-200/80 overflow-hidden pt-24 sm:pt-28 pb-16 sm:pb-24"
    >
      {/* Subtle Giant Editorial Backdrop Typography */}
      <div
        className="pointer-events-none select-none absolute top-14 sm:top-10 left-1/2 -translate-x-1/2 w-full text-center overflow-hidden z-0"
        aria-hidden="true"
      >
        <span className="font-condensed text-[24vw] sm:text-[18vw] lg:text-[210px] leading-[0.88] tracking-[-0.02em] text-indigo-950/[0.045] uppercase whitespace-nowrap block">
          PORTFOLIO
        </span>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Identity Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="inline-flex items-center gap-2.5 self-start px-3.5 py-1.5 rounded-full glass-pill text-xs font-mono text-slate-700 mb-5">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Applied AI &amp; Software Systems Engineer · SIWI</span>
            </div>

            <p className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-indigo-700 font-semibold">
              {PROFILE.name}
            </p>

            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-slate-950 leading-[1.04]">
              Engineering{" "}
              <span className="bg-gradient-to-r from-indigo-700 via-teal-600 to-orange-600 bg-clip-text text-transparent">
                intelligence.
              </span>
              <br />
              Connecting the real world.
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl">
              I build intelligent software systems across{" "}
              <span className="font-semibold text-slate-900">
                AI tool calling, native Android, React Native, FastAPI backends, and real-time GPS
                &amp; IoT hardware
              </span>
              —currently shipping production systems at SIWI while pursuing BS in Data Science at
              IIT Madras.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-700 to-indigo-600 text-white text-sm font-semibold hover:from-indigo-800 hover:to-indigo-700 transition-all shadow-card"
              >
                <span>View Selected Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.a>

              <motion.a
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                href="#ai-lab"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl glass-pill text-slate-800 text-sm font-semibold hover:border-teal-500 hover:text-teal-700 transition-all"
              >
                <Sparkles className="w-4 h-4 text-teal-600" aria-hidden="true" />
                <span>Interactive AI Lab</span>
              </motion.a>

              <a
                href={PROFILE.resumePath}
                download="Deepak_Kumar_Saroj_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white/80 border border-slate-200 text-slate-700 text-sm font-medium hover:border-slate-300 hover:text-slate-950 transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>

            {/* Verified Metrics Strip + Socials */}
            <div className="mt-8 pt-6 border-t border-slate-200/90 flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-6 sm:gap-8">
                {HERO_METRICS.map((m) => (
                  <div key={m.label}>
                    <p className={`font-display text-2xl sm:text-3xl font-extrabold leading-none ${m.accent}`}>
                      {m.value}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 mt-1">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-700 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-700 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Background-Free Cutout Portrait on Luminous Studio Stage */}
          <motion.div
            ref={stageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
              mouseX.set(0);
              mouseY.set(0);
            }}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ perspective: 1100 }}
            className="lg:col-span-6 flex items-center justify-center relative py-4"
          >
            <motion.div
              style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
              className="relative w-full max-w-[440px] flex items-end justify-center"
            >
              {/* Layered Luminous Studio Halo behind cutout portrait */}
              <div
                className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 w-[310px] h-[310px] sm:w-[360px] sm:h-[360px] rounded-full bg-gradient-to-tr from-indigo-200/80 via-teal-100/75 to-orange-100/80 blur-2xl"
                aria-hidden="true"
              />
              {/* Crisp Architectural Pedestal Ring */}
              <div
                className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 w-[280px] h-[280px] sm:w-[330px] sm:h-[330px] rounded-full border border-indigo-300/50 bg-gradient-to-b from-white/70 via-indigo-50/40 to-teal-50/50 shadow-glass"
                aria-hidden="true"
              />

              {/* Background-Removed Transparent Portrait Cutout */}
              <div className="relative z-10 w-[275px] sm:w-[335px] aspect-[4/5]">
                <Image
                  src="/images/deepak-portrait-cutout.png"
                  alt="Deepak Kumar Saroj — Applied AI & Software Systems Engineer"
                  fill
                  priority
                  sizes="(max-width: 768px) 280px, 340px"
                  className="object-contain object-bottom drop-shadow-[0_24px_34px_rgba(15,23,42,0.22)] select-none"
                />
                {/* Soft seamless studio bottom dissolve so shoulders blend cleanly into pedestal */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#FAF9F6] via-[#FAF9F6]/60 to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Floating Frosted Glass Badge 1: Top Left */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.32, duration: 0.5 }}
                className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl glass-panel absolute top-10 -left-2 z-20 animate-float-slow"
              >
                <span className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900 leading-tight">Applied AI</p>
                  <p className="font-mono text-[10px] text-slate-500">Tool Calling · RAG · MCP</p>
                </div>
              </motion.div>

              {/* Floating Frosted Glass Badge 2: Mid Right */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.42, duration: 0.5 }}
                className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl glass-panel absolute top-1/2 -right-3 z-20"
              >
                <span className="w-8 h-8 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                  <Cpu className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900 leading-tight">Systems &amp; IoT</p>
                  <p className="font-mono text-[10px] text-slate-500">MQTT · BLE · Android</p>
                </div>
              </motion.div>

              {/* Floating Frosted Glass Badge 3: Bottom Left */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="flex items-center gap-2 px-3.5 py-2 rounded-full glass-pill absolute bottom-2 left-1/2 -translate-x-1/2 sm:left-4 sm:translate-x-0 z-20"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                <span className="font-mono text-[11px] font-semibold text-slate-800 whitespace-nowrap">
                  13/13 Golden Eval Pass
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
