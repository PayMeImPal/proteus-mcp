# `fin_xirr_cashflow_solver` — Exact XIRR (Act/365) & XNPV Cashflow Solver

- **Category**: Macro Numéraire & Quantitative Finance (`macro-finance`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,000 tokens of non-linear root finding and Act/365 day-count math
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_xirr_cashflow_solver`

## Workflows & Failure Modes Eliminated

Eliminates ungrounded historical price guesses, iterative solver divergence (XIRR/YTM/IV), and financial rounding discrepancies across multi-century series.

## Description

METERED (1 credit = $0.002/call). Solves irregular-date XIRR via Newton-Raphson with bisection fallback plus XNPV, MOIC, net profit, and cumulative payback date over dated cashflows.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `cashflows` | array\<object\> | required | Irregular dated cashflow series. |
| `discount_rate_pct` | number | optional | Annualized discount rate % for XNPV (default 10). |
| `guess_pct` | number | optional | Initial IRR guess % (default 10). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `cashflow_count` | integer |  |
| `start_date` | string |  |
| `end_date` | string |  |
| `duration_days` | integer |  |
| `xirr_pct` | number \| null |  |
| `converged` | boolean |  |
| `solver_iterations` | integer |  |
| `discount_rate_pct` | number |  |
| `xnpv` | number |  |
| `total_inflows` | number |  |
| `total_outflows` | number |  |
| `net_profit` | number |  |
| `moic` | number \| null |  |
| `payback_date` | string \| null |  |
| `payback_days` | integer \| null |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute fin_xirr_cashflow_solver (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/fin_xirr_cashflow_solver" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"cashflows":[{}]}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_xirr_cashflow_solver` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
