"use client";

import type { ProjectItem } from "@/data/portfolio";

interface ProjectVisualProps {
  theme: ProjectItem["visualTheme"];
  hovered: boolean;
}

export default function ProjectVisual({ theme, hovered }: ProjectVisualProps) {
  return (
    <div className="relative h-56 sm:h-60 w-full overflow-hidden rounded-xl border border-border bg-gradient-to-br from-pearl via-surface to-teal-soft/40 select-none">
      {/* Subtle blueprint grid */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(11,21,38,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,21,38,0.04) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />

      {/* Conceptual Visual Label */}
      <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2">
        <span className="glass-pill px-2.5 py-0.5 rounded-md font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
          {theme === "crm" ? "Conceptual UI Wireframe" : "Conceptual Architecture Visual"}
        </span>
        <span
          className={`font-mono text-[10px] px-2 py-0.5 rounded-md border transition-colors ${
            hovered
              ? "bg-teal-accent text-white border-teal-accent"
              : "bg-surface/90 text-ink-muted border-border"
          }`}
        >
          {hovered ? "Preview Active" : "Hover / Tap"}
        </span>
      </div>

      {/* Domain-Specific Animated SVG/CSS Stage */}
      <div
        className={`relative z-10 w-full h-full flex items-center justify-center p-5 pt-10 transition-transform duration-500 ${
          hovered ? "scale-[1.03]" : "scale-100"
        }`}
      >
        {theme === "fleet" && (
          <svg viewBox="0 0 380 160" className="w-full h-full max-w-[360px]" aria-hidden="true">
            {/* Geofence zone */}
            <polygon
              points="230,28 338,42 350,118 242,130"
              fill="rgba(13, 115, 119, 0.08)"
              stroke="#0D7377"
              strokeWidth="1.2"
              strokeDasharray="5 4"
            />
            {/* Route corridor */}
            <path
              d="M 28 122 C 88 118, 108 48, 178 56 C 232 62, 255 96, 314 78"
              fill="none"
              stroke="#1D5B9B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M 28 122 C 88 118, 108 48, 178 56 C 232 62, 255 96, 314 78"
              fill="none"
              stroke="#0D7377"
              strokeWidth="2.5"
              strokeDasharray="8 10"
              className={hovered ? "animate-dash-flow" : ""}
            />
            {/* Nodes */}
            {[
              { x: 28, y: 122, label: "Tracker" },
              { x: 146, y: 60, label: "MQTT/TCP" },
              { x: 238, y: 80, label: "FastAPI" },
              { x: 314, y: 78, label: "Geofence" },
            ].map((pt, i) => (
              <g key={pt.label}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={i === 3 ? 6 : 4.5}
                  fill={i === 3 ? "#0D7377" : "#0B1526"}
                />
                <text
                  x={pt.x}
                  y={pt.y + 18}
                  textAnchor="middle"
                  className="fill-ink-secondary font-mono"
                  fontSize="9"
                >
                  {pt.label}
                </text>
              </g>
            ))}
          </svg>
        )}

        {theme === "ai" && (
          <svg viewBox="0 0 380 160" className="w-full h-full max-w-[360px]" aria-hidden="true">
            <line
              x1="70"
              y1="80"
              x2="310"
              y2="80"
              stroke="#1D5B9B"
              strokeWidth="2"
              strokeDasharray="6 6"
              className={hovered ? "animate-dash-flow" : ""}
            />
            {[
              { x: 52, y: 80, title: "Query", sub: "NL Input", fill: "#FFFFFF" },
              { x: 142, y: 80, title: "LLM", sub: "Tool Select", fill: "#E4F3F3" },
              { x: 232, y: 80, title: "FastAPI", sub: "MongoDB", fill: "#EAF2FB" },
              { x: 322, y: 80, title: "Answer", sub: "Structured", fill: "#FFFFFF" },
            ].map((box) => (
              <g key={box.title}>
                <rect
                  x={box.x - 36}
                  y={box.y - 26}
                  width="72"
                  height="52"
                  rx="10"
                  fill={box.fill}
                  stroke="#D2CDC0"
                  strokeWidth="1.2"
                />
                <text
                  x={box.x}
                  y={box.y - 4}
                  textAnchor="middle"
                  className="fill-ink font-display"
                  fontSize="10.5"
                  fontWeight="700"
                >
                  {box.title}
                </text>
                <text
                  x={box.x}
                  y={box.y + 11}
                  textAnchor="middle"
                  className="fill-ink-muted font-mono"
                  fontSize="8.5"
                >
                  {box.sub}
                </text>
              </g>
            ))}
          </svg>
        )}

        {theme === "crm" && (
          <div className="flex items-center justify-center gap-3 w-full max-w-[340px]">
            {[
              { title: "OTP & Map", items: ["Email OTP", "GPS Enquiries", "Territory"] },
              { title: "MEDIX Core", items: ["Call Timer", "WhatsApp", "Quotations"], center: true },
              { title: "AI & Excel", items: ["8 AI Modules", "SheetJS", "Flask JWT"] },
            ].map((phone) => (
              <div
                key={phone.title}
                className={`rounded-2xl border bg-surface/95 p-2.5 shadow-subtle transition-transform duration-500 ${
                  phone.center
                    ? `w-28 border-teal-accent/60 shadow-card ${hovered ? "-translate-y-1.5" : ""}`
                    : `w-24 border-border opacity-90 ${hovered ? "translate-y-1" : ""}`
                }`}
              >
                <div className="w-8 h-1 rounded-full bg-border-strong mx-auto mb-2" />
                <p className="font-display text-[10px] font-bold text-ink text-center truncate">
                  {phone.title}
                </p>
                <div className="mt-2 space-y-1">
                  {phone.items.map((item) => (
                    <div
                      key={item}
                      className="px-1.5 py-1 rounded bg-pearl border border-border/70 font-mono text-[8.5px] text-ink-secondary text-center truncate"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {theme === "school" && (
          <svg viewBox="0 0 380 160" className="w-full h-full max-w-[360px]" aria-hidden="true">
            <line
              x1="92"
              y1="44"
              x2="190"
              y2="80"
              stroke="#0D7377"
              strokeWidth="1.5"
              strokeDasharray="5 5"
              className={hovered ? "animate-dash-flow" : ""}
            />
            <line
              x1="92"
              y1="116"
              x2="190"
              y2="80"
              stroke="#0D7377"
              strokeWidth="1.5"
              strokeDasharray="5 5"
              className={hovered ? "animate-dash-flow" : ""}
            />
            <line
              x1="190"
              y1="80"
              x2="296"
              y2="80"
              stroke="#1D5B9B"
              strokeWidth="2"
              strokeDasharray="5 5"
              className={hovered ? "animate-dash-flow" : ""}
            />
            <rect x="24" y="24" width="88" height="38" rx="9" fill="#FFFFFF" stroke="#D2CDC0" />
            <text x="68" y="46" textAnchor="middle" className="fill-ink font-mono" fontSize="9.5">
              Android Suite
            </text>
            <rect x="24" y="96" width="88" height="38" rx="9" fill="#FFFFFF" stroke="#D2CDC0" />
            <text x="68" y="118" textAnchor="middle" className="fill-ink font-mono" fontSize="9.5">
              BLE ID Cards
            </text>
            <circle cx="190" cy="80" r="28" fill="#E4F3F3" stroke="#0D7377" strokeWidth="1.4" />
            <text x="190" y="78" textAnchor="middle" className="fill-ink font-display" fontSize="9.5" fontWeight="700">
              Socket.IO
            </text>
            <text x="190" y="90" textAnchor="middle" className="fill-ink-muted font-mono" fontSize="8">
              Node/Mongo
            </text>
            <rect x="260" y="54" width="96" height="52" rx="10" fill="#EAF2FB" stroke="#1D5B9B" />
            <text x="308" y="77" textAnchor="middle" className="fill-ink font-display" fontSize="10" fontWeight="700">
              Bus Web Map
            </text>
            <text x="308" y="92" textAnchor="middle" className="fill-ink-muted font-mono" fontSize="8.5">
              React Leaflet
            </text>
          </svg>
        )}

        {theme === "iot" && (
          <svg viewBox="0 0 380 160" className="w-full h-full max-w-[360px]" aria-hidden="true">
            <rect x="26" y="46" width="84" height="68" rx="10" fill="#FFFFFF" stroke="#D2CDC0" />
            <text x="68" y="76" textAnchor="middle" className="fill-ink font-display" fontSize="10" fontWeight="700">
              QR + BLE
            </text>
            <text x="68" y="91" textAnchor="middle" className="fill-ink-muted font-mono" fontSize="8.5">
              Android Utility
            </text>
            {/* RF Waves */}
            <path d="M 134 62 Q 152 80 134 98" fill="none" stroke="#0D7377" strokeWidth="1.8" />
            <path d="M 148 52 Q 172 80 148 108" fill="none" stroke="#0D7377" strokeWidth="1.5" opacity="0.65" />
            <line
              x1="176"
              y1="80"
              x2="246"
              y2="80"
              stroke="#1D5B9B"
              strokeWidth="2"
              strokeDasharray="6 5"
              className={hovered ? "animate-dash-flow" : ""}
            />
            <text x="210" y="68" textAnchor="middle" className="fill-electric-accent font-mono" fontSize="8.5">
              UART TX/RX
            </text>
            <rect x="252" y="42" width="102" height="76" rx="10" fill="#E4F3F3" stroke="#0D7377" />
            <text x="303" y="74" textAnchor="middle" className="fill-ink font-display" fontSize="10" fontWeight="700">
              Sensor &amp; ID
            </text>
            <text x="303" y="90" textAnchor="middle" className="fill-ink-secondary font-mono" fontSize="8.5">
              Config · BLE Card
            </text>
          </svg>
        )}

        {theme === "map" && (
          <svg viewBox="0 0 380 160" className="w-full h-full max-w-[360px]" aria-hidden="true">
            <circle
              cx="118"
              cy="82"
              r="46"
              fill="rgba(29, 91, 155, 0.08)"
              stroke="#1D5B9B"
              strokeWidth="1.4"
              strokeDasharray="5 4"
            />
            <path
              d="M 48 118 L 118 82 L 194 58"
              fill="none"
              stroke="#0D7377"
              strokeWidth="2.4"
              strokeDasharray="6 6"
              className={hovered ? "animate-dash-flow" : ""}
            />
            <circle cx="118" cy="82" r="5" fill="#0D7377" />
            <text x="118" y="142" textAnchor="middle" className="fill-ink-secondary font-mono" fontSize="8.5">
              OSMDroid Geofence
            </text>
            {/* Barcode verification card */}
            <rect x="232" y="40" width="118" height="80" rx="10" fill="#FFFFFF" stroke="#D2CDC0" />
            <g transform="translate(254, 56)">
              {[0, 8, 14, 22, 32, 38, 48, 56, 62, 70].map((x, idx) => (
                <rect
                  key={x}
                  x={x}
                  y="0"
                  width={idx % 3 === 0 ? 4 : 2}
                  height="32"
                  fill="#0B1526"
                  opacity="0.82"
                />
              ))}
              <line
                x1="-6"
                y1="0"
                x2="78"
                y2="0"
                stroke="#0D7377"
                strokeWidth="2"
                className={hovered ? "animate-scan-beam" : ""}
              />
            </g>
            <text x="291" y="108" textAnchor="middle" className="fill-ink-muted font-mono" fontSize="8.5">
              ZXing + GPS SQL
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}
