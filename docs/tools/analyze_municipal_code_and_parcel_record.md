# `analyze_municipal_code_and_parcel_record` — Municipal Address Normalizer, Trade Classifier & Distress Query

- **Category**: Core U.S. Property, FEMA Hazard & Surveying (`core-property-geo`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~7,000 tokens of municipal portal navigation, address permutation, and repair-trade classification
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/analyze_municipal_code_and_parcel_record`

## Workflows & Failure Modes Eliminated

Eliminates headless browser scraping failures, municipal portal CAPTCHAs/session resets, FIPS disambiguation bugs across 3,144 U.S. counties, and floating-point trigonometry drift.

## Description

METERED (1 credit = $0.002/call). Normalizes noisy street addresses into portal-ready fuzzy search permutations (unit stripping, N/S/E/W pre/post-directional swaps, suffix & ordinal stripping), classifies code-enforcement violation text + repeat counts across 11 contractor repair trades with ticket tier & priority score, and queries seeded municipal_distress_records in D1 (anonymized owner-occupied, full parcel/valuation/citation/tax-delinquency metrics). Eliminates ~7,000 tokens of municipal portal guesswork.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `street_address` | string | optional | Raw street address to normalize into portal-ready fuzzy search variations (unit stripping, N/S/E/W permutations, suffix/ordinal normalization). |
| `violation_text` | string | optional | Municipal code-enforcement / inspection text to classify into 11 repair trades, ticket tier, priority score, and contractor buyer personas. |
| `repeat_violations` | integer | optional | Historical repeat violation count used to weight repair urgency (capped at +30 priority boost). |
| `parcel_id` | string | optional | Municipal parcel/map identifier (e.g., "040A-05-028") for D1 distress record matching. |
| `county_fips` | string | optional | Optional 5-digit county FIPS filter for D1 municipal distress lookup (e.g., "21227"). |
| `zip_code` | string | optional | Optional 5-digit ZIP code filter for D1 municipal distress lookup. |
| `trade_filter` | string | optional | Optional repair trade filter (e.g., "ROOFING", "STRUCTURAL", "ABATEMENT_ENVIRONMENTAL", "UNCLASSIFIED"). |
| `lookup_records` | boolean | optional | Query seeded D1 municipal_distress_records matching parcel_id, address variations, county_fips, zip_code, or trade_filter (default true). |
| `limit` | integer | optional | Maximum D1 municipal distress records returned (1-25, default 10). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `canonical_address` | string \| null |  |
| `stripped_unit_address` | string \| null |  |
| `address_variations` | array\<string\> |  |
| `trade_classification` | object \| null |  |
| `matched_record_count` | integer |  |
| `matched_records` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute analyze_municipal_code_and_parcel_record (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/analyze_municipal_code_and_parcel_record" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"street_address":"example","violation_text":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/analyze_municipal_code_and_parcel_record` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
