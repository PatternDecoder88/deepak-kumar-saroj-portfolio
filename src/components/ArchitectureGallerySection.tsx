"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Layers, ShieldCheck } from "lucide-react";

type NodeTone = "indigo" | "teal" | "coral" | "slate";
type DiagramStatus = "IMPLEMENTED" | "EXPERIMENTED" | "CONCEPTUAL";

interface ArchNode {
  label: string;
  sublabel: string;
  tone: NodeTone;
  status: DiagramStatus;
}

interface ArchitectureSpec {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  overallStatus: DiagramStatus;
  scopeNote: string;
  nodes: ArchNode[];
  realComponents: string[];
  conceptualOrDemo: string[];
}

const TONE_CLASSES: Record<NodeTone, string> = {
  indigo: "fill-indigo-50 stroke-indigo-300",
  teal: "fill-teal-50 stroke-teal-300",
  coral: "fill-orange-50 stroke-orange-300",
  slate: "fill-slate-100 stroke-slate-300",
};

const TONE_CHIP: Record<NodeTone, string> = {
  indigo: "bg-indigo-50 border-indigo-200 text-indigo-900",
  teal: "bg-teal-50 border-teal-200 text-teal-900",
  coral: "bg-orange-50 border-orange-200 text-orange-900",
  slate: "bg-slate-100 border-slate-200 text-slate-900",
};

const STATUS_BADGE: Record<DiagramStatus, string> = {
  IMPLEMENTED: "bg-teal-50 text-teal-800 border-teal-200",
  EXPERIMENTED: "bg-indigo-50 text-indigo-800 border-indigo-200",
  CONCEPTUAL: "bg-amber-50 text-amber-800 border-amber-200",
};

