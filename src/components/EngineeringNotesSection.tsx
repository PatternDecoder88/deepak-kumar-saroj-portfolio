"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertTriangle, BookOpen, Code2, Scale, ShieldAlert } from "lucide-react";
import {
  ENGINEERING_NOTES,
  type EngineeringNote,
  type NoteCategory,
} from "@/data/engineeringNotes";

const CATEGORIES: Array<"All" | NoteCategory> = [
  "All",
  "IoT & Telemetry",
  "Backend & AI",
  "Mobile & Hardware",
  "Geospatial",
  "Architecture",
];

const STATUS_STYLE: Record<EngineeringNote["status"], string> = {
  IMPLEMENTED: "bg-teal-50 text-teal-800 border-teal-200",
  EXPERIMENTED: "bg-indigo-50 text-indigo-800 border-indigo-200",
  CONCEPTUAL: "bg-amber-50 text-amber-800 border-amber-200",
};

export default function EngineeringNotesSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | NoteCategory>("All");
  const [activeNoteId, setActiveNoteId] = useState<string>(ENGINEERING_NOTES[0].id);
  const prefersReducedMotion = useReducedMotion();

  const filteredNotes =
    selectedCategory === "All"
      ? ENGINEERING_NOTES
      : ENGINEERING_NOTES.filter((n) => n.category === selectedCategory);

  const activeNote =
    filteredNotes.find((n) => n.id === activeNoteId) ?? filteredNotes[0] ?? ENGINEERING_NOTES[0];

  const handleCategoryClick = (category: "All" | NoteCategory) => {
    setSelectedCategory(category);
    const nextList =
      category === "All"
        ? ENGINEERING_NOTES
        : ENGINEERING_NOTES.filter((n) => n.category === category);
    if (nextList.length > 0 && !nextList.some((n) => n.id === activeNoteId)) {
      setActiveNoteId(nextList[0].id);
    }
  };

  return (
    <section
      id="notes"
      className="py-20 sm:py-28 bg-[#FAF9F6] border-b border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-indigo-700 font-semibold mb-2">
              05 · Engineering Notes
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.06]">
              Trade-offs, patterns &amp;{" "}
              <span className="bg-gradient-to-r from-indigo-700 to-teal-600 bg-clip-text text-transparent">
                field notes.
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
              Eight concise technical notes covering telemetry ingestion, tool-calling APIs,
              Android BLE, geofencing, retrieval, and mobile architecture—with explicit trade-offs,
              limitations, and security boundaries.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200/90 text-xs font-mono text-slate-600 self-start lg:self-auto shadow-subtle">
            <BookOpen className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
            <span>{ENGINEERING_NOTES.length} Notes · Reference Patterns</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-8"
          role="tablist"
          aria-label="Filter engineering notes by topic"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryClick(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                  active
                    ? "bg-slate-900 text-white border-slate-900 shadow-subtle"
                    : "bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:text-slate-950"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Master-Detail Reader */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Note List */}
          <div className="lg:col-span-4 space-y-2.5">
            {filteredNotes.map((note) => {
              const isSelected = note.id === activeNote.id;
              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => setActiveNoteId(note.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    isSelected
                      ? "bg-white border-indigo-400 shadow-card ring-1 ring-indigo-200/60"
                      : "bg-white/70 border-slate-200/80 hover:bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[11px] font-semibold text-indigo-700">
                      #{note.number} · {note.category}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">{note.readTime}</span>
                  </div>
                  <p className="text-sm font-bold text-slate-950 leading-snug">{note.title}</p>
                  <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {note.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Article Reader */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeNote.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl bg-white border border-slate-200/90 shadow-card p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span
                    className={`font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${STATUS_STYLE[activeNote.status]}`}
                  >
                    {activeNote.status}
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    Note {activeNote.number} · {activeNote.category} · {activeNote.readTime}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 leading-tight">
                  {activeNote.title}
                </h3>

                <div className="mt-4 space-y-3">
                  {activeNote.explanation.map((para, idx) => (
                    <p key={idx} className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>

                {/* Code Snippet */}
                <div className="mt-6 rounded-2xl overflow-hidden border border-slate-200 bg-slate-950 text-slate-100">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                      <Code2 className="w-3.5 h-3.5 text-teal-400" aria-hidden="true" />
                      <span>{activeNote.snippetLabel}</span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {activeNote.snippetLanguage}
                    </span>
                  </div>
                  <pre className="p-4 overflow-x-auto text-xs sm:text-[13px] leading-relaxed font-mono text-slate-100">
                    <code>{activeNote.codeSnippet}</code>
                  </pre>
                </div>

                {/* Trade-offs, Limitations & Security */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-[#F3F5FA] border border-slate-200/80">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 mb-2">
                      <Scale className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
                      <span>Trade-Offs</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed list-disc pl-4">
                      {activeNote.tradeOffs.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-950 mb-2">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                      <span>Limitations</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-amber-900/90 leading-relaxed list-disc pl-4">
                      {activeNote.limitations.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-200/80">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-teal-950 mb-2">
                      <ShieldAlert className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
                      <span>Security Notes</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-teal-900/90 leading-relaxed list-disc pl-4">
                      {activeNote.securityConsiderations.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
