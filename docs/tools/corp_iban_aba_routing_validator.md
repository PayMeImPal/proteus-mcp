# `corp_iban_aba_routing_validator` — International IBAN & US ABA Routing Checksum Validator

- **Category**: SEC EDGAR, Corporate Registry & Payment Rails (`sec-corporate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,500 tokens of country-specific IBAN length checks and BigInt mod-97 math
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/corp_iban_aba_routing_validator`

## Workflows & Failure Modes Eliminated

Eliminates CIK zero-padding errors, broken EDGAR URL construction, IBAN/LEI/ABA check-digit hallucinations, and brittle SWIFT/ISO 20022/NACHA/FIX wire parsing.

## Description

METERED (1 credit = $0.002/call). Validates international IBANs (80+ country length registry + ISO 7064 mod-97) and 9-digit US ABA routing numbers (3/7/1 checksum + Federal Reserve district).

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `identifier` | string | required | International IBAN or 9-digit US ABA routing transit number. |
| `id_type` | enum("auto" \| "IBAN" \| "ABA") | optional | Validation mode (default "auto"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `input` | string |  |
| `detected_type` | enum("IBAN" \| "ABA" \| "UNKNOWN") |  |
| `valid` | boolean |  |
| `normalized` | string |  |
| `print_format` | string |  |
| `format_valid` | boolean |  |
| `checksum_valid` | boolean |  |
| `country_code` | string \| null |  |
| `expected_length` | integer \| null |  |
| `actual_length` | integer |  |
| `actual_check_digits` | string \| null |  |
| `expected_check_digits` | string \| null |  |
| `bban_or_bank_code` | string \| null |  |
| `federal_reserve_district` | string \| null |  |
| `errors` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute corp_iban_aba_routing_validator (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/corp_iban_aba_routing_validator" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"identifier":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/corp_iban_aba_routing_validator` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
