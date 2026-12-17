import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientKey } from "@/lib/labSecurity";

const PROTOCOL_VERSION = "2024-11-05";

const MCP_TOOLS = [
  {
    name: "get_vehicle_telemetry",
    description: "Read-only lookup of synthetic vehicle telemetry by vehicle_id.",
    inputSchema: {
      type: "object",
      properties: {
        vehicle_id: {
          type: "string",
          enum: ["TRK-104", "VAN-208", "BUS-012"],
        },
      },
      required: ["vehicle_id"],
      additionalProperties: false,
    },
  },
  {
    name: "list_geofence_alerts",
    description: "List synthetic operational alerts filtered by optional category.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["all", "geofence_alert", "idle_warning"],
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "get_system_architecture_doc",
    description: "Retrieve verified architecture summary for a portfolio system.",
    inputSchema: {
      type: "object",
      properties: {
        system_id: {
          type: "string",
          enum: ["siwi-gps", "siwi-ai", "medix"],
        },
      },
      required: ["system_id"],
      additionalProperties: false,
    },
  },
];

const SYNTHETIC_FLEET: Record<string, Record<string, unknown>> = {
  "TRK-104": {
    vehicle_id: "TRK-104",
    type: "Heavy Logistics Truck",
    corridor: "Mumbai Corridor",
    status: "active",
    speed_kmh: 54,
    protocol: "TCP/IP",
    synthetic: true,
  },
  "VAN-208": {
    vehicle_id: "VAN-208",
    type: "Cold-Chain Delivery Van",
    corridor: "Pune Hub",
    status: "geofence_alert",
    speed_kmh: 38,
    protocol: "MQTT",
    synthetic: true,
  },
  "BUS-012": {
    vehicle_id: "BUS-012",
    type: "Campus Shuttle Bus",
    corridor: "Thane Route 4",
    status: "active",
    speed_kmh: 31,
    protocol: "MQTT",
    synthetic: true,
  },
};

const SYNTHETIC_ALERTS = [
  {
    alert_id: "EVT-901",
    vehicle_id: "VAN-208",
    category: "geofence_alert",
    detail: "Exited Warehouse Zone B synthetic boundary.",
    synthetic: true,
  },
  {
    alert_id: "EVT-903",
    vehicle_id: "TRK-319",
    category: "idle_warning",
    detail: "Stationary at Nashik Depot with ignition off.",
    synthetic: true,
  },
];

const ARCH_DOCS: Record<string, string> = {
  "siwi-gps":
    "Multi-protocol GPS ingestion (MQTT & TCP/IP) -> Python/FastAPI -> MongoDB -> Native Android Java fleet app.",
  "siwi-ai":
    "Dedicated Python/FastAPI conversational AI backend using structured LLM tool-calling over MongoDB and GPS APIs.",
  medix:
    "16-screen React Native (Expo) + TypeScript + Zustand mobile CRM with Python/Flask + MongoDB backend and 8 AI modules.",
};

export async function POST(req: NextRequest) {
  const started = performance.now();
  const rate = checkRateLimit(getClientKey(req.headers));
  if (!rate.allowed) {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32000, message: "Rate limit exceeded." },
      },
      { status: 429 }
    );
  }

  let body: { jsonrpc?: string; id?: string | number | null; method?: string; params?: Record<string, unknown> };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } },
      { status: 400 }
    );
  }

  const reqId = body.id ?? 1;
  const method = body.method ?? "";
  const params = body.params ?? {};
  const latencyMs = () => Number(Math.max(0.1, performance.now() - started).toFixed(2));

  if (method === "initialize") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id: reqId,
      result: {
        protocolVersion: PROTOCOL_VERSION,
        serverInfo: {
          name: "deepak-portfolio-mcp-server",
          version: "1.0.0",
          transport: "HTTP JSON-RPC 2.0 (companion stdio server in ai-engineering/mcp_server/server.py)",
        },
        capabilities: { tools: { listChanged: false } },
      },
      meta: { latencyMs: latencyMs(), permissionBoundary: "READ_ONLY_SYNTHETIC_MCP" },
    });
  }

  if (method === "tools/list") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id: reqId,
      result: { tools: MCP_TOOLS },
      meta: { latencyMs: latencyMs(), permissionBoundary: "READ_ONLY_SYNTHETIC_MCP" },
    });
  }

  if (method === "tools/call") {
    const name = String(params.name ?? "");
    const args = (params.arguments ?? {}) as Record<string, unknown>;

    if (name === "get_vehicle_telemetry") {
      const vid = String(args.vehicle_id ?? "").toUpperCase();
      if (!SYNTHETIC_FLEET[vid]) {
        return NextResponse.json({
          jsonrpc: "2.0",
          id: reqId,
          result: {
            isError: true,
            content: [{ type: "text", text: `Invalid vehicle_id '${vid}'. Allowed: TRK-104, VAN-208, BUS-012.` }],
          },
          meta: { latencyMs: latencyMs(), permissionBoundary: "READ_ONLY_SYNTHETIC_MCP" },
        });
      }
      return NextResponse.json({
        jsonrpc: "2.0",
        id: reqId,
        result: {
          isError: false,
          content: [{ type: "text", text: JSON.stringify(SYNTHETIC_FLEET[vid], null, 2) }],
        },
        meta: { latencyMs: latencyMs(), permissionBoundary: "READ_ONLY_SYNTHETIC_MCP" },
      });
    }

    if (name === "list_geofence_alerts") {
      const cat = String(args.category ?? "all");
      const items = cat === "all" ? SYNTHETIC_ALERTS : SYNTHETIC_ALERTS.filter((a) => a.category === cat);
      return NextResponse.json({
        jsonrpc: "2.0",
        id: reqId,
        result: {
          isError: false,
          content: [{ type: "text", text: JSON.stringify({ category: cat, count: items.length, alerts: items }, null, 2) }],
        },
        meta: { latencyMs: latencyMs(), permissionBoundary: "READ_ONLY_SYNTHETIC_MCP" },
      });
    }

    if (name === "get_system_architecture_doc") {
      const sid = String(args.system_id ?? "");
      if (!ARCH_DOCS[sid]) {
        return NextResponse.json({
          jsonrpc: "2.0",
          id: reqId,
          result: {
            isError: true,
            content: [{ type: "text", text: `Unknown system_id '${sid}'. Allowed: siwi-gps, siwi-ai, medix.` }],
          },
          meta: { latencyMs: latencyMs(), permissionBoundary: "READ_ONLY_SYNTHETIC_MCP" },
        });
      }
      return NextResponse.json({
        jsonrpc: "2.0",
        id: reqId,
        result: {
          isError: false,
          content: [{ type: "text", text: JSON.stringify({ system_id: sid, summary: ARCH_DOCS[sid] }, null, 2) }],
        },
        meta: { latencyMs: latencyMs(), permissionBoundary: "READ_ONLY_SYNTHETIC_MCP" },
      });
    }

    return NextResponse.json({
      jsonrpc: "2.0",
      id: reqId,
      result: {
        isError: true,
        content: [
          {
            type: "text",
            text: `Blocked: tool '${name}' is not registered in this read-only MCP server.`,
          },
        ],
      },
      meta: { latencyMs: latencyMs(), permissionBoundary: "READ_ONLY_SYNTHETIC_MCP" },
    });
  }

  return NextResponse.json(
    {
      jsonrpc: "2.0",
      id: reqId,
      error: { code: -32601, message: `Method not found: ${method}` },
    },
    { status: 400 }
  );
}
