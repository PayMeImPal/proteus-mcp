# `macro_inflation_real_return` — Nominal vs. CPI-Real vs. Gold-Denominated Return Calculator

- **Category**: Macro Numéraire & Quantitative Finance (`macro-finance`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~7,000 tokens of multi-deflator CAGR, drawdown, and Sharpe computations
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/macro_inflation_real_return`

## Workflows & Failure Modes Eliminated

Eliminates ungrounded historical price guesses, iterative solver divergence (XIRR/YTM/IV), and financial rounding discrepancies across multi-century series.

## Description

METERED (1 credit = $0.002/call). Computes nominal, CPI inflation-adjusted real, and Gold-denominated total return, CAGR, annualized volatility, max drawdown, and Sharpe ratio across D1 macro_numeraire_series.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `asset` | enum("sp500_tr" \| "sp500_spot" \| "gold_usd" \| "oil_usd" \| "us10y_tr") | optional | Target asset column (default "sp500_tr"). |
| `start_period` | string | required | Start period ("YYYY-MM" or "YYYY-MM-DD"). |
| `end_period` | string | optional | Optional end period (defaults to latest available). |
| `granularity` | enum("monthly" \| "daily") | optional | Granularity ("monthly" default or "daily"). |
| `risk_free_rate_pct` | number | optional | Annualized risk-free rate % for Sharpe calculation (default 0). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `asset` | string |  |
| `granularity` | enum("monthly" \| "daily") |  |
| `risk_free_rate_pct` | number |  |
| `cpi_inflation_total_pct` | number \| null |  |
| `cpi_inflation_cagr_pct` | number \| null |  |
| `nominal` | object |  |
| `cpi_real` | object |  |
| `gold_denominated` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute macro_inflation_real_return (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/macro_inflation_real_return" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"start_period":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/macro_inflation_real_return` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
