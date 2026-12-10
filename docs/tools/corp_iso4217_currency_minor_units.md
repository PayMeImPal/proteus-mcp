# `corp_iso4217_currency_minor_units` — ISO 4217 Currency Minor-Unit Registry & Exact Converter

- **Category**: SEC EDGAR, Corporate Registry & Payment Rails (`sec-corporate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~1,800 tokens of ISO 4217 exponent lookups and float-safe minor unit scaling
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/corp_iso4217_currency_minor_units`

## Workflows & Failure Modes Eliminated

Eliminates CIK zero-padding errors, broken EDGAR URL construction, IBAN/LEI/ABA check-digit hallucinations, and brittle SWIFT/ISO 20022/NACHA/FIX wire parsing.

## Description

METERED (1 credit = $0.002/call). Authoritative ISO 4217 currency table (0/2/3/4 minor decimals: JPY=0, KWD=3, CLF=4, USD=2) and decimal-exact major <-> minor integer unit converter.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `currency_code` | string | required | 3-letter ISO 4217 currency code (e.g., "USD", "JPY", "KWD", "CLF", "EUR"). |
| `amount` | number | optional | Major currency amount (e.g., 19.99) OR integer minor units depending on direction. |
| `direction` | enum("major_to_minor" \| "minor_to_major" \| "lookup_only") | optional | Conversion direction (default "major_to_minor" if amount provided, else "lookup_only"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `currency_code` | string |  |
| `numeric_code` | string |  |
| `currency_name` | string |  |
| `minor_units_decimals` | integer |  |
| `scale_factor` | integer |  |
| `direction` | enum("major_to_minor" \| "minor_to_major" \| "lookup_only") |  |
| `major_amount` | number \| null |  |
| `minor_units_integer` | integer \| null |  |
| `formatted_major` | string \| null |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute corp_iso4217_currency_minor_units (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/corp_iso4217_currency_minor_units" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"currency_code":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/corp_iso4217_currency_minor_units` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
