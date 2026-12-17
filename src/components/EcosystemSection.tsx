"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink, Search } from "lucide-react";
import { ECOSYSTEM_TOOLS, type EcosystemTool } from "@/data/aiLab";
import { PROJECTS } from "@/data/portfolio";

const CATEGORIES: ("All" | EcosystemTool["category"])[] = [
  "All",
  "Backend & AI Integration",
  "Agent Frameworks",
  "Interoperability",
  "Local Models & Inference",
  "Retrieval & Vector Search",
  "Model Routing",
  "Evaluation",
  "Observability",
];

const STATUS_BADGE: Record<EcosystemTool["status"], string> = {
  USED: "bg-teal-soft text-teal-accent border-teal-accent/30",
  EXPERIMENTED: "bg-electric-soft text-electric-accent border-electric-accent/30",
  EXPLORING: "bg-pearl text-ink-muted border-border",
};

export default function EcosystemSection() {
  const [category, setCategory] = useState<"All" | EcosystemTool["category"]>("All");
  const [statusFilter, setStatusFilter] = useState<"ALL" | EcosystemTool["status"]>("ALL");
  const [search, setSearch] = useState("");
  const [selectedTool, setSelectedTool] = useState<EcosystemTool>(ECOSYSTEM_TOOLS[0]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ECOSYSTEM_TOOLS.filter((tool) => {
      if (category !== "All" && tool.category !== category) return false;
      if (statusFilter !== "ALL" && tool.status !== statusFilter) return false;
      if (
        q &&
        !tool.name.toLowerCase().includes(q) &&
        !tool.role.toLowerCase().includes(q) &&
        !tool.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [category, statusFilter, search]);

  const linkedProjects = PROJECTS.filter((p) =>
    selectedTool.relatedProjectIds?.includes(p.id)
  );

  return (
    <section id="ecosystem" className="py-20 sm:py-28 border-b border-border bg-pearl/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-teal-accent font-semibold">02</span>
          <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            AI Model &amp; Open-Source Ecosystem
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Transparent AI stack &amp; open-source exploration map.
            </h2>
            <p className="mt-3 text-base text-ink-secondary leading-relaxed">
              Every tool is labeled honestly by real-world experience—distinguishing what I have
              shipped in production (<span className="font-mono text-xs font-semibold text-teal-accent">USED</span>),
              tested in prototypes (<span className="font-mono text-xs font-semibold text-electric-accent">EXPERIMENTED</span>),
              and actively study (<span className="font-mono text-xs font-semibold text-ink-muted">EXPLORING</span>).
            </p>
          </div>

          {/* Search & Status Filter */}
          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <div className="relative">
              <Search
                className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="ecosystem-search" className="sr-only">
                Search AI ecosystem technologies
              </label>
              <input
                id="ecosystem-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tools..."
                className="pl-9 pr-3 py-2 rounded-xl bg-surface border border-border text-xs text-ink placeholder:text-ink-muted focus:border-teal-accent focus:outline-none w-full sm:w-48"
              />
            </div>

            <div className="flex gap-1 bg-surface border border-border p-1 rounded-xl">
              {(["ALL", "USED", "EXPERIMENTED", "EXPLORING"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-medium transition-colors ${
                    statusFilter === st
                      ? "bg-ink text-canvas"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div
          className="flex flex-wrap gap-2 mb-8"
          role="tablist"
          aria-label="Filter AI ecosystem by engineering role"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                  active
                    ? "bg-ink text-canvas border-ink"
                    : "bg-surface text-ink-secondary border-border hover:border-border-strong hover:text-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Cards Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {filtered.length === 0 ? (
              <div className="sm:col-span-2 p-8 rounded-2xl bg-surface border border-border text-center text-sm text-ink-muted">
                No technologies match that filter. Reset search or status to view the full map.
              </div>
            ) : (
              filtered.map((tool) => {
                const isSelected = selectedTool.name === tool.name;
                return (
                  <button
                    key={tool.name}
                    type="button"
                    onClick={() => setSelectedTool(tool)}
                    className={`text-left p-4 rounded-2xl border transition-all ${
                      isSelected
                        ? "bg-surface border-teal-accent shadow-card ring-1 ring-teal-accent/20"
                        : "glass-panel hover:border-border-strong"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <span className="font-display text-sm font-bold text-ink">
                        {tool.name}
                      </span>
                      <span
                        className={`font-mono text-[10px] px-2 py-0.5 rounded-md border shrink-0 ${STATUS_BADGE[tool.status]}`}
                      >
                        {tool.status}
                      </span>
                    </div>
                    <p className="font-mono text-[10px] text-ink-muted mb-2">
                      {tool.category}
                    </p>
                    <p className="text-xs text-ink-secondary leading-relaxed line-clamp-2">
                      {tool.role}
                    </p>
                  </button>
                );
              })
            )}
          </div>

          {/* Sticky Inspector Detail Panel */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 glass-panel rounded-2xl p-6">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                Technology Inspector
              </span>
              <span
                className={`font-mono text-[10px] px-2 py-0.5 rounded-md border ${STATUS_BADGE[selectedTool.status]}`}
              >
                {selectedTool.status}
              </span>
            </div>

            <h3 className="font-display text-xl font-bold text-ink">
              {selectedTool.name}
            </h3>
            <p className="font-mono text-xs text-electric-accent mt-1">
              {selectedTool.category}
            </p>

            <p className="mt-4 text-sm text-ink-secondary leading-relaxed">
              {selectedTool.role}
            </p>

            <div className="mt-4 p-3.5 rounded-xl bg-pearl border border-border">
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                Honest Experience Note
              </p>
              <p className="text-xs text-ink-secondary leading-relaxed">
                {selectedTool.notes}
              </p>
            </div>

            {linkedProjects.length > 0 && (
              <div className="mt-4 pt-4 border-t border-border">
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-2">
                  Demonstrated In
                </p>
                <div className="flex flex-wrap gap-2">
                  {linkedProjects.map((p) => (
                    <a
                      key={p.id}
                      href={`#project-${p.id}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-teal-accent hover:underline"
                    >
                      <span>{p.shortName}</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            <a
              href={selectedTool.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-ink text-canvas text-xs font-medium hover:bg-teal-accent transition-colors"
            >
              <span>Official Documentation</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
