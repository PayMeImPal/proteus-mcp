# `macro_regime_correlator` — Multi-Asset Pearson Correlation & S&P 500 Beta Matrix

- **Category**: Macro Numéraire & Quantitative Finance (`macro-finance`)
- **Pricing**: **2 credit(s)** = `$0.004 USD` (or **`4000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~9,000 tokens of matrix alignment and covariance/beta math
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/macro_regime_correlator`

## Workflows & Failure Modes Eliminated

Eliminates ungrounded historical price guesses, iterative solver divergence (XIRR/YTM/IV), and financial rounding discrepancies across multi-century series.

## Description

METERED (2 credits = $0.004/call). Computes pairwise Pearson return correlation matrix, asset betas vs S&P 500, and annualized return/volatility over any date range in D1 macro_numeraire_series.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `assets` | array\<enum("gold_usd" \| "oil_usd" \| "sp500_spot" \| "sp500_tr" \| "us10y_yield_pct" \| "us10y_tr" \| ...)\> | optional | Assets to correlate (default ["gold_usd", "oil_usd", "sp500_tr", "us10y_tr"]). |
| `start_period` | string | optional | Start period ("YYYY-MM" or "YYYY-MM-DD"). |
| `end_period` | string | optional | End period ("YYYY-MM" or "YYYY-MM-DD"). |
| `granularity` | enum("monthly" \| "daily") | optional | Granularity ("monthly" default or "daily"). |
| `return_mode` | enum("pct_return" \| "log_return") | optional | Return computation method (default "pct_return"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `granularity` | enum("monthly" \| "daily") |  |
| `return_mode` | enum("pct_return" \| "log_return") |  |
| `start_period` | string |  |
| `end_period` | string |  |
| `observations_count` | integer |  |
| `return_pairs_count` | integer |  |
| `benchmark_asset` | string |  |
| `correlation_matrix` | object |  |
| `asset_stats` | array\<object\> |  |
| `strongest_positive_pair` | object \| null |  |
| `strongest_negative_pair` | object \| null |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute macro_regime_correlator (2 credit = $0.004)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/macro_regime_correlator" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"assets":["gold_usd"],"start_period":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/macro_regime_correlator` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `4000` atomic USDC (`$0.004` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
