"use client";

import { useState } from "react";
import {
  Activity,
  ArrowRight,
  Cpu,
  Database,
  Play,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  AGENTIC_NODES,
  EVAL_PILLARS,
  MCP_CONCEPTS,
  MODEL_SERVING_OPTIONS,
  RAG_PIPELINE_NODES,
  type LabNode,
} from "@/data/aiLab";

type ArchitectureTab = "agentic" | "rag" | "mcp" | "serving" | "eval";
type DemoTab = "tool-calling" | "rag-demo" | "local-model";

interface ToolCallingResult {
  mode?: string;
  permissionBoundary?: string;
  intentAnalysis?: string;
  selectedTool?: { name: string; schema: Record<string, unknown> };
  toolInput?: Record<string, unknown>;
  toolOutput?: unknown;
  validation?: string;
  structuredResponse?: string;
  latencyMs?: number;
  error?: string;
}

interface RagResult {
  mode?: string;
  grounded?: boolean;
  queryTokens?: string[];
  retrievedChunks?: {
    docId: string;
    title: string;
    section: string;
    score: number;
    passage: string;
  }[];
  citations?: string[];
  answer?: string;
  latencyMs?: number;
  error?: string;
}

function NodeExplorer({
  nodes,
  label,
}: {
  nodes: LabNode[];
  label: string;
}) {
  const [selectedId, setSelectedId] = useState(nodes[0]?.id || "");
  const current = nodes.find((n) => n.id === selectedId) || nodes[0];

  return (
    <div className="space-y-4">
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label={label}
      >
        {nodes.map((node, index) => {
          const active = node.id === current.id;
          return (
            <div key={node.id} className="flex items-center gap-1.5">
              <button
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(node.id)}
                className={`px-3 py-2 rounded-xl border text-left transition-all ${
                  active
                    ? "bg-teal-accent/20 border-teal-accent text-white shadow-subtle"
                    : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="font-mono text-[10px] text-teal-300 mr-1.5">
                  {node.step}
                </span>
                <span className="text-xs font-medium">{node.title}</span>
              </button>
              {index < nodes.length - 1 && (
                <ArrowRight
                  className="w-3.5 h-3.5 text-slate-500 hidden sm:block shrink-0"
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Node Detail Card */}
      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-teal-accent/25 text-teal-200 border border-teal-accent/40">
              Stage {current.step}
            </span>
            <h4 className="font-display text-base font-semibold text-white">
              {current.title}
            </h4>
          </div>
          <span className="font-mono text-[11px] text-sky-300">
            {current.technology}
          </span>
        </div>

        <p className="text-sm text-slate-200 leading-relaxed mb-4">
          {current.purpose}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-black/25 border border-white/10">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1">
              Input
            </p>
            <p className="text-slate-200">{current.input}</p>
          </div>
          <div className="p-3 rounded-xl bg-black/25 border border-white/10">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1">
              Output
            </p>
            <p className="text-slate-200">{current.output}</p>
          </div>
          <div className="p-3 rounded-xl bg-black/25 border border-white/10">
            <p className="font-mono text-[10px] uppercase tracking-wider text-teal-300 mb-1">
              Guardrail / Boundary
            </p>
            <p className="text-slate-200">
              {current.guardrail || "Typed validation & structured telemetry"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AiLabSection() {
  const [archTab, setArchTab] = useState<ArchitectureTab>("agentic");
  const [demoTab, setDemoTab] = useState<DemoTab>("tool-calling");

  // Demo 1 state
  const [toolQuery, setToolQuery] = useState("What is the status of vehicle VAN-208?");
  const [toolLoading, setToolLoading] = useState(false);
  const [toolResult, setToolResult] = useState<ToolCallingResult | null>(null);

  // Demo 2 state
  const [ragQuery, setRagQuery] = useState("How does the SIWI GPS platform ingest tracker data?");
  const [ragLoading, setRagLoading] = useState(false);
  const [ragResult, setRagResult] = useState<RagResult | null>(null);

  // Demo 3 architectural inspector state
  const [selectedLocalModel, setSelectedLocalModel] = useState("llama3.1:8b (conceptual)");

  const runToolDemo = async (customQuery?: string) => {
    const q = (customQuery ?? toolQuery).trim();
    if (!q) return;
    if (customQuery) setToolQuery(customQuery);
    setToolLoading(true);
    try {
      const res = await fetch("/api/lab/tool-calling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q }),
      });
      const data = (await res.json()) as ToolCallingResult;
      setToolResult(data);
    } catch {
      setToolResult({ error: "Network error reaching /api/lab/tool-calling." });
    } finally {
      setToolLoading(false);
    }
  };

  const runRagDemo = async (customQuery?: string) => {
    const q = (customQuery ?? ragQuery).trim();
    if (!q) return;
    if (customQuery) setRagQuery(customQuery);
    setRagLoading(true);
    try {
      const res = await fetch("/api/lab/rag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q }),
      });
      const data = (await res.json()) as RagResult;
      setRagResult(data);
    } catch {
      setRagResult({ error: "Network error reaching /api/lab/rag." });
    } finally {
      setRagLoading(false);
    }
  };

  return (
    <section
      id="ai-lab"
      className="py-20 sm:py-28 bg-[#0B1526] text-slate-100 border-y border-slate-800 relative overflow-hidden"
    >
      {/* Subtle controlled dark-lab radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 15%, rgba(13,115,119,0.22), transparent 44%), radial-gradient(circle at 86% 80%, rgba(29,91,155,0.20), transparent 46%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-teal-300 font-semibold">01</span>
            <span className="h-px w-8 bg-slate-600" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
              AI Engineering Lab
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-3 py-1 rounded-full bg-white/5 border border-white/10 text-teal-300">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            Read-Only Synthetic Demos · Rate-Limited API Routes
          </span>
        </div>

        <div className="max-w-3xl mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
            How intelligent applications are actually engineered.
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Explore five interactive AI architecture blueprints—from agentic tool calling and RAG
            pipelines to MCP boundaries, model serving, and evaluation—then test safe, server-side
            demonstrations running on synthetic data.
          </p>
        </div>

        {/* 5 Interactive Architecture Areas */}
        <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-5 sm:p-7 mb-10">
          <div
            className="flex flex-wrap gap-2 pb-5 mb-6 border-b border-white/10"
            role="tablist"
            aria-label="AI Engineering Architecture Blueprints"
          >
            {[
              { id: "agentic", label: "A. Agentic AI", icon: Sparkles },
              { id: "rag", label: "B. RAG Pipeline", icon: Database },
              { id: "mcp", label: "C. MCP & Tools", icon: Terminal },
              { id: "serving", label: "D. Model Serving", icon: Server },
              { id: "eval", label: "E. Eval & Observability", icon: Activity },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = archTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setArchTab(tab.id as ArchitectureTab)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all border ${
                    active
                      ? "bg-teal-accent text-white border-teal-accent"
                      : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {archTab === "agentic" && (
            <NodeExplorer
              nodes={AGENTIC_NODES}
              label="Agentic AI Architecture Workflow"
            />
          )}

          {archTab === "rag" && (
            <NodeExplorer
              nodes={RAG_PIPELINE_NODES}
              label="RAG Architecture Pipeline"
            />
          )}

          {archTab === "mcp" && (
            <NodeExplorer
              nodes={MCP_CONCEPTS}
              label="MCP and Tool Integration Architecture"
            />
          )}

          {archTab === "serving" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MODEL_SERVING_OPTIONS.map((opt) => (
                <div
                  key={opt.id}
                  className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h4 className="font-display text-base font-semibold text-white">
                        {opt.title}
                      </h4>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-400/30">
                        {opt.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {opt.strengths}
                    </p>
                    <p className="mt-2.5 text-xs text-slate-400 leading-relaxed">
                      <span className="text-slate-300 font-medium">Trade-offs: </span>
                      {opt.tradeoffs}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-white/10 font-mono text-[11px] text-teal-300">
                    {opt.stack}
                  </p>
                </div>
              ))}
            </div>
          )}

          {archTab === "eval" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {EVAL_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-4 rounded-2xl bg-white/[0.04] border border-white/10"
                  >
                    <h4 className="font-display text-sm font-semibold text-white mb-1.5">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
              <p className="font-mono text-[11px] text-slate-400">
                Note: Live latency metrics below are measured directly from actual serverless
                responses on this page—no synthetic benchmark scores are fabricated.
              </p>
            </div>
          )}
        </div>

        {/* Interactive Demonstrations */}
        <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
                Interactive Demonstrations
              </p>
              <h3 className="font-display text-xl font-bold text-white mt-0.5">
                Safe Public Sandboxes &amp; Architectural Inspector
              </h3>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Interactive AI Demos">
              {[
                { id: "tool-calling", label: "Demo 1: Tool Calling" },
                { id: "rag-demo", label: "Demo 2: RAG Retrieval" },
                { id: "local-model", label: "Demo 3: Local Model (Arch)" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={demoTab === tab.id}
                  onClick={() => setDemoTab(tab.id as DemoTab)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                    demoTab === tab.id
                      ? "bg-white text-ink border-white"
                      : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* DEMO 1: REAL SERVERLESS TOOL-CALLING PLAYGROUND */}
          {demoTab === "tool-calling" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                <p>
                  Executes a real Next.js serverless route (<code className="text-teal-300">/api/lab/tool-calling</code>)
                  that selects read-only tools against synthetic sample fleet records (never production GPS data).
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  "What is the status of vehicle VAN-208?",
                  "Summarize recent geofence operational events",
                  "Search all active fleet records",
                ].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => runToolDemo(preset)}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-200 hover:border-teal-accent hover:text-white transition-colors"
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runToolDemo();
                }}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <label htmlFor="tool-query-input" className="sr-only">
                  Enter a sample fleet question
                </label>
                <input
                  id="tool-query-input"
                  type="text"
                  maxLength={260}
                  value={toolQuery}
                  onChange={(e) => setToolQuery(e.target.value)}
                  placeholder="Ask about TRK-104, VAN-208, BUS-012, active vehicles, or geofence events..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-black/30 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-teal-accent focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={toolLoading}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-teal-accent text-white text-sm font-medium hover:bg-teal-hover disabled:opacity-50 transition-colors shrink-0"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{toolLoading ? "Running..." : "Run Tool Call"}</span>
                </button>
              </form>

              {toolResult && (
                <div className="rounded-2xl bg-black/35 border border-white/10 p-4 sm:p-5 space-y-4">
                  {toolResult.error ? (
                    <p className="text-sm text-amber-300">{toolResult.error}</p>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                        <span className="text-teal-300">
                          Tool: {toolResult.selectedTool?.name}
                        </span>
                        <span className="text-slate-400">
                          Boundary: {toolResult.permissionBoundary} · {toolResult.latencyMs}ms
                        </span>
                      </div>

                      <div className="p-3.5 rounded-xl bg-teal-accent/15 border border-teal-accent/35 text-sm text-white leading-relaxed">
                        {toolResult.structuredResponse}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-[11px]">
                        <div className="p-3 rounded-xl bg-black/40 border border-white/10 overflow-x-auto">
                          <p className="text-slate-400 uppercase mb-1.5">Tool Input &amp; Schema</p>
                          <pre className="text-sky-200 whitespace-pre-wrap break-words">
                            {JSON.stringify(
                              {
                                input: toolResult.toolInput,
                                schema: toolResult.selectedTool?.schema,
                              },
                              null,
                              2
                            )}
                          </pre>
                        </div>
                        <div className="p-3 rounded-xl bg-black/40 border border-white/10 overflow-x-auto">
                          <p className="text-slate-400 uppercase mb-1.5">Synthetic Tool Output</p>
                          <pre className="text-emerald-200 whitespace-pre-wrap break-words">
                            {JSON.stringify(toolResult.toolOutput, null, 2)}
                          </pre>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {/* DEMO 2: REAL SERVERLESS RAG RETRIEVAL ASSISTANT */}
          {demoTab === "rag-demo" && (
            <div className="space-y-4">
              <p className="text-xs text-slate-300">
                Calls <code className="text-teal-300">/api/lab/rag</code> to execute real server-side
                retrieval over a controlled 6-document portfolio knowledge corpus—showing retrieved
                passages, citations, and explicit refusal when a query cannot be grounded.
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  "How does the SIWI GPS platform ingest tracker data?",
                  "What stack powers MEDIX and its Excel imports?",
                  "What is today's stock price of Apple?",
                ].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => runRagDemo(preset)}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-200 hover:border-teal-accent hover:text-white transition-colors"
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runRagDemo();
                }}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <label htmlFor="rag-query-input" className="sr-only">
                  Ask a question against the sample knowledge corpus
                </label>
                <input
                  id="rag-query-input"
                  type="text"
                  maxLength={260}
                  value={ragQuery}
                  onChange={(e) => setRagQuery(e.target.value)}
                  placeholder="Ask about MQTT, MEDIX, BLE UART, AttendancePro, or test an ungrounded query..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-black/30 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-teal-accent focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={ragLoading}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-teal-accent text-white text-sm font-medium hover:bg-teal-hover disabled:opacity-50 transition-colors shrink-0"
                >
                  <Database className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{ragLoading ? "Retrieving..." : "Retrieve & Ground"}</span>
                </button>
              </form>

              {ragResult && (
                <div className="rounded-2xl bg-black/35 border border-white/10 p-4 sm:p-5 space-y-4">
                  {ragResult.error ? (
                    <p className="text-sm text-amber-300">{ragResult.error}</p>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                        <span
                          className={
                            ragResult.grounded ? "text-emerald-300" : "text-amber-300"
                          }
                        >
                          {ragResult.grounded
                            ? "GROUNDED IN CORPUS"
                            : "UNGROUNDED — SAFE REFUSAL"}
                        </span>
                        <span className="text-slate-400">
                          Server Retrieval · {ragResult.latencyMs}ms
                        </span>
                      </div>

                      <div className="p-3.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white leading-relaxed">
                        {ragResult.answer}
                      </div>

                      {ragResult.retrievedChunks && ragResult.retrievedChunks.length > 0 && (
                        <div className="space-y-2.5">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            Retrieved Passages &amp; Relevance Scores
                          </p>
                          {ragResult.retrievedChunks.map((chunk) => (
                            <div
                              key={chunk.docId}
                              className="p-3.5 rounded-xl bg-black/40 border border-white/10"
                            >
                              <div className="flex items-center justify-between gap-2 mb-1 font-mono text-[11px]">
                                <span className="text-teal-300">
                                  [{chunk.docId}] {chunk.title} · {chunk.section}
                                </span>
                                <span className="text-sky-300">Score: {chunk.score}</span>
                              </div>
                              <p className="text-xs text-slate-300 leading-relaxed">
                                {chunk.passage}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {/* DEMO 3: NON-EXECUTING LOCAL MODEL (OLLAMA) ARCHITECTURAL INSPECTOR */}
          {demoTab === "local-model" && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-start gap-3">
                <Cpu className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-xs text-amber-100 leading-relaxed">
                  <strong className="font-semibold">
                    Non-Executing Architectural Demonstration:
                  </strong>{" "}
                  This public Vercel deployment intentionally does not connect to a private local
                  Ollama daemon on a developer machine. Inspect the request lifecycle and graceful
                  error handling pattern below.
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  "llama3.1:8b (conceptual)",
                  "qwen2.5-coder:7b (conceptual)",
                  "mistral:7b (conceptual)",
                ].map((model) => (
                  <button
                    key={model}
                    type="button"
                    onClick={() => setSelectedLocalModel(model)}
                    className={`px-3 py-1.5 rounded-lg font-mono text-xs border transition-colors ${
                      selectedLocalModel === model
                        ? "bg-teal-accent/25 border-teal-accent text-white"
                        : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {model}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-[11px]">
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 overflow-x-auto">
                  <p className="text-slate-400 uppercase mb-2">
                    Local Ollama / vLLM Request Contract
                  </p>
                  <pre className="text-sky-200 whitespace-pre-wrap">
{`POST http://127.0.0.1:11434/api/chat (local dev only)
{
  "model": "${selectedLocalModel.split(" ")[0]}",
  "stream": true,
  "options": { "temperature": 0.1 },
  "messages": [
    { "role": "system", "content": "Use registered tools only." },
    { "role": "user", "content": "Summarize active fleet alerts" }
  ]
}`}
                  </pre>
                </div>
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2.5 text-slate-300">
                  <p className="text-slate-400 uppercase">Production Safety &amp; Fallback States</p>
                  <p>• <span className="text-teal-300">Streaming:</span> NDJSON token chunks rendered incrementally via ReadableStream.</p>
                  <p>• <span className="text-sky-300">Timeout Guard:</span> AbortController cancels stalled inference cleanly.</p>
                  <p>• <span className="text-amber-300">Offline Error State:</span> Returns structured 503 fallback instead of exposing internal network errors.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
