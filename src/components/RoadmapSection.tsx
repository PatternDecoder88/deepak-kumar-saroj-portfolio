import { ArrowRight, Compass } from "lucide-react";
import { ROADMAP_ITEMS } from "@/data/aiLab";

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="py-20 sm:py-28 border-b border-border bg-pearl/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-teal-accent font-semibold">04</span>
          <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            AI Engineering Roadmap
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Currently Exploring / Building
            </h2>
            <p className="mt-3 text-base text-ink-secondary leading-relaxed">
              Active technical explorations and planned prototypes extending my applied AI,
              retrieval, MCP, and evaluation work—clearly labeled as upcoming experiments rather
              than completed production systems.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted shrink-0">
            <Compass className="w-4 h-4 text-teal-accent" aria-hidden="true" />
            Planned &amp; Exploring · No Fake Progress Bars
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ROADMAP_ITEMS.map((item) => (
            <div
              key={item.code}
              className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover:border-border-strong transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="w-7 h-7 rounded-lg bg-surface border border-border font-mono text-xs font-semibold text-teal-accent flex items-center justify-center">
                    {item.code}
                  </span>
                  <span
                    className={`font-mono text-[10px] px-2.5 py-0.5 rounded-md border ${
                      item.status === "Prototype Planned"
                        ? "bg-electric-soft text-electric-accent border-electric-accent/30"
                        : "bg-pearl text-ink-muted border-border"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-ink leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
                  {item.challenge}
                </p>

                {/* Intended Architecture Strip */}
                <div className="mt-4 p-3 rounded-xl bg-surface/90 border border-border">
                  <p className="font-mono text-[9.5px] uppercase tracking-wider text-ink-muted mb-2">
                    Intended Architecture
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {item.architecture.map((stage, idx) => (
                      <span
                        key={stage}
                        className="inline-flex items-center gap-1 font-mono text-[10px] text-ink-secondary"
                      >
                        <span className="px-1.5 py-0.5 rounded bg-pearl border border-border">
                          {stage}
                        </span>
                        {idx < item.architecture.length - 1 && (
                          <ArrowRight
                            className="w-2.5 h-2.5 text-ink-muted"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-border/80 flex flex-wrap gap-1.5">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md bg-surface border border-border font-mono text-[10px] text-ink-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
