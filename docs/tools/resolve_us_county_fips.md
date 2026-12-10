# `resolve_us_county_fips` — US County & Independent City FIPS Resolver (Free)

- **Category**: Core U.S. Property, FEMA Hazard & Surveying (`core-property-geo`)
- **Pricing**: FREE (`$0.000` / `0` credits, IP rate-limited 120 req/min)
- **Token Savings**: Replaces ~1,500 tokens of state/FIPS/independent-city disambiguation across 3,144 U.S. counties
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/resolve_us_county_fips`

## Workflows & Failure Modes Eliminated

Eliminates headless browser scraping failures, municipal portal CAPTCHAs/session resets, FIPS disambiguation bugs across 3,144 U.S. counties, and floating-point trigonometry drift.

## Description

FREE DISCOVERY HOOK ($0.000 / 0 credits, zero auth required). Resolves ambiguous US county, parish, borough, Connecticut planning region (09110-09190), or VA/MD/MO/NV independent-city names to canonical 5-digit FIPS codes across all 3,144 US counties and 51 jurisdictions. Eliminates ~1,500 tokens of Census FIPS lookup, VA city/county collision errors, and state assessor portal discovery. Input: query string + optional state abbr/name. Returns canonical fips, county_slug, population, boundary_realigned flag, assessor_term, and official_portal_url.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `query` | string | required | County, parish, borough, planning region, or independent city name, or 5-digit FIPS prefix (e.g., "Warren", "Fairfax City", "Capitol", "21227"). |
| `state` | string | optional | Optional 2-letter US state abbreviation (e.g., "KY", "VA", "CT") or full state name to disambiguate common county names. |
| `limit` | integer | optional | Maximum candidate matches to return (1-25, default 8). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `query` | string |  |
| `state_filter` | string \| null |  |
| `match_count` | integer |  |
| `matches` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/resolve_us_county_fips" \
  -H "Content-Type: application/json" \
  -d '{"query":"Warren"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

This discovery hook is permanently free (`0` credits, no API key or `x402` signature required).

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
