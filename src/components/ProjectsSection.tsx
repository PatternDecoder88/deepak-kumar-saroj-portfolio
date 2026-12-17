"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import ProjectCaseStudyModal from "@/components/ProjectCaseStudyModal";

const FILTERS = [
  { id: "all", label: "All (06)" },
  { id: "ai", label: "Applied AI" },
  { id: "fleet", label: "Fleet & GPS" },
  { id: "mobile-crm", label: "Healthcare CRM" },
  { id: "edtech", label: "EdTech" },
  { id: "iot", label: "IoT & Hardware" },
];

const ACCENT_CYCLE = [
  "text-indigo-700 bg-indigo-50 border-indigo-200/80",
  "text-teal-700 bg-teal-50 border-teal-200/80",
  "text-orange-700 bg-orange-50 border-orange-200/80",
  "text-blue-700 bg-blue-50 border-blue-200/80",
  "text-violet-700 bg-violet-50 border-violet-200/80",
  "text-emerald-700 bg-emerald-50 border-emerald-200/80",
];

export default function ProjectsSection() {
  const [filter, setFilter] = useState("all");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const visibleProjects =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === filter);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 bg-[#FAF9F6] border-b border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-indigo-700 font-semibold mb-2">
              01 · Selected Work
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.06]">
              Work that{" "}
              <span className="bg-gradient-to-r from-indigo-700 to-teal-600 bg-clip-text text-transparent">
                ships.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Production platforms engineered at SIWI and ATM Infotech alongside open-source Android
              and React Native repositories. Open any project for its interactive architecture
              walkthrough and technical breakdown.
            </p>
          </div>
        </div>

        {/* Smooth Animated Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                  active
                    ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-700"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* 2-Column Luminous White Cards with Silky Spring Transitions */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const badgeStyle = ACCENT_CYCLE[idx % ACCENT_CYCLE.length];
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 hover:shadow-elevated shadow-card transition-all p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span
                        className={`font-mono text-xs font-bold px-2.5 py-1 rounded-lg border ${badgeStyle}`}
                      >
                        PROJECT {project.number}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200 text-slate-600">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950 group-hover:text-indigo-700 transition-colors leading-snug">
                      {project.name}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {project.overview}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {project.whatIDeveloped.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0 mt-1.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md bg-slate-50 border border-slate-200/80 font-mono text-[11px] text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 transition-colors"
                      >
                        <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Architecture &amp; Case Study</span>
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-teal-700 transition-colors"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectCaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
