# `fin_saas_unit_economics` — SaaS / B2A Unit Economics & Efficiency Calculator

- **Category**: Macro Numéraire & Quantitative Finance (`macro-finance`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,500 tokens of SaaS retention and unit-economics formula synthesis
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_saas_unit_economics`

## Workflows & Failure Modes Eliminated

Eliminates ungrounded historical price guesses, iterative solver divergence (XIRR/YTM/IV), and financial rounding discrepancies across multi-century series.

## Description

METERED (1 credit = $0.002/call). Computes ARR, MRR, Gross Margin %, NRR, GRR, CAC, LTV, LTV:CAC, CAC Payback months, Magic Number, Burn Multiple, and Rule of 40.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `mrr` | number | optional | Ending Monthly Recurring Revenue (ARR = mrr * 12 if arr omitted). |
| `arr` | number | optional | Ending Annual Recurring Revenue. |
| `beginning_arr` | number | optional | Starting ARR for period NRR/GRR/growth calculations. |
| `new_arr` | number | optional | New logo ARR added in period (default 0). |
| `expansion_arr` | number | optional | Expansion ARR added in period (default 0). |
| `contraction_arr` | number | optional | Contraction ARR lost in period (default 0). |
| `churned_arr` | number | optional | Churned logo ARR lost in period (default 0). |
| `revenue` | number | optional | Recognized period revenue (for gross margin/Rule of 40 if cogs/burn passed). |
| `cogs` | number | optional | Period Cost of Goods Sold. |
| `gross_margin_pct` | number | optional | Explicit Gross Margin % (overrides revenue/cogs). |
| `sales_and_marketing_spend` | number | optional | Period Sales & Marketing spend for CAC & Magic Number. |
| `new_customers` | integer | optional | New customers acquired in period. |
| `net_burn` | number | optional | Net cash burn in period (positive = burning cash, negative = generating cash). |
| `ebitda_or_fcf_margin_pct` | number | optional | Operating/FCF margin % for Rule of 40. |
| `period_months` | integer | optional | Length of measurement period in months (default 12; use 3 for quarterly). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `ending_arr` | number |  |
| `ending_mrr` | number |  |
| `net_new_arr` | number |  |
| `arr_growth_pct` | number \| null |  |
| `gross_margin_pct` | number \| null |  |
| `grr_pct` | number \| null |  |
| `nrr_pct` | number \| null |  |
| `gross_arr_churn_pct` | number \| null |  |
| `cac` | number \| null |  |
| `ltv` | number \| null |  |
| `ltv_to_cac` | number \| null |  |
| `cac_payback_months` | number \| null |  |
| `magic_number` | number \| null |  |
| `burn_multiple` | number \| null |  |
| `rule_of_40` | number \| null |  |
| `notes` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute fin_saas_unit_economics (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/fin_saas_unit_economics" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"mrr":1,"arr":1}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_saas_unit_economics` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
