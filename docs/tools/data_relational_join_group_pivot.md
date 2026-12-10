# `data_relational_join_group_pivot` — In-Memory Relational Join, Filter, Group-By & Pivot Engine

- **Category**: API Transpilation, Schema & Clinical/Tabular Data (`api-schema-data`)
- **Pricing**: **2 credit(s)** = `$0.004 USD` (or **`4000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~5,000 tokens of hallucination-prone LLM tabular joins, grouping, and pivoting
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/data_relational_join_group_pivot`

## Workflows & Failure Modes Eliminated

Eliminates brittle regex HTML/log scraping, unvalidated OpenAPI/JSON-Patch diffs, and raw HIPAA PHI exposure in clinical HL7/X12-to-FHIR pipelines.

## Description

METERED (2 credits = $0.004/call). Executes deterministic relational pipelines in memory over left_rows[] and optional right_rows[]: hash inner/left/anti joins, typed filters, group_by with count/count_distinct/sum/avg/min/max, pivot cross-tabs, and multi-column sorting.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `left_rows` | array\<object\> | required | Primary row objects. |
| `right_rows` | array\<object\> | optional | Optional right-side rows for join. |
| `join` | object | optional | Optional hash join specification. |
| `filters` | array\<object\> | optional | Optional row filter predicates (ANDed). |
| `group_by` | array\<string\> | optional | Fields to group by. |
| `aggregations` | array\<object\> | optional | Aggregate expressions applied per group. |
| `pivot` | object | optional | Optional pivot table cross-tab specification. |
| `order_by` | array\<object\> | optional | Optional sort keys. |
| `limit` | integer | optional | Max returned rows (default 1000). |
| `offset` | integer | optional | Row offset (default 0). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `input_left_count` | integer |  |
| `input_right_count` | integer |  |
| `joined_count` | integer |  |
| `filtered_count` | integer |  |
| `total_result_count` | integer |  |
| `returned_count` | integer |  |
| `columns` | array\<string\> |  |
| `rows` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute data_relational_join_group_pivot (2 credit = $0.004)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/data_relational_join_group_pivot" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"left_rows":[{}]}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/data_relational_join_group_pivot` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `4000` atomic USDC (`$0.004` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
