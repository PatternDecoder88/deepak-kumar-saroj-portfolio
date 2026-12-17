"use client";

import { EXPERIENCE } from "@/data/portfolio";

export default function TrackRecordSection() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 bg-[#080809] border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: BUILT FAST. SHIPPED REAL. + Hero Stat */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF4D29] mb-2">
              TRACK RECORD
            </p>
            <h2 className="font-condensed text-5xl sm:text-6xl leading-[0.94] uppercase tracking-tight text-white">
              BUILT FAST.
              <br />
              <span className="text-[#FF4D29]">SHIPPED REAL.</span>
            </h2>

            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="font-condensed text-7xl sm:text-8xl text-[#FF4D29] leading-none">
                06.
              </p>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-xs">
                Production &amp; open-source systems shipped across Android, Python backends, IoT
                hardware, and Applied AI.
              </p>
            </div>
          </div>

          {/* Right Column: Clean Editorial Experience Timeline Rows */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
            {EXPERIENCE.map((exp) => (
              <div key={exp.id} className="py-6 first:pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {exp.role}
                    </h3>
                    <p className="font-mono text-xs text-slate-400 mt-0.5">
                      {exp.company}
                      {exp.location ? ` · ${exp.location}` : ""}
                    </p>
                  </div>
                  <span className="font-condensed text-xl tracking-wide text-[#FF4D29] uppercase">
                    {exp.period}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  {exp.initiatives.map((init) => (
                    <div
                      key={init.title}
                      className="p-3.5 rounded-lg bg-[#101013] border border-white/10"
                    >
                      <p className="text-xs font-semibold text-white mb-1">{init.title}</p>
                      <p className="text-xs text-slate-400 leading-relaxed">{init.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
