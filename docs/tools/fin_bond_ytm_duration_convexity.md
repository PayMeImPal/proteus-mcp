# `fin_bond_ytm_duration_convexity` — Fixed-Income Bond Pricer, YTM Solver, Duration & DV01

- **Category**: Macro Numéraire & Quantitative Finance (`macro-finance`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,000 tokens of fixed-income discounting, YTM root-finding, and duration math
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_bond_ytm_duration_convexity`

## Workflows & Failure Modes Eliminated

Eliminates ungrounded historical price guesses, iterative solver divergence (XIRR/YTM/IV), and financial rounding discrepancies across multi-century series.

## Description

METERED (1 credit = $0.002/call). Computes exact clean/dirty bond price or solves Yield-to-Maturity (annual/semiannual/quarterly/monthly), Macaulay duration, Modified duration, Convexity, and DV01 per $1M par.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `face_value` | number | optional | Par / face value (default 1000). |
| `coupon_rate_pct` | number | required | Annual coupon rate % (e.g., 5.25). |
| `years_to_maturity` | number | required | Remaining years to maturity. |
| `frequency` | enum("annual" \| "semiannual" \| "quarterly" \| "monthly") | optional | Coupon compounding frequency (default "semiannual"). |
| `market_price` | number | optional | Observed clean (or dirty) bond price to solve YTM. |
| `ytm_pct` | number | optional | Annualized YTM % to price the bond (required if market_price omitted). |
| `price_basis` | enum("clean" \| "dirty") | optional | Whether market_price is clean or dirty (default "clean"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `face_value` | number |  |
| `coupon_rate_pct` | number |  |
| `years_to_maturity` | number |  |
| `frequency` | enum("annual" \| "semiannual" \| "quarterly" \| "monthly") |  |
| `payments_per_year` | integer |  |
| `ytm_pct` | number |  |
| `clean_price` | number |  |
| `dirty_price` | number |  |
| `accrued_interest` | number |  |
| `price_pct_of_par` | number |  |
| `current_yield_pct` | number |  |
| `macaulay_duration_years` | number |  |
| `modified_duration_years` | number |  |
| `convexity_years2` | number |  |
| `dv01_per_1m_par` | number |  |
| `dv01_per_bond` | number |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute fin_bond_ytm_duration_convexity (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/fin_bond_ytm_duration_convexity" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"coupon_rate_pct":1,"years_to_maturity":10}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_bond_ytm_duration_convexity` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
