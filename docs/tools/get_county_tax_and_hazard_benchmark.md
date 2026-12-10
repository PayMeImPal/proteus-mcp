# `get_county_tax_and_hazard_benchmark` — County Property Tax, Equity & FEMA Storm Hazard Benchmark

- **Category**: Core U.S. Property, FEMA Hazard & Surveying (`core-property-geo`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~8,500 tokens of Census ACS + FEMA NRI scraping and custom property-tax/escrow modeling
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/get_county_tax_and_hazard_benchmark`

## Workflows & Failure Modes Eliminated

Eliminates headless browser scraping failures, municipal portal CAPTCHAs/session resets, FIPS disambiguation bugs across 3,144 U.S. counties, and floating-point trigonometry drift.

## Description

METERED (1 credit = $0.002/call). Returns pre-verified Census 2024 & 2021 ACS property tax rates, 3-year equity/tax deltas, appeal pressure scores, peer county comps, 11-peril FEMA National Risk Index scores & Expected Annual Loss (EAL), dominant repair trade vertical, and statutory state homestead/appeal rules for any of 3,144 US counties. Eliminates ~8,500 tokens of Census API + FEMA NRI scraping and custom escrow math. Supply fips (or county_slug + state_abbr) plus optional property_value_usd for exact parcel tax/appeal projections.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `fips` | string | optional | Canonical 5-digit US county/planning-region/independent-city FIPS code (e.g., "21227" for Warren County, KY). |
| `county_slug` | string | optional | URL-style county slug (e.g., "warren-county" or "fairfax-city") used with state_abbr when fips is unknown. |
| `state_abbr` | string | optional | 2-letter US state abbreviation (required when looking up via county_slug, e.g., "KY"). |
| `property_value_usd` | number | optional | Optional subject property value in USD to compute custom annual tax, monthly escrow, and 10% assessment appeal savings. |
| `include_peers` | boolean | optional | Include top in-state peer county comparisons (default true). |
| `include_hazards` | boolean | optional | Include full 11-peril FEMA National Risk Index breakdown (default true). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `fips` | string |  |
| `full_name` | string |  |
| `state_abbr` | string |  |
| `state_name` | string |  |
| `population` | number |  |
| `housing_and_tax` | object |  |
| `custom_property_projection` | object \| null |  |
| `fema_hazard_profile` | object |  |
| `state_tax_rules` | object \| null |  |
| `peer_counties` | array\<object\> |  |
| `estimated_tax_brackets` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute get_county_tax_and_hazard_benchmark (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/get_county_tax_and_hazard_benchmark" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"fips":"21227","county_slug":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/get_county_tax_and_hazard_benchmark` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
