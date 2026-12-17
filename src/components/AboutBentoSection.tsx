"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Cpu, ShieldCheck, Terminal } from "lucide-react";
import { ABOUT_NARRATIVE, CERTIFICATIONS, EDUCATION } from "@/data/portfolio";

const SKILL_ROWS = [
  { label: "Languages", value: "Java, Python, TypeScript, JavaScript, C, C++, SQL" },
  { label: "Mobile", value: "Android SDK, Java/XML, React Native (Expo), Zustand" },
  { label: "Backend", value: "FastAPI, Flask, Node.js, REST APIs, JWT, C# API Integration" },
  { label: "IoT & Real-Time", value: "MQTT, TCP/IP, Socket.IO, BLE, UART Serial, GPS Trackers" },
  { label: "AI & Agents", value: "LLM Tool Calling, Vector RAG, MCP JSON-RPC 2.0, Eval Suites" },
  { label: "Databases & Maps", value: "MongoDB, MySQL, SQLite, OSMDroid, React Leaflet, ORS" },
];

const WORK_PRINCIPLES = [
  {
    icon: Terminal,
    well: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
    title: "Test what can silently break",
    detail: "Verify tool schemas, refusal paths, and packet parsers with reproducible eval suites.",
  },
  {
    icon: ShieldCheck,
    well: "bg-teal-50 text-teal-700 border-teal-200/80",
    title: "Ground every AI output",
    detail: "Route operational questions through read-only backend tools and citations—never guesswork.",
  },
  {
    icon: Cpu,
    well: "bg-orange-50 text-orange-700 border-orange-200/80",
    title: "Ship for field conditions",
    detail: "Engineer Android, BLE, and telemetry pipelines that stay reliable under real-world ops.",
  },
];

export default function AboutBentoSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#FAF9F6] border-b border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-indigo-700 font-semibold mb-2">
          06 · About, Education &amp; Craft
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.06]">
          Not just code.{" "}
          <span className="bg-gradient-to-r from-indigo-700 via-teal-600 to-orange-600 bg-clip-text text-transparent">
            Systems that ship.
          </span>
        </h2>

        {/* 2-Column Editorial Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-7 pb-10 border-b border-slate-200/90">
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {ABOUT_NARRATIVE[0]}
          </p>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {ABOUT_NARRATIVE[1]}
          </p>
        </div>

        {/* 3-Column Bento Grid */}
        <div id="education" className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-10">
          {/* Col 1: Education & Skills Table */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 font-semibold mb-3">
                Education
              </p>
              <div className="space-y-3">
                {EDUCATION.slice(0, 3).map((edu) => (
                  <div
                    key={edu.degree}
                    className="p-4 rounded-xl bg-white border border-slate-200/90 shadow-subtle"
                  >
                    <p className="text-sm font-bold text-slate-950">{edu.degree}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{edu.institution}</p>
                    <p className="font-mono text-[10px] font-semibold text-indigo-700 uppercase mt-1.5">
                      {edu.status}
                    </p>
                  </div>
                ))}
              </div>
              <p className="font-mono text-[10px] text-slate-500 mt-2.5">
                Also completed HSC (71.0%, 2019) &amp; SSC (83.0%, 2016) · Certified by{" "}
                {CERTIFICATIONS.issuer}.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/90 shadow-subtle divide-y divide-slate-100 px-4">
              {SKILL_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="py-3 grid grid-cols-12 gap-2 items-baseline text-xs"
                >
                  <span className="col-span-4 font-mono text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                    {row.label}
                  </span>
                  <span className="col-span-8 text-slate-800">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Col 2: Engineering Principles */}
          <div className="lg:col-span-3 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 font-semibold">
              How I Engineer
            </p>
            {WORK_PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-subtle"
                >
                  <div
                    className={`w-8 h-8 rounded-xl border flex items-center justify-center mb-2.5 ${item.well}`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-950">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1">{item.detail}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Col 3: Rich Gradient Studio Pull-Quote Card */}
          <div className="lg:col-span-4">
            <div className="h-full rounded-2xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-teal-600 text-white p-7 sm:p-8 flex flex-col justify-between min-h-[260px] shadow-elevated">
              <p className="font-display text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight">
                &ldquo;Ship the system, then verify every tool call and telemetry packet so it
                can&apos;t silently break.&rdquo;
              </p>
              <div className="mt-8 pt-4 border-t border-white/20 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-indigo-100">
                <span>— Deepak Kumar Saroj</span>
                <span className="text-teal-200">SIWI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
