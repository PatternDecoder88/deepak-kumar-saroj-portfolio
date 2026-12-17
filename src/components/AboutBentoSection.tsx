"use client";

import { Cpu, ShieldCheck, Terminal } from "lucide-react";
import { ABOUT_NARRATIVE, CERTIFICATIONS, EDUCATION } from "@/data/portfolio";

const SKILL_ROWS = [
  { label: "LANGUAGES", value: "Java, Python, TypeScript, JavaScript, C, C++, SQL" },
  { label: "MOBILE", value: "Android SDK, Java/XML, React Native (Expo), Zustand" },
  { label: "BACKEND", value: "FastAPI, Flask, Node.js, REST APIs, JWT, C# API Integration" },
  { label: "IOT & REAL-TIME", value: "MQTT, TCP/IP, Socket.IO, BLE, UART Serial, GPS Trackers" },
  { label: "AI & AGENTS", value: "LLM Tool Calling, Vector RAG, MCP JSON-RPC 2.0, Eval Suites" },
  { label: "DATABASES & MAPS", value: "MongoDB, MySQL, SQLite, OSMDroid, React Leaflet, ORS" },
];

const WORK_PRINCIPLES = [
  {
    icon: Terminal,
    title: "Test what can silently break",
    detail: "Verify tool schemas, refusal paths, and packet parsers with reproducible eval suites.",
  },
  {
    icon: ShieldCheck,
    title: "Ground every AI output",
    detail: "Route operational questions through read-only backend tools and citations—never guesswork.",
  },
  {
    icon: Cpu,
    title: "Ship for field conditions",
    detail: "Engineer Android, BLE, and telemetry pipelines that stay reliable under real-world ops.",
  },
];

export default function AboutBentoSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#080809] border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header: NOT JUST CODE. CODE THAT SHIPS. (Video 0:28–0:30) */}
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF4D29] mb-2">
          ABOUT &amp; ENGINEERING PHILOSOPHY
        </p>
        <h2 className="font-condensed text-5xl sm:text-6xl lg:text-7xl leading-[0.94] uppercase tracking-tight text-white">
          NOT JUST CODE.
          <br />
          <span className="text-[#FF4D29]">CODE THAT SHIPS.</span>
        </h2>

        {/* 2-Column Editorial Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pb-12 border-b border-white/10">
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {ABOUT_NARRATIVE[0]}
          </p>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {ABOUT_NARRATIVE[1]}
          </p>
        </div>

        {/* 3-Column Bento Grid matching Video 0:31–0:35 */}
        <div id="education" className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-10">
          {/* Col 1: Education & Skills Table */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-3">
                EDUCATION
              </p>
              <div className="space-y-3">
                {EDUCATION.slice(0, 3).map((edu) => (
                  <div
                    key={edu.degree}
                    className="p-3.5 rounded-lg bg-[#101013] border border-white/10"
                  >
                    <p className="text-sm font-semibold text-white">{edu.degree}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{edu.institution}</p>
                    <p className="font-mono text-[10px] text-[#FF4D29] uppercase mt-1">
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

            <div className="divide-y divide-white/10 border-t border-white/10 pt-2">
              {SKILL_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="py-2.5 grid grid-cols-12 gap-2 items-baseline text-xs"
                >
                  <span className="col-span-4 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    {row.label}
                  </span>
                  <span className="col-span-8 text-slate-200">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Col 2: How I Work Principles */}
          <div className="lg:col-span-3 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
              HOW I ENGINEER
            </p>
            {WORK_PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-4 rounded-xl bg-[#101013] border border-white/10"
                >
                  <div className="w-7 h-7 rounded-lg bg-[#FF4D29]/15 border border-[#FF4D29]/30 flex items-center justify-center text-[#FF4D29] mb-2.5">
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">{item.detail}</p>
                </div>
              );
            })}
          </div>

          {/* Col 3: Signature Solid Vermilion Pull-Quote Card (Video 0:33) */}
          <div className="lg:col-span-4">
            <div className="h-full rounded-xl bg-[#FF4D29] text-black p-7 sm:p-8 flex flex-col justify-between min-h-[260px]">
              <p className="font-condensed text-3xl sm:text-4xl leading-[1.02] uppercase tracking-tight">
                &ldquo;SHIP THE SYSTEM, THEN VERIFY EVERY TOOL CALL AND PACKET SO IT CAN&apos;T
                SILENTLY BREAK.&rdquo;
              </p>
              <p className="font-mono text-xs font-bold uppercase tracking-widest mt-8">
                — DEEPAK KUMAR SAROJ
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
