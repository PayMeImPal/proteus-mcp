# `macro_numeraire_ratio` — Macro Cross-Numeraire Ratio & Regime Percentile Engine

- **Category**: Macro Numéraire & Quantitative Finance (`macro-finance`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~6,000 tokens of historical CSV downloading and percentile/z-score math
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/macro_numeraire_ratio`

## Workflows & Failure Modes Eliminated

Eliminates ungrounded historical price guesses, iterative solver divergence (XIRR/YTM/IV), and financial rounding discrepancies across multi-century series.

## Description

METERED (1 credit = $0.002/call). Computes exact asset / denominator ratio across D1 macro_numeraire_series over a historical range (e.g., S&P 500 priced in Gold ounces or Gold/Oil barrel ratio), returning latest ratio, % change, min/max, median, percentile rank, and z-score.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `asset` | enum("gold_usd" \| "oil_usd" \| "sp500_spot" \| "sp500_tr" \| "us10y_yield_pct" \| "us10y_tr" \| ...) | required | Numerator asset column from macro_numeraire_series (e.g., "sp500_spot", "oil_usd", "gold_usd"). |
| `denom` | enum("gold_usd" \| "oil_usd" \| "sp500_spot" \| "sp500_tr" \| "us10y_yield_pct" \| "us10y_tr" \| ...) | required | Denominator numéraire column (or "usd" for raw nominal series). |
| `start_period` | string | optional | Inclusive start period ("YYYY-MM" or "YYYY-MM-DD"). |
| `end_period` | string | optional | Inclusive end period ("YYYY-MM" or "YYYY-MM-DD"). |
| `granularity` | enum("monthly" \| "daily") | optional | Series granularity ("monthly" default or "daily"). |
| `include_series` | boolean | optional | Include ratio time-series sample points (default false). |
| `max_series_points` | integer | optional | Max points returned when include_series=true (default 120). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `asset` | string |  |
| `denom` | string |  |
| `granularity` | enum("monthly" \| "daily") |  |
| `observations_count` | integer |  |
| `start_period` | string |  |
| `end_period` | string |  |
| `start_ratio` | number |  |
| `latest_ratio` | number |  |
| `change_pct` | number \| null |  |
| `min_ratio` | number |  |
| `min_period` | string |  |
| `max_ratio` | number |  |
| `max_period` | string |  |
| `mean_ratio` | number |  |
| `median_ratio` | number |  |
| `std_dev` | number |  |
| `percentile_rank_pct` | number |  |
| `z_score` | number |  |
| `series` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute macro_numeraire_ratio (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/macro_numeraire_ratio" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"asset":"gold_usd","denom":"gold_usd"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/macro_numeraire_ratio` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
