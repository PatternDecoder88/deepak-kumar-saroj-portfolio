import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-24 border-b border-border bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-teal-accent font-medium">04</span>
          <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            Professional Experience
          </span>
        </div>

        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Work history &amp; production responsibilities.
          </h2>
          <p className="mt-3 text-base text-ink-secondary leading-relaxed">
            Delivering mobile, backend, POS, and hardware-connected software in active production
            environments.
          </p>
        </div>

        <div className="relative space-y-8 before:hidden md:before:block before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-border-strong">
          {EXPERIENCE.map((item) => (
            <div key={item.id} className="relative md:pl-12">
              {/* Timeline marker */}
              <div
                className={`hidden md:flex absolute left-0 top-6 w-8 h-8 rounded-full border items-center justify-center ${
                  item.current
                    ? "bg-teal-accent border-teal-accent text-white shadow-subtle"
                    : "bg-surface border-border-strong text-ink-secondary"
                }`}
                aria-hidden="true"
              >
                <Briefcase className="w-3.5 h-3.5" />
              </div>

              <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 shadow-subtle">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-border">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                        {item.company}
                      </h3>
                      {item.current && (
                        <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-teal-soft text-teal-accent font-medium">
                          Current Role
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-base font-medium text-steel-accent">
                      {item.role}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs text-ink-muted font-mono shrink-0">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-teal-accent" aria-hidden="true" />
                      {item.period}
                    </span>
                    {item.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
                        {item.location}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {item.initiatives.map((initiative) => (
                    <div
                      key={initiative.title}
                      className="p-4 rounded-xl bg-canvas border border-border flex flex-col justify-between"
                    >
                      <div>
                        <h4 className="font-display text-sm font-semibold text-ink">
                          {initiative.title}
                        </h4>
                        <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                          {initiative.description}
                        </p>
                      </div>
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {initiative.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-surface border border-border font-mono text-[10px] text-ink-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
