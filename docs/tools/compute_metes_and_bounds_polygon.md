# `compute_metes_and_bounds_polygon` — Surveyor Metes-and-Bounds WGS84 Geometry & Acreage Engine

- **Category**: Core U.S. Property, FEMA Hazard & Surveying (`core-property-geo`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,000 tokens of error-prone LLM trigonometry with exact WGS84 surveyor integration
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/compute_metes_and_bounds_polygon`

## Workflows & Failure Modes Eliminated

Eliminates headless browser scraping failures, municipal portal CAPTCHAs/session resets, FIPS disambiguation bugs across 3,144 U.S. counties, and floating-point trigonometry drift.

## Description

METERED (1 credit = $0.002/call). Integrates raw deed metes-and-bounds bearing calls (N/S dd°mm'ss" E/W, DUE NORTH/SOUTH/EAST/WEST, feet/meters/chains/rods/poles/yards) on the WGS84 ellipsoid into closed RFC 7946 GeoJSON FeatureCollection or OGC WKT polygons with Shoelace planar area (sqft, acres), perimeter_ft, and closure_error_ft. Eliminates ~4,000 tokens of unreliable LLM surveying trigonometry. Returns exact traverse legs, acreage, and GIS geometry.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `legal_description` | string | required | Raw deed metes-and-bounds calls (supports "BEGINNING AT <lat>, <lon>", "THENCE N 42°15'30\" E 214.50 FT", "DUE SOUTH 10 CHAINS", rods, poles, yards, meters). |
| `output_format` | enum("geojson" \| "wkt") | optional | Spatial serialization format: "geojson" (RFC 7946 FeatureCollection, default) or "wkt" (OGC Well-Known Text). |
| `default_pob_lat` | number | optional | Fallback Point-Of-Beginning WGS84 latitude if legal_description lacks an inline BEGINNING AT coordinate. |
| `default_pob_lon` | number | optional | Fallback Point-Of-Beginning WGS84 longitude if legal_description lacks an inline BEGINNING AT coordinate. |
| `parcel_id` | string | optional | Optional parcel identifier override stamped onto output GeoJSON properties. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `output_format` | enum("geojson" \| "wkt") |  |
| `tract_count` | integer |  |
| `parcel_id` | string |  |
| `call_count` | integer |  |
| `perimeter_ft` | number |  |
| `area_sqft` | number |  |
| `area_acres` | number |  |
| `closure_error_ft` | number |  |
| `tracts` | array\<object\> |  |
| `calls` | array\<object\> |  |
| `geojson` | object |  |
| `wkt` | string |  |
| `warnings` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute compute_metes_and_bounds_polygon (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/compute_metes_and_bounds_polygon" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"legal_description":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/compute_metes_and_bounds_polygon` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
