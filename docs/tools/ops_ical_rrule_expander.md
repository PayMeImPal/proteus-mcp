# `ops_ical_rrule_expander` — RFC 5545 iCalendar RRULE & DST Timezone Expander

- **Category**: DevOps, Scheduling & Cloud Infrastructure (`devops-infra`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,000 tokens of error-prone RFC 5545 recurrence math and DST transitions
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_ical_rrule_expander`

## Workflows & Failure Modes Eliminated

Eliminates Quartz/POSIX/systemd cron drift, DST recurrence bugs, unpinned CI action blind spots, catastrophic ReDoS regressions, and multi-cloud egress miscalculations.

## Description

METERED (1 credit = $0.002/call). Expands RFC 5545 RRULE strings (DAILY|WEEKLY|MONTHLY|YEARLY, INTERVAL, BYDAY incl. ordinals like 1MO/-1FR, BYMONTHDAY, BYMONTH, COUNT, UNTIL, EXDATE[]) into exact UTC ISO and DST-aware IANA local timestamps using Intl.DateTimeFormat.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `dtstart` | string | required | Start date/time (e.g., "2026-11-30T09:00:00" or "2026-11-30T15:00:00Z"). |
| `rrule` | string | required | RFC 5545 RRULE string (e.g., "FREQ=WEEKLY;INTERVAL=2;BYDAY=MO,WE,FR;COUNT=10"). |
| `timezone` | string | optional | IANA timezone name (default "UTC", e.g., "America/Chicago", "America/New_York"). |
| `exdates` | array\<string\> | optional | Optional excluded ISO dates or timestamps (EXDATE). |
| `max_occurrences` | integer | optional | Safety cap on returned occurrences (1-500, default 50). |
| `range_end` | string | optional | Optional ISO upper bound timestamp. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `timezone` | string |  |
| `dtstart_utc` | string |  |
| `rrule_parsed` | object |  |
| `occurrence_count` | integer |  |
| `excluded_count` | integer |  |
| `truncated` | boolean |  |
| `occurrences` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ops_ical_rrule_expander (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ops_ical_rrule_expander" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"dtstart":"2026-11-30T09:00:00","rrule":"FREQ=WEEKLY;BYDAY=MO,WE,FR;COUNT=5"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_ical_rrule_expander` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
