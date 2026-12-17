"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Cpu, Github } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import ProjectCaseStudyModal from "./ProjectCaseStudyModal";
import ProjectVisual from "./ProjectVisuals";

const FILTER_OPTIONS: { id: string; label: string }[] = [
  { id: "all", label: "All Projects (6)" },
  { id: "fleet", label: "Fleet & Location" },
  { id: "ai", label: "Applied AI" },
  { id: "mobile-crm", label: "Mobile & CRM" },
  { id: "edtech", label: "EdTech & Web" },
  { id: "iot", label: "IoT & Hardware" },
];

function ProjectShowcaseCard({
  project,
  onOpenCaseStudy,
}: {
  project: ProjectItem;
  onOpenCaseStudy: (project: ProjectItem) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      id={`project-${project.id}`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="scroll-mt-24 group glass-panel rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-elevated hover:border-border-strong"
    >
      <div>
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-md bg-ink text-canvas">
              {project.number}
            </span>
            <span className="text-[11px] font-medium text-teal-accent bg-teal-soft px-2.5 py-1 rounded-md">
              {project.status}
            </span>
          </div>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-secondary hover:text-teal-accent transition-colors"
              aria-label={`View ${project.name} on GitHub`}
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted">
              <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Enterprise</span>
            </span>
          )}
        </div>

        {/* Animated Visual Cover (Click/Tap opens Case Study) */}
        <button
          type="button"
          onClick={() => onOpenCaseStudy(project)}
          className="block w-full text-left focus-visible:rounded-xl"
          aria-label={`Open full case study for ${project.name}`}
        >
          <ProjectVisual theme={project.visualTheme} hovered={hovered} />
        </button>

        {/* Title & Overview */}
        <div className="mt-5">
          <p className="font-mono text-[11px] text-electric-accent">
            {project.category}
          </p>
          <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-ink tracking-tight leading-snug group-hover:text-teal-accent transition-colors">
            {project.name}
          </h3>
          <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
            {project.overview}
          </p>
        </div>

        {/* Highlights Strip */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {project.highlights.map((item) => (
            <div
              key={item.label}
              className="p-2.5 rounded-xl bg-pearl/80 border border-border/80"
            >
              <p className="font-mono text-[9.5px] uppercase tracking-wider text-ink-muted truncate">
                {item.label}
              </p>
              <p className="mt-0.5 text-[11px] font-semibold text-ink truncate">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Tech Chips */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md bg-surface border border-border font-mono text-[10.5px] text-ink-secondary"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 6 && (
            <span className="px-2 py-0.5 rounded-md bg-pearl border border-border font-mono text-[10.5px] text-ink-muted">
              +{project.technologies.length - 6}
            </span>
          )}
        </div>
      </div>

      {/* Footer CTA Row */}
      <div className="mt-6 pt-4 border-t border-border/80 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onOpenCaseStudy(project)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-ink text-canvas text-xs font-medium hover:bg-teal-accent transition-colors"
        >
          <span>Open Case Study</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <span className="font-mono text-[10px] text-ink-muted">
          {project.architectureSteps.length} Architecture Stages
        </span>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterGroup === selectedFilter);

  return (
    <section id="projects" className="py-20 sm:py-28 border-b border-border bg-surface">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-teal-accent font-semibold">03</span>
          <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            Featured Projects
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Interactive architecture &amp; production case studies.
            </h2>
            <p className="mt-3 text-base text-ink-secondary leading-relaxed">
              Hover any card on desktop (or tap on mobile) to animate its conceptual architecture
              preview, then open the full case study for interactive stage-by-stage walkthroughs.
            </p>
          </div>
          <span className="font-mono text-xs text-ink-muted shrink-0">
            6 Verified Projects · Conceptual Visuals Labeled
          </span>
        </div>

        {/* Filter Bar */}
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
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all border ${
                  active
                    ? "bg-ink text-canvas border-ink shadow-subtle"
                    : "bg-pearl/70 text-ink-secondary border-border hover:border-border-strong hover:text-ink"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* 2-Column Studio Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
          {filteredProjects.map((project) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              onOpenCaseStudy={setActiveModalProject}
            />
          ))}
        </div>
      </div>

      {/* Immersive Case Study Modal */}
      <ProjectCaseStudyModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
