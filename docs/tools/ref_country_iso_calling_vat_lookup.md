# `ref_country_iso_calling_vat_lookup` — Global Country ISO, Calling Code, Currency, VAT & IBAN Lookup

- **Category**: Global Reference, Trade Engineering & Discovery (`global-ref-eng`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~1,800 tokens of country ISO/VAT/IBAN/postal lookup and LLM hallucination
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ref_country_iso_calling_vat_lookup`

## Workflows & Failure Modes Eliminated

Eliminates E.164 dialing errors, ZIP-to-FIPS/timezone lookup failures, HVAC/NEC/roofing engineering math drift, and noisy HTML token bloat.

## Description

METERED (1 credit = $0.002/call). Queries D1 global_country_gazetteer (240+ countries/territories) by iso2, iso3, iso_numeric, calling_code, currency_code, fuzzy country_name, or general query to return canonical ISO codes, capital, TLD, postal regex, VAT rate, IBAN length, and coordinates.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `query` | string | optional | General lookup across ISO2/ISO3/numeric/calling code/currency/country name. |
| `iso2` | string | optional | 2-letter ISO 3166-1 alpha-2 code (e.g., "US", "DE", "GB"). |
| `iso3` | string | optional | 3-letter ISO 3166-1 alpha-3 code (e.g., "USA", "DEU"). |
| `iso_numeric` | string | optional | 3-digit ISO numeric code (e.g., "840"). |
| `calling_code` | string | optional | International dialing prefix (e.g., "+44" or "44"). |
| `currency_code` | string | optional | ISO 4217 currency code (e.g., "EUR", "JPY"). |
| `country_name` | string | optional | Fuzzy country name substring (e.g., "United", "Germany"). |
| `limit` | integer | optional | Max matches returned (default 10). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `match_count` | integer |  |
| `matches` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ref_country_iso_calling_vat_lookup (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ref_country_iso_calling_vat_lookup" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"query":"example","iso2":"US"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ref_country_iso_calling_vat_lookup` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
