#!/usr/bin/env python3
"""
MCP Client Verification Harness.
Spawns ai-engineering/mcp_server/server.py over stdio, runs initialize,
tools/list, valid tools/call, and verifies blocked tool rejection.
"""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path


def rpc(proc: subprocess.Popen[str], payload: dict) -> dict:
    assert proc.stdin and proc.stdout
    proc.stdin.write(json.dumps(payload) + "\n")
    proc.stdin.flush()
    raw = proc.stdout.readline()
    return json.loads(raw)


def main() -> None:
    server_path = Path(__file__).parent / "server.py"
    proc = subprocess.Popen(
        [sys.executable, str(server_path)],
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
    )
    try:
        init_res = rpc(proc, {"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {}})
        assert init_res["result"]["serverInfo"]["name"] == "deepak-portfolio-mcp-server"

        list_res = rpc(proc, {"jsonrpc": "2.0", "id": 2, "method": "tools/list", "params": {}})
        tools = list_res["result"]["tools"]
        assert len(tools) == 3

        call_ok = rpc(
            proc,
            {
                "jsonrpc": "2.0",
                "id": 3,
                "method": "tools/call",
                "params": {"name": "get_vehicle_telemetry", "arguments": {"vehicle_id": "VAN-208"}},
            },
        )
        assert call_ok["result"]["isError"] is False

        call_blocked = rpc(
            proc,
            {
                "jsonrpc": "2.0",
                "id": 4,
                "method": "tools/call",
                "params": {"name": "exec_shell_command", "arguments": {"cmd": "rm -rf /"}},
            },
        )
        assert call_blocked["result"]["isError"] is True

        print(
            json.dumps(
                {
                    "status": "PASS",
                    "serverInfo": init_res["result"]["serverInfo"],
                    "discoveredTools": [t["name"] for t in tools],
                    "validCallPreview": json.loads(call_ok["result"]["content"][0]["text"]),
                    "blockedToolRejected": call_blocked["result"]["isError"],
                },
                indent=2,
            )
        )
    finally:
        proc.terminate()
        proc.wait(timeout=5)


if __name__ == "__main__":
    main()
