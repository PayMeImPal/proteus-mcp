# `geo_solar_position_and_daylight` — NOAA Solar Position, Sunrise/Sunset & PV Panel Tilt Calculator

- **Category**: Geospatial & Real Estate Analytics (`geo-realestate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,500 tokens of Julian-day astronomical ephemeris and solar trigonometry
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/geo_solar_position_and_daylight`

## Workflows & Failure Modes Eliminated

Eliminates spherical vs WGS84 ellipsoidal distance errors, malformed WKT/KML/GeoJSON conversions, and ungrounded county tax or FEMA peril estimates.

## Description

METERED (1 credit = $0.002/call). Runs the NOAA Solar Calculation algorithm for (lat, lon, iso_datetime) to return solar elevation (geometric & refracted), azimuth, zenith, declination, equation of time, UTC sunrise/sunset/solar noon, daylight hours, air mass, and optimal fixed/seasonal solar panel tilts.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `lat` | number | required | Observer latitude in decimal degrees (North positive). |
| `lon` | number | required | Observer longitude in decimal degrees (East positive). |
| `iso_datetime` | string | optional | ISO 8601 UTC/offset timestamp (e.g. "2026-06-21T17:00:00Z"). Defaults to current UTC time. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `lat` | number |  |
| `lon` | number |  |
| `iso_datetime_utc` | string |  |
| `julian_day` | number |  |
| `solar_declination_deg` | number |  |
| `equation_of_time_min` | number |  |
| `solar_elevation_deg` | number |  |
| `solar_elevation_refracted_deg` | number |  |
| `solar_zenith_deg` | number |  |
| `solar_azimuth_deg` | number |  |
| `air_mass_relative` | number \| null |  |
| `day_phase` | enum("daylight" \| "civil_twilight" \| "nautical_twilight" \| "astronomical_twilight" \| "night") |  |
| `polar_condition` | enum("normal" \| "polar_day" \| "polar_night") |  |
| `solar_noon_utc` | string |  |
| `sunrise_utc` | string \| null |  |
| `sunset_utc` | string \| null |  |
| `daylight_hours` | number |  |
| `pv_panel_recommendations` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute geo_solar_position_and_daylight (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/geo_solar_position_and_daylight" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"lat":1,"lon":1}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/geo_solar_position_and_daylight` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
