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

const DOT_COLORS = ["bg-indigo-600", "bg-teal-500", "bg-orange-500"];

export default function TechMarquee() {
  return (
    <div
      className="relative overflow-hidden border-b border-slate-200/80 bg-white py-6 select-none"
      aria-label="Core engineering technologies"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-2.5">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-indigo-700 font-semibold">
          Core Engineering Stack
        </p>
      </div>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...STACK_ITEMS, ...STACK_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-6 px-4">
            <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-slate-800 whitespace-nowrap">
              {item}
            </span>
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${DOT_COLORS[idx % DOT_COLORS.length]}`}
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
