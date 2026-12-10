# `fin_loan_amortization_schedule` — Exact Loan Amortization, Extra Principal & Balloon Calculator

- **Category**: Macro Numéraire & Quantitative Finance (`macro-finance`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,500 tokens of iterative month-by-month debt amortization math
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_loan_amortization_schedule`

## Workflows & Failure Modes Eliminated

Eliminates ungrounded historical price guesses, iterative solver divergence (XIRR/YTM/IV), and financial rounding discrepancies across multi-century series.

## Description

METERED (1 credit = $0.002/call). Computes exact monthly P&I, payoff date, interest/months saved from extra monthly principal, optional balloon balance, annual summary, and first/last 24 monthly rows.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `principal` | number | required | Original loan principal in USD (or base currency). |
| `annual_rate_pct` | number | required | Annual nominal interest rate in percent (e.g., 6.75). |
| `term_months` | integer | required | Amortization term in months (e.g., 360 for 30-year mortgage). |
| `start_date` | string | optional | First payment month or ISO date (default "2026-01-01"). |
| `extra_monthly_principal` | number | optional | Optional recurring extra monthly principal payment (default 0). |
| `balloon_month` | integer | optional | Optional balloon maturity month (e.g., 60 for 5-year CRE balloon). |
| `include_monthly_rows` | boolean | optional | Include first 24 + last 24 monthly schedule rows (default true). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `principal` | number |  |
| `annual_rate_pct` | number |  |
| `term_months` | integer |  |
| `monthly_scheduled_pi` | number |  |
| `extra_monthly_principal` | number |  |
| `actual_months_to_payoff` | integer |  |
| `payoff_date` | string |  |
| `total_interest_paid` | number |  |
| `total_paid` | number |  |
| `balloon_month` | integer \| null |  |
| `balloon_balance_due` | number |  |
| `baseline_total_interest` | number |  |
| `interest_saved_with_extra` | number |  |
| `months_saved_with_extra` | integer |  |
| `year_by_year_summary` | array\<object\> |  |
| `rows_truncated` | boolean |  |
| `monthly_schedule` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute fin_loan_amortization_schedule (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/fin_loan_amortization_schedule" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"principal":10,"annual_rate_pct":1,"term_months":1}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_loan_amortization_schedule` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
