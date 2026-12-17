import { Award, GraduationCap, Users } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "@/data/portfolio";

export default function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-24 border-b border-border bg-surface">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-teal-accent font-medium">05</span>
          <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            Education &amp; Certifications
          </span>
        </div>

        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Academic foundation, training &amp; mentorship.
          </h2>
          <p className="mt-3 text-base text-ink-secondary leading-relaxed">
            Grounded in physics and ongoing data science coursework at IIT Madras, complemented by
            formal software training and peer mentorship.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Academic Timeline */}
          <div className="lg:col-span-7 bg-canvas border border-border rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-8 h-8 rounded-lg bg-teal-soft text-teal-accent flex items-center justify-center">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg font-semibold text-ink">
                Academic Background
              </h3>
            </div>

            <div className="divide-y divide-border">
              {EDUCATION.map((item) => (
                <div
                  key={`${item.degree}-${item.institution}`}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-2"
                >
                  <div>
                    <h4 className="font-display text-base font-semibold text-ink">
                      {item.degree}
                    </h4>
                    <p className="text-sm text-ink-secondary mt-0.5">{item.institution}</p>
                  </div>
                  <span
                    className={`self-start font-mono text-xs px-2.5 py-1 rounded-md shrink-0 ${
                      item.highlight
                        ? "bg-teal-soft text-teal-accent font-medium"
                        : "bg-surface border border-border text-ink-muted"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Mentorship */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="bg-canvas border border-border rounded-2xl p-6">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-8 h-8 rounded-lg bg-steel-soft text-steel-accent flex items-center justify-center">
                  <Award className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-ink">
                    Professional Certifications
                  </h3>
                  <p className="text-xs text-ink-muted">{CERTIFICATIONS.issuer}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {CERTIFICATIONS.subjects.map((subject) => (
                  <span
                    key={subject}
                    className="px-2.5 py-1 rounded-md bg-surface border border-border text-xs font-medium text-ink"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-canvas border border-border rounded-2xl p-6">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-8 h-8 rounded-lg bg-teal-soft text-teal-accent flex items-center justify-center">
                  <Users className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-semibold text-ink">
                  Technical Activities &amp; Mentorship
                </h3>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {CERTIFICATIONS.activities}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
