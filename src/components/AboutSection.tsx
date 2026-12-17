import { ArrowRight, Globe, MapPin } from "lucide-react";
import { ABOUT_NARRATIVE, CAREER_MILESTONES, PROFILE } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 border-b border-border bg-surface">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-teal-accent font-semibold">06</span>
          <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            About Me
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Editorial Story */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight leading-tight">
              From native Android field apps to connected backend, IoT, and AI systems.
            </h2>

            <div className="mt-6 space-y-4 text-base text-ink-secondary leading-relaxed">
              {ABOUT_NARRATIVE.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-border flex flex-wrap gap-6 text-sm text-ink-secondary">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-teal-accent" aria-hidden="true" />
                Based in {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-2">
                <Globe className="w-4 h-4 text-teal-accent" aria-hidden="true" />
                {PROFILE.languages.map((l) => `${l.name} (${l.level})`).join(" · ")}
              </span>
            </div>
          </div>

          {/* Connected Career Journey Visual */}
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              Engineering Progression
            </p>
            {CAREER_MILESTONES.map((step, idx) => (
              <div
                key={step.company}
                className="relative glass-panel rounded-2xl p-5 hover:border-border-strong transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-pearl border border-border text-ink-secondary">
                    {step.period}
                  </span>
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded-md ${
                      idx === 1
                        ? "bg-teal-soft text-teal-accent font-semibold"
                        : "bg-electric-soft text-electric-accent"
                    }`}
                  >
                    {step.location}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-ink">
                  {step.company}
                </h3>
                <p className="text-xs font-medium text-electric-accent mt-0.5">
                  {step.role}
                </p>
                <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
                  {step.focus}
                </p>
                {idx === 0 && (
                  <div className="mt-3 pt-2.5 border-t border-border/70 flex items-center gap-1.5 font-mono text-[10px] text-teal-accent">
                    <span>Expanded into Backend, IoT &amp; Applied AI</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
