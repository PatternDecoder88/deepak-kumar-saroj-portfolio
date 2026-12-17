import { Globe, Layers, MapPin, Wrench } from "lucide-react";
import { ABOUT_NARRATIVE, ENGINEERING_PRINCIPLES, PROFILE } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-border bg-surface">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-teal-accent font-medium">01</span>
          <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            About Me
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Editorial narrative */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight leading-tight">
              From native Android field apps to connected backend, IoT, and AI systems.
            </h2>

            <div className="mt-6 space-y-4 text-base text-ink-secondary leading-relaxed">
              {ABOUT_NARRATIVE.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-border flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2 text-ink-secondary">
                <MapPin className="w-4 h-4 text-teal-accent" aria-hidden="true" />
                <span>Based in {PROFILE.location}</span>
              </div>
              <div className="flex items-center gap-2 text-ink-secondary">
                <Globe className="w-4 h-4 text-teal-accent" aria-hidden="true" />
                <span>
                  Languages: {PROFILE.languages.map((l) => `${l.name} (${l.level})`).join(", ")}
                </span>
              </div>
            </div>
          </div>

          {/* Engineering Principles */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {ENGINEERING_PRINCIPLES.map((item, idx) => {
              const Icon = idx % 2 === 0 ? Layers : Wrench;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-xl bg-canvas border border-border hover:border-border-strong transition-colors"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="w-7 h-7 rounded-md bg-teal-soft text-teal-accent flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-sm font-semibold text-ink">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
