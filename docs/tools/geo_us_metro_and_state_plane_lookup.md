# `geo_us_metro_and_state_plane_lookup` — U.S. ZIP/CBSA Metro & NAD83 State Plane EPSG Resolver

- **Category**: Geospatial & Real Estate Analytics (`geo-realestate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,000 tokens of ZIP-to-CBSA/FIPS/timezone disambiguation and EPSG lookup
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/geo_us_metro_and_state_plane_lookup`

## Workflows & Failure Modes Eliminated

Eliminates spherical vs WGS84 ellipsoidal distance errors, malformed WKT/KML/GeoJSON conversions, and ungrounded county tax or FEMA peril estimates.

## Description

METERED (1 credit = $0.002/call). Resolves U.S. 5-digit ZIP / 3-digit SCF prefix, county FIPS, or state abbreviation against D1 us_zip_metro_reference and county_benchmarks, returning CBSA metro title, IANA timezone, coordinates, UTM zone, and authoritative NAD83 State Plane EPSG codes (meters & feet).

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `zip` | string | optional | 3-digit SCF prefix or 5-digit (or ZIP+4) U.S. postal ZIP code. |
| `county_fips` | string | optional | 5-digit U.S. county FIPS code. |
| `state_abbr` | string | optional | 2-letter U.S. state/DC abbreviation. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `resolved_state_abbr` | string \| null |  |
| `resolved_county_fips` | string \| null |  |
| `county_summary` | object \| null |  |
| `zip_metro_matches` | array\<object\> |  |
| `nad83_state_plane_zones` | array\<object\> |  |
| `recommended_utm_zone` | string \| null |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute geo_us_metro_and_state_plane_lookup (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/geo_us_metro_and_state_plane_lookup" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"zip":"42101","county_fips":"21227"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/geo_us_metro_and_state_plane_lookup` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
