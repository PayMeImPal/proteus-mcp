# `ref_phone_e164_normalizer` — ITU-T E.164 & RFC 3966 Phone Number Normalizer

- **Category**: Global Reference, Trade Engineering & Discovery (`global-ref-eng`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~1,500 tokens of phone regex trial-and-error and calling-code lookup
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ref_phone_e164_normalizer`

## Workflows & Failure Modes Eliminated

Eliminates E.164 dialing errors, ZIP-to-FIPS/timezone lookup failures, HVAC/NEC/roofing engineering math drift, and noisy HTML token bloat.

## Description

METERED (1 credit = $0.002/call). Validates and normalizes messy phone numbers (querying D1 global_country_gazetteer calling codes for international prefixes or default_country_iso2) into strict E.164, RFC 3966 tel: URI, international, and national formats.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `phone` | string | required | Raw phone string (e.g., "(270) 555-0199 x42", "+44 20 7946 0958"). |
| `default_country_iso2` | string | optional | Optional default ISO2 country code when phone lacks "+" prefix (e.g., "US", "GB"). |
| `extension` | string | optional | Optional explicit extension override. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `is_valid` | boolean |  |
| `validation_errors` | array\<string\> |  |
| `input_raw` | string |  |
| `country_iso2` | string \| null |  |
| `country_name` | string \| null |  |
| `calling_code` | string \| null |  |
| `national_number` | string \| null |  |
| `extension` | string \| null |  |
| `e164` | string \| null |  |
| `rfc3966` | string \| null |  |
| `international_format` | string \| null |  |
| `national_format` | string \| null |  |
| `number_type_hint` | string \| null |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ref_phone_e164_normalizer (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ref_phone_e164_normalizer" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"phone":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ref_phone_e164_normalizer` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
