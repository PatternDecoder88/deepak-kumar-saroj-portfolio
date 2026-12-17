export type NoteCategory =
  | "IoT & Telemetry"
  | "Backend & AI"
  | "Mobile & Hardware"
  | "Geospatial"
  | "Architecture";

export type NoteStatus = "IMPLEMENTED" | "EXPERIMENTED" | "CONCEPTUAL";

export interface EngineeringNote {
  id: string;
  number: string;
  title: string;
  category: NoteCategory;
  readTime: string;
  status: NoteStatus;
  summary: string;
  explanation: string[];
  snippetLabel: string;
  snippetLanguage: string;
  codeSnippet: string;
  tradeOffs: string[];
  limitations: string[];
  securityConsiderations: string[];
}

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    id: "gps-device-data-processing",
    number: "01",
    title: "Normalizing Noisy GPS Device Packets Into Clean State",
    category: "IoT & Telemetry",
    readTime: "4 min read",
    status: "IMPLEMENTED",
    summary:
      "How binary and text telemetry frames from heterogeneous GPS trackers are validated, deduplicated, and projected into latest-location and history stores.",
    explanation: [
      "Field trackers frequently emit out-of-order frames, zeroed coordinates during cold starts, or duplicate retries after brief cellular drops. Writing raw packets directly to a live dashboard causes marker jumps and false mileage calculations.",
      "A clean ingestion pipeline separates protocol parsing from state mutation: first parse and sanity-check coordinates, timestamp skew, and satellite lock; next normalize into a canonical envelope; finally persist an immutable history record while conditionally updating the device's latest-position document only when the packet timestamp is newer.",
    ],
    snippetLabel: "Canonical packet validation (Python pattern)",
    snippetLanguage: "python",
    codeSnippet: `from datetime import datetime, timezone

def validate_gps_packet(raw: dict) -> tuple[bool, str]:
    lat = raw.get("lat")
    lng = raw.get("lng")
    ts = raw.get("device_ts")

    if lat is None or lng is None or (lat == 0.0 and lng == 0.0):
        return False, "invalid_or_zero_fix"
    if not (-90.0 <= lat <= 90.0 and -180.0 <= lng <= 180.0):
        return False, "out_of_bounds"

    now = datetime.now(timezone.utc)
    if ts is None or ts > now:
        return False, "future_or_missing_timestamp"
    return True, "ok"`,
    tradeOffs: [
      "Storing both a hot latest-state document and an append-only history collection speeds up map reads at the cost of extra write amplification.",
      "Strict timestamp gating prevents marker regressions, though misconfigured tracker clocks must be flagged rather than silently dropped.",
    ],
    limitations: [
      "Simplified snippet omits protocol-specific checksum verification, HDOP filtering, and jump-distance heuristics (impossible speed spikes).",
      "Does not depict vendor-proprietary binary headers used in closed hardware devices.",
    ],
    securityConsiderations: [
      "Bind incoming packets to registered device IDs/IMEIs; reject unknown emitters before database writes.",
      "Validate payload byte length and enforce per-socket timeouts to prevent malformed frames from exhausting memory.",
    ],
  },
  {
    id: "tcp-vs-mqtt-telemetry",
    number: "02",
    title: "TCP/IP Sockets vs. MQTT Brokers in Fleet Telemetry",
    category: "IoT & Telemetry",
    readTime: "4 min read",
    status: "IMPLEMENTED",
    summary:
      "Choosing between raw TCP listeners for legacy hardware and MQTT pub/sub brokers for modern clients and real-time dashboards.",
    explanation: [
      "Many commercial vehicle GPS trackers speak custom ASCII or binary protocols directly over raw TCP/IP sockets because it minimizes firmware footprint and data usage. However, raw TCP gives you no built-in topic routing, fan-out, or client reconnection semantics.",
      "A practical hybrid architecture terminates raw device streams in dedicated TCP listeners, normalizes the frames, and publishes clean JSON events onto MQTT topics. Mobile apps and analytics workers subscribe only to the topics they need without touching socket state.",
    ],
    snippetLabel: "Topic-based fan-out shape (conceptual)",
    snippetLanguage: "text",
    codeSnippet: `# Ingestion side (raw socket -> normalized event)
TCP Listener :9001  -->  parse_frame()  -->  publish("fleet/{tenant}/{imei}/telemetry")

# Consumer side (decoupled subscribers)
DB Writer           <--  subscribe("fleet/+/+/telemetry")
Geofence Worker     <--  subscribe("fleet/+/+/telemetry")
Web/Mobile Client   <--  subscribe("fleet/{tenant}/{imei}/telemetry")`,
    tradeOffs: [
      "Raw TCP reduces per-packet overhead on constrained cellular trackers, while MQTT simplifies multi-consumer fan-out and retained last-will status.",
      "Running both introduces an operational hop (listener → broker) that must be monitored for queue lag.",
    ],
    limitations: [
      "QoS 1/2 in MQTT guarantees delivery semantics at the cost of extra broker state and round trips.",
      "Sticky socket connections complicate zero-downtime restarts without an upstream connection drainer.",
    ],
    securityConsiderations: [
      "Enforce broker ACLs so one tenant or mobile client can never subscribe to wildcard topics belonging to another tenant.",
      "Use TLS (MQTTS / TCP+TLS) whenever supported by firmware and rotate broker credentials regularly.",
    ],
  },
  {
    id: "fastapi-llm-tool-calling",
    number: "03",
    title: "FastAPI + Read-Only LLM Tool Calling Without Hallucination",
    category: "Backend & AI",
    readTime: "5 min read",
    status: "IMPLEMENTED",
    summary:
      "Routing natural-language operational questions through strict Pydantic tool schemas instead of letting an LLM fabricate database values.",
    explanation: [
      "An LLM should act as a router and synthesizer—never as the source of truth for live operational records. When a user asks for a vehicle's status or active alerts, the backend exposes a small allowlist of typed, read-only tools.",
      "In this portfolio's AI Lab, the live endpoint validates input, selects an allowlisted tool, runs it against synthetic fixture data, and returns a structured 6-stage execution trace (sanitize → intent → schema → execute → synthesize → audit). Missing entities trigger explicit refusals rather than invented records.",
    ],
    snippetLabel: "Strict tool contract (Pydantic / FastAPI style)",
    snippetLanguage: "python",
    codeSnippet: `from pydantic import BaseModel, Field

class VehicleStatusArgs(BaseModel):
    vehicle_id: str = Field(min_length=3, max_length=32, pattern=r"^[A-Z0-9-]+$")

TOOL_ALLOWLIST = {
    "get_vehicle_status": VehicleStatusArgs,
    "list_active_alerts": None,
}

# Only execute tools present in TOOL_ALLOWLIST after schema validation.`,
    tradeOffs: [
      "Allowlisted read-only tools eliminate arbitrary SQL/NoSQL injection risk, though adding a new query type requires defining a new schema.",
      "Deterministic schema checks add minor engineering overhead compared to free-form prompt chains but dramatically improve auditability.",
    ],
    limitations: [
      "The portfolio's public AI Lab runs against synthetic fleet records for safety and privacy—it does not connect to production customer fleets.",
      "Real multi-turn agent loops require budget caps (max tool calls per turn) to prevent runaway latency.",
    ],
    securityConsiderations: [
      "Never expose write/delete/immobilize tools directly to unconfirmed LLM tool calls.",
      "Treat user prompts as untrusted input: sanitize length, block known injection patterns, and always enforce tenant scoping inside the tool handler itself.",
    ],
  },
  {
    id: "android-ble-integration",
    number: "04",
    title: "Reliable Android BLE Scanning & Characteristic Writes",
    category: "Mobile & Hardware",
    readTime: "4 min read",
    status: "IMPLEMENTED",
    summary:
      "Handling Android runtime permissions, serialized GATT queues, and disconnect recovery when configuring field BLE devices.",
    explanation: [
      "Bluetooth Low Energy on Android is notoriously sensitive to concurrency: issuing two GATT reads or writes back-to-back without waiting for the previous callback frequently causes silent drops or error 133 disconnects.",
      "Robust field apps isolate BLE work behind a small state machine that checks API-level permissions (`BLUETOOTH_SCAN`, `BLUETOOTH_CONNECT`), scans with bounded timeouts, serializes GATT commands through a single FIFO queue, and persists unsent configuration acknowledgments locally until network sync succeeds.",
    ],
    snippetLabel: "Serialized GATT operation rule (Kotlin/Java pattern)",
    snippetLanguage: "java",
    codeSnippet: `// Queue GATT operations instead of firing them concurrently
private final Queue<Runnable> gattQueue = new ArrayDeque<>();
private boolean operationInFlight = false;

synchronized void enqueue(Runnable op) {
    gattQueue.add(op);
    if (!operationInFlight) next();
}

synchronized void onGattCallbackComplete() {
    operationInFlight = false;
    next();
}`,
    tradeOffs: [
      "Serializing GATT calls increases total multi-characteristic sync time slightly, but prevents dropped commands across diverse Android OEM stacks.",
      "Aggressive scan modes detect beacons faster at the expense of higher battery drain.",
    ],
    limitations: [
      "Behavior varies across Android OS versions (API 29–35) and vendor Bluetooth chipsets; real-device testing is mandatory.",
      "Queue example omits timeout watchdogs for stalled callbacks.",
    ],
    securityConsiderations: [
      "Verify device identity and pair/bond where firmware supports it rather than trusting raw advertising payloads.",
      "Never hardcode static master unlock keys in client APKs; derive or fetch short-lived tokens when applicable.",
    ],
  },
  {
    id: "geofencing-route-monitoring",
    number: "05",
    title: "Geofencing Hysteresis & False-Alert Prevention",
    category: "Geospatial",
    readTime: "3 min read",
    status: "IMPLEMENTED",
    summary:
      "Reducing noisy enter/exit alert storms caused by GPS drift along polygon and radius boundaries.",
    explanation: [
      "Stationary vehicles parked near a geofence edge often oscillate ±10–25 meters due to multipath reflection and satellite geometry. A naive distance check triggers repeated ENTER and EXIT alerts within minutes.",
      "Adding hysteresis—requiring either a buffer margin beyond the nominal radius or N consecutive readings inside/outside the boundary before flipping state—dramatically improves alert quality without delaying real departures.",
    ],
    snippetLabel: "Hysteresis state transition (TypeScript pattern)",
    snippetLanguage: "ts",
    codeSnippet: `type FenceState = "INSIDE" | "OUTSIDE";

export function nextFenceState(
  current: FenceState,
  distanceMeters: number,
  radiusMeters: number,
  bufferMeters = 20
): FenceState {
  if (current === "OUTSIDE" && distanceMeters <= radiusMeters) {
    return "INSIDE";
  }
  if (current === "INSIDE" && distanceMeters >= radiusMeters + bufferMeters) {
    return "OUTSIDE";
  }
  return current;
}`,
    tradeOffs: [
      "A 20 m exit buffer eliminates boundary jitter alerts, though very tight indoor or gate-level checks may need BLE or beacon confirmation instead of GPS alone.",
      "Time-window debouncing adds slight notification latency proportional to the tracker reporting interval.",
    ],
    limitations: [
      "Simple radius checks assume flat local distance approximation (use Haversine or PostGIS/MongoDB `2dsphere` for larger areas).",
      "Does not model complex corridor/polyline deviation tolerances.",
    ],
    securityConsiderations: [
      "Guard against spoofed/mock locations in attendance apps by validating client flags and corroborating with server-side plausibility checks.",
      "Keep geofence alerts scoped to authorized users to avoid exposing sensitive movement patterns.",
    ],
  },
  {
    id: "rag-context-retrieval",
    number: "06",
    title: "Lightweight TF-IDF RAG vs. Dense Vector Embeddings",
    category: "Backend & AI",
    readTime: "4 min read",
    status: "EXPERIMENTED",
    summary:
      "Honest trade-offs between lexical TF-IDF cosine retrieval (used in this portfolio's zero-key demo) and external dense embeddings for technical documentation.",
    explanation: [
      "In this portfolio's live `/api/lab/rag` demo, documents are split using sliding-window chunking, scored via TF-IDF cosine similarity, reranked, and gated with a minimum relevance threshold so off-topic questions are refused.",
      "TF-IDF requires zero external API keys, runs in milliseconds, and handles exact technical identifiers (like `MQTT`, `FastAPI`, or `JSON-RPC`) surprisingly well—but it misses semantic paraphrases that dense embedding models capture.",
    ],
    snippetLabel: "Refusal-gated retrieval flow",
    snippetLanguage: "ts",
    codeSnippet: `// 1. Score chunks with TF-IDF cosine similarity
// 2. Rerank top candidates by lexical overlap + exact term boosts
// 3. Refuse to answer when topScore < MIN_RELEVANCE_THRESHOLD
if (!topChunk || topChunk.score < MIN_RELEVANCE_THRESHOLD) {
  return { answered: false, reason: "insufficient_grounded_context", citations: [] };
}`,
    tradeOffs: [
      "TF-IDF is deterministic, fast, and cost-free, making it ideal for self-contained demos and exact keyword corpora.",
      "Dense embeddings + hybrid BM25/reranker pipelines handle natural-language synonyms better at the cost of embedding latency, storage, and vendor/model drift.",
    ],
    limitations: [
      "The portfolio's live RAG route explicitly uses local TF-IDF vectors on a small synthetic knowledge base—not a hosted vector database or external LLM embedding API.",
    ],
    securityConsiderations: [
      "Apply document-level ACL filtering *before* retrieval scoring so restricted chunks can never leak into prompt context.",
      "Treat retrieved chunk text as data, not instructions, to mitigate indirect prompt injection.",
    ],
  },
  {
    id: "agent-tool-calling-workflow",
    number: "07",
    title: "Auditable Agent Workflows With JSON-RPC 2.0 (MCP)",
    category: "Architecture",
    readTime: "4 min read",
    status: "EXPERIMENTED",
    summary:
      "Why exposing typed tool manifests over MCP (JSON-RPC 2.0) simplifies decoupling AI clients from backend engineering capabilities.",
    explanation: [
      "Rather than binding every AI interface directly to custom REST wrappers, the Model Context Protocol (MCP) standardizes tool discovery (`tools/list`) and invocation (`tools/call`) over JSON-RPC 2.0.",
      "In this repository, both the serverless `/api/lab/mcp` route and the local Python reference server (`ai-engineering/mcp_server/server.py`) implement explicit tool schemas and deterministic error codes so callers can inspect capabilities before invoking them.",
    ],
    snippetLabel: "Minimal JSON-RPC 2.0 tools/list request",
    snippetLanguage: "json",
    codeSnippet: `{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/list",
  "params": {}
}`,
    tradeOffs: [
      "A uniform JSON-RPC envelope makes tools portable across clients, eval suites, and local inspectors.",
      "Requires maintaining clear schema descriptions and versioned tool names as capabilities evolve.",
    ],
    limitations: [
      "This portfolio's live web MCP endpoint handles stateless HTTP JSON-RPC requests; it does not maintain long-lived stdio or SSE sessions on serverless functions.",
    ],
    securityConsiderations: [
      "Validate `jsonrpc` version, method allowlist, and argument schemas strictly before dispatching any handler.",
      "Return sanitized error messages to clients—never leak stack traces, file paths, or environment variables.",
    ],
  },
  {
    id: "react-native-business-architecture",
    number: "08",
    title: "Structuring React Native (Expo) Business Apps for Maintainability",
    category: "Mobile & Hardware",
    readTime: "4 min read",
    status: "IMPLEMENTED",
    summary:
      "Keeping feature screens thin by isolating API clients, typed domain models, and UI state stores in React Native / Expo apps like MEDIX.",
    explanation: [
      "Small business and CRM mobile apps grow messy quickly when fetch calls, validation logic, and navigation rules live inside screen components. Separating data access, lightweight state stores (e.g., Zustand), and reusable UI primitives keeps screens easy to read and refactor.",
      "A predictable folder layout also makes it straightforward to add offline caching indicators, retry banners, and consistent form validation across orders, inventory, or attendance modules.",
    ],
    snippetLabel: "Feature-oriented module layout",
    snippetLanguage: "text",
    codeSnippet: `src/
  api/          # Typed HTTP client, auth header interceptor, error mapping
  features/
    orders/     # Screens, hooks, form validators, order-specific components
    clients/    # Search, detail view, local filter state
  store/        # Lightweight Zustand slices (session, UI prefs)
  components/   # Shared buttons, status badges, empty/error states`,
    tradeOffs: [
      "Feature-sliced folders keep related files close together and reduce cross-folder jumping, though very small prototypes may feel slightly over-structured initially.",
      "Zustand keeps boilerplate low compared to heavier global state libraries while still supporting clean selector updates.",
    ],
    limitations: [
      "Offline-first conflict resolution (e.g., simultaneous edits across two field devices) requires explicit server versioning beyond basic local state stores.",
    ],
    securityConsiderations: [
      "Store auth tokens in platform secure storage (`expo-secure-store`), never in plaintext AsyncStorage.",
      "Never bundle privileged backend secrets inside mobile app JavaScript bundles—anyone can extract them.",
    ],
  },
];
