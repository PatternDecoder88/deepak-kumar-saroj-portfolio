"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  Cpu,
  Download,
  Github,
  Linkedin,
  Radio,
  Server,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { PROFILE, SYSTEM_NODES } from "@/data/portfolio";

const NODE_ICONS: Record<string, typeof Smartphone> = {
  mobile: Smartphone,
  backend: Server,
  iot: Cpu,
  ai: Sparkles,
};

export default function HeroSection() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("mobile");
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const selectedNode =
    SYSTEM_NODES.find((node) => node.id === selectedNodeId) || SYSTEM_NODES[0];

  return (
    <section
      id="hero"
      className="relative border-b border-border editorial-grid overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="inline-flex items-center gap-2.5 self-start px-3.5 py-1.5 rounded-full glass-pill text-xs font-mono text-ink-secondary mb-6">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-teal-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-accent" />
              </span>
              <span>Software Developer · SIWI · India</span>
            </div>

            <p className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-teal-accent font-semibold">
              {PROFILE.name}
            </p>

            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-ink leading-[1.06]">
              {PROFILE.headline}
            </h1>

            <p className="mt-4 font-mono text-xs sm:text-[13px] text-electric-accent leading-relaxed">
              {PROFILE.positioning}
            </p>

            <p className="mt-5 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl">
              {PROFILE.supportingMessage}
            </p>

            <p className="mt-3 text-sm sm:text-[15px] text-ink-muted leading-relaxed max-w-2xl">
              {PROFILE.supportingParagraph}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-ink text-canvas text-sm font-medium hover:bg-teal-accent transition-all shadow-card hover:-translate-y-0.5"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Deepak_Kumar_Saroj_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-pill text-ink text-sm font-medium hover:border-teal-accent hover:text-teal-accent transition-all"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-7 pt-6 border-t border-border/80 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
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

          {/* Right Column: Mouse-Responsive 3D Glass Depth Stage */}
          <motion.div
            ref={stageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ perspective: 1100 }}
            className="lg:col-span-5"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotateX, rotateY, transformStyle: "preserve-3d" }
              }
              className="relative flex flex-col gap-4"
            >
              {/* Floating Protocol Chips (Desktop Accent Depth) */}
              <div className="hidden sm:flex items-center justify-between gap-2 px-1">
                <span className="glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-teal-accent inline-flex items-center gap-1.5">
                  <Radio className="w-3 h-3" aria-hidden="true" />
                  MQTT · TCP/IP · BLE
                </span>
                <span className="glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-electric-accent">
                  Android · FastAPI · LLM
                </span>
              </div>

              {/* Frosted Glass Portrait Header Card */}
              <div className="glass-panel rounded-2xl p-4 sm:p-5 flex items-center gap-4">
                <div className="relative w-24 h-28 sm:w-28 sm:h-32 shrink-0 rounded-xl overflow-hidden border border-border bg-pearl shadow-subtle">
                  <Image
                    src={PROFILE.portraitPath}
                    alt="Portrait of Deepak Kumar Saroj, Software Developer"
                    fill
                    sizes="(max-width: 640px) 96px, 112px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-teal-accent font-semibold">
                    Systems &amp; Full-Stack Mobile
                  </p>
                  <h2 className="font-display text-lg font-bold text-ink mt-1 truncate">
                    {PROFILE.name}
                  </h2>
                  <p className="text-xs text-ink-secondary leading-relaxed mt-1.5">
                    Connecting mobile interfaces, Python APIs, GPS/BLE hardware, and
                    tool-calling AI into reliable field software.
                  </p>
                </div>
              </div>

              {/* Connected Systems 3D-Layered Interactive Card */}
              <div className="glass-panel rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                      Connected Engineering Stack
                    </p>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      Inspect how my four core domains interlock
                    </p>
                  </div>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-pearl border border-border text-ink-muted">
                    Interactive
                  </span>
                </div>

                {/* SVG Connecting Mesh behind 2x2 Nodes */}
                <div className="relative">
                  <svg
                    viewBox="0 0 320 150"
                    className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
                    aria-hidden="true"
                  >
                    <line
                      x1="80"
                      y1="38"
                      x2="240"
                      y2="38"
                      stroke="#0D7377"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                      className="animate-dash-flow"
                    />
                    <line
                      x1="80"
                      y1="112"
                      x2="240"
                      y2="112"
                      stroke="#1D5B9B"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                      className="animate-dash-flow"
                    />
                    <line
                      x1="80"
                      y1="38"
                      x2="80"
                      y2="112"
                      stroke="#0D7377"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                      className="animate-dash-flow"
                    />
                    <line
                      x1="240"
                      y1="38"
                      x2="240"
                      y2="112"
                      stroke="#1D5B9B"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                      className="animate-dash-flow"
                    />
                  </svg>

                  <div className="relative z-10 grid grid-cols-2 gap-3">
                    {SYSTEM_NODES.map((node) => {
                      const Icon = NODE_ICONS[node.id] || Cpu;
                      const active = node.id === selectedNode.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setSelectedNodeId(node.id)}
                          aria-pressed={active}
                          className={`text-left p-3.5 rounded-xl border transition-all ${
                            active
                              ? "bg-surface border-teal-accent shadow-card ring-1 ring-teal-accent/20"
                              : "bg-canvas/85 border-border hover:border-border-strong hover:bg-surface"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span
                              className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                                active
                                  ? "bg-teal-accent text-white"
                                  : "bg-pearl border border-border text-ink-secondary"
                              }`}
                            >
                              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <span
                              className={`w-2 h-2 rounded-full ${
                                active ? "bg-teal-accent" : "bg-border-strong"
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                          <p className="font-display text-xs sm:text-sm font-semibold text-ink">
                            {node.short}
                          </p>
                          <p className="font-mono text-[10px] text-ink-muted mt-0.5 truncate">
                            {node.protocols.slice(0, 2).join(" · ")}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Layer Readout */}
                <div className="mt-4 pt-4 border-t border-border/80">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="font-display text-sm font-semibold text-ink">
                      {selectedNode.label}
                    </span>
                    <span className="font-mono text-[10px] text-teal-accent">
                      {selectedNode.stack}
                    </span>
                  </div>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {selectedNode.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {selectedNode.protocols.map((proto) => (
                      <span
                        key={proto}
                        className="px-2 py-0.5 rounded-md bg-pearl border border-border font-mono text-[10px] text-ink-secondary"
                      >
                        {proto}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
