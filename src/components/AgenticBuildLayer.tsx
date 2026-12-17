"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw, Sparkles } from "lucide-react";

interface AgenticContextValue {
  agentsEnabled: boolean;
  toggleAgents: () => void;
  buildCycle: number;
  replayBuild: () => void;
}

const AgenticContext = createContext<AgenticContextValue>({
  agentsEnabled: true,
  toggleAgents: () => {},
  buildCycle: 0,
  replayBuild: () => {},
});

export function useAgenticBuild() {
  return useContext(AgenticContext);
}

interface AgentSpec {
  id: string;
  name: string;
  color: string;
  waypoints: { x: number; y: number }[];
  duration: number;
  delay: number;
}

const AGENTS: AgentSpec[] = [
  {
    id: "layout",
    name: "Layout",
    color: "#FF4D29",
    waypoints: [
      { x: 14, y: 18 },
      { x: 42, y: 26 },
      { x: 24, y: 64 },
      { x: 14, y: 18 },
    ],
    duration: 14,
    delay: 0,
  },
  {
    id: "type",
    name: "Type",
    color: "#0D9488",
    waypoints: [
      { x: 28, y: 34 },
      { x: 16, y: 48 },
      { x: 52, y: 22 },
      { x: 28, y: 34 },
    ],
    duration: 16,
    delay: 0.6,
  },
  {
    id: "ai-ops",
    name: "AI-Ops",
    color: "#0284C7",
    waypoints: [
      { x: 76, y: 24 },
      { x: 64, y: 52 },
      { x: 84, y: 44 },
      { x: 76, y: 24 },
    ],
    duration: 15,
    delay: 1.1,
  },
  {
    id: "backend",
    name: "Backend",
    color: "#D97706",
    waypoints: [
      { x: 68, y: 72 },
      { x: 38, y: 76 },
      { x: 74, y: 36 },
      { x: 68, y: 72 },
    ],
    duration: 18,
    delay: 0.3,
  },
  {
    id: "rag",
    name: "RAG",
    color: "#7C3AED",
    waypoints: [
      { x: 86, y: 68 },
      { x: 56, y: 30 },
      { x: 78, y: 78 },
      { x: 86, y: 68 },
    ],
    duration: 17,
    delay: 1.5,
  },
  {
    id: "mcp",
    name: "MCP",
    color: "#059669",
    waypoints: [
      { x: 18, y: 78 },
      { x: 46, y: 66 },
      { x: 26, y: 30 },
      { x: 18, y: 78 },
    ],
    duration: 19,
    delay: 0.9,
  },
  {
    id: "mobile",
    name: "Mobile",
    color: "#E11D48",
    waypoints: [
      { x: 54, y: 16 },
      { x: 82, y: 28 },
      { x: 48, y: 54 },
      { x: 54, y: 16 },
    ],
    duration: 16.5,
    delay: 1.8,
  },
  {
    id: "iot",
    name: "IoT",
    color: "#4F46E5",
    waypoints: [
      { x: 34, y: 82 },
      { x: 62, y: 60 },
      { x: 84, y: 54 },
      { x: 34, y: 82 },
    ],
    duration: 20,
    delay: 0.4,
  },
];

function AgentCursor({ agent, cycle }: { agent: AgentSpec; cycle: number }) {
  return (
    <motion.div
      key={`${agent.id}-${cycle}`}
      className="fixed top-0 left-0 pointer-events-none z-40 hidden md:flex items-start gap-1 select-none"
      initial={{
        left: `${agent.waypoints[0].x}vw`,
        top: `${agent.waypoints[0].y}vh`,
        opacity: 0,
        scale: 0.85,
      }}
      animate={{
        left: agent.waypoints.map((w) => `${w.x}vw`),
        top: agent.waypoints.map((w) => `${w.y}vh`),
        opacity: [0, 0.92, 0.92, 0.88],
        scale: 1,
      }}
      transition={{
        duration: agent.duration,
        delay: agent.delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      aria-hidden="true"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 18 18"
        fill="none"
        className="drop-shadow-sm shrink-0 -mt-0.5"
      >
        <path
          d="M2 2L7.2 15.6L9.4 10.2L15 8.2L2 2Z"
          fill={agent.color}
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold text-white shadow-sm tracking-wide leading-tight mt-2"
        style={{ backgroundColor: agent.color }}
      >
        {agent.name}
      </span>
    </motion.div>
  );
}

export default function AgenticBuildLayer({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const [agentsEnabled, setAgentsEnabled] = useState(true);
  const [buildCycle, setBuildCycle] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setAgentsEnabled(false);
    }
  }, [prefersReducedMotion]);

  const toggleAgents = useCallback(() => {
    setAgentsEnabled((prev) => !prev);
  }, []);

  const replayBuild = useCallback(() => {
    setAgentsEnabled(true);
    setBuildCycle((c) => c + 1);
  }, []);

  const value = useMemo(
    () => ({ agentsEnabled, toggleAgents, buildCycle, replayBuild }),
    [agentsEnabled, toggleAgents, buildCycle, replayBuild]
  );

  return (
    <AgenticContext.Provider value={value}>
      {children}

      {/* Live Multi-Agent Collaborative Cursors (desktop, non-blocking) */}
      {agentsEnabled &&
        AGENTS.map((agent) => (
          <AgentCursor key={agent.id} agent={agent} cycle={buildCycle} />
        ))}

      {/* Floating Bottom-Center Agentic Control Pill */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B1526]/92 backdrop-blur-md border border-white/15 shadow-elevated text-white font-mono text-[11px]">
          <span className="inline-flex items-center gap-1.5 pr-2 border-r border-white/15">
            <span
              className={`w-2 h-2 rounded-full ${
                agentsEnabled ? "bg-[#FF4D29] animate-pulse" : "bg-slate-500"
              }`}
              aria-hidden="true"
            />
            <span className="hidden sm:inline text-slate-200">
              {agentsEnabled ? `${AGENTS.length} AGENTS LIVE` : "AGENTS PAUSED"}
            </span>
            <span className="sm:hidden text-slate-200">
              {agentsEnabled ? `${AGENTS.length} LIVE` : "PAUSED"}
            </span>
          </span>

          <button
            type="button"
            onClick={toggleAgents}
            aria-pressed={agentsEnabled}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-colors font-semibold ${
              agentsEnabled
                ? "bg-[#FF4D29] text-white hover:bg-[#e63e1c]"
                : "bg-white/10 text-slate-300 hover:bg-white/20"
            }`}
          >
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            <span>{agentsEnabled ? "AGENTS ON" : "AGENTS OFF"}</span>
          </button>

          <button
            type="button"
            onClick={replayBuild}
            title="Replay agentic section assembly"
            aria-label="Replay agentic section assembly"
            className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/10 text-slate-200 hover:bg-teal-accent hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </AgenticContext.Provider>
  );
}
