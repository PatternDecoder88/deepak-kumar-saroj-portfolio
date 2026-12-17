"use client";

import { useState } from "react";
import { ArrowUpRight, Layers } from "lucide-react";
import { PROJECTS, SKILL_CATEGORIES } from "@/data/portfolio";

export default function ExpertiseSection() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");

  const visibleCategories =
    activeCategoryId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategoryId);

  return (
    <section id="expertise" className="py-20 sm:py-24 border-b border-border bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-teal-accent font-medium">02</span>
          <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            Technical Expertise
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              A practical stack spanning mobile, backend, hardware, and AI.
            </h2>
            <p className="mt-3 text-base text-ink-secondary leading-relaxed">
              Explore tools and technologies organized by engineering domain. Every listed skill
              reflects hands-on use across production systems, field utilities, or open repositories.
            </p>
          </div>
          <div className="font-mono text-xs text-ink-muted shrink-0">
            {SKILL_CATEGORIES.length} Domains · Verified from Resume
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          className="flex flex-wrap gap-2 mb-8"
          role="tablist"
          aria-label="Filter technical expertise by domain"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategoryId === "all"}
            onClick={() => setActiveCategoryId("all")}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors border ${
              activeCategoryId === "all"
                ? "bg-ink text-canvas border-ink"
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
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors border ${
                  active
                    ? "bg-teal-accent text-white border-teal-accent"
                    : "bg-surface text-ink-secondary border-border hover:border-border-strong hover:text-ink"
                }`}
              >
                {category.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Category Cards Grid */}
        <div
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
                className="bg-surface border border-border rounded-2xl p-6 shadow-subtle hover:shadow-card hover:border-border-strong transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {category.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] px-2 py-0.5 rounded bg-surface-muted text-ink-muted border border-border shrink-0">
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
                        className="px-2.5 py-1 rounded-md bg-canvas border border-border text-xs font-medium text-ink"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {linkedProjects.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-border/80 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mr-1">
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
        </div>
      </div>
    </section>
  );
}
