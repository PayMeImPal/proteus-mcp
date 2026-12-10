# `fin_ledger_two_way_reconciler` — Deterministic Two-Way Financial Ledger Reconciler

- **Category**: Macro Numéraire & Quantitative Finance (`macro-finance`)
- **Pricing**: **2 credit(s)** = `$0.004 USD` (or **`4000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~8,000 tokens of fragile LLM transaction matching and subset-sum reconciliation
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_ledger_two_way_reconciler`

## Workflows & Failure Modes Eliminated

Eliminates ungrounded historical price guesses, iterative solver divergence (XIRR/YTM/IV), and financial rounding discrepancies across multi-century series.

## Description

METERED (2 credits = $0.004/call). Reconciles left_entries vs right_entries in integer cents across date windows and fee tolerances, finding exact 1-to-1, fee-tolerance, 1-to-many subset batch matches, and unmatched exceptions.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `left_entries` | array\<object\> | required | Left ledger entries (e.g., ERP / General Ledger). |
| `right_entries` | array\<object\> | required | Right ledger entries (e.g., Bank / PSP settlement feed). |
| `date_window_days` | integer | optional | Allowed settlement date lag in days (default 3). |
| `fee_tolerance_abs` | number | optional | Absolute amount discrepancy tolerance (default 0.01). |
| `fee_tolerance_pct` | number | optional | Percentage fee tolerance vs left amount (default 0). |
| `max_subset_size` | integer | optional | Max entries in a 1-to-many batch subset match (default 4). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `summary` | object |  |
| `exact_matches` | array\<object\> |  |
| `tolerance_matches` | array\<object\> |  |
| `subset_matches` | array\<object\> |  |
| `unmatched_left` | array\<object\> |  |
| `unmatched_right` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute fin_ledger_two_way_reconciler (2 credit = $0.004)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/fin_ledger_two_way_reconciler" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"left_entries":[{}],"right_entries":["example"]}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_ledger_two_way_reconciler` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `4000` atomic USDC (`$0.004` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
