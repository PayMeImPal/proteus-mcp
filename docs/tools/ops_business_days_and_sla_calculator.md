# `ops_business_days_and_sla_calculator` — US Federal & NYSE Business Days & SLA Deadline Calculator

- **Category**: DevOps, Scheduling & Cloud Infrastructure (`devops-infra`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,000 tokens of observed Federal/NYSE holiday rules, Easter Good Friday computus, and SLA carry math
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_business_days_and_sla_calculator`

## Workflows & Failure Modes Eliminated

Eliminates Quartz/POSIX/systemd cron drift, DST recurrence bugs, unpinned CI action blind spots, catastrophic ReDoS regressions, and multi-cloud egress miscalculations.

## Description

METERED (1 credit = $0.002/call). Computes holiday-aware business days between dates, adds/subtracts N business days, and calculates exact SLA deadlines across business hours for US Federal OPM, NYSE trading, or weekdays-only calendars.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `operation` | enum("between" \| "add_days" \| "sla_deadline") | required | Calculation mode. |
| `calendar` | enum("us_federal" \| "nyse" \| "weekdays_only") | optional | Holiday calendar (default "us_federal"). |
| `start_date` | string | required | Start date ("YYYY-MM-DD") or ISO 8601 timestamp. |
| `end_date` | string | optional | End date ("YYYY-MM-DD" or ISO) required for operation="between". |
| `business_days` | integer | optional | Business days offset (positive or negative) required for operation="add_days". |
| `sla_hours` | number | optional | SLA duration in business hours required for operation="sla_deadline". |
| `business_hours_start` | integer | optional | Business day open hour (0-23, default 9). |
| `business_hours_end` | integer | optional | Business day close hour (1-24, default 17). |
| `timezone` | string | optional | IANA timezone for SLA business hours (default "America/New_York"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `operation` | string |  |
| `calendar` | string |  |
| `start_iso` | string |  |
| `result_date` | string |  |
| `result_iso` | string |  |
| `business_days_count` | integer |  |
| `inclusive_business_days` | integer |  |
| `calendar_days_count` | integer |  |
| `weekend_days_skipped` | integer |  |
| `holidays_skipped` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ops_business_days_and_sla_calculator (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ops_business_days_and_sla_calculator" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"operation":"between","start_date":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_business_days_and_sla_calculator` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