const ARCHITECTURES: ArchitectureSpec[] = [
  {
    id: "gps-tracking",
    code: "ARCH-01",
    title: "GPS Tracking System",
    subtitle: "TCP/IP & MQTT telemetry ingestion into latest-state and history storage",
    overallStatus: "IMPLEMENTED",
    scopeNote:
      "Represents the production pattern used in fleet tracking systems; protocol internals and customer hostnames are intentionally abstracted.",
    nodes: [
      { label: "GPS Trackers", sublabel: "TCP/IP · Binary/ASCII", tone: "slate", status: "IMPLEMENTED" },
      { label: "Ingestion Service", sublabel: "Parse & Validate", tone: "indigo", status: "IMPLEMENTED" },
      { label: "MQTT Broker", sublabel: "Topic Fan-Out", tone: "teal", status: "IMPLEMENTED" },
      { label: "MongoDB", sublabel: "Latest + History", tone: "indigo", status: "IMPLEMENTED" },
      { label: "Android & Web", sublabel: "Live Map & Reports", tone: "coral", status: "IMPLEMENTED" },
    ],
    realComponents: [
      "Android Java live map, route replay, geofence alerts, and PDF/Excel exports",
      "Python/FastAPI REST endpoints backed by MongoDB and MQTT/TCP telemetry",
    ],
    conceptualOrDemo: [
      "Multi-region broker clustering & automated cold-storage archival (future scale path)",
    ],
  },
  {
    id: "ai-fleet-assistant",
    code: "ARCH-02",
    title: "AI Fleet Assistant",
    subtitle: "Intent routing through allowlisted read-only backend tools",
    overallStatus: "EXPERIMENTED",
    scopeNote:
      "Public portfolio sandbox executes a real 6-stage server-side pipeline against synthetic fleet fixtures—no production customer data is connected.",
    nodes: [
      { label: "Operator Query", sublabel: "Natural Language", tone: "slate", status: "IMPLEMENTED" },
      { label: "Sanitizer", sublabel: "Bounds & Guard", tone: "coral", status: "IMPLEMENTED" },
      { label: "Intent Router", sublabel: "Tool Selection", tone: "indigo", status: "EXPERIMENTED" },
      { label: "Read-Only API", sublabel: "Schema-Validated", tone: "teal", status: "IMPLEMENTED" },
      { label: "Grounded Reply", sublabel: "Cited or Refused", tone: "indigo", status: "IMPLEMENTED" },
    ],
    realComponents: [
      "Live `/api/lab/tool-calling` route with schema checks, refusal handling, and audit trace",
      "FastAPI + MongoDB read-only query pattern",
    ],
    conceptualOrDemo: [
      "Portfolio sandbox uses synthetic fleet vehicles and alerts",
      "External hosted LLM provider integration is mocked for zero-key public stability",
    ],
  },
  {
    id: "medix-crm",
    code: "ARCH-03",
    title: "MEDIX CRM",
    subtitle: "React Native (Expo) feature-sliced mobile architecture",
    overallStatus: "IMPLEMENTED",
    scopeNote:
      "Based on the public `MEDIX` (`PatternDecoder88/Medix_Expo`) mobile repository structure.",
    nodes: [
      { label: "Expo Mobile UI", sublabel: "Feature Screens", tone: "indigo", status: "IMPLEMENTED" },
      { label: "State Slices", sublabel: "Zustand Store", tone: "teal", status: "IMPLEMENTED" },
      { label: "Typed API Layer", sublabel: "Auth & Errors", tone: "slate", status: "IMPLEMENTED" },
      { label: "REST Backend", sublabel: "Orders & Clients", tone: "indigo", status: "CONCEPTUAL" },
      { label: "Secure Storage", sublabel: "Tokens & Prefs", tone: "coral", status: "CONCEPTUAL" },
    ],
    realComponents: [
      "React Native / Expo UI screens, feature modules, and navigation flow in `Medix_Expo`",
    ],
    conceptualOrDemo: [
      "Production backend hosting & encrypted offline sync engine shown as reference deployment boundary",
    ],
  },
  {
    id: "school-bus-tracking",
    code: "ARCH-04",
    title: "School Management & Bus Tracking",
    subtitle: "Multi-role Parent, Teacher, and Admin platform with live bus telemetry",
    overallStatus: "IMPLEMENTED",
    scopeNote:
      "Illustrates role separation across attendance, bus routes, and notifications without exposing school PII.",
    nodes: [
      { label: "Bus GPS + BLE", sublabel: "Location & Scans", tone: "slate", status: "IMPLEMENTED" },
      { label: "FastAPI Core", sublabel: "Role Auth (JWT)", tone: "indigo", status: "IMPLEMENTED" },
      { label: "MongoDB", sublabel: "Routes & Logs", tone: "teal", status: "IMPLEMENTED" },
      { label: "Push / Alerts", sublabel: "Pickup & Drop", tone: "coral", status: "CONCEPTUAL" },
      { label: "Role Apps", sublabel: "Parent / Staff", tone: "indigo", status: "IMPLEMENTED" },
    ],
    realComponents: [
      "Role-based Android apps for Parent, Teacher, and Admin workflows",
      "BLE ID card attendance ingestion and live route viewing",
    ],
    conceptualOrDemo: [
      "Automated SMS/WhatsApp escalation gateways depicted as optional notification adapters",
    ],
  },
  {
    id: "ble-sensor-integration",
    code: "ARCH-05",
    title: "BLE Sensor Integration",
    subtitle: "Android BLE configurator & serialized GATT command pipeline",
    overallStatus: "IMPLEMENTED",
    scopeNote:
      "Highlights how flaky wireless field commands are serialized and safely synchronized to backend APIs.",
    nodes: [
      { label: "BLE Hardware", sublabel: "ID / Beacon", tone: "slate", status: "IMPLEMENTED" },
      { label: "Scanner", sublabel: "RSSI & Filter", tone: "teal", status: "IMPLEMENTED" },
      { label: "GATT Queue", sublabel: "FIFO Serialized", tone: "indigo", status: "IMPLEMENTED" },
      { label: "Local Buffer", sublabel: "Retry on Drop", tone: "coral", status: "CONCEPTUAL" },
      { label: "Sync API", sublabel: "Device Registry", tone: "indigo", status: "IMPLEMENTED" },
    ],
    realComponents: [
      "Android BLE scan, connect, and characteristic configuration workflow",
      "Device registration sync to backend API",
    ],
    conceptualOrDemo: [
      "Encrypted OTA firmware rollout pipeline is outside current scope",
    ],
  },
  {
    id: "rag-pipeline",
    code: "ARCH-06",
    title: "RAG Pipeline",
    subtitle: "Sliding-window chunking, TF-IDF vector scoring, reranking & refusal gate",
    overallStatus: "EXPERIMENTED",
    scopeNote:
      "Matches the live `/api/lab/rag` endpoint verbatim. Uses local TF-IDF cosine vectors—no external embedding API required.",
    nodes: [
      { label: "Docs Corpus", sublabel: "Synthetic KB", tone: "slate", status: "IMPLEMENTED" },
      { label: "Chunker", sublabel: "Sliding Window", tone: "indigo", status: "IMPLEMENTED" },
      { label: "TF-IDF Index", sublabel: "Cosine Vectors", tone: "teal", status: "IMPLEMENTED" },
      { label: "Reranker", sublabel: "Threshold Gate", tone: "coral", status: "IMPLEMENTED" },
      { label: "Cited Answer", sublabel: "Or Refusal", tone: "indigo", status: "IMPLEMENTED" },
    ],
    realComponents: [
      "Real server-side chunking, TF-IDF cosine similarity, reranking, and refusal gating",
      "Companion local Python reference service (`ai-engineering/rag_service/app.py`)",
    ],
    conceptualOrDemo: [
      "Dense neural embeddings & hosted vector DB (e.g., Qdrant/pgvector) noted as production upgrade option",
    ],
  },
  {
    id: "agent-tool-calling",
    code: "ARCH-07",
    title: "Agent Tool-Calling Workflow (MCP)",
    subtitle: "JSON-RPC 2.0 discovery, schema validation, execution & eval suite",
    overallStatus: "EXPERIMENTED",
    scopeNote:
      "Reflects `/api/lab/mcp` and `ai-engineering/mcp_server/server.py`, checked with synthetic fixture smoke tests.",
    nodes: [
      { label: "MCP Client", sublabel: "Eval / UI Caller", tone: "slate", status: "IMPLEMENTED" },
      { label: "JSON-RPC 2.0", sublabel: "tools/list · call", tone: "indigo", status: "IMPLEMENTED" },
      { label: "Schema Guard", sublabel: "Allowlist Check", tone: "coral", status: "IMPLEMENTED" },
      { label: "Tool Handler", sublabel: "Deterministic", tone: "teal", status: "IMPLEMENTED" },
      { label: "Fixture Checks", sublabel: "Synthetic Smoke", tone: "indigo", status: "EXPERIMENTED" },
    ],
    realComponents: [
      "Stateless JSON-RPC 2.0 server route (`/api/lab/mcp`) and Python reference server",
      "Local synthetic fixture smoke tests (`ai-engineering/eval_suite/run_eval.py`)",
    ],
    conceptualOrDemo: [
      "Long-lived stdio/SSE MCP transport sessions omitted for serverless Vercel compatibility",
    ],
  },
];

