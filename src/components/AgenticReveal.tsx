"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useAgenticBuild } from "@/components/AgenticBuildLayer";

interface AgenticRevealProps {
  children: React.ReactNode;
  agentLabel?: string;
  accentColor?: string;
  specTag?: string;
  className?: string;
}

export default function AgenticReveal({
  children,
  agentLabel = "Layout",
  accentColor = "#FF4D29",
  specTag = "AUTO-GRID",
  className = "",
}: AgenticRevealProps) {
  const { agentsEnabled, buildCycle } = useAgenticBuild();
  const [building, setBuilding] = useState(false);

  if (!agentsEnabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      key={buildCycle}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      onViewportEnter={() => {
        setBuilding(true);
        window.setTimeout(() => setBuilding(false), 950);
      }}
      className={`relative ${className}`}
    >
      {/* Transient Figma/CAD wireframe bounding frame during live agent assembly */}
      {building && (
        <div
          className="pointer-events-none absolute inset-2 sm:inset-3 z-30 rounded-2xl transition-opacity duration-500"
          style={{ border: `1px dashed ${accentColor}99` }}
          aria-hidden="true"
        >
          {/* 4 corner resize handles */}
          <span
            className="absolute -top-1 -left-1 w-2 h-2 bg-white border"
            style={{ borderColor: accentColor }}
          />
          <span
            className="absolute -top-1 -right-1 w-2 h-2 bg-white border"
            style={{ borderColor: accentColor }}
          />
          <span
            className="absolute -bottom-1 -left-1 w-2 h-2 bg-white border"
            style={{ borderColor: accentColor }}
          />
          <span
            className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border"
            style={{ borderColor: accentColor }}
          />

          {/* Top-left Agent Badge */}
          <span
            className="absolute -top-3 left-3 px-2 py-0.5 rounded font-mono text-[10px] font-semibold text-white shadow-sm"
            style={{ backgroundColor: accentColor }}
          >
            {agentLabel} · assembling
          </span>

          {/* Top-right Spec Tag */}
          <span className="absolute -top-3 right-3 px-2 py-0.5 rounded bg-[#0B1526] text-slate-200 font-mono text-[10px] border border-white/15">
            {specTag}
          </span>
        </div>
      )}

      {children}
    </motion.div>
  );
}
