import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientKey, sanitizeUserQuery } from "@/lib/labSecurity";

interface KnowledgeDoc {
  docId: string;
  title: string;
  section: string;
  passage: string;
}

interface IndexedChunk {
  chunkId: string;
  docId: string;
  title: string;
  section: string;
  text: string;
  tokens: string[];
  vector: Record<string, number>;
}

const SAMPLE_CORPUS: KnowledgeDoc[] = [
  {
    docId: "DOC-01",
    title: "SIWI GPS Telemetry Pipeline",
    section: "Ingestion & Protocols",
    passage:
      "The SIWI Enterprise GPS Tracking Platform ingests multi-protocol GPS tracker frames over MQTT and TCP/IP through Python and FastAPI backend services, stores live and historical coordinates in MongoDB, and serves native Java Android fleet apps with live positions, route replay, geofence alerts, device access control, and automated PDF and Excel reports.",
  },
  {
    docId: "DOC-02",
    title: "SIWI AI Fleet Intelligence Assistant",
    section: "Tool-Calling Architecture",
    passage:
      "The SIWI AI Fleet Intelligence Assistant runs as a dedicated Python and FastAPI backend connected to MongoDB and existing GPS tracking services. Instead of letting an LLM guess operational metrics, it uses structured tool-calling workflows to retrieve live vehicle telemetry, trip summaries, and fleet status.",
  },
  {
    docId: "DOC-03",
    title: "MEDIX Healthcare Field CRM",
    section: "Mobile & Backend",
    passage:
      "MEDIX is a 16-screen cross-platform healthcare field-sales CRM built with React Native Expo, TypeScript, Zustand, and React Native Maps alongside a Python Flask and MongoDB backend with JWT auth, email OTP registration, call-duration tracking, WhatsApp templates, SheetJS bulk Excel geocoding imports, and 8 AI assistant modules.",
  },
  {
    docId: "DOC-04",
    title: "BLE Sensor Configurator & UART",
    section: "IoT Hardware Utility",
    passage:
      "The Android BLE Sensor Configurator pairs physical devices via QR code identification, discovers Bluetooth Low Energy peripherals, communicates over UART serial interfaces to read hardware parameters and configure external sensors, and detects BLE student attendance cards.",
  },
  {
    docId: "DOC-05",
    title: "School Suite & Live Bus Tracking",
    section: "EdTech & Socket.IO",
    passage:
      "The School Management Application Suite combines Parent, Teacher, and Administrator native Android apps with BLE student ID card attendance and parent notifications, paired with a React.js, Node.js, MongoDB, Socket.IO, and React Leaflet web application for live school bus monitoring.",
  },
  {
    docId: "DOC-06",
    title: "AttendancePro & OpenStreetMap Geofencing",
    section: "Location Intelligence",
    passage:
      "AttendancePro uses OSMDroid, OpenStreetMap, Nominatim location search, and OpenRouteService route calculation to provide geofence boundary alerts, off-route detection, and GPS plus ZXing barcode-verified attendance backed by SQL storage.",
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

// Build sliding-window chunks + TF-IDF normalized vectors once at module init
function buildVectorIndex(): { chunks: IndexedChunk[]; idf: Record<string, number> } {
  const rawChunks: Omit<IndexedChunk, "vector">[] = [];
  const chunkWords = 38;
  const overlapWords = 10;
  const step = chunkWords - overlapWords;

  for (const doc of SAMPLE_CORPUS) {
    const words = doc.passage.split(/\s+/);
    let idx = 0;
    let part = 1;
    while (idx < words.length) {
      const seg = words.slice(idx, idx + chunkWords).join(" ");
      rawChunks.push({
        chunkId: `${doc.docId}-C${part}`,
        docId: doc.docId,
        title: doc.title,
        section: doc.section,
        text: seg,
        tokens: tokenize(`${doc.title} ${doc.section} ${seg}`),
      });
      if (idx + chunkWords >= words.length) break;
      idx += step;
      part += 1;
    }
  }

  const df: Record<string, number> = {};
  for (const ch of rawChunks) {
    for (const tok of Array.from(new Set(ch.tokens))) {
      df[tok] = (df[tok] || 0) + 1;
    }
  }

  const n = Math.max(1, rawChunks.length);
  const idf: Record<string, number> = {};
  for (const [tok, count] of Object.entries(df)) {
    idf[tok] = Math.log((n + 1) / (count + 1)) + 1.0;
  }

  const embed = (tokens: string[]): Record<string, number> => {
    const tf: Record<string, number> = {};
    for (const tok of tokens) tf[tok] = (tf[tok] || 0) + 1;
    const vec: Record<string, number> = {};
    let normSq = 0;
    for (const [tok, count] of Object.entries(tf)) {
      const val = (count / Math.max(1, tokens.length)) * (idf[tok] ?? 1.0);
      vec[tok] = val;
      normSq += val * val;
    }
    const norm = Math.sqrt(normSq) || 1;
    for (const tok of Object.keys(vec)) vec[tok] = vec[tok] / norm;
    return vec;
  };

  return {
    idf,
    chunks: rawChunks.map((ch) => ({ ...ch, vector: embed(ch.tokens) })),
  };
}

const INDEX = buildVectorIndex();

function embedQuery(tokens: string[]): Record<string, number> {
  const tf: Record<string, number> = {};
  for (const tok of tokens) tf[tok] = (tf[tok] || 0) + 1;
  const vec: Record<string, number> = {};
  let normSq = 0;
  for (const [tok, count] of Object.entries(tf)) {
    const val = (count / Math.max(1, tokens.length)) * (INDEX.idf[tok] ?? 1.0);
    vec[tok] = val;
    normSq += val * val;
  }
  const norm = Math.sqrt(normSq) || 1;
  for (const tok of Object.keys(vec)) vec[tok] = vec[tok] / norm;
  return vec;
}

function cosineSim(a: Record<string, number>, b: Record<string, number>): number {
  let sum = 0;
  for (const [k, v] of Object.entries(a)) {
    if (b[k]) sum += v * b[k];
  }
  return sum;
}

export async function POST(req: NextRequest) {
  const started = performance.now();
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
  const qTokens = tokenize(query);
  const qSet = new Set(qTokens);
  const qVec = embedQuery(qTokens);

  const scored = INDEX.chunks
    .map((ch) => {
      const cosine = cosineSim(qVec, ch.vector);
      const overlap =
        qSet.size > 0
          ? Array.from(qSet).filter((t) => ch.tokens.includes(t)).length / qSet.size
          : 0;
      const rerankScore = Number((0.72 * cosine + 0.28 * overlap).toFixed(3));
      return {
        chunkId: ch.chunkId,
        docId: ch.docId,
        title: ch.title,
        section: ch.section,
        cosineScore: Number(cosine.toFixed(3)),
        score: rerankScore,
        passage: ch.text,
      };
    })
    .filter((item) => item.score >= 0.16)
    .sort((a, b) => b.score - a.score);

  // Deduplicate by docId keeping highest reranked chunk per document
  const deduped: typeof scored = [];
  const seen = new Set<string>();
  for (const item of scored) {
    if (seen.has(item.docId)) continue;
    seen.add(item.docId);
    deduped.push(item);
    if (deduped.length >= 2) break;
  }

  const latencyMs = Number(Math.max(0.2, performance.now() - started).toFixed(2));
  const pipelineTrace = [
    `1. Ingested ${SAMPLE_CORPUS.length} sample technical docs -> ${INDEX.chunks.length} overlapping chunks`,
    `2. Embedded query into normalized TF-IDF vector (${qTokens.length} terms)`,
    `3. Cosine vector search + lexical overlap reranking (threshold >= 0.16)`,
    deduped.length > 0
      ? `4. Selected ${deduped.length} grounded chunk(s) with inline citations`
      : "4. Zero chunks passed threshold -> triggered strict no-answer refusal",
  ];

  if (deduped.length === 0) {
    return NextResponse.json({
      mode: "SERVER_SIDE_VECTOR_RAG_DEMO",
      demoNote:
        "Runs in-memory TF-IDF cosine vector retrieval + reranking on Vercel; companion Python FastAPI reference service lives in ai-engineering/rag_service/app.py.",
      query,
      queryTokens: qTokens,
      chunksIndexed: INDEX.chunks.length,
      grounded: false,
      retrievedChunks: [],
      citations: [],
      pipelineTrace,
      answer:
        "Cannot ground an answer from the sample knowledge collection. No retrieved chunk met the cosine/rerank threshold (>= 0.16)—a grounded RAG system refuses rather than fabricating details.",
      latencyMs,
      remainingQuota: rate.remaining,
    });
  }

  const top = deduped[0];
  const citations = deduped.map((c) => `[${c.docId}: ${c.title}]`);

  return NextResponse.json({
    mode: "SERVER_SIDE_VECTOR_RAG_DEMO",
    demoNote:
      "Runs in-memory TF-IDF cosine vector retrieval + reranking on Vercel; companion Python FastAPI reference service lives in ai-engineering/rag_service/app.py.",
    query,
    queryTokens: qTokens,
    chunksIndexed: INDEX.chunks.length,
    grounded: true,
    retrievedChunks: deduped,
    citations,
    pipelineTrace,
    answer: `Grounded synthesis from retrieved chunks ${citations.join(" ")}: ${top.passage}`,
    latencyMs,
    remainingQuota: rate.remaining,
  });
}
