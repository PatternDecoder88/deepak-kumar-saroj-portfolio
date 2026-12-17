"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Cpu, Github, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import ProjectVisual from "./ProjectVisuals";

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setActiveStepIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const activeStep =
    project?.architectureSteps[activeStepIdx] || project?.architectureSteps[0];

  return (
    <AnimatePresence>
      {project && activeStep && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-ink/40 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-canvas border border-border-strong shadow-elevated"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-30 bg-canvas/95 backdrop-blur-md border-b border-border px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-ink text-canvas">
                  PROJECT {project.number}
                </span>
                <span className="text-xs font-medium text-teal-accent bg-teal-soft px-2.5 py-1 rounded-md">
                  {project.status}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-xl border border-border bg-surface text-ink hover:border-teal-accent hover:text-teal-accent flex items-center justify-center transition-colors shrink-0"
                aria-label="Close case study"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-8 space-y-7">
              {/* Title & Overview */}
              <div>
                <p className="font-mono text-xs text-electric-accent mb-1.5">
                  {project.category}
                </p>
                <h2
                  id="case-study-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight"
                >
                  {project.name}
                </h2>
                <p className="mt-3 text-base text-ink-secondary leading-relaxed">
                  {project.overview}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs px-3 py-1.5 rounded-lg bg-pearl border border-border text-ink-secondary">
                    Role: {project.role}
                  </span>
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-ink text-canvas text-xs font-medium hover:bg-teal-accent transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View GitHub Repository</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border text-xs text-ink-muted">
                      <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Proprietary Enterprise System</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Animated Visual Cover */}
              <ProjectVisual theme={project.visualTheme} hovered={true} />

              {/* Interactive Architecture Walkthrough */}
              <div className="glass-panel rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-teal-accent font-semibold">
                      Interactive Architecture
                    </p>
                    <h3 className="font-display text-base font-bold text-ink mt-0.5">
                      {project.architectureLabel}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] px-2.5 py-1 rounded-md bg-pearl border border-border text-ink-muted">
                    Conceptual Diagram — Select a Stage
                  </span>
                </div>

                <div
                  className="flex flex-wrap items-center gap-2"
                  role="tablist"
                  aria-label="Interactive architecture stages"
                >
                  {project.architectureSteps.map((step, index) => {
                    const active = index === activeStepIdx;
                    return (
                      <div key={step.id} className="flex items-center gap-2">
                        <button
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveStepIdx(index)}
                          className={`text-left px-3 py-2 rounded-xl border transition-all ${
                            active
                              ? "bg-surface border-teal-accent shadow-subtle ring-1 ring-teal-accent/25"
                              : "bg-pearl/70 border-border hover:border-border-strong hover:bg-surface"
                          }`}
                        >
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`font-mono text-[10px] w-4 h-4 rounded-full flex items-center justify-center ${
                                active
                                  ? "bg-teal-accent text-white"
                                  : "bg-surface text-ink-muted border border-border"
                              }`}
                            >
                              {index + 1}
                            </span>
                            <span className="text-xs font-semibold text-ink">
                              {step.label}
                            </span>
                          </div>
                          <p className="font-mono text-[10px] text-ink-muted mt-0.5 pl-5">
                            {step.sublabel}
                          </p>
                        </button>
                        {index < project.architectureSteps.length - 1 && (
                          <ArrowRight
                            className="w-3.5 h-3.5 text-ink-muted shrink-0 hidden sm:block"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 p-4 rounded-xl bg-surface border border-border">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="font-display text-sm font-semibold text-ink">
                      Stage {activeStepIdx + 1}: {activeStep.label}
                    </span>
                    {activeStep.protocol && (
                      <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-md bg-teal-soft text-teal-accent">
                        {activeStep.protocol}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {activeStep.detail}
                  </p>
                </div>
                <p className="mt-3 text-[11px] text-ink-muted">
                  {project.architectureNote}
                </p>
              </div>

              {/* Problem, Approach, Challenges, Contribution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-5 rounded-2xl bg-surface border border-border">
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-teal-accent font-semibold mb-2">
                    Problem Statement
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-surface border border-border">
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-electric-accent font-semibold mb-2">
                    Engineering Approach
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {project.approach}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-surface border border-border">
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-teal-accent font-semibold mb-3">
                    Key Implementation &amp; Contribution
                  </h3>
                  <ul className="space-y-2.5 text-sm text-ink-secondary">
                    {project.whatIDeveloped.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-teal-accent shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-surface border border-border flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-wider text-electric-accent font-semibold mb-3">
                      Engineering Challenges
                    </h3>
                    <ul className="space-y-2 text-sm text-ink-secondary">
                      {project.challenges.map((challenge, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-electric-accent shrink-0"
                            aria-hidden="true"
                          />
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-border">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                      Verified Outcome
                    </p>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {project.outcome}
                    </p>
                  </div>
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-2.5">
                  Technology Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-surface border border-border font-mono text-xs text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
