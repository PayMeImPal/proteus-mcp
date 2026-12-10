# `wire_parse_nacha_ach_file` — NACHA ACH 94-Byte Fixed-Width Parser & Hash/Cent Auditor

- **Category**: SEC EDGAR, Corporate Registry & Payment Rails (`sec-corporate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~6,000 tokens of byte-offset slicing and NACHA batch hash auditing
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/wire_parse_nacha_ach_file`

## Workflows & Failure Modes Eliminated

Eliminates CIK zero-padding errors, broken EDGAR URL construction, IBAN/LEI/ABA check-digit hallucinations, and brittle SWIFT/ISO 20022/NACHA/FIX wire parsing.

## Description

METERED (1 credit = $0.002/call). Parses 94-char NACHA ACH records (1/5/6/7/8/9) and audits batch & file entry/addenda counts, 8-digit RDFI entry hashes, and debit/credit cent totals.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `ach_content` | string | required | Raw 94-character fixed-width NACHA ACH file payload. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `total_lines` | integer |  |
| `padding_lines` | integer |  |
| `blocking_factor_valid` | boolean |  |
| `line_length_valid` | boolean |  |
| `file_header` | object \| null |  |
| `batches` | array\<object\> |  |
| `file_control_audit` | object |  |
| `audit_errors` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute wire_parse_nacha_ach_file (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/wire_parse_nacha_ach_file" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"ach_content":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/wire_parse_nacha_ach_file` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
