"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { PROJECTS, SKILL_CATEGORIES } from "@/data/portfolio";

const TechSphere3D = dynamic(() => import("./TechSphere3D"), {
  ssr: false,
  loading: () => (
    <div className="h-[340px] sm:h-[400px] w-full glass-panel rounded-2xl flex items-center justify-center">
      <span className="font-mono text-xs text-ink-muted">
        Initializing 3D Technology Constellation…
      </span>
    </div>
  ),
});

export default function ExpertiseSection() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");
  const prefersReducedMotion = useReducedMotion();

  const visibleCategories =
    activeCategoryId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategoryId);

  return (
    <section id="expertise" className="py-20 sm:py-28 border-b border-border bg-pearl/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-teal-accent font-semibold">06</span>
          <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            Interactive Technical Universe
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight leading-tight">
              Ten connected domains built through real production work.
            </h2>
            <p className="mt-4 text-base text-ink-secondary leading-relaxed">
              Rotate the 3D technology constellation or filter by domain to explore the
              languages, mobile SDKs, backend services, real-time protocols, hardware
              interfaces, and AI tooling I work with across projects.
            </p>
            <p className="mt-3 text-xs font-mono text-ink-muted">
              Every listed technology reflects hands-on application—no arbitrary proficiency
              bars or inflated claims.
            </p>

            {/* Domain Filter Pills */}
            <div
              className="mt-6 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter technologies by engineering domain"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategoryId === "all"}
                onClick={() => setActiveCategoryId("all")}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all border ${
                  activeCategoryId === "all"
                    ? "bg-ink text-canvas border-ink shadow-subtle"
                    : "bg-surface text-ink-secondary border-border hover:border-border-strong hover:text-ink"
                }`}
              >
                All Domains ({SKILL_CATEGORIES.length})
              </button>

              {SKILL_CATEGORIES.map((category) => {
                const active = activeCategoryId === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategoryId(category.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium transition-all border ${
                      active
                        ? "bg-teal-accent text-white border-teal-accent shadow-subtle"
                        : "bg-surface text-ink-secondary border-border hover:border-border-strong hover:text-ink"
                    }`}
                  >
                    <span className="font-mono opacity-65 mr-1">{category.code}.</span>
                    {category.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D Interactive Sphere */}
          <div className="lg:col-span-6">
            <TechSphere3D
              activeCategoryId={activeCategoryId}
              onSelectCategory={(id) =>
                setActiveCategoryId((prev) => (prev === id ? "all" : id))
              }
            />
          </div>
        </div>

        {/* Frosted Glass Technology Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategoryId}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className={`grid gap-5 ${
              visibleCategories.length === 1
                ? "grid-cols-1 max-w-3xl"
                : "grid-cols-1 md:grid-cols-2"
            }`}
          >
            {visibleCategories.map((category) => {
              const linkedProjects = PROJECTS.filter((p) =>
                category.relatedProjectIds.includes(p.id)
              );
              return (
                <div
                  key={category.id}
                  className="glass-panel rounded-2xl p-6 hover:border-border-strong transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-pearl border border-border font-mono text-xs font-semibold text-teal-accent flex items-center justify-center shrink-0">
                          {category.code}
                        </span>
                        <h3 className="font-display text-lg font-semibold text-ink">
                          {category.title}
                        </h3>
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] px-2 py-0.5 rounded-md bg-pearl text-ink-muted border border-border shrink-0">
                        <Layers className="w-3 h-3" aria-hidden="true" />
                        {category.skills.length}
                      </span>
                    </div>

                    <p className="text-sm text-ink-secondary leading-relaxed mb-5">
                      {category.summary}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-lg bg-surface border border-border text-xs font-medium text-ink shadow-subtle"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {linkedProjects.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-border/80 flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mr-1">
                        Applied in:
                      </span>
                      {linkedProjects.slice(0, 3).map((project) => (
                        <a
                          key={project.id}
                          href={`#project-${project.id}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-teal-accent hover:text-teal-hover hover:underline"
                        >
                          <span>{project.shortName}</span>
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
