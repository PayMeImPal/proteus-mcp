# `wire_parse_fix44_execution` — FIX 4.2 / 4.4 Execution Report Decoder & Tag 10 Checksum Auditor

- **Category**: SEC EDGAR, Corporate Registry & Payment Rails (`sec-corporate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,500 tokens of FIX tag dictionary lookups and byte-level checksum arithmetic
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/wire_parse_fix44_execution`

## Workflows & Failure Modes Eliminated

Eliminates CIK zero-padding errors, broken EDGAR URL construction, IBAN/LEI/ABA check-digit hallucinations, and brittle SWIFT/ISO 20022/NACHA/FIX wire parsing.

## Description

METERED (1 credit = $0.002/call). Decodes pipe- or SOH-delimited FIX 4.2/4.4 messages against standard tag & enum dictionaries while verifying Tag 9 BodyLength and Tag 10 mod-256 CheckSum.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `fix_message` | string | required | Raw FIX 4.2/4.4 message delimited by "\|" or SOH (\x01). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `begin_string` | string \| null |  |
| `msg_type_code` | string \| null |  |
| `msg_type_name` | string \| null |  |
| `delimiter_detected` | enum("SOH" \| "PIPE" \| "OTHER") |  |
| `declared_body_length` | integer \| null |  |
| `computed_body_length` | integer \| null |  |
| `body_length_valid` | boolean \| null |  |
| `declared_checksum` | string \| null |  |
| `computed_checksum_soh` | string |  |
| `checksum_valid` | boolean \| null |  |
| `summary` | object |  |
| `fields` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute wire_parse_fix44_execution (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/wire_parse_fix44_execution" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"fix_message":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/wire_parse_fix44_execution` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
