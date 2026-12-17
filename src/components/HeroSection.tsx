"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const HERO_METRICS = [
  { value: "06", label: "SHIPPED SYSTEMS" },
  { value: "02", label: "PRODUCTION ROLES" },
  { value: "13/13", label: "AI EVAL PASS RATE" },
];

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-between bg-[#080809] border-b border-white/10 overflow-hidden pt-24 sm:pt-28 pb-10"
    >
      {/* Subtle radial vermilion glow behind portrait */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 52% 46%, rgba(255, 77, 41, 0.16), transparent 50%)",
        }}
        aria-hidden="true"
      />

      {/* Giant Edge-to-Edge Vermilion PORTFOLIO Backdrop (Exact Video Signature) */}
      <div
        className="pointer-events-none select-none absolute top-16 sm:top-14 left-1/2 -translate-x-1/2 w-full text-center overflow-hidden z-0"
        aria-hidden="true"
      >
        <span className="font-condensed text-[26vw] sm:text-[22vw] lg:text-[250px] leading-[0.86] tracking-[-0.02em] text-[#FF4D29] opacity-90 uppercase whitespace-nowrap block">
          PORTFOLIO
        </span>
      </div>

      {/* Main 3-Column Editorial Stage */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 my-auto pt-8 sm:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
          {/* Left Identity Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col pb-4"
          >
            <p className="font-mono text-xs sm:text-sm text-slate-300 tracking-wide mb-2">
              Hello, I&apos;m
            </p>

            <h1 className="font-condensed text-5xl sm:text-6xl lg:text-[72px] leading-[0.94] tracking-tight text-white uppercase">
              DEEPAK
              <br />
              KUMAR SAROJ.
            </h1>

            <p className="mt-3 font-condensed text-xl sm:text-2xl tracking-wide text-[#FF4D29] uppercase leading-tight">
              APPLIED AI &amp; SOFTWARE SYSTEMS ENGINEER
            </p>

            <p className="mt-4 text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-md">
              I build intelligent software systems across AI tool calling, native Android, React
              Native, FastAPI backends, and real-time GPS &amp; IoT hardware—currently engineering
              production systems at SIWI while pursuing BS in Data Science at IIT Madras.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#FF4D29] text-white font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#e63e1c] transition-colors"
              >
                <span>View Work</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href="#ai-lab"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white/5 border border-white/15 text-slate-200 font-mono text-xs uppercase tracking-wider hover:border-[#FF4D29] hover:text-white transition-colors"
              >
                <span>Open AI Lab</span>
              </a>

              <a
                href={PROFILE.resumePath}
                download="Deepak_Kumar_Saroj_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md border border-white/10 text-slate-400 font-mono text-xs hover:text-white hover:border-white/25 transition-colors"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>
          </motion.div>

          {/* Center Editorial Portrait Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-64 sm:w-72 lg:w-[330px] aspect-[4/5] rounded-2xl overflow-hidden border border-white/15 bg-[#101013] shadow-elevated">
              <Image
                src={PROFILE.portraitPath}
                alt="Deepak Kumar Saroj — Applied AI & Software Systems Engineer"
                fill
                priority
                sizes="(max-width: 768px) 280px, 340px"
                className="object-cover object-top contrast-105 brightness-95"
              />
              {/* Seamless bottom obsidian fade matching video framing */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#080809] via-[#080809]/65 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-slate-300">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/70 border border-white/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  SIWI · SYSTEMS
                </span>
                <span className="px-2 py-0.5 rounded bg-black/70 border border-white/15 text-[#FF4D29]">
                  LIVE BUILD
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Vertical Verified Metrics Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="lg:col-span-2 flex lg:flex-col justify-between lg:justify-end gap-5 pb-4 lg:text-right border-t lg:border-t-0 border-white/10 pt-5 lg:pt-0"
          >
            {HERO_METRICS.map((m) => (
              <div key={m.label}>
                <p className="font-condensed text-3xl sm:text-4xl text-[#FF4D29] leading-none">
                  {m.value}
                </p>
                <p className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase mt-1">
                  {m.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom Metadata Bar */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 pt-8 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-slate-400 uppercase tracking-wider">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span>BASED IN INDIA</span>
          <span className="text-slate-600">·</span>
          <span>SIWI</span>
          <span className="text-slate-600">·</span>
          <span className="text-slate-200">OPEN TO ENGINEERING ROLES</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#FF4D29] transition-colors"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            <span>GITHUB</span>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#FF4D29] transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>LINKEDIN</span>
          </a>
        </div>
      </div>
    </section>
  );
}
