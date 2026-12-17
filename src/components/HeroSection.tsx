"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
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
  const prefersReducedMotion = useReducedMotion();

  const selectedNode =
    SYSTEM_NODES.find((node) => node.id === selectedNodeId) || SYSTEM_NODES[0];

  const fadeProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      id="hero"
      className="relative border-b border-border editorial-grid overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left editorial column */}
          <motion.div {...fadeProps} className="lg:col-span-7 flex flex-col">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-surface border border-border text-xs font-mono text-ink-secondary mb-6 shadow-subtle">
              <span
                className="w-2 h-2 rounded-full bg-teal-accent"
                aria-hidden="true"
              />
              <span>Software Developer · SIWI · India</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-ink leading-[1.06]">
              {PROFILE.name.toUpperCase()}
            </h1>

            <p className="mt-4 font-display text-lg sm:text-xl font-semibold text-teal-accent tracking-tight">
              {PROFILE.title}
            </p>
            <p className="mt-1 font-mono text-xs sm:text-sm text-steel-accent tracking-wide">
              {PROFILE.subtitle}
            </p>

            <p className="mt-7 text-xl sm:text-2xl font-display font-medium text-ink leading-snug max-w-2xl">
              &ldquo;{PROFILE.intro}&rdquo;
            </p>

            <p className="mt-4 text-base text-ink-secondary leading-relaxed max-w-2xl">
              {PROFILE.supportingParagraph}
            </p>

            {/* Primary CTA row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-ink text-canvas text-sm font-medium hover:bg-teal-accent transition-colors shadow-subtle"
              >
                <span>View My Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-surface border border-border-strong text-ink text-sm font-medium hover:border-teal-accent hover:text-teal-accent transition-colors shadow-subtle"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </a>

              <a
                href={PROFILE.resumePath}
                download="Deepak_Kumar_Saroj_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-surface-muted border border-border text-ink-secondary text-sm font-medium hover:text-ink hover:border-border-strong transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social & quick links */}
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

          {/* Right column: Portrait + Systems Intersection Visual */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 18 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] as const },
                })}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            {/* Portrait Card */}
            <div className="bg-surface border border-border rounded-2xl p-4 shadow-card flex items-center gap-4">
              <div className="relative w-24 h-28 sm:w-28 sm:h-32 shrink-0 rounded-xl overflow-hidden border border-border bg-surface-muted">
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
                <p className="font-mono text-[11px] uppercase tracking-widest text-teal-accent">
                  Systems Engineer
                </p>
                <h2 className="font-display text-lg font-bold text-ink mt-0.5 truncate">
                  {PROFILE.name}
                </h2>
                <p className="text-xs text-ink-secondary leading-relaxed mt-1.5">
                  Building production software across Android, React Native, Python APIs,
                  GPS/BLE hardware, and LLM tool-calling services.
                </p>
              </div>
            </div>

            {/* Interactive Systems Intersection Diagram */}
            <div className="bg-surface border border-border rounded-2xl p-5 shadow-card">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                    Engineering Intersection
                  </p>
                  <p className="text-xs text-ink-secondary mt-0.5">
                    Select a layer to inspect protocols &amp; scope
                  </p>
                </div>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-surface-muted text-ink-muted border border-border">
                  4 Core Layers
                </span>
              </div>

              {/* 2x2 Connected Node Grid with Center Hub */}
              <div className="relative grid grid-cols-2 gap-3">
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
                          ? "bg-teal-soft/75 border-teal-accent shadow-subtle"
                          : "bg-canvas/70 border-border hover:border-border-strong hover:bg-surface-muted/60"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                            active
                              ? "bg-teal-accent text-white"
                              : "bg-surface border border-border text-ink-secondary"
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
                      <p className="font-display text-sm font-semibold text-ink">
                        {node.label}
                      </p>
                      <p className="font-mono text-[11px] text-ink-muted mt-0.5 line-clamp-1">
                        {node.protocols.slice(0, 2).join(" · ")}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Selected Layer Detail Panel */}
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="font-display text-sm font-semibold text-ink">
                    {selectedNode.label}
                  </span>
                  <span className="font-mono text-[11px] text-teal-accent">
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
                      className="px-2 py-0.5 rounded bg-surface-muted border border-border font-mono text-[11px] text-ink-secondary"
                    >
                      {proto}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
