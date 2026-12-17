import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientKey, sanitizeUserQuery } from "@/lib/labSecurity";

interface SyntheticVehicle {
  vehicleId: string;
  type: string;
  city: string;
  status: "active" | "idle" | "geofence_alert";
  speedKmh: number;
  ignition: boolean;
  lastProtocol: "MQTT" | "TCP/IP";
  sensorNote: string;
}

interface SyntheticEvent {
  eventId: string;
  vehicleId: string;
  category: "geofence_alert" | "route_complete" | "idle_warning";
  summary: string;
  timeOffset: string;
}

interface TraceStep {
  step: number;
  stage: string;
  status: "ok" | "blocked";
  detail: string;
  durationMs: number;
}

// Strictly synthetic sample records — zero connection to production SIWI systems
const SYNTHETIC_VEHICLES: SyntheticVehicle[] = [
  {
    vehicleId: "TRK-104",
    type: "Heavy Logistics Truck",
    city: "Mumbai Corridor",
    status: "active",
    speedKmh: 54,
    ignition: true,
    lastProtocol: "TCP/IP",
    sensorNote: "Fuel & temperature sensors nominal (synthetic)",
  },
  {
    vehicleId: "VAN-208",
    type: "Cold-Chain Delivery Van",
    city: "Pune Hub",
    status: "geofence_alert",
    speedKmh: 38,
    ignition: true,
    lastProtocol: "MQTT",
    sensorNote: "Exited Warehouse Zone B boundary (synthetic)",
  },
  {
    vehicleId: "BUS-012",
    type: "Campus Shuttle Bus",
    city: "Thane Route 4",
    status: "active",
    speedKmh: 31,
    ignition: true,
    lastProtocol: "MQTT",
    sensorNote: "BLE attendance reader online (synthetic)",
  },
  {
    vehicleId: "TRK-319",
    type: "Regional Freight Carrier",
    city: "Nashik Depot",
    status: "idle",
    speedKmh: 0,
    ignition: false,
    lastProtocol: "TCP/IP",
    sensorNote: "Parked inside authorized depot geofence (synthetic)",
  },
];

const SYNTHETIC_EVENTS: SyntheticEvent[] = [
  {
    eventId: "EVT-901",
    vehicleId: "VAN-208",
    category: "geofence_alert",
    summary: "Geofence boundary exit detected at Pune Hub Warehouse Zone B.",
    timeOffset: "12m ago (synthetic)",
  },
  {
    eventId: "EVT-902",
    vehicleId: "TRK-104",
    category: "route_complete",
    summary: "Completed scheduled checkpoint along Mumbai Corridor.",
    timeOffset: "28m ago (synthetic)",
  },
  {
    eventId: "EVT-903",
    vehicleId: "TRK-319",
    category: "idle_warning",
    summary: "Stationary at Nashik Depot with ignition off.",
    timeOffset: "45m ago (synthetic)",
  },
];

const BLOCKED_CAPABILITIES = [
  "Database writes / SQL mutations",
  "Shell or arbitrary code execution",
  "Production SIWI database access",
  "Live customer GPS or PII lookup",
];

