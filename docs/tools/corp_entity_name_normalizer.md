# `corp_entity_name_normalizer` — Global Legal Entity Name Normalizer & Jaro-Winkler Matcher

- **Category**: SEC EDGAR, Corporate Registry & Payment Rails (`sec-corporate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,000 tokens of KYB entity deduplication and string similarity computation
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/corp_entity_name_normalizer`

## Workflows & Failure Modes Eliminated

Eliminates CIK zero-padding errors, broken EDGAR URL construction, IBAN/LEI/ABA check-digit hallucinations, and brittle SWIFT/ISO 20022/NACHA/FIX wire parsing.

## Description

METERED (1 credit = $0.002/call). Canonicalizes corporate suffixes (LLC/INC/CORP/LTD/GMBH/PLC/BV/SAS), extracts DBA/FKA aliases, and computes pairwise Jaro-Winkler + token Jaccard similarity.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `name_a` | string | required | Primary corporate/legal entity name (supports DBA/FKA extraction). |
| `name_b` | string | optional | Optional second entity name to compare against name_a. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `entity_a` | object |  |
| `entity_b` | object \| null |  |
| `comparison` | object \| null |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute corp_entity_name_normalizer (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/corp_entity_name_normalizer" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"name_a":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/corp_entity_name_normalizer` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
