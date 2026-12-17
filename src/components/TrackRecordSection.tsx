"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EXPERIENCE } from "@/data/portfolio";

export default function TrackRecordSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 bg-[#F3F5FA] border-b border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Summary Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-teal-700 font-semibold mb-2">
              02 · Track Record
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.06]">
              Built fast.
              <br />
              <span className="bg-gradient-to-r from-teal-600 to-indigo-700 bg-clip-text text-transparent">
                Shipped real.
              </span>
            </h2>

            <div className="mt-7 p-5 rounded-2xl bg-white border border-slate-200/90 shadow-card">
              <p className="font-display text-5xl font-extrabold bg-gradient-to-r from-indigo-700 to-orange-600 bg-clip-text text-transparent leading-none">
                06.
              </p>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                Production and open-source systems shipped across Android, Python backends, IoT
                hardware, and Applied AI.
              </p>
            </div>
          </div>

          {/* Right Experience Cards */}
          <div className="lg:col-span-8 space-y-6">
            {EXPERIENCE.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl bg-white border border-slate-200/90 shadow-card p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-slate-100">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-950">
                      {exp.role}
                    </h3>
                    <p className="font-mono text-xs text-slate-500 mt-0.5">
                      {exp.company}
                      {exp.location ? ` · ${exp.location}` : ""}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80">
                    {exp.period}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {exp.initiatives.map((init) => (
                    <div
                      key={init.title}
                      className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 hover:border-teal-300 transition-colors"
                    >
                      <p className="text-xs font-bold text-slate-900 mb-1.5">{init.title}</p>
                      <p className="text-xs text-slate-600 leading-relaxed">{init.description}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
