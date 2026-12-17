"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import {
  Activity,
  ArrowDownRight,
  Cpu,
  Download,
  Github,
  Linkedin,
  Network,
  Server,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const UNIVERSE_DOMAINS = [
  {
    id: "applied-ai",
    label: "Applied AI",
    icon: Sparkles,
    stack: "LLM Integration · FastAPI · Structured Output",
    detail: "Production conversational AI backend connected to MongoDB and GPS tracking services.",
  },
  {
    id: "agentic",
    label: "Agentic Systems",
    icon: Network,
    stack: "Tool Calling · Schema Validation · Guardrails",
    detail: "Deterministic tool-calling workflows translating natural language into scoped backend queries.",
  },
  {
    id: "mobile",
    label: "Mobile Engineering",
    icon: Smartphone,
    stack: "Android (Java) · React Native (Expo) · TypeScript",
    detail: "Native Android fleet, POS, school, and field apps plus 16-screen Expo healthcare CRM.",
  },
  {
    id: "backend",
    label: "Backend Systems",
    icon: Server,
    stack: "Python · FastAPI · Flask · Node.js · MongoDB · SQL",
    detail: "REST APIs, JWT auth, operational reporting, and multi-protocol telemetry processing.",
  },
  {
    id: "iot",
    label: "IoT & Devices",
    icon: Cpu,
    stack: "BLE · UART · GPS Trackers · QR Pairing",
    detail: "Android hardware utilities for BLE discovery, QR identification, UART serial config, and sensors.",
  },
  {
    id: "realtime",
    label: "Real-Time Data",
    icon: Activity,
    stack: "MQTT · TCP/IP · Socket.IO · Live Sync",
    detail: "Low-latency telemetry ingestion and live map streaming for vehicles and school buses.",
  },
];

