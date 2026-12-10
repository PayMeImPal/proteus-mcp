# `geo_spatial_format_converter` — Multi-Format Spatial Geometry Converter (GeoJSON/WKT/EWKT/KML/GPX/PostGIS)

- **Category**: Geospatial & Real Estate Analytics (`geo-realestate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,500 tokens of hand-rolled XML/WKT/GeoJSON coordinate conversion errors
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/geo_spatial_format_converter`

## Workflows & Failure Modes Eliminated

Eliminates spherical vs WGS84 ellipsoidal distance errors, malformed WKT/KML/GeoJSON conversions, and ungrounded county tax or FEMA peril estimates.

## Description

METERED (1 credit = $0.002/call). Deterministically converts geospatial features across geojson, wkt, ewkt-postgis, kml, gpx, and sql-postgis-insert supporting Point, MultiPoint, LineString, MultiLineString, Polygon (with holes), and MultiPolygon.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `source_format` | enum("geojson" \| "wkt" \| "ewkt-postgis" \| "kml" \| "gpx" \| "sql-postgis-insert") | required | Input spatial serialization format. |
| `target_format` | enum("geojson" \| "wkt" \| "ewkt-postgis" \| "kml" \| "gpx" \| "sql-postgis-insert") | required | Desired output spatial serialization format. |
| `payload` | string | required | Raw geometry/feature text in source_format. |
| `srid` | integer | optional | EPSG SRID for EWKT / PostGIS SQL (default 4326). |
| `table_name` | string | optional | PostGIS SQL table name (default "spatial_features"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `source_format` | enum("geojson" \| "wkt" \| "ewkt-postgis" \| "kml" \| "gpx" \| "sql-postgis-insert") |  |
| `target_format` | object |  |
| `srid` | integer |  |
| `feature_count` | integer |  |
| `geometry_types` | array\<string\> |  |
| `converted_output` | string |  |
| `warnings` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute geo_spatial_format_converter (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/geo_spatial_format_converter" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"source_format":"geojson","target_format":"geojson","payload":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/geo_spatial_format_converter` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
