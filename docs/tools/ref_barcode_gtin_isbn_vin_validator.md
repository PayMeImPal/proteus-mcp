# `ref_barcode_gtin_isbn_vin_validator` — Barcode (UPC/EAN/GTIN), ISBN, ISSN, IMEI & ISO 3779 VIN Validator

- **Category**: Global Reference, Trade Engineering & Discovery (`global-ref-eng`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,000 tokens of check-digit arithmetic and VIN/ISBN/GS1 table lookups
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ref_barcode_gtin_isbn_vin_validator`

## Workflows & Failure Modes Eliminated

Eliminates E.164 dialing errors, ZIP-to-FIPS/timezone lookup failures, HVAC/NEC/roofing engineering math drift, and noisy HTML token bloat.

## Description

METERED (1 credit = $0.002/call). Validates check digits and decodes metadata for UPC-A (12), EAN-13 (13), GTIN-14 (14), ISBN-10, ISBN-13, ISSN (8), IMEI (15-digit Luhn), and 17-char ISO 3779 VINs (position-9 check digit, WMI country/region, and model year).

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `code` | string | required | Barcode, ISBN, ISSN, IMEI, or 17-character VIN string. |
| `kind` | enum("auto" \| "upc-a" \| "ean-13" \| "gtin-14" \| "isbn-10" \| "isbn-13" \| ...) | optional | Identifier type (default "auto"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `input_raw` | string |  |
| `normalized_code` | string |  |
| `detected_kind` | string |  |
| `is_valid` | boolean |  |
| `expected_check_digit` | string \| null |  |
| `actual_check_digit` | string \| null |  |
| `formatted` | string |  |
| `metadata` | object |  |
| `errors` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ref_barcode_gtin_isbn_vin_validator (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ref_barcode_gtin_isbn_vin_validator" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"code":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ref_barcode_gtin_isbn_vin_validator` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
