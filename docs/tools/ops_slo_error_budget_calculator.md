# `ops_slo_error_budget_calculator` — SLO Error Budget & SRE Multi-Window Burn-Rate Calculator

- **Category**: DevOps, Scheduling & Cloud Infrastructure (`devops-infra`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,000 tokens of SRE downtime math and multi-window burn-rate derivation
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_slo_error_budget_calculator`

## Workflows & Failure Modes Eliminated

Eliminates Quartz/POSIX/systemd cron drift, DST recurrence bugs, unpinned CI action blind spots, catastrophic ReDoS regressions, and multi-cloud egress miscalculations.

## Description

METERED (1 credit = $0.002/call). Computes exact allowed downtime, failed requests, error budget PPM, and Google SRE Workbook multi-window burn-rate alerting thresholds (14.4x, 6x, 3x, 1x) for any SLO target over 30d/90d/365d.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `slo_percent` | number | required | Target SLO availability percentage (e.g., 99.9, 99.95, 99.99). |
| `total_requests_30d` | number | optional | Optional 30-day request volume to compute allowed error counts. |
| `current_error_rate_pct` | number | optional | Optional live error rate % to compute active burn rate and time-to-exhaustion. |
| `windows_days` | array\<integer\> | optional | Evaluation windows in days (default [30, 90, 365]). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `slo_percent` | number |  |
| `error_budget_pct` | number |  |
| `error_budget_ppm` | number |  |
| `windows` | array\<object\> |  |
| `sre_burn_rate_alerts` | array\<object\> |  |
| `current_burn_status` | object \| null |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ops_slo_error_budget_calculator (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ops_slo_error_budget_calculator" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"slo_percent":99.95}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_slo_error_budget_calculator` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