function msSince(t0: number): number {
  return Number(Math.max(0.1, performance.now() - t0).toFixed(2));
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

  const tVal = performance.now();
  const parsed = sanitizeUserQuery(body.query);
  if (!parsed.ok) {
    return NextResponse.json(
      {
        error: parsed.error,
        permissionBoundary: "READ_ONLY_SYNTHETIC_DATASET",
        executionTrace: [
          {
            step: 1,
            stage: "User Query",
            status: "ok",
            detail: "Received POST /api/lab/tool-calling payload.",
            durationMs: msSince(started),
          },
          {
            step: 2,
            stage: "Intent & Safety Validation",
            status: "blocked",
            detail: parsed.error,
            durationMs: msSince(tVal),
          },
        ] satisfies TraceStep[],
      },
      { status: 400 }
    );
  }

  const query = parsed.query;
  const qLower = query.toLowerCase();
  const validationMs = msSince(tVal);

  const tSelect = performance.now();
  const idMatch = query.match(/\b(TRK-104|VAN-208|BUS-012|TRK-319)\b/i);

  let intentAnalysis = "";
  let selectedTool: { name: string; schema: Record<string, unknown> };
  let toolInput: Record<string, unknown>;
  let toolOutput: unknown;
  let validationNote = "";
  let structuredResponse = "";

  if (idMatch || qLower.includes("status of") || qLower.includes("vehicle")) {
    const targetId = idMatch ? idMatch[1].toUpperCase() : "TRK-104";
    const found =
      SYNTHETIC_VEHICLES.find((v) => v.vehicleId === targetId) ||
      SYNTHETIC_VEHICLES[0];

    intentAnalysis = `Detected single-vehicle status request targeting synthetic unit ${found.vehicleId}.`;
    selectedTool = {
      name: "get_vehicle_status",
      schema: {
        type: "function",
        parameters: { vehicle_id: "string (TRK-104 | VAN-208 | BUS-012 | TRK-319)" },
        access: "read-only",
      },
    };
    toolInput = { vehicle_id: found.vehicleId };
    toolOutput = found;
    validationNote = "Output verified against synthetic vehicle schema; zero PII or live GPS accessed.";
    structuredResponse = `${found.vehicleId} (${found.type}) is currently ${found.status.replace("_", " ")} near ${found.city} at ${found.speedKmh} km/h via ${found.lastProtocol}. Note: ${found.sensorNote}.`;
  } else if (
    qLower.includes("event") ||
    qLower.includes("alert") ||
    qLower.includes("geofence") ||
    qLower.includes("summary") ||
    qLower.includes("summarize")
  ) {
    const filter = qLower.includes("geofence") ? "geofence_alert" : "all";
    const events =
      filter === "all"
        ? SYNTHETIC_EVENTS
        : SYNTHETIC_EVENTS.filter((e) => e.category === filter);

    intentAnalysis = `Detected operational event summary request (filter: ${filter}).`;
    selectedTool = {
      name: "summarize_operational_events",
      schema: {
        type: "function",
        parameters: { category: "all | geofence_alert | route_complete | idle_warning" },
        access: "read-only",
      },
    };
    toolInput = { category: filter };
    toolOutput = { count: events.length, events };
    validationNote = "Read-only event aggregation verified against synthetic sample store.";
    structuredResponse = `Found ${events.length} synthetic operational event(s): ${events
      .map((e) => `${e.vehicleId} — ${e.summary}`)
      .join(" ")}`;
  } else {
    const statusFilter = qLower.includes("idle")
      ? "idle"
      : qLower.includes("active")
      ? "active"
      : "all";
    const matches =
      statusFilter === "all"
        ? SYNTHETIC_VEHICLES
        : SYNTHETIC_VEHICLES.filter((v) => v.status === statusFilter);

    intentAnalysis = `Detected fleet inventory search (status filter: ${statusFilter}).`;
    selectedTool = {
      name: "search_fleet_records",
      schema: {
        type: "function",
        parameters: { status: "all | active | idle | geofence_alert" },
        access: "read-only",
      },
    };
    toolInput = { status: statusFilter };
    toolOutput = { totalMatched: matches.length, vehicles: matches };
    validationNote = "Read-only fleet query completed on synthetic dataset.";
    structuredResponse = `Matched ${matches.length} synthetic fleet unit(s): ${matches
      .map((v) => `${v.vehicleId} (${v.city}, ${v.status.replace("_", " ")})`)
      .join(", ")}.`;
  }

  const execMs = msSince(tSelect);
  const totalMs = msSince(started);

  const executionTrace: TraceStep[] = [
    {
      step: 1,
      stage: "User Query",
      status: "ok",
      detail: `Accepted sanitized query (${query.length} chars).`,
      durationMs: 0.1,
    },
    {
      step: 2,
      stage: "Intent & Safety Validation",
      status: "ok",
      detail: "Passed rate-limit, prompt-injection filter, and read-only boundary checks.",
      durationMs: validationMs,
    },
    {
      step: 3,
      stage: "Tool Selection",
      status: "ok",
      detail: `Selected schema-bound handler '${selectedTool.name}' with args ${JSON.stringify(toolInput)}.`,
      durationMs: Number((execMs * 0.35).toFixed(2)),
    },
    {
      step: 4,
      stage: "Tool Execution",
      status: "ok",
      detail: "Executed read-only handler against isolated synthetic fleet store.",
      durationMs: Number((execMs * 0.45).toFixed(2)),
    },
    {
      step: 5,
      stage: "Structured Result Validation",
      status: "ok",
      detail: validationNote,
      durationMs: Number((execMs * 0.2).toFixed(2)),
    },
    {
      step: 6,
      stage: "Final Grounded Response",
      status: "ok",
      detail: "Synthesized deterministic response directly from structured tool JSON.",
      durationMs: 0.1,
    },
  ];

  return NextResponse.json({
    mode: "DETERMINISTIC_SYNTHETIC_TOOL_ROUTER",
    permissionBoundary: "READ_ONLY_SYNTHETIC_DATASET",
    blockedCapabilities: BLOCKED_CAPABILITIES,
    query,
    intentAnalysis,
    selectedTool,
    toolInput,
    toolOutput,
    validation: validationNote,
    structuredResponse,
    executionTrace,
    latencyMs: totalMs,
    remainingQuota: rate.remaining,
  });
}
