# `geo_geohash_pluscode_utm_converter` — Geohash, Google Plus Code (OLC) & WGS84 UTM Cross-Converter

- **Category**: Geospatial & Real Estate Analytics (`geo-realestate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,500 tokens of bit-interleaving, OLC base-20 math, and Redfearn UTM series equations
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/geo_geohash_pluscode_utm_converter`

## Workflows & Failure Modes Eliminated

Eliminates spherical vs WGS84 ellipsoidal distance errors, malformed WKT/KML/GeoJSON conversions, and ungrounded county tax or FEMA peril estimates.

## Description

METERED (1 credit = $0.002/call). Deterministically encodes and decodes across WGS84 (lat, lon), Geohash (with bounding box & 8 neighbor cells), Google Open Location Code (Plus Code), and WGS84 UTM (zone, band letter, hemisphere, easting, northing).

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `lat` | number | optional | WGS84 latitude (supply with lon to encode all systems). |
| `lon` | number | optional | WGS84 longitude (supply with lat to encode all systems). |
| `geohash` | string | optional | Geohash string to decode & cross-convert. |
| `plus_code` | string | optional | Full Google Open Location Code (Plus Code) to decode & cross-convert. |
| `utm_zone` | integer | optional | WGS84 UTM zone (1-60) for UTM->LatLon conversion. |
| `utm_hemisphere` | enum("N" \| "S") | optional | WGS84 UTM hemisphere (N or S). |
| `utm_easting` | number | optional | WGS84 UTM easting in meters. |
| `utm_northing` | number | optional | WGS84 UTM northing in meters. |
| `geohash_precision` | integer | optional | Target Geohash length (1-12, default 8). |
| `plus_code_length` | integer | optional | Target Plus Code digit length (default 10). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `source_system` | enum("latlon" \| "geohash" \| "plus_code" \| "utm") |  |
| `lat` | number |  |
| `lon` | number |  |
| `geohash` | string |  |
| `geohash_bounds` | array\<object\> |  |
| `geohash_neighbors` | object |  |
| `plus_code` | string |  |
| `plus_code_bounds` | array\<object\> |  |
| `utm` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute geo_geohash_pluscode_utm_converter (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/geo_geohash_pluscode_utm_converter" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"lat":1,"lon":1}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/geo_geohash_pluscode_utm_converter` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
