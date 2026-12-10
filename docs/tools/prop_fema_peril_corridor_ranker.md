# `prop_fema_peril_corridor_ranker` — FEMA Specific Peril Corridor Ranker (3,144 Counties)

- **Category**: Geospatial & Real Estate Analytics (`geo-realestate`)
- **Pricing**: **2 credit(s)** = `$0.004 USD` (or **`4000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~14,000 tokens of FEMA NRI dataset traversal by peril code across 3,144 counties
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/prop_fema_peril_corridor_ranker`

## Workflows & Failure Modes Eliminated

Eliminates spherical vs WGS84 ellipsoidal distance errors, malformed WKT/KML/GeoJSON conversions, and ungrounded county tax or FEMA peril estimates.

## Description

METERED (2 credits = $0.004/call). Screens and ranks all 3,144 U.S. counties by a specific FEMA National Risk Index peril code (HAIL, TRND, HRCN, WFIR, IFLD, ERQK, ISTM, SWND, HWAV, WNTW, CFLD), with optional state_abbr, min_population, and min_peril_score filters.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `peril_code` | enum("HAIL" \| "TRND" \| "HRCN" \| "WFIR" \| "IFLD" \| "ERQK" \| ...) | required | FEMA National Risk Index peril code (HAIL, TRND, HRCN, WFIR, IFLD, ERQK, ISTM, SWND, HWAV, WNTW, CFLD). |
| `state_abbr` | string | optional | Optional 2-letter U.S. state abbreviation filter. |
| `min_population` | integer | optional | Optional minimum county population threshold. |
| `min_peril_score` | number | optional | Optional minimum peril risk score (0-100). |
| `limit` | integer | optional | Maximum counties returned (1-50, default 15). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `peril_code` | string |  |
| `peril_label` | string |  |
| `state_filter` | string \| null |  |
| `min_population` | number \| null |  |
| `total_matching` | integer |  |
| `returned_count` | integer |  |
| `counties` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute prop_fema_peril_corridor_ranker (2 credit = $0.004)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/prop_fema_peril_corridor_ranker" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"peril_code":"HAIL"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/prop_fema_peril_corridor_ranker` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `4000` atomic USDC (`$0.004` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
