# `geo_polygon_area_centroid_bbox` — WGS84 Geodesic Polygon Area, Perimeter, Centroid & BBox Calculator

- **Category**: Geospatial & Real Estate Analytics (`geo-realestate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,500 tokens of spherical/ellipsoidal polygon integration with exact WGS84 geometry
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/geo_polygon_area_centroid_bbox`

## Workflows & Failure Modes Eliminated

Eliminates spherical vs WGS84 ellipsoidal distance errors, malformed WKT/KML/GeoJSON conversions, and ungrounded county tax or FEMA peril estimates.

## Description

METERED (1 credit = $0.002/call). Computes exact WGS84 authalic geodesic area (sq_meters, acres, sq_ft, hectares), Vincenty perimeter, area-weighted centroid [lon, lat], and [minLon, minLat, maxLon, maxLat] bounding box on GeoJSON Polygon/MultiPolygon inputs (respecting holes).

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `geojson` | string \| object | required | GeoJSON Polygon, MultiPolygon, Feature, or FeatureCollection (object or JSON string). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `polygon_count` | integer |  |
| `ring_count` | integer |  |
| `vertex_count` | integer |  |
| `area_sq_meters` | number |  |
| `area_acres` | number |  |
| `area_sq_ft` | number |  |
| `area_hectares` | number |  |
| `perimeter_m` | number |  |
| `perimeter_km` | number |  |
| `perimeter_ft` | number |  |
| `centroid` | array\<object\> |  |
| `bbox` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute geo_polygon_area_centroid_bbox (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/geo_polygon_area_centroid_bbox" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"geojson":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/geo_polygon_area_centroid_bbox` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
