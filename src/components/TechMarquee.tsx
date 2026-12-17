"use client";

const STACK_ITEMS = [
  "FastAPI",
  "Python",
  "LLM Tool Calling",
  "Vector RAG",
  "MCP JSON-RPC 2.0",
  "Android (Java)",
  "React Native (Expo)",
  "TypeScript",
  "MongoDB",
  "MQTT",
  "TCP/IP",
  "BLE & UART",
  "Socket.IO",
  "React Leaflet",
  "OpenStreetMap",
  "Next.js",
  "Flask",
  "SQL",
];

export default function TechMarquee() {
  return (
    <div
      className="relative overflow-hidden border-b border-border bg-[#0B1526] text-slate-200 py-3.5 select-none"
      aria-label="Core engineering technologies"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...STACK_ITEMS, ...STACK_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-6 px-4">
            <span className="font-mono text-xs sm:text-sm font-medium tracking-wide text-slate-200 whitespace-nowrap">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D29] shrink-0" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
