# `data_columnar_parquet_arrow_bq_planner` — Parquet / Arrow IPC / DuckDB / BigQuery Schema & Codec Planner

- **Category**: API Transpilation, Schema & Clinical/Tabular Data (`api-schema-data`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,500 tokens of manual columnar schema authoring and encoding/codec tuning
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/data_columnar_parquet_arrow_bq_planner`

## Workflows & Failure Modes Eliminated

Eliminates brittle regex HTML/log scraping, unvalidated OpenAPI/JSON-Patch diffs, and raw HIPAA PHI exposure in clinical HL7/X12-to-FHIR pipelines.

## Description

METERED (1 credit = $0.002/call). Profiles CSV, TSV, JSONL, or JSON rows per column (null %, cardinality, range) and emits Parquet message DDL, Arrow IPC schema JSON, DuckDB DDL, BigQuery JSON schema, and optimal Parquet encodings/compression codecs.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `source_format` | enum("auto" \| "csv" \| "tsv" \| "jsonl" \| "json") | optional | Input format (default "auto"). |
| `payload` | string | required | CSV, TSV, JSONL, or JSON array of row objects. |
| `table_name` | string | optional | Target table/message identifier (default "proteus_dataset"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `row_count` | integer |  |
| `column_count` | integer |  |
| `table_name` | string |  |
| `recommended_row_group_size_mb` | integer |  |
| `recommended_partition_columns` | array\<string\> |  |
| `column_profiles` | array\<object\> |  |
| `parquet_message_ddl` | string |  |
| `arrow_ipc_schema` | object |  |
| `duckdb_ddl` | string |  |
| `bigquery_json_schema` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute data_columnar_parquet_arrow_bq_planner (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/data_columnar_parquet_arrow_bq_planner" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"payload":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/data_columnar_parquet_arrow_bq_planner` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
