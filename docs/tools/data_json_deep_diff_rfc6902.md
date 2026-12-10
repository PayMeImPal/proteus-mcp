# `data_json_deep_diff_rfc6902` — Deterministic JSON Deep Diff (RFC 6902 + RFC 7396)

- **Category**: API Transpilation, Schema & Clinical/Tabular Data (`api-schema-data`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,500 tokens of manual JSON comparison and patch index-shift errors
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/data_json_deep_diff_rfc6902`

## Workflows & Failure Modes Eliminated

Eliminates brittle regex HTML/log scraping, unvalidated OpenAPI/JSON-Patch diffs, and raw HIPAA PHI exposure in clinical HL7/X12-to-FHIR pipelines.

## Description

METERED (1 credit = $0.002/call). Computes a deterministic recursive diff between two JSON documents, generating both an LCS-aware RFC 6902 JSON Patch (add/remove/replace) verified by round-trip application and an RFC 7396 JSON Merge Patch.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `before` | object | optional | Original JSON document or value. |
| `after` | object | optional | Target JSON document or value. |
| `parse_json_strings` | boolean | optional | Parse string inputs as JSON before diffing (default false). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `equal` | boolean |  |
| `operation_count` | integer |  |
| `stats` | object |  |
| `json_patch_rfc6902` | array\<object\> |  |
| `merge_patch_rfc7396` | object |  |
| `merge_patch_lossless` | boolean |  |
| `round_trip_verified` | boolean |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute data_json_deep_diff_rfc6902 (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/data_json_deep_diff_rfc6902" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"before":"example","after":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/data_json_deep_diff_rfc6902` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
