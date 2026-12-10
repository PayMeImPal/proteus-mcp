# `api_openapi_json_schema_breaking_diff` — OpenAPI 3.x & JSON Schema Breaking Change Detector

- **Category**: API Transpilation, Schema & Clinical/Tabular Data (`api-schema-data`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,500 tokens of brittle manual OpenAPI/JSON-Schema diff review
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/api_openapi_json_schema_breaking_diff`

## Workflows & Failure Modes Eliminated

Eliminates brittle regex HTML/log scraping, unvalidated OpenAPI/JSON-Patch diffs, and raw HIPAA PHI exposure in clinical HL7/X12-to-FHIR pipelines.

## Description

METERED (1 credit = $0.002/call). Compares before and after OpenAPI 3.x specifications or JSON Schema documents (with internal $ref resolution), classifying breaking vs non-breaking changes such as removed paths/methods, new required fields, and tightened enum/bounds constraints.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `before` | string \| object | required | Baseline OpenAPI 3.x or JSON Schema (JSON/YAML string or object). |
| `after` | string \| object | required | Candidate OpenAPI 3.x or JSON Schema (JSON/YAML string or object). |
| `spec_kind` | enum("auto" \| "openapi" \| "json-schema") | optional | Specification mode (default "auto"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `spec_kind` | enum("openapi" \| "json-schema") |  |
| `breaking_count` | integer |  |
| `non_breaking_count` | integer |  |
| `is_backward_compatible` | boolean |  |
| `summary` | string |  |
| `breaking_changes` | array\<object\> |  |
| `non_breaking_changes` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute api_openapi_json_schema_breaking_diff (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/api_openapi_json_schema_breaking_diff" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"before":"example","after":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/api_openapi_json_schema_breaking_diff` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
