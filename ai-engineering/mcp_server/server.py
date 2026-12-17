#!/usr/bin/env python3
"""
Safe Read-Only MCP (Model Context Protocol) JSON-RPC 2.0 Server.
Demonstrates protocol initialization, tool discovery (tools/list),
JSON Schema validation, and read-only synthetic tool execution (tools/call)
over stdio without exposing shell access or production databases.
"""
from __future__ import annotations

import json
import sys
import time
from typing import Any, Dict, List

PROTOCOL_VERSION = "2024-11-05"
SERVER_INFO = {
    "name": "deepak-portfolio-mcp-server",
    "version": "1.0.0",
}

# Strictly synthetic sample fleet and architecture records
SYNTHETIC_FLEET = {
    "TRK-104": {
        "vehicle_id": "TRK-104",
        "type": "Heavy Logistics Truck",
        "corridor": "Mumbai Corridor",
        "status": "active",
        "speed_kmh": 54,
        "ignition": True,
        "protocol": "TCP/IP",
        "synthetic": True,
    },
    "VAN-208": {
        "vehicle_id": "VAN-208",
        "type": "Cold-Chain Delivery Van",
        "corridor": "Pune Hub",
        "status": "geofence_alert",
        "speed_kmh": 38,
        "ignition": True,
        "protocol": "MQTT",
        "synthetic": True,
    },
    "BUS-012": {
        "vehicle_id": "BUS-012",
        "type": "Campus Shuttle Bus",
        "corridor": "Thane Route 4",
        "status": "active",
        "speed_kmh": 31,
        "ignition": True,
        "protocol": "MQTT",
        "synthetic": True,
    },
}

SYNTHETIC_ALERTS = [
    {
        "alert_id": "EVT-901",
        "vehicle_id": "VAN-208",
        "category": "geofence_alert",
        "detail": "Exited Warehouse Zone B synthetic boundary.",
        "synthetic": True,
    },
    {
        "alert_id": "EVT-903",
        "vehicle_id": "TRK-319",
        "category": "idle_warning",
        "detail": "Stationary at Nashik Depot with ignition off.",
        "synthetic": True,
    },
]

ARCHITECTURE_DOCS = {
    "siwi-gps": "Multi-protocol GPS ingestion (MQTT & TCP/IP) -> Python/FastAPI -> MongoDB -> Native Android Java fleet app.",
    "siwi-ai": "Dedicated Python/FastAPI conversational AI backend using structured LLM tool-calling over MongoDB and GPS APIs.",
    "medix": "16-screen React Native (Expo) + TypeScript + Zustand mobile CRM with Python/Flask + MongoDB backend and 8 AI modules.",
}

TOOLS: List[Dict[str, Any]] = [
    {
        "name": "get_vehicle_telemetry",
        "description": "Read-only lookup of synthetic vehicle telemetry by vehicle_id.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "vehicle_id": {
                    "type": "string",
                    "enum": ["TRK-104", "VAN-208", "BUS-012"],
                    "description": "Synthetic fleet unit identifier",
                }
            },
            "required": ["vehicle_id"],
            "additionalProperties": False,
        },
    },
    {
        "name": "list_geofence_alerts",
        "description": "List synthetic operational alerts filtered by optional category.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "category": {
                    "type": "string",
                    "enum": ["all", "geofence_alert", "idle_warning"],
                    "default": "all",
                }
            },
            "additionalProperties": False,
        },
    },
    {
        "name": "get_system_architecture_doc",
        "description": "Retrieve verified architecture summary for a portfolio system.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "system_id": {
                    "type": "string",
                    "enum": ["siwi-gps", "siwi-ai", "medix"],
                }
            },
            "required": ["system_id"],
            "additionalProperties": False,
        },
    },
]


def handle_tool_call(name: str, arguments: Dict[str, Any]) -> Dict[str, Any]:
    started = time.perf_counter()
    if name == "get_vehicle_telemetry":
        vid = str(arguments.get("vehicle_id", "")).upper()
        if vid not in SYNTHETIC_FLEET:
            return {
                "isError": True,
                "content": [{"type": "text", "text": f"Invalid vehicle_id '{vid}'. Allowed: {list(SYNTHETIC_FLEET.keys())}"}],
            }
        payload = SYNTHETIC_FLEET[vid]
    elif name == "list_geofence_alerts":
        cat = str(arguments.get("category", "all"))
        items = SYNTHETIC_ALERTS if cat == "all" else [a for a in SYNTHETIC_ALERTS if a["category"] == cat]
        payload = {"category": cat, "count": len(items), "alerts": items}
    elif name == "get_system_architecture_doc":
        sid = str(arguments.get("system_id", ""))
        if sid not in ARCHITECTURE_DOCS:
            return {
                "isError": True,
                "content": [{"type": "text", "text": f"Unknown system_id '{sid}'."}],
            }
        payload = {"system_id": sid, "summary": ARCHITECTURE_DOCS[sid]}
    else:
        return {
            "isError": True,
            "content": [{"type": "text", "text": f"Tool '{name}' is not registered or blocked by read-only policy."}],
        }

    elapsed_ms = round((time.perf_counter() - started) * 1000, 2)
    return {
        "isError": False,
        "content": [
            {
                "type": "text",
                "text": json.dumps(
                    {"permissionBoundary": "READ_ONLY_SYNTHETIC_MCP", "latencyMs": elapsed_ms, "data": payload},
                    indent=2,
                ),
            }
        ],
    }


def process_request(msg: Dict[str, Any]) -> Dict[str, Any]:
    req_id = msg.get("id")
    method = msg.get("method")
    params = msg.get("params") or {}

    if method == "initialize":
        return {
            "jsonrpc": "2.0",
            "id": req_id,
            "result": {
                "protocolVersion": PROTOCOL_VERSION,
                "serverInfo": SERVER_INFO,
                "capabilities": {"tools": {"listChanged": False}},
            },
        }
    if method == "tools/list":
        return {"jsonrpc": "2.0", "id": req_id, "result": {"tools": TOOLS}}
    if method == "tools/call":
        name = str(params.get("name", ""))
        arguments = params.get("arguments") or {}
        if not isinstance(arguments, dict):
            return {
                "jsonrpc": "2.0",
                "id": req_id,
                "error": {"code": -32602, "message": "arguments must be a JSON object"},
            }
        return {"jsonrpc": "2.0", "id": req_id, "result": handle_tool_call(name, arguments)}

    return {
        "jsonrpc": "2.0",
        "id": req_id,
        "error": {"code": -32601, "message": f"Method not found: {method}"},
    }


def main() -> None:
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            msg = json.loads(line)
            resp = process_request(msg)
        except json.JSONDecodeError as exc:
            resp = {"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": str(exc)}}
        sys.stdout.write(json.dumps(resp) + "\n")
        sys.stdout.flush()


if __name__ == "__main__":
    main()
