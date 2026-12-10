# `corp_naics_sic_mcc_crosswalk` — NAICS 2022, SIC & Visa/Mastercard MCC Industry Crosswalk

- **Category**: SEC EDGAR, Corporate Registry & Payment Rails (`sec-corporate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~5,000 tokens of multi-standard industry code lookup and merchant-risk classification
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/corp_naics_sic_mcc_crosswalk`

## Workflows & Failure Modes Eliminated

Eliminates CIK zero-padding errors, broken EDGAR URL construction, IBAN/LEI/ABA check-digit hallucinations, and brittle SWIFT/ISO 20022/NACHA/FIX wire parsing.

## Description

METERED (1 credit = $0.002/call). Searches D1 industry_codes_naics_mcc across NAICS 2022, 4-digit SIC, and Visa/Mastercard MCC merchant codes, returning underwriting risk tier and linked cross-system codes.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `query` | string | required | Code ("541511", "7372", "5734") or industry keyword ("roofing", "software", "payments"). |
| `code_system` | enum("NAICS" \| "SIC" \| "MCC" \| "ALL") | optional | Filter by code system (default "ALL"). |
| `risk_tier` | string | optional | Optional underwriting risk_tier filter (e.g., "standard", "elevated", "high_risk"). |
| `limit` | integer | optional | Maximum rows returned (default 15). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `query` | string |  |
| `code_system` | string |  |
| `match_count` | integer |  |
| `matches` | array\<object\> |  |
| `crosswalk_links` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute corp_naics_sic_mcc_crosswalk (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/corp_naics_sic_mcc_crosswalk" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"query":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/corp_naics_sic_mcc_crosswalk` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
