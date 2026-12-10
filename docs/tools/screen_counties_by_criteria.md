# `screen_counties_by_criteria` — Multi-Factor US County Screener (3,144 Counties)

- **Category**: Core U.S. Property, FEMA Hazard & Surveying (`core-property-geo`)
- **Pricing**: **2 credit(s)** = `$0.004 USD` (or **`4000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~15,000 tokens of multi-county web aggregation across 3,144 U.S. jurisdictions
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/screen_counties_by_criteria`

## Workflows & Failure Modes Eliminated

Eliminates headless browser scraping failures, municipal portal CAPTCHAs/session resets, FIPS disambiguation bugs across 3,144 U.S. counties, and floating-point trigonometry drift.

## Description

METERED (2 credits = $0.004/call). Deterministic SQL screening and ranking across all 3,144 US counties by state_abbr, min_population, max_effective_tax_rate_pct, min_fema_risk_score, min_rent_to_value_pct, and primary_trade_vertical (roofing|waterproofing|hvac|electrical). Eliminates ~15,000 tokens of multi-county web aggregation and ungrounded LLM estimates. Returns total_matching count and sorted top N counties with exact tax, yield, 3-yr appreciation, and FEMA loss metrics.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `state_abbr` | string | optional | Optional 2-letter US state filter (e.g., "KY", "TX", "FL"). Omit to screen nationwide across all 3,144 counties. |
| `min_population` | integer | optional | Minimum county population threshold. |
| `max_effective_tax_rate_pct` | number | optional | Maximum effective property tax rate percentage (e.g., 1.0 for <= 1.00%). |
| `min_fema_risk_score` | number | optional | Minimum FEMA National Risk Index score (0-100). |
| `min_rent_to_value_pct` | number | optional | Minimum annualized gross rent-to-value yield percentage. |
| `primary_trade_vertical` | enum("roofing" \| "waterproofing" \| "hvac" \| "electrical") | optional | Filter by dominant storm/repair contractor vertical derived from FEMA perils. |
| `sort_by` | enum("fema_risk_score" \| "effective_tax_rate_pct" \| "annual_rent_to_value_pct" \| "appeal_pressure_score" \| "value_3yr_change_pct" \| "population") | optional | Ranking metric (default "fema_risk_score"). |
| `sort_order` | enum("asc" \| "desc") | optional | Sort direction ("desc" or "asc", default "desc"). |
| `limit` | integer | optional | Maximum rows returned (1-50, default 15). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `total_matching` | integer |  |
| `returned_count` | integer |  |
| `sort_by` | string |  |
| `sort_order` | string |  |
| `filters_applied` | object |  |
| `counties` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute screen_counties_by_criteria (2 credit = $0.004)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/screen_counties_by_criteria" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"state_abbr":"KY","min_population":1}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/screen_counties_by_criteria` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `4000` atomic USDC (`$0.004` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