export default function ArchitectureGallerySection() {
  const [selectedId, setSelectedId] = useState<string>(ARCHITECTURES[0].id);
  const prefersReducedMotion = useReducedMotion();

  const active = ARCHITECTURES.find((a) => a.id === selectedId) ?? ARCHITECTURES[0];

  return (
    <section
      id="architecture"
      className="py-20 sm:py-28 bg-[#F3F5FA] border-b border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-teal-700 font-semibold mb-2">
              04 · System Architecture Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.06]">
              Seven core systems,{" "}
              <span className="bg-gradient-to-r from-teal-600 to-indigo-700 bg-clip-text text-transparent">
                mapped honestly.
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
              Interactive SVG data-flow diagrams built directly in code—clearly separating
              implemented production/demo components from conceptual or future-scale boundaries.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200/90 text-xs font-mono text-slate-600 self-start lg:self-auto shadow-subtle">
            <Layers className="w-3.5 h-3.5 text-teal-600" aria-hidden="true" />
            <span>{ARCHITECTURES.length} Diagrams · SVG + Responsive</span>
          </div>
        </div>

        {/* Selector Pills */}
        <div
          className="flex flex-wrap gap-2 mb-7"
          role="tablist"
          aria-label="Select system architecture diagram"
        >
          {ARCHITECTURES.map((arch) => {
            const isSelected = arch.id === active.id;
            return (
              <button
                key={arch.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(arch.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all ${
                  isSelected
                    ? "bg-slate-900 text-white border-slate-900 shadow-subtle"
                    : "bg-white text-slate-700 border-slate-200 hover:border-teal-400 hover:text-slate-950"
                }`}
              >
                <span className="font-mono text-[10px] opacity-75 mr-1.5">{arch.code}</span>
                {arch.title}
              </button>
            );
          })}
        </div>

        {/* Diagram Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl bg-white border border-slate-200/90 shadow-card p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 mb-6 border-b border-slate-100">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="font-mono text-xs font-semibold text-indigo-700">
                    {active.code}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${STATUS_BADGE[active.overallStatus]}`}
                  >
                    {active.overallStatus}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                  {active.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{active.subtitle}</p>
              </div>
              <p className="text-xs text-slate-500 max-w-sm leading-relaxed bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2.5">
                {active.scopeNote}
              </p>
            </div>

            {/* Desktop SVG Architecture Diagram */}
            <div className="hidden md:block w-full overflow-x-auto pb-2">
              <svg
                viewBox="0 0 920 156"
                className="w-full h-auto min-w-[700px]"
                role="img"
                aria-label={`${active.title} architecture flow diagram`}
              >
                <defs>
                  <marker
                    id={`arrow-${active.id}`}
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
                  </marker>
                </defs>

                {active.nodes.map((node, index) => {
                  const x = 14 + index * 182;
                  const width = 152;
                  return (
                    <g key={node.label}>
                      <rect
                        x={x}
                        y={28}
                        width={width}
                        height={96}
                        rx={16}
                        strokeWidth={1.5}
                        className={TONE_CLASSES[node.tone]}
                      />
                      <text
                        x={x + width / 2}
                        y={54}
                        textAnchor="middle"
                        className="fill-slate-500 font-mono text-[9px] font-semibold tracking-wider"
                      >
                        {node.status}
                      </text>
                      <text
                        x={x + width / 2}
                        y={80}
                        textAnchor="middle"
                        className="fill-slate-950 font-sans text-[13px] font-bold"
                      >
                        {node.label}
                      </text>
                      <text
                        x={x + width / 2}
                        y={102}
                        textAnchor="middle"
                        className="fill-slate-600 font-mono text-[10px]"
                      >
                        {node.sublabel}
                      </text>

                      {index < active.nodes.length - 1 && (
                        <line
                          x1={x + width + 4}
                          y1={76}
                          x2={x + 178}
                          y2={76}
                          stroke="#64748B"
                          strokeWidth={1.5}
                          markerEnd={`url(#arrow-${active.id})`}
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Mobile Vertical Flow Cards */}
            <div className="md:hidden space-y-2.5">
              {active.nodes.map((node, index) => (
                <div key={node.label}>
                  <div className={`rounded-2xl border p-3.5 ${TONE_CHIP[node.tone]}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-950">{node.label}</span>
                      <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-600">
                        {node.status}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-slate-600 mt-0.5">{node.sublabel}</p>
                  </div>
                  {index < active.nodes.length - 1 && (
                    <div className="flex justify-center py-1 text-slate-400">
                      <ArrowRight className="w-3.5 h-3.5 rotate-90" aria-hidden="true" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Real vs Conceptual Breakdown */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-teal-50/50 border border-teal-200/80 p-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-teal-950 mb-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
                  <span>Implemented / Verified Components</span>
                </div>
                <ul className="space-y-1.5 text-xs text-teal-900/90 leading-relaxed list-disc pl-4">
                  {active.realComponents.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-amber-50/50 border border-amber-200/80 p-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-950 mb-2">
                  <Layers className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
                  <span>Synthetic Demo / Conceptual Boundaries</span>
                </div>
                <ul className="space-y-1.5 text-xs text-amber-900/90 leading-relaxed list-disc pl-4">
                  {active.conceptualOrDemo.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
