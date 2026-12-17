"use client";

import { useState } from "react";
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

export default function ProjectsSection() {
  const [filter, setFilter] = useState("all");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === filter);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 bg-[#080809] border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Top Editorial Row matching video 0:10 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF4D29] mb-2">
              SELECTED WORK
            </p>
            <h2 className="font-condensed text-5xl sm:text-6xl lg:text-7xl leading-[0.94] uppercase tracking-tight text-white">
              WORK THAT
              <br />
              <span className="text-[#FF4D29]">SHIPS.</span>
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Production systems at SIWI and ATM Infotech, plus open-source Android and React
              Native platforms. Every project below is backed by real architecture, code, and
              verifiable operational workflows.
            </p>

            <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
              <div>
                <p className="font-condensed text-3xl text-white">06.</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Projects
                </p>
              </div>
              <div>
                <p className="font-condensed text-3xl text-[#FF4D29]">03.</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Live AI APIs
                </p>
              </div>
              <div>
                <p className="font-condensed text-3xl text-white">10.</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Tech Domains
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-3.5 py-1.5 rounded-md font-mono text-xs uppercase tracking-wider border transition-colors ${
                filter === f.id
                  ? "bg-[#FF4D29] text-white border-[#FF4D29]"
                  : "bg-[#101013] text-slate-400 border-white/10 hover:border-white/25 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* 2-Column Obsidian Editorial Cards (Exact video 0:13–0:19 structure) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group rounded-xl bg-[#101013] border border-white/10 hover:border-[#FF4D29]/60 transition-all p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className="font-condensed text-4xl sm:text-5xl text-[#FF4D29] leading-none">
                    {project.number}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-slate-300 text-right">
                    {project.status}
                  </span>
                </div>

                <h3 className="font-condensed text-2xl sm:text-3xl tracking-wide text-white uppercase leading-tight group-hover:text-[#FF4D29] transition-colors">
                  {project.name}
                </h3>

                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {project.overview}
                </p>

                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {project.whatIDeveloped.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-400 leading-relaxed"
                    >
                      <span className="text-[#FF4D29] font-mono shrink-0 mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-col gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-black/50 border border-white/10 font-mono text-[10px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-white hover:text-[#FF4D29] transition-colors"
                  >
                    <Layers className="w-3.5 h-3.5 text-[#FF4D29]" aria-hidden="true" />
                    <span>Architecture &amp; Case Study</span>
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-slate-400 hover:text-[#FF4D29] transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectCaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
