# `geo_vincenty_ellipsoidal_distance` — WGS84 Vincenty Ellipsoidal Distance & Direct Azimuth Solver

- **Category**: Geospatial & Real Estate Analytics (`geo-realestate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,000 tokens of error-prone geodesic math with sub-millimeter WGS84 Vincenty iteration
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/geo_vincenty_ellipsoidal_distance`

## Workflows & Failure Modes Eliminated

Eliminates spherical vs WGS84 ellipsoidal distance errors, malformed WKT/KML/GeoJSON conversions, and ungrounded county tax or FEMA peril estimates.

## Description

METERED (1 credit = $0.002/call). Exact WGS84 ellipsoid Vincenty inverse solver ((lat1,lon1)->(lat2,lon2) giving meters, km, miles, nmi, US survey ft, forward & reverse azimuth) AND direct solver ((lat1,lon1,bearing_deg,distance_m)->destination coordinates).

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `lat1` | number | required | Origin latitude in decimal degrees (WGS84). |
| `lon1` | number | required | Origin longitude in decimal degrees (WGS84). |
| `lat2` | number | optional | Destination latitude (inverse mode). |
| `lon2` | number | optional | Destination longitude (inverse mode). |
| `bearing_deg` | number | optional | Initial forward azimuth clockwise from true North in degrees (direct mode). |
| `distance_m` | number | optional | Geodesic distance in meters (direct mode). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `mode` | enum("inverse" \| "direct") |  |
| `ellipsoid` | string |  |
| `origin` | object |  |
| `destination` | object |  |
| `distance_m` | number |  |
| `distance_km` | number |  |
| `distance_miles` | number |  |
| `distance_nmi` | number |  |
| `distance_survey_ft` | number |  |
| `forward_azimuth_deg` | number |  |
| `reverse_azimuth_deg` | number |  |
| `final_bearing_deg` | number |  |
| `converged` | boolean |  |
| `iterations` | integer |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute geo_vincenty_ellipsoidal_distance (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/geo_vincenty_ellipsoidal_distance" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"lat1":1,"lon1":1}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/geo_vincenty_ellipsoidal_distance` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
