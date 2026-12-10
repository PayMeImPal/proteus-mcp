# `prop_compare_counties_side_by_side` — Multi-County Side-by-Side Tax, Yield & FEMA Benchmark Comparator

- **Category**: Geospatial & Real Estate Analytics (`geo-realestate`)
- **Pricing**: **2 credit(s)** = `$0.004 USD` (or **`4000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~12,000 tokens of multi-county spreadsheet alignment and manual ranking across 3,144 counties
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/prop_compare_counties_side_by_side`

## Workflows & Failure Modes Eliminated

Eliminates spherical vs WGS84 ellipsoidal distance errors, malformed WKT/KML/GeoJSON conversions, and ungrounded county tax or FEMA peril estimates.

## Description

METERED (2 credits = $0.004/call). Queries D1 county_benchmarks for 2-10 U.S. county FIPS codes and produces side-by-side comparisons plus deterministic rankings for lowest effective tax rate, highest rent-to-value yield, highest 3-year appreciation, highest appeal pressure, and lowest/highest FEMA risk.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `fips` | array\<string\> | required | Array of 2 to 10 canonical 5-digit U.S. county FIPS codes to compare. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `requested_count` | integer |  |
| `found_count` | integer |  |
| `missing_fips` | array\<string\> |  |
| `counties` | array\<object\> |  |
| `rankings` | object |  |
| `winners` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute prop_compare_counties_side_by_side (2 credit = $0.004)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/prop_compare_counties_side_by_side" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"fips":"21227"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/prop_compare_counties_side_by_side` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `4000` atomic USDC (`$0.004` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
