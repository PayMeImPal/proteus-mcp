# `api_json_sql_to_multilang_codegen` — JSON / SQL DDL Multi-Language Codegen

- **Category**: API Transpilation, Schema & Clinical/Tabular Data (`api-schema-data`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,000 tokens of cross-language model/ORM/IDL translation errors
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/api_json_sql_to_multilang_codegen`

## Workflows & Failure Modes Eliminated

Eliminates brittle regex HTML/log scraping, unvalidated OpenAPI/JSON-Patch diffs, and raw HIPAA PHI exposure in clinical HL7/X12-to-FHIR pipelines.

## Description

METERED (1 credit = $0.002/call). Infers typed fields (nested objects, arrays, UUIDs, ISO timestamps, SQL nullability & primary keys) from JSON objects/arrays or CREATE TABLE SQL and emits TypeScript, Pydantic v2, Drizzle PG, Prisma, Rust Serde, Go structs, Protobuf v3, or Avro schemas.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `source_format` | enum("auto" \| "json" \| "sql-create-table") | optional | Input format (default "auto"). |
| `target_language` | enum("typescript-interfaces" \| "pydantic-v2" \| "drizzle-pg-table" \| "prisma-model" \| "rust-serde-struct" \| "go-json-struct" \| ...) | required | Target typed model or schema format. |
| `payload` | string | required | JSON object/array string or SQL CREATE TABLE DDL. |
| `model_name` | string | optional | Optional PascalCase model/struct name override. |
| `namespace` | string | optional | Optional package/namespace for Protobuf, Avro, or Go. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `source_format` | enum("json" \| "sql-create-table") |  |
| `target_language` | string |  |
| `model_name` | string |  |
| `field_count` | integer |  |
| `fields` | array\<object\> |  |
| `generated_code` | string |  |
| `warnings` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute api_json_sql_to_multilang_codegen (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/api_json_sql_to_multilang_codegen" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"target_language":"typescript-interfaces","payload":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/api_json_sql_to_multilang_codegen` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
