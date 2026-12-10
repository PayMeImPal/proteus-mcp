# `ops_logs_to_otlp_normalizer` — Multi-Format Logs to OTLP JSON Normalizer & Percentile Analyzer

- **Category**: DevOps, Scheduling & Cloud Infrastructure (`devops-infra`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~5,000 tokens of log regex parsing, nanosecond epoch math, and OTLP schema construction
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_logs_to_otlp_normalizer`

## Workflows & Failure Modes Eliminated

Eliminates Quartz/POSIX/systemd cron drift, DST recurrence bugs, unpinned CI action blind spots, catastrophic ReDoS regressions, and multi-cloud egress miscalculations.

## Description

METERED (1 credit = $0.002/call). Parses Nginx access logs, Apache combined logs, RFC 5424/3164 Syslog, or JSONL logs into OpenTelemetry OTLP LogRecord JSON while computing HTTP status-class counts (2xx-5xx), severity breakdown, and p50/p90/p95/p99 latency percentiles.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `log_format` | enum("auto" \| "nginx-access" \| "apache-combined" \| "syslog-rfc5424" \| "jsonl") | optional | Input log format (default "auto"). |
| `raw_logs` | string | required | Raw multiline log payload (max 256 KiB). |
| `service_name` | string | optional | OTLP resource service.name attribute (default "proteus-service"). |
| `scope_name` | string | optional | OTLP scope name (default "proteus.observability"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `detected_format` | string |  |
| `record_count` | integer |  |
| `unparsed_count` | integer |  |
| `status_classes` | object |  |
| `severity_counts` | object |  |
| `latency_ms_percentiles` | object |  |
| `otlp_payload` | object |  |
| `warnings` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ops_logs_to_otlp_normalizer (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ops_logs_to_otlp_normalizer" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"raw_logs":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_logs_to_otlp_normalizer` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
