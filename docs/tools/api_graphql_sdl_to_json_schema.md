# `api_graphql_sdl_to_json_schema` — GraphQL SDL to JSON Schema 2020-12 & TypeScript

- **Category**: API Transpilation, Schema & Clinical/Tabular Data (`api-schema-data`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,000 tokens of manual GraphQL-to-JSON-Schema/TypeScript conversion
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/api_graphql_sdl_to_json_schema`

## Workflows & Failure Modes Eliminated

Eliminates brittle regex HTML/log scraping, unvalidated OpenAPI/JSON-Patch diffs, and raw HIPAA PHI exposure in clinical HL7/X12-to-FHIR pipelines.

## Description

METERED (1 credit = $0.002/call). Parses GraphQL SDL (type, input, interface, enum, union, scalar, docstrings, list & non-null modifiers) into a valid JSON Schema 2020-12 document ($defs + root) and strict TypeScript interfaces.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `sdl` | string | required | GraphQL Schema Definition Language (SDL) source text. |
| `root_type` | string | optional | Optional root type/input name for top-level $ref (defaults to first parsed type/input). |
| `include_descriptions` | boolean | optional | Preserve GraphQL docstrings in schema descriptions & JSDoc (default true). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `type_count` | integer |  |
| `input_count` | integer |  |
| `enum_count` | integer |  |
| `union_count` | integer |  |
| `root_type` | string \| null |  |
| `types_summary` | array\<object\> |  |
| `json_schema_2020` | object |  |
| `json_schema_text` | string |  |
| `typescript_interfaces` | string |  |
| `warnings` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute api_graphql_sdl_to_json_schema (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/api_graphql_sdl_to_json_schema" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"sdl":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/api_graphql_sdl_to_json_schema` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
