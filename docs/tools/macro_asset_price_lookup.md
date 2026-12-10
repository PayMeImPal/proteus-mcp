# `macro_asset_price_lookup` — Macro Numeraire Asset Price Lookup (Gold, Oil, S&P 500, 10Y, CPI)

- **Category**: Macro Numéraire & Quantitative Finance (`macro-finance`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,500 tokens of multi-series macro market lookup and CPI/gold normalization
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/macro_asset_price_lookup`

## Workflows & Failure Modes Eliminated

Eliminates ungrounded historical price guesses, iterative solver divergence (XIRR/YTM/IV), and financial rounding discrepancies across multi-century series.

## Description

METERED (1 credit = $0.002/call). Queries D1 macro_numeraire_series (1833-present monthly or 2000-present daily) for Gold USD, WTI Crude Oil, S&P 500 spot & total return, US 10Y yield & TR, and CPI by exact period or nearest prior trading bar, plus derived cross-numeraire ratios.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `period` | string | optional | Target date/month ("YYYY-MM" for monthly, "YYYY-MM-DD" for daily, or omit/"latest" for most recent observation). Resolves to nearest prior bar if exact date is non-trading. |
| `granularity` | enum("monthly" \| "daily") | optional | Series frequency: "monthly" (1833-present, default) or "daily" (2000-present). |
| `assets` | array\<enum("gold_usd" \| "oil_usd" \| "sp500_spot" \| "sp500_tr" \| "us10y_yield_pct" \| "us10y_tr" \| ...)\> | optional | Optional subset of columns to highlight in selected_assets. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `requested_period` | string |  |
| `matched_period` | string |  |
| `exact_match` | boolean |  |
| `granularity` | enum("monthly" \| "daily") |  |
| `prices` | object |  |
| `selected_assets` | object |  |
| `derived_ratios` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute macro_asset_price_lookup (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/macro_asset_price_lookup" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"period":"example","granularity":"monthly"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/macro_asset_price_lookup` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
