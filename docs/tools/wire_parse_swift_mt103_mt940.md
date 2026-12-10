# `wire_parse_swift_mt103_mt940` — SWIFT FIN MT103 & MT940 Wire / Statement Parser

- **Category**: SEC EDGAR, Corporate Registry & Payment Rails (`sec-corporate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~5,000 tokens of error-prone SWIFT FIN multiline tag extraction
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/wire_parse_swift_mt103_mt940`

## Workflows & Failure Modes Eliminated

Eliminates CIK zero-padding errors, broken EDGAR URL construction, IBAN/LEI/ABA check-digit hallucinations, and brittle SWIFT/ISO 20022/NACHA/FIX wire parsing.

## Description

METERED (1 credit = $0.002/call). Parses SWIFT FIN MT103 credit transfers and MT940 bank statements (:20:, :25:, :32A:, :50K:, :59:, :60F:, :61:, :62F:, :70:, :71A:, :86:) with opening-to-closing balance reconciliation.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `message` | string | required | Raw SWIFT FIN MT103 or MT940 message (supports Block 1-5 envelopes and multiline tags). |
| `message_type_hint` | enum("auto" \| "MT103" \| "MT940") | optional | Optional SWIFT type hint (default "auto"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `message_type` | enum("MT103" \| "MT940" \| "UNKNOWN") |  |
| `sender_bic` | string \| null |  |
| `receiver_bic` | string \| null |  |
| `transaction_reference` | string \| null |  |
| `account_id` | string \| null |  |
| `value_date` | string \| null |  |
| `currency` | string \| null |  |
| `amount` | number \| null |  |
| `charges_bearer` | string \| null |  |
| `ordering_customer` | string \| null |  |
| `beneficiary` | string \| null |  |
| `remittance_info` | string \| null |  |
| `opening_balance` | object \| null |  |
| `closing_balance` | object \| null |  |
| `statement_entries` | array\<object\> |  |
| `balance_reconciled` | boolean \| null |  |
| `reconciliation_diff` | number \| null |  |
| `raw_tags` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute wire_parse_swift_mt103_mt940 (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/wire_parse_swift_mt103_mt940" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"message":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/wire_parse_swift_mt103_mt940` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
