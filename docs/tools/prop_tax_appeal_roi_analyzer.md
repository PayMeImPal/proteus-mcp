# `prop_tax_appeal_roi_analyzer` — Property Tax Appeal ROI, Breakeven & 5-Year NPV Analyzer

- **Category**: Geospatial & Real Estate Analytics (`geo-realestate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~5,500 tokens of tax-rate lookup, appeal fee math, and multi-year DCF NPV modeling
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/prop_tax_appeal_roi_analyzer`

## Workflows & Failure Modes Eliminated

Eliminates spherical vs WGS84 ellipsoidal distance errors, malformed WKT/KML/GeoJSON conversions, and ungrounded county tax or FEMA peril estimates.

## Description

METERED (1 credit = $0.002/call). Fetches effective_tax_rate_pct, appeal_pressure_score, median_home_value, and state appeal window from D1 by county FIPS, then models annual property tax gap, Year-1 contingency fee net savings, breakeven months, and 5-year discounted NPV.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `fips` | string | required | Canonical 5-digit U.S. county FIPS code. |
| `current_assessed_market_value_usd` | number | required | Current county-assigned market/appraised value on the tax roll (USD). |
| `target_fair_market_value_usd` | number | optional | Justified lower fair market value supported by comps/appraisal. If omitted, proposed_reduction_pct is used. |
| `proposed_reduction_pct` | number | optional | Target assessment reduction percentage (default 12% when target_fair_market_value_usd is omitted). |
| `actual_annual_tax_bill_usd` | number | optional | Optional actual current annual tax bill in USD (overrides county effective_tax_rate_pct estimate). |
| `contingency_fee_pct` | number | optional | Appeal consultant contingency fee % on Year-1 savings (default 35%). |
| `filing_and_appraisal_cost_usd` | number | optional | Upfront appraisal + administrative filing fee in USD (default 350). |
| `discount_rate_pct` | number | optional | Annual discount rate % for 5-year NPV calculation (default 6.0%). |
| `annual_tax_growth_pct` | number | optional | Assumed annual property tax growth % over 5 years (default 2.5%). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `fips` | string |  |
| `county_name` | string |  |
| `state_abbr` | string |  |
| `effective_tax_rate_pct` | number |  |
| `appeal_pressure_score` | number \| null |  |
| `appeal_pressure_tier` | string \| null |  |
| `county_median_home_value_usd` | number \| null |  |
| `subject_vs_county_median_pct` | number \| null |  |
| `current_value_usd` | number |  |
| `target_value_usd` | number |  |
| `valuation_reduction_usd` | number |  |
| `valuation_reduction_pct` | number |  |
| `current_annual_tax_usd` | number |  |
| `projected_annual_tax_usd` | number |  |
| `annual_tax_gap_usd` | number |  |
| `year_1_contingency_fee_usd` | number |  |
| `upfront_filing_and_appraisal_usd` | number |  |
| `year_1_net_savings_usd` | number |  |
| `breakeven_months` | number \| null |  |
| `five_yr_gross_savings_usd` | number |  |
| `five_yr_net_cashflow_usd` | number |  |
| `five_yr_npv_usd` | number |  |
| `five_yr_roi_pct` | number \| null |  |
| `recommendation` | enum("STRONG_APPEAL" \| "MODERATE_APPEAL" \| "MARGINAL_APPEAL" \| "NOT_ECONOMICAL") |  |
| `typical_appeal_window` | string \| null |  |
| `official_portal_url` | string \| null |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute prop_tax_appeal_roi_analyzer (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/prop_tax_appeal_roi_analyzer" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"fips":"21227","current_assessed_market_value_usd":10}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/prop_tax_appeal_roi_analyzer` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
