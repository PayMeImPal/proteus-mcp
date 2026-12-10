# `corp_cap_table_dilution_waterfall` — Startup Cap Table, SAFE Conversion & Exit Waterfall Simulator

- **Category**: SEC EDGAR, Corporate Registry & Payment Rails (`sec-corporate`)
- **Pricing**: **2 credit(s)** = `$0.004 USD` (or **`4000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~7,500 tokens of circular SAFE/option-pool solver and exit waterfall modeling
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/corp_cap_table_dilution_waterfall`

## Workflows & Failure Modes Eliminated

Eliminates CIK zero-padding errors, broken EDGAR URL construction, IBAN/LEI/ABA check-digit hallucinations, and brittle SWIFT/ISO 20022/NACHA/FIX wire parsing.

## Description

METERED (2 credits = $0.004/call). Models pre/post-money SAFEs (valuation cap & discount), option pool top-up shuffle, priced Series round PPS, and exit liquidation preference / participation waterfalls.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `founders_shares` | number | required | Initial founder common shares. |
| `existing_option_pool_shares` | number | optional | Existing unallocated/allocated option pool shares (default 0). |
| `existing_investor_shares` | number | optional | Existing preferred/common investor shares prior to SAFEs (default 0). |
| `safes` | array\<object\> | optional | Outstanding SAFE/convertible notes converting at the priced round. |
| `priced_round` | object | required |  |
| `exit_valuations` | array\<number\> | optional | Exit valuations to model in the liquidation waterfall. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `priced_round_name` | string |  |
| `pre_money_valuation` | number |  |
| `new_money_raised` | number |  |
| `post_money_valuation` | number |  |
| `series_price_per_share` | number |  |
| `option_pool_top_up_shares` | number |  |
| `total_post_money_shares` | number |  |
| `stakeholders` | array\<object\> |  |
| `exit_waterfall` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute corp_cap_table_dilution_waterfall (2 credit = $0.004)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/corp_cap_table_dilution_waterfall" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"founders_shares":10,"priced_round":{}}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/corp_cap_table_dilution_waterfall` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `4000` atomic USDC (`$0.004` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
