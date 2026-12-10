# `prop_brrrr_and_flip_underwriter` — Deterministic Flip, Wholesale MAO & BRRRR Refinance Underwriter

- **Category**: Geospatial & Real Estate Analytics (`geo-realestate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,500 tokens of multi-strategy real estate deal math and mortgage amortization
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/prop_brrrr_and_flip_underwriter`

## Workflows & Failure Modes Eliminated

Eliminates spherical vs WGS84 ellipsoidal distance errors, malformed WKT/KML/GeoJSON conversions, and ungrounded county tax or FEMA peril estimates.

## Description

METERED (1 credit = $0.002/call). Runs deterministic residential underwriting across Wholesale (70% MAO minus assignment fee), Fix-and-Flip (hard-money points, interest carry, buy/sell closing, annualized ROI), and BRRRR (refinance LTV, cash-left-in-deal, PITI, DSCR, monthly cashflow, infinite-return detection).

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `arv_usd` | number | required | After-Repair Value (ARV) in USD. |
| `purchase_price_usd` | number | required | Contract acquisition price in USD. |
| `rehab_budget_usd` | number | required | Total renovation / rehab budget in USD. |
| `holding_months` | number | optional | Rehab + disposition hold duration in months (default 6). |
| `buy_closing_cost_pct` | number | optional | Acquisition closing costs % of purchase (default 2.5%). |
| `sell_closing_and_commission_pct` | number | optional | Disposition agent + closing % of ARV (default 8.0%). |
| `hard_money_ltv_pct` | number | optional | Hard-money financing % of purchase price (default 80%). |
| `hard_money_fund_rehab_pct` | number | optional | Hard-money financing % of rehab budget (default 100%). |
| `hard_money_rate_pct` | number | optional | Annual interest-only hard-money rate % (default 12.0%). |
| `hard_money_points` | number | optional | Hard-money origination points % (default 2.0%). |
| `monthly_carrying_costs_usd` | number | optional | Monthly taxes + insurance + utilities + HOA during hold (default estimated from price). |
| `wholesale_assignment_fee_usd` | number | optional | Target wholesale assignment fee in USD (default 15000). |
| `monthly_market_rent_usd` | number | optional | Post-rehab gross monthly rent in USD for BRRRR (default 0.8% of ARV). |
| `vacancy_pct` | number | optional | BRRRR vacancy allowance % (default 5%). |
| `opex_pct_of_rent` | number | optional | BRRRR PM + repairs + CapEx % of gross rent (default 18%). |
| `annual_property_tax_usd` | number | optional | Stabilized annual property taxes USD (default 1.25% of ARV). |
| `annual_insurance_usd` | number | optional | Stabilized annual landlord insurance USD (default 0.5% of ARV). |
| `refi_ltv_pct` | number | optional | BRRRR refinance LTV % of ARV (default 75%). |
| `refi_rate_pct` | number | optional | BRRRR 30-yr refi interest rate % (default 7.0%). |
| `refi_term_years` | integer | optional | BRRRR refi amortization term years (default 30). |
| `refi_closing_cost_pct` | number | optional | BRRRR refi closing costs % of refi loan (default 3.0%). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `mao_and_wholesale` | object |  |
| `financing_and_carry` | object |  |
| `flip_analysis` | object |  |
| `brrrr_analysis` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute prop_brrrr_and_flip_underwriter (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/prop_brrrr_and_flip_underwriter" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"arv_usd":10,"purchase_price_usd":10,"rehab_budget_usd":1}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/prop_brrrr_and_flip_underwriter` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
