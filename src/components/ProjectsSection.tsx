"use client";

import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Cpu,
  Github,
  Map as MapIcon,
  Radio,
  Route,
  School,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

const FILTER_OPTIONS: { id: string; label: string }[] = [
  { id: "all", label: "All Projects (6)" },
  { id: "fleet", label: "Fleet & Location" },
  { id: "ai", label: "AI & Backend" },
  { id: "mobile-crm", label: "Mobile & CRM" },
  { id: "edtech", label: "EdTech & Web" },
  { id: "iot", label: "IoT & Hardware" },
];

function ProjectVisualHeader({ theme }: { theme: ProjectItem["visualTheme"] }) {
  switch (theme) {
    case "fleet":
      return (
        <div className="flex items-center gap-2 text-teal-accent">
          <Route className="w-4 h-4" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-wider">
            Fleet Telemetry · Multi-Protocol Map Pipeline
          </span>
        </div>
      );
    case "ai":
      return (
        <div className="flex items-center gap-2 text-steel-accent">
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-wider">
            Conversational AI · Deterministic Tool Calling
          </span>
        </div>
      );
    case "crm":
      return (
        <div className="flex items-center gap-2 text-teal-accent">
          <Smartphone className="w-4 h-4" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-wider">
            Healthcare Field CRM · 16-Screen Mobile + Flask API
          </span>
        </div>
      );
    case "school":
      return (
        <div className="flex items-center gap-2 text-steel-accent">
          <School className="w-4 h-4" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-wider">
            Multi-Role Android Suite · Live Socket.IO Bus Map
          </span>
        </div>
      );
    case "iot":
      return (
        <div className="flex items-center gap-2 text-teal-accent">
          <Radio className="w-4 h-4" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-wider">
            Hardware Provisioning · QR · BLE · UART Serial
          </span>
        </div>
      );
    case "map":
    default:
      return (
        <div className="flex items-center gap-2 text-steel-accent">
          <MapIcon className="w-4 h-4" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-wider">
            OpenStreetMap · Geofencing &amp; Barcode Verification
          </span>
        </div>
      );
  }
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const activeStep = project.architectureSteps[activeStepIdx] || project.architectureSteps[0];

  return (
    <article
      id={`project-${project.id}`}
      className="scroll-mt-24 bg-surface border border-border rounded-2xl overflow-hidden shadow-card hover:border-border-strong transition-colors"
    >
      <div className="p-6 sm:p-8">
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-ink text-canvas">
              PROJECT {project.number}
            </span>
            <span className="text-xs font-medium text-teal-accent bg-teal-soft px-2.5 py-1 rounded-md">
              {project.category}
            </span>
          </div>
          <span className="font-mono text-[11px] text-ink-muted px-2.5 py-1 rounded-md bg-surface-muted border border-border">
            {project.status}
          </span>
        </div>

        {/* Title & Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6">
            <h3 className="font-display text-2xl sm:text-[26px] font-bold text-ink tracking-tight leading-snug">
              {project.name}
            </h3>

            <p className="mt-3 text-base text-ink-secondary leading-relaxed">
              {project.overview}
            </p>

            {/* Highlights Strip */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {project.highlights.map((item) => (
                <div
                  key={item.label}
                  className="p-3 rounded-xl bg-canvas border border-border"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-ink">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Tech Stack */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-surface-muted border border-border font-mono text-[11px] text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Row */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                aria-controls={`case-study-${project.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-ink text-canvas text-xs font-medium hover:bg-teal-accent transition-colors"
              >
                <span>{expanded ? "Hide Case Study" : "Read Case Study"}</span>
                {expanded ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border-strong bg-surface text-xs font-medium text-ink hover:border-teal-accent hover:text-teal-accent transition-colors"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>GitHub Repository</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-canvas border border-border text-xs text-ink-muted">
                  <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Proprietary Production System</span>
                </span>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Conceptual Architecture Diagram */}
          <div className="lg:col-span-6">
            <div className="rounded-xl bg-canvas border border-border p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-border">
                <ProjectVisualHeader theme={project.visualTheme} />
                <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-surface border border-border text-ink-muted">
                  Conceptual Diagram
                </span>
              </div>

              <p className="font-display text-sm font-semibold text-ink mb-3">
                {project.architectureLabel}
              </p>

              {/* Interactive Step-Through Pipeline */}
              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label={`${project.name} architecture steps`}
              >
                {project.architectureSteps.map((step, index) => {
                  const isActive = index === activeStepIdx;
                  return (
                    <div key={step.id} className="flex items-center gap-2">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveStepIdx(index)}
                        className={`text-left px-3 py-2 rounded-lg border transition-all ${
                          isActive
                            ? "bg-surface border-teal-accent shadow-subtle ring-1 ring-teal-accent/20"
                            : "bg-surface/60 border-border hover:border-border-strong hover:bg-surface"
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`font-mono text-[10px] w-4 h-4 rounded-full flex items-center justify-center ${
                              isActive
                                ? "bg-teal-accent text-white"
                                : "bg-surface-muted text-ink-muted"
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

              {/* Active Step Inspector */}
              <div className="mt-4 p-3.5 rounded-lg bg-surface border border-border">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold text-ink">
                    Step {activeStepIdx + 1}: {activeStep.label}
                  </span>
                  {activeStep.protocol && (
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-teal-soft text-teal-accent">
                      {activeStep.protocol}
                    </span>
                  )}
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  {activeStep.detail}
                </p>
              </div>

              <p className="mt-3 text-[11px] text-ink-muted leading-snug">
                {project.architectureNote}
              </p>
            </div>
          </div>
        </div>

        {/* Expandable Case Study Deep Dive */}
        {expanded && (
          <div
            id={`case-study-${project.id}`}
            className="mt-6 pt-6 border-t border-border grid grid-cols-1 md:grid-cols-12 gap-6"
          >
            <div className="md:col-span-5 p-4 rounded-xl bg-surface-muted/70 border border-border">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-teal-accent mb-2">
                Problem Being Solved
              </h4>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="md:col-span-7 p-4 rounded-xl bg-canvas border border-border">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-teal-accent mb-2">
                What I Developed
              </h4>
              <ul className="space-y-2.5 text-sm text-ink-secondary leading-relaxed">
                {project.whatIDeveloped.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-accent shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const filteredProjects =
    selectedFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterGroup === selectedFilter);

  return (
    <section id="projects" className="py-20 sm:py-24 border-b border-border bg-surface">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-teal-accent font-medium">03</span>
          <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            Featured Projects
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Systems built for real-world operations.
            </h2>
            <p className="mt-3 text-base text-ink-secondary leading-relaxed">
              Six representative projects across enterprise GPS fleet management, AI tool-calling
              backends, healthcare CRM, school transport, BLE/UART hardware utilities, and open
              mapping intelligence. Click any step in an architecture diagram or expand a case study
              for details.
            </p>
          </div>
        </div>

        {/* Filter Controls */}
        <div
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = selectedFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedFilter(option.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors border ${
                  active
                    ? "bg-ink text-canvas border-ink"
                    : "bg-canvas text-ink-secondary border-border hover:border-border-strong hover:text-ink"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Project Cards Stack */}
        <div className="space-y-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
