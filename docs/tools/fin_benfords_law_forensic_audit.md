# `fin_benfords_law_forensic_audit` — Benford's Law First & Two-Digit Forensic Fraud Audit

- **Category**: Macro Numéraire & Quantitative Finance (`macro-finance`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,500 tokens of forensic digit-distribution counting and chi-square testing
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_benfords_law_forensic_audit`

## Workflows & Failure Modes Eliminated

Eliminates ungrounded historical price guesses, iterative solver divergence (XIRR/YTM/IV), and financial rounding discrepancies across multi-century series.

## Description

METERED (1 credit = $0.002/call). Runs Nigrini Benford's Law first-digit (1-9) and leading-two-digit (10-99) frequency analysis, returning Chi-squared statistic, p-value, MAD conformity class, and flagged anomalous digits.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `values` | array\<number\> | required | Numeric financial values to test against Benford's Law. |
| `ignore_zeros` | boolean | optional | Skip 0 entries (default true). |
| `use_absolute_value` | boolean | optional | Use \|x\| so negative reversals/credits are audited (default true). |
| `include_two_digit` | boolean | optional | Compute leading-two-digit (10-99) audit & anomalies (default true). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `input_count` | integer |  |
| `audited_count` | integer |  |
| `chi_squared_first_digit` | number |  |
| `chi_squared_p_value` | number |  |
| `mad_first_digit` | number |  |
| `conformity_classification` | enum("Close conformity" \| "Acceptable conformity" \| "Marginally acceptable conformity" \| "Nonconformity") |  |
| `flagged_first_digits` | array\<integer\> |  |
| `first_digit_table` | array\<object\> |  |
| `two_digit_summary` | object \| null |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute fin_benfords_law_forensic_audit (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/fin_benfords_law_forensic_audit" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"values":[10]}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/fin_benfords_law_forensic_audit` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
