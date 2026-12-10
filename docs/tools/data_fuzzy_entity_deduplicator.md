# `data_fuzzy_entity_deduplicator` — Fuzzy Entity Clustering & Double Metaphone Deduplicator

- **Category**: API Transpilation, Schema & Clinical/Tabular Data (`api-schema-data`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,000 tokens of manual entity resolution with deterministic phonetic + string metrics
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/data_fuzzy_entity_deduplicator`

## Workflows & Failure Modes Eliminated

Eliminates brittle regex HTML/log scraping, unvalidated OpenAPI/JSON-Patch diffs, and raw HIPAA PHI exposure in clinical HL7/X12-to-FHIR pipelines.

## Description

METERED (1 credit = $0.002/call). Clusters and deduplicates entity records using weighted Jaro-Winkler, normalized Levenshtein, token-set Jaccard, and Double Metaphone phonetic blocking with Disjoint-Set clustering.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `records` | array\<object\> | required | Array of entity records. |
| `match_fields` | array\<string\> | optional | Field names to compare (defaults to "name" or all primitive fields). |
| `id_field` | string | optional | Optional identifier field name (defaults to row index). |
| `threshold` | number | optional | Similarity threshold [0..1] to link records (default 0.84). |
| `use_phonetic_blocking` | boolean | optional | Block comparisons via Double Metaphone + 3-char token prefix when records > 200 (default true). |
| `weights` | object | optional | Optional metric weights (default 0.40 JW, 0.25 Lev, 0.25 Jaccard, 0.10 Phonetic). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `input_count` | integer |  |
| `cluster_count` | integer |  |
| `duplicate_record_count` | integer |  |
| `deduplication_rate_pct` | number |  |
| `threshold_used` | number |  |
| `clusters` | array\<object\> |  |
| `deduplicated_records` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute data_fuzzy_entity_deduplicator (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/data_fuzzy_entity_deduplicator" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"records":[{}]}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/data_fuzzy_entity_deduplicator` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
