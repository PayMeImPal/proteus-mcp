# `fin_us_tax_and_depreciation_calc` — 2026 US Federal Tax Bracket & MACRS Depreciation Calculator

- **Category**: Macro Numéraire & Quantitative Finance (`macro-finance`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,000 tokens of IRS bracket lookups and Pub 946 depreciation table arithmetic
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_us_tax_and_depreciation_calc`

## Workflows & Failure Modes Eliminated

Eliminates ungrounded historical price guesses, iterative solver divergence (XIRR/YTM/IV), and financial rounding discrepancies across multi-century series.

## Description

METERED (1 credit = $0.002/call). Calculates 2026 IRS Rev. Proc. 2025-32 federal marginal/effective brackets (single/mfj/corp) and full IRS Pub 946 MACRS GDS (5/7/15 half-year, 27.5/39 mid-month + bonus %) schedules.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `filing_status` | enum("single" \| "mfj" \| "corp") | required | 2026 Federal filing status ("single", "mfj", or "corp"). |
| `gross_income` | number | optional | Gross income before deductions (default 0). |
| `taxable_income` | number | optional | Direct taxable income override (skips standard/itemized deduction subtraction). |
| `itemized_or_business_deductions` | number | optional | Custom deduction replacing 2026 standard deduction ($16,100 single / $32,200 mfj / $0 corp). |
| `asset_cost` | number | optional | Depreciable asset basis for MACRS schedule (default 0). |
| `macrs_class` | enum("5" \| "7" \| "15" \| "27.5" \| "39") | optional | IRS MACRS GDS property class in years (default "5"). |
| `placed_in_service_month` | integer | optional | Month placed in service (1-12) for 27.5/39-yr mid-month convention (default 1). |
| `bonus_depreciation_pct` | number | optional | First-year bonus depreciation % (e.g. 20, 40, 100; default 0). |
| `apply_year1_depreciation_to_tax` | boolean | optional | Subtract Year 1 MACRS + bonus depreciation from taxable income (default false). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `tax_year` | integer |  |
| `filing_status` | enum("single" \| "mfj" \| "corp") |  |
| `gross_income` | number |  |
| `standard_or_custom_deduction` | number |  |
| `year1_depreciation_applied` | number |  |
| `taxable_income` | number |  |
| `total_federal_tax` | number |  |
| `marginal_rate_pct` | number |  |
| `effective_rate_on_taxable_pct` | number |  |
| `effective_rate_on_gross_pct` | number \| null |  |
| `after_tax_income` | number |  |
| `tax_brackets_breakdown` | array\<object\> |  |
| `macrs_summary` | object \| null |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute fin_us_tax_and_depreciation_calc (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/fin_us_tax_and_depreciation_calc" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"filing_status":"single"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_us_tax_and_depreciation_calc` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
