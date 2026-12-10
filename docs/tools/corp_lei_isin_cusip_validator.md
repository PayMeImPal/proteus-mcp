# `corp_lei_isin_cusip_validator` — LEI, ISIN, CUSIP, SEDOL & US EIN Checksum Validator

- **Category**: SEC EDGAR, Corporate Registry & Payment Rails (`sec-corporate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,500 tokens of manual base-36 expansion and check-digit arithmetic
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/corp_lei_isin_cusip_validator`

## Workflows & Failure Modes Eliminated

Eliminates CIK zero-padding errors, broken EDGAR URL construction, IBAN/LEI/ABA check-digit hallucinations, and brittle SWIFT/ISO 20022/NACHA/FIX wire parsing.

## Description

METERED (1 credit = $0.002/call). Validates format and check digits for ISO 17442 LEI (mod 97-10), ISIN (Luhn mod-10), CUSIP (mod-10), SEDOL (weighted mod-10), and US IRS EIN prefix.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `identifier` | string | required | Corporate/security identifier (LEI, ISIN, CUSIP, SEDOL, or US EIN). |
| `id_type` | enum("auto" \| "LEI" \| "ISIN" \| "CUSIP" \| "SEDOL" \| "EIN") | optional | Expected identifier type (default "auto"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `input` | string |  |
| `detected_type` | enum("LEI" \| "ISIN" \| "CUSIP" \| "SEDOL" \| "EIN" \| "UNKNOWN") |  |
| `normalized` | string |  |
| `valid` | boolean |  |
| `format_valid` | boolean |  |
| `check_digit_valid` | boolean |  |
| `actual_check_digits` | string \| null |  |
| `expected_check_digits` | string \| null |  |
| `components` | object |  |
| `errors` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute corp_lei_isin_cusip_validator (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/corp_lei_isin_cusip_validator" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"identifier":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/corp_lei_isin_cusip_validator` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
