# `ops_cron_quartz_systemd_transpiler` — Cron / Quartz / EventBridge / Systemd Timer Transpiler

- **Category**: DevOps, Scheduling & Cloud Infrastructure (`devops-infra`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,000 tokens of Quartz/POSIX/systemd syntax conversion and UTC run simulation
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_cron_quartz_systemd_transpiler`

## Workflows & Failure Modes Eliminated

Eliminates Quartz/POSIX/systemd cron drift, DST recurrence bugs, unpinned CI action blind spots, catastrophic ReDoS regressions, and multi-cloud egress miscalculations.

## Description

METERED (1 credit = $0.002/call). Converts schedules across posix-cron, quartz-cron, aws-eventbridge, k8s-cronjob-yaml, github-actions-cron, and systemd-timer, and computes the next N exact UTC fire timestamps.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `source_format` | enum("posix-cron" \| "quartz-cron" \| "aws-eventbridge" \| "k8s-cronjob-yaml" \| "github-actions-cron" \| "systemd-timer") | required | Input schedule format. |
| `target_format` | enum("posix-cron" \| "quartz-cron" \| "aws-eventbridge" \| "k8s-cronjob-yaml" \| "github-actions-cron" \| "systemd-timer" \| ...) | optional | Desired output format (default "all"). |
| `expression` | string | required | Raw schedule expression or YAML/systemd unit snippet. |
| `job_name` | string | optional | Optional job/unit name for Kubernetes CronJob and systemd outputs (default "proteus-job"). |
| `next_runs_count` | integer | optional | Number of upcoming UTC execution timestamps to compute (0-50, default 10). |
| `start_iso` | string | optional | Optional ISO UTC reference start timestamp for deterministic next-run computation. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `source_format` | string |  |
| `target_format` | string |  |
| `ast` | object |  |
| `converted_output` | string |  |
| `all_formats` | object |  |
| `next_executions_utc` | array\<string\> |  |
| `warnings` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ops_cron_quartz_systemd_transpiler (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ops_cron_quartz_systemd_transpiler" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"source_format":"posix-cron","expression":"*/15 9-17 * * 1-5"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_cron_quartz_systemd_transpiler` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

### 3. MCP Client (`Streamable HTTP` or Zero-Install `stdio` Bridge)

```json
{
  "mcpServers": {
    "proteus-http": {
      "url": "https://mcp.proteusmatrix.com/mcp"
    },
    "proteus-stdio": {
      "command": "npx",
      "args": [
        "-y",
        "github:PayMeImPal/proteus-mcp"
      ]
    }
  }
}
```
