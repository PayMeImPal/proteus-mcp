# `fin_cre_underwriting_model` — Commercial Real Estate NOI, DSCR, Debt Yield & Levered IRR Model

- **Category**: Macro Numéraire & Quantitative Finance (`macro-finance`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~5,500 tokens of multi-year CRE debt service and disposition waterfall modeling
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_cre_underwriting_model`

## Workflows & Failure Modes Eliminated

Eliminates ungrounded historical price guesses, iterative solver divergence (XIRR/YTM/IV), and financial rounding discrepancies across multi-century series.

## Description

METERED (1 credit = $0.002/call). Underwrites commercial real estate acquisitions: Year 1 NOI, going-in Cap Rate, Debt Yield, DSCR, Cash-on-Cash, LTV, multi-year pro-forma, exit valuation, levered IRR, and equity multiple.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `purchase_price` | number | required | Acquisition purchase price. |
| `gross_potential_rent` | number | required | Year 1 Gross Potential Rent (annual). |
| `other_income` | number | optional | Year 1 other income (parking, RUBS, laundry; default 0). |
| `vacancy_rate_pct` | number | optional | Economic vacancy & collection loss % (default 5). |
| `operating_expenses` | number | required | Year 1 operating expenses (taxes, insurance, R&M, mgmt). |
| `capex_reserve` | number | optional | Annual replacement/CapEx reserve (default 0). |
| `loan_amount` | number | optional | Senior debt amount (overrides ltv_pct if provided). |
| `ltv_pct` | number | optional | Loan-to-value % if loan_amount omitted (default 65). |
| `interest_rate_pct` | number | optional | Annual debt interest rate % (default 6.5). |
| `amortization_years` | integer | optional | Loan amortization period in years (default 30). |
| `interest_only` | boolean | optional | Whether debt is interest-only during hold (default false). |
| `closing_costs_pct` | number | optional | Acquisition closing costs % of purchase price (default 2). |
| `hold_years` | integer | optional | Holding period in years (default 5). |
| `rent_growth_pct` | number | optional | Annual rent/other income growth % (default 2.5). |
| `expense_growth_pct` | number | optional | Annual OpEx/CapEx growth % (default 2.5). |
| `exit_cap_rate_pct` | number | optional | Exit capitalization rate % (default going-in cap + 50 bps). |
| `selling_costs_pct` | number | optional | Disposition brokerage/closing costs % (default 2). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `purchase_price` | number |  |
| `loan_amount` | number |  |
| `ltv_pct` | number |  |
| `initial_equity_invested` | number |  |
| `year1_egi` | number |  |
| `year1_noi` | number |  |
| `going_in_cap_rate_pct` | number |  |
| `annual_debt_service` | number |  |
| `debt_yield_pct` | number \| null |  |
| `dscr` | number \| null |  |
| `year1_cash_flow_before_tax` | number |  |
| `year1_cash_on_cash_pct` | number \| null |  |
| `exit_cap_rate_pct` | number |  |
| `forward_exit_noi` | number |  |
| `gross_exit_valuation` | number |  |
| `ending_loan_balance` | number |  |
| `net_exit_proceeds` | number |  |
| `levered_irr_pct` | number \| null |  |
| `equity_multiple` | number \| null |  |
| `annual_pro_forma` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute fin_cre_underwriting_model (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/fin_cre_underwriting_model" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"purchase_price":10,"gross_potential_rent":1,"operating_expenses":1}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_cre_underwriting_model` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
