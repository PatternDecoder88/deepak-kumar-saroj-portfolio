import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientKey, sanitizeUserQuery } from "@/lib/labSecurity";

interface KnowledgeDoc {
  docId: string;
  title: string;
  section: string;
  keywords: string[];
  passage: string;
}

const SAMPLE_CORPUS: KnowledgeDoc[] = [
  {
    docId: "DOC-01",
    title: "SIWI GPS Telemetry Pipeline",
    section: "Ingestion & Protocols",
    keywords: ["gps", "mqtt", "tcp", "tracker", "mongodb", "fastapi", "fleet", "geofence", "route", "report", "pdf", "excel"],
    passage:
      "The SIWI Enterprise GPS Tracking Platform ingests multi-protocol GPS tracker frames over MQTT and TCP/IP through Python and FastAPI backend services, stores live and historical coordinates in MongoDB, and serves native Java Android fleet apps with live positions, route replay, geofence alerts, and PDF/Excel reports.",
  },
  {
    docId: "DOC-02",
    title: "SIWI AI Fleet Assistant",
    section: "Tool-Calling Architecture",
    keywords: ["ai", "llm", "tool", "calling", "assistant", "fastapi", "mongodb", "fleet", "query", "trip", "status"],
    passage:
      "The SIWI AI Fleet Assistant runs as a dedicated Python and FastAPI backend connected to MongoDB and existing GPS tracking services. Instead of letting an LLM guess operational metrics, it uses structured tool-calling workflows to retrieve live vehicle telemetry, trip summaries, and fleet status.",
  },
  {
    docId: "DOC-03",
    title: "MEDIX Healthcare Field CRM",
    section: "Mobile & Backend",
    keywords: ["medix", "crm", "react", "native", "expo", "typescript", "zustand", "flask", "jwt", "otp", "whatsapp", "excel", "sheetjs", "ai"],
    passage:
      "MEDIX is a 16-screen cross-platform healthcare field-sales CRM built with React Native (Expo), TypeScript, Zustand, and React Native Maps alongside a Python/Flask and MongoDB backend with JWT auth, email OTP registration, call-duration tracking, WhatsApp templates, SheetJS bulk Excel geocoding imports, and 8 AI assistant modules.",
  },
  {
    docId: "DOC-04",
    title: "BLE Sensor Configurator & UART",
    section: "IoT Hardware Utility",
    keywords: ["ble", "bluetooth", "uart", "serial", "qr", "sensor", "hardware", "android", "id", "card", "student"],
    passage:
      "The Android BLE Sensor Configurator pairs physical devices via QR code identification, discovers Bluetooth Low Energy peripherals, communicates over UART serial interfaces to read hardware parameters and configure external sensors, and detects BLE student attendance cards.",
  },
  {
    docId: "DOC-05",
    title: "School Suite & Live Bus Tracking",
    section: "EdTech & Socket.IO",
    keywords: ["school", "bus", "parent", "teacher", "admin", "socket", "socketio", "leaflet", "react", "node", "ble", "attendance"],
    passage:
      "The School Management Application Suite combines Parent, Teacher, and Administrator native Android apps with BLE student ID card attendance and parent notifications, paired with a React.js, Node.js, MongoDB, Socket.IO, and React Leaflet web application for live school bus monitoring.",
  },
  {
    docId: "DOC-06",
    title: "AttendancePro & OpenStreetMap Geofencing",
    section: "Location Intelligence",
    keywords: ["osmdroid", "openstreetmap", "openrouteservice", "nominatim", "geofence", "off-route", "zxing", "barcode", "attendance", "sql"],
    passage:
      "AttendancePro uses OSMDroid, OpenStreetMap, Nominatim location search, and OpenRouteService route calculation to provide geofence boundary alerts, off-route detection, and GPS + ZXing barcode-verified attendance backed by SQL storage.",
  },
];

const STOP_WORDS = new Set([
  "the", "a", "an", "is", "are", "was", "were", "in", "on", "of", "to", "for", "and", "or",
  "how", "what", "does", "do", "with", "about", "explain", "tell", "me", "my", "your", "use",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+/.-]+/g, " ")
    .split(/\s+/)
    .filter((tok) => tok.length >= 2 && !STOP_WORDS.has(tok));
}

export async function POST(req: NextRequest) {
  const started = Date.now();
  const rate = checkRateLimit(getClientKey(req.headers));
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please wait a minute before trying again." },
      { status: 429 }
    );
  }

  let body: { query?: unknown };
  try {
    body = (await req.json()) as { query?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = sanitizeUserQuery(body.query);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const query = parsed.query;
  const tokens = tokenize(query);

  const scored = SAMPLE_CORPUS.map((doc) => {
    const passageLower = doc.passage.toLowerCase();
    const titleLower = doc.title.toLowerCase();
    let score = 0;

    for (const tok of tokens) {
      if (doc.keywords.some((kw) => kw === tok || kw.includes(tok) || tok.includes(kw))) {
        score += 3;
      }
      if (titleLower.includes(tok)) {
        score += 2.5;
      }
      if (passageLower.includes(tok)) {
        score += 1.5;
      }
    }

    const normalized = tokens.length > 0 ? Number((score / (tokens.length * 4)).toFixed(2)) : 0;
    return {
      docId: doc.docId,
      title: doc.title,
      section: doc.section,
      score: Math.min(0.99, normalized),
      rawScore: score,
      passage: doc.passage,
    };
  })
    .filter((item) => item.rawScore >= 2.5)
    .sort((a, b) => b.rawScore - a.rawScore)
    .slice(0, 2);

  if (scored.length === 0) {
    return NextResponse.json({
      mode: "SERVER_SIDE_LEXICAL_RETRIEVAL_DEMO",
      query,
      queryTokens: tokens,
      grounded: false,
      retrievedChunks: [],
      citations: [],
      answer:
        "Cannot ground an answer from the sample knowledge collection. No retrieved passage met the relevance threshold for this query—a grounded RAG system refuses rather than fabricating details.",
      latencyMs: Math.max(1, Date.now() - started),
      remainingQuota: rate.remaining,
    });
  }

  const top = scored[0];
  const citations = scored.map((c) => `[${c.docId}: ${c.title}]`);

  return NextResponse.json({
    mode: "SERVER_SIDE_LEXICAL_RETRIEVAL_DEMO",
    query,
    queryTokens: tokens,
    grounded: true,
    retrievedChunks: scored.map(({ docId, title, section, score, passage }) => ({
      docId,
      title,
      section,
      score,
      passage,
    })),
    citations,
    answer: `Grounded synthesis from retrieved knowledge ${citations.join(" ")}: ${top.passage}`,
    latencyMs: Math.max(1, Date.now() - started),
    remainingQuota: rate.remaining,
  });
}
