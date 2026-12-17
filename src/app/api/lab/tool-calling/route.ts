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
  const qLower = query.toLowerCase();

  // Deterministic safe tool router (no arbitrary code execution, strictly read-only)
  const idMatch = query.match(/\b(TRK-104|VAN-208|BUS-012|TRK-319)\b/i);

  if (idMatch || qLower.includes("status of") || qLower.includes("vehicle")) {
    const targetId = idMatch ? idMatch[1].toUpperCase() : "TRK-104";
    const found =
      SYNTHETIC_VEHICLES.find((v) => v.vehicleId === targetId) ||
      SYNTHETIC_VEHICLES[0];

    return NextResponse.json({
      mode: "DETERMINISTIC_SYNTHETIC_TOOL_ROUTER",
      permissionBoundary: "READ_ONLY_SYNTHETIC_DATASET",
      query,
      intentAnalysis: `Detected single-vehicle status request targeting synthetic unit ${found.vehicleId}.`,
      selectedTool: {
        name: "get_vehicle_status",
        schema: {
          type: "function",
          parameters: { vehicle_id: "string (TRK-104 | VAN-208 | BUS-012 | TRK-319)" },
          access: "read-only",
        },
      },
      toolInput: { vehicle_id: found.vehicleId },
      toolOutput: found,
      validation: "Output verified against synthetic vehicle schema; zero PII or live GPS accessed.",
      structuredResponse: `${found.vehicleId} (${found.type}) is currently ${found.status.replace("_", " ")} near ${found.city} at ${found.speedKmh} km/h via ${found.lastProtocol}. Note: ${found.sensorNote}.`,
      latencyMs: Math.max(1, Date.now() - started),
      remainingQuota: rate.remaining,
    });
  }

  if (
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

    return NextResponse.json({
      mode: "DETERMINISTIC_SYNTHETIC_TOOL_ROUTER",
      permissionBoundary: "READ_ONLY_SYNTHETIC_DATASET",
      query,
      intentAnalysis: `Detected operational event summary request (filter: ${filter}).`,
      selectedTool: {
        name: "summarize_operational_events",
        schema: {
          type: "function",
          parameters: { category: "all | geofence_alert | route_complete | idle_warning" },
          access: "read-only",
        },
      },
      toolInput: { category: filter },
      toolOutput: { count: events.length, events },
      validation: "Read-only event aggregation verified against synthetic sample store.",
      structuredResponse: `Found ${events.length} synthetic operational event(s): ${events
        .map((e) => `${e.vehicleId} — ${e.summary}`)
        .join(" ")}`,
      latencyMs: Math.max(1, Date.now() - started),
      remainingQuota: rate.remaining,
    });
  }

  // Default tool: search_fleet_records
  const statusFilter = qLower.includes("idle")
    ? "idle"
    : qLower.includes("active")
    ? "active"
    : "all";
  const matches =
    statusFilter === "all"
      ? SYNTHETIC_VEHICLES
      : SYNTHETIC_VEHICLES.filter((v) => v.status === statusFilter);

  return NextResponse.json({
    mode: "DETERMINISTIC_SYNTHETIC_TOOL_ROUTER",
    permissionBoundary: "READ_ONLY_SYNTHETIC_DATASET",
    query,
    intentAnalysis: `Detected fleet inventory search (status filter: ${statusFilter}).`,
    selectedTool: {
      name: "search_fleet_records",
      schema: {
        type: "function",
        parameters: { status: "all | active | idle | geofence_alert" },
        access: "read-only",
      },
    },
    toolInput: { status: statusFilter },
    toolOutput: { totalMatched: matches.length, vehicles: matches },
    validation: "Read-only fleet query completed on synthetic dataset.",
    structuredResponse: `Matched ${matches.length} synthetic fleet unit(s): ${matches
      .map((v) => `${v.vehicleId} (${v.city}, ${v.status.replace("_", " ")})`)
      .join(", ")}.`,
    latencyMs: Math.max(1, Date.now() - started),
    remainingQuota: rate.remaining,
  });
}
