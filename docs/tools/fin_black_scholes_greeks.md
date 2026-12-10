# `fin_black_scholes_greeks` — Black-Scholes-Merton Option Pricer, Greeks & Implied Vol Solver

- **Category**: Macro Numéraire & Quantitative Finance (`macro-finance`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,000 tokens of Gaussian CDF evaluation and Newton-Raphson IV inversion
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_black_scholes_greeks`

## Workflows & Failure Modes Eliminated

Eliminates ungrounded historical price guesses, iterative solver divergence (XIRR/YTM/IV), and financial rounding discrepancies across multi-century series.

## Description

METERED (1 credit = $0.002/call). Calculates European Call/Put analytical Black-Scholes price, Delta, Gamma, Theta/day, Vega/1%, Rho, ITM probability, and Newton-Raphson Implied Volatility when market_price is given.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `option_type` | enum("call" \| "put") | required | European option right: "call" or "put". |
| `spot` | number | required | Underlying spot price S. |
| `strike` | number | required | Option strike price K. |
| `time_to_expiry_years` | number | required | Time to expiration T in years (e.g., 30/365 = 0.08219). |
| `risk_free_rate_pct` | number | required | Continuous risk-free interest rate % (e.g., 4.5). |
| `dividend_yield_pct` | number | optional | Continuous dividend yield % (default 0). |
| `volatility_pct` | number | optional | Annualized volatility % (e.g., 25). Required if market_price omitted. |
| `market_price` | number | optional | Observed option market price to solve Implied Volatility via Newton-Raphson. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `option_type` | enum("call" \| "put") |  |
| `spot` | number |  |
| `strike` | number |  |
| `time_to_expiry_years` | number |  |
| `risk_free_rate_pct` | number |  |
| `dividend_yield_pct` | number |  |
| `volatility_used_pct` | number |  |
| `implied_volatility_pct` | number \| null |  |
| `theoretical_price` | number |  |
| `intrinsic_value` | number |  |
| `time_value` | number |  |
| `moneyness` | enum("ITM" \| "ATM" \| "OTM") |  |
| `prob_itm_risk_neutral_pct` | number |  |
| `greeks` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute fin_black_scholes_greeks (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/fin_black_scholes_greeks" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"option_type":"call","spot":10,"strike":10,"time_to_expiry_years":10,"risk_free_rate_pct":1}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_black_scholes_greeks` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