export default function HeroSection() {
  const [selectedId, setSelectedId] = useState<string>("applied-ai");
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 170,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 170,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const selected =
    UNIVERSE_DOMAINS.find((d) => d.id === selectedId) || UNIVERSE_DOMAINS[0];

  return (
    <section
      id="hero"
      className="relative border-b border-border editorial-grid overflow-hidden"
    >
      {/* Subtle Giant Editorial Backdrop Typography */}
      <div
        className="pointer-events-none select-none absolute -top-6 sm:-top-10 left-1/2 -translate-x-1/2 w-full text-center overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-display font-extrabold text-[20vw] sm:text-[15vw] lg:text-[180px] leading-none tracking-[-0.06em] text-ink/[0.035] uppercase whitespace-nowrap">
          PORTFOLIO
        </span>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="inline-flex items-center gap-2.5 self-start px-3.5 py-1.5 rounded-full glass-pill text-xs font-mono text-ink-secondary mb-5">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-teal-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-accent" />
              </span>
              <span>Applied AI &amp; Software Systems Engineer · SIWI</span>
            </div>

            <p className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-teal-accent font-semibold">
              {PROFILE.name}
            </p>

            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-ink leading-[1.06]">
              Engineering intelligence. Connecting the real world.
            </h1>

            <p className="mt-4 font-mono text-xs sm:text-[13px] text-electric-accent leading-relaxed">
              Mobile Applications | Backend Engineering | Agentic AI | IoT | Real-Time Systems
            </p>

            <p className="mt-5 text-base sm:text-lg text-ink-secondary leading-relaxed">
              I build intelligent software systems across AI, mobile, backend infrastructure and IoT.
            </p>

            <p className="mt-3 text-sm text-ink-muted leading-relaxed">
              I engineer intelligent applications and connected systems—combining LLM integration,
              tool-calling workflows, native Android and React Native apps, FastAPI/Flask backends,
              and real-world GPS, BLE, and UART hardware.
            </p>

            {/* Hero CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#ai-lab"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-ink text-canvas text-sm font-medium hover:bg-teal-accent transition-all shadow-card hover:-translate-y-0.5"
              >
                <span>Explore Engineering</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl glass-pill text-ink text-sm font-medium hover:border-teal-accent hover:text-teal-accent transition-all"
              >
                <span>View Selected Projects</span>
              </a>

              <a
                href={PROFILE.resumePath}
                download="Deepak_Kumar_Saroj_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-pearl border border-border text-ink-secondary text-sm font-medium hover:text-ink hover:border-border-strong transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-7 pt-5 border-t border-border/80 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink-secondary hover:text-teal-accent transition-colors font-medium"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
                <span className="font-mono text-xs text-ink-muted">/PatternDecoder88</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink-secondary hover:text-teal-accent transition-colors font-medium"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <span className="font-mono text-xs text-ink-muted">/deepak-saroj-49bb5b220</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Engineering Universe */}
          <motion.div
            ref={stageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
              mouseX.set(0);
              mouseY.set(0);
            }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            style={{ perspective: 1100 }}
            className="lg:col-span-6"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotateX, rotateY, transformStyle: "preserve-3d" }
              }
              className="flex flex-col gap-4"
            >
              {/* Compact Portrait Identity Strip */}
              <div className="glass-panel rounded-2xl p-4 flex items-center gap-4">
                <div className="relative w-20 h-24 sm:w-24 sm:h-28 shrink-0 rounded-xl overflow-hidden border border-border bg-pearl shadow-subtle">
                  <Image
                    src={PROFILE.portraitPath}
                    alt="Portrait of Deepak Kumar Saroj, Applied AI & Software Systems Engineer"
                    fill
                    sizes="(max-width: 640px) 80px, 96px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-teal-accent font-semibold">
                    Engineering Universe
                  </p>
                  <h2 className="font-display text-base sm:text-lg font-bold text-ink mt-0.5 truncate">
                    {PROFILE.name}
                  </h2>
                  <p className="text-xs text-ink-secondary leading-relaxed mt-1">
                    Practical engineering bridging Applied AI, Android/Expo mobile apps, Python
                    APIs, and field IoT hardware.
                  </p>
                </div>
              </div>

              {/* 6-Domain Connected Universe Card */}
              <div className="glass-panel rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                    Intelligent Core · 6 Connected Domains
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-pearl border border-border text-teal-accent">
                    Select Node
                  </span>
                </div>

                {/* Central Orbital Visual (Desktop/Tablet) + Touch Grid */}
                <div className="relative">
                  <svg
                    viewBox="0 0 420 170"
                    className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none opacity-65"
                    aria-hidden="true"
                  >
                    <ellipse
                      cx="210"
                      cy="85"
                      rx="165"
                      ry="62"
                      fill="none"
                      stroke="#0D7377"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                      className="animate-dash-flow"
                    />
                    <circle cx="210" cy="85" r="24" fill="rgba(13,115,119,0.08)" stroke="#0D7377" strokeWidth="1" />
                  </svg>

                  <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {UNIVERSE_DOMAINS.map((domain) => {
                      const Icon = domain.icon;
                      const active = domain.id === selected.id;
                      return (
                        <button
                          key={domain.id}
                          type="button"
                          onClick={() => setSelectedId(domain.id)}
                          aria-pressed={active}
                          className={`text-left p-3 rounded-xl border transition-all ${
                            active
                              ? "bg-surface border-teal-accent shadow-card ring-1 ring-teal-accent/25"
                              : "bg-canvas/85 border-border hover:border-border-strong hover:bg-surface"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span
                              className={`w-6 h-6 rounded-lg flex items-center justify-center ${
                                active
                                  ? "bg-teal-accent text-white"
                                  : "bg-pearl border border-border text-ink-secondary"
                              }`}
                            >
                              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                active ? "bg-teal-accent" : "bg-border-strong"
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                          <p className="font-display text-xs font-semibold text-ink truncate">
                            {domain.label}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Domain Readout */}
                <div className="mt-4 pt-4 border-t border-border/80">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="font-display text-sm font-semibold text-ink">
                      {selected.label}
                    </span>
                    <span className="font-mono text-[10px] text-electric-accent">
                      {selected.stack}
                    </span>
                  </div>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {selected.detail}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
