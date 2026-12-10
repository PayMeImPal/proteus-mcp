# `ref_us_zip_to_county_timezone` — US ZIP5 / SCF3 to County FIPS, CBSA & IANA Timezone Resolver

- **Category**: Global Reference, Trade Engineering & Discovery (`global-ref-eng`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~1,500 tokens of ZIP-to-FIPS/CBSA/timezone lookup and edge-case guessing
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ref_us_zip_to_county_timezone`

## Workflows & Failure Modes Eliminated

Eliminates E.164 dialing errors, ZIP-to-FIPS/timezone lookup failures, HVAC/NEC/roofing engineering math drift, and noisy HTML token bloat.

## Description

METERED (1 credit = $0.002/call). Resolves any 5-digit US ZIP code or 3-digit SCF prefix via D1 us_zip_metro_reference (matching ZIP5 first, falling back to 3-digit SCF3) into city/hub, state, primary_county_fips, CBSA, IANA timezone, live local clock, and coordinates.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `zip` | string | required | US 5-digit ZIP (e.g., "42101"), ZIP+4 ("42101-1234"), or 3-digit SCF prefix ("421"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `found` | boolean |  |
| `input_zip` | string |  |
| `normalized_zip5` | string \| null |  |
| `scf3_prefix` | string |  |
| `matched_key` | string \| null |  |
| `match_level` | enum("zip5" \| "scf3" \| "none") |  |
| `city_or_hub` | string \| null |  |
| `state_abbr` | string \| null |  |
| `primary_county_fips` | string \| null |  |
| `cbsa_code` | string \| null |  |
| `cbsa_title` | string \| null |  |
| `timezone` | string \| null |  |
| `current_local_time` | string \| null |  |
| `lat` | number \| null |  |
| `lon` | number \| null |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ref_us_zip_to_county_timezone (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ref_us_zip_to_county_timezone" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"zip":"42101"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ref_us_zip_to_county_timezone` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
