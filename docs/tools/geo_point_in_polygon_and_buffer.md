# `geo_point_in_polygon_and_buffer` — Point-in-Polygon Containment, Boundary Distance & Geodesic Buffer

- **Category**: Geospatial & Real Estate Analytics (`geo-realestate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,500 tokens of GIS PIP & buffer trigonometry with exact WGS84 spatial calculations
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/geo_point_in_polygon_and_buffer`

## Workflows & Failure Modes Eliminated

Eliminates spherical vs WGS84 ellipsoidal distance errors, malformed WKT/KML/GeoJSON conversions, and ungrounded county tax or FEMA peril estimates.

## Description

METERED (1 credit = $0.002/call). Tests ray-casting Point-in-Polygon containment (supporting holes & MultiPolygons), measures exact Vincenty distance to closest polygon vertex and edge, and optionally generates an N-vertex WGS84 geodesic circle buffer GeoJSON polygon.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `lat` | number | required | Query point latitude (WGS84). |
| `lon` | number | required | Query point longitude (WGS84). |
| `polygon_geojson` | string \| object | required | GeoJSON Polygon, MultiPolygon, Feature, or FeatureCollection. |
| `buffer_radius_meters` | number | optional | Optional geodesic circle buffer radius in meters around (lat, lon). |
| `buffer_vertices` | integer | optional | Number of vertices for optional geodesic buffer polygon (default 32). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `query_point` | object |  |
| `inside` | boolean |  |
| `on_boundary` | boolean |  |
| `matched_polygon_index` | integer \| null |  |
| `closest_vertex_distance_m` | number |  |
| `closest_vertex` | array\<object\> |  |
| `closest_edge_distance_m` | number |  |
| `closest_point_on_boundary` | array\<object\> |  |
| `buffer_polygon_geojson` | object \| null |  |
| `buffer_area_sq_meters` | number \| null |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute geo_point_in_polygon_and_buffer (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/geo_point_in_polygon_and_buffer" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"lat":1,"lon":1,"polygon_geojson":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/geo_point_in_polygon_and_buffer` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
