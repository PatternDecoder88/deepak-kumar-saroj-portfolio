"use client";

const STACK_ITEMS = [
  "FastAPI",
  "Python",
  "Android (Java)",
  "React Native",
  "Expo",
  "TypeScript",
  "MongoDB",
  "MQTT",
  "TCP/IP",
  "LLM Tool Calling",
  "Vector RAG",
  "MCP JSON-RPC 2.0",
  "BLE & UART",
  "Socket.IO",
  "React Leaflet",
  "OpenStreetMap",
  "Flask",
  "SQL",
];

export default function TechMarquee() {
  return (
    <div
      className="relative overflow-hidden border-b border-white/10 bg-[#080809] text-slate-200 py-6 select-none"
      aria-label="Core engineering technologies"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF4D29]">
          STACK I SHIP WITH
        </p>
      </div>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...STACK_ITEMS, ...STACK_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-6 px-4">
            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-slate-200 whitespace-nowrap">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D29] shrink-0" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
