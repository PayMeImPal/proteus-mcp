# `ai_context_compression_json_minifier` — LLM Context JSON Columnar Packer & Empty-Field Pruner

- **Category**: AI FinOps, Prompt Security & RAG Engineering (`ai-finops`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Cuts LLM prompt JSON token footprint by 30-75% before context injection
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_context_compression_json_minifier`

## Workflows & Failure Modes Eliminated

Eliminates stale LLM pricing tables, malformed JSON tool-output parse failures, invisible Unicode prompt-injection blind spots, and miscalculated token/eval budgets.

## Description

METERED (1 credit = $0.002/call). Compresses verbose JSON payloads for LLM context windows by recursively pruning null/empty fields and packing uniform/semi-uniform object arrays into compact columnar { _format: "columnar", columns, rows } form, reporting exact byte & token savings %.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `data` | string \| array\<object\> \| object | required | JSON string, object, or array of repetitive objects to compress. |
| `prune_nulls` | boolean | optional | Remove null/undefined properties (default true). |
| `prune_empty_strings` | boolean | optional | Remove empty "" properties (default true). |
| `prune_empty_containers` | boolean | optional | Remove empty [] and {} properties (default true). |
| `pack_columnar_arrays` | boolean | optional | Pack repetitive object arrays into { _format: "columnar", columns, rows } (default true). |
| `min_array_len_to_pack` | integer | optional | Minimum array length to trigger columnar packing (default 2). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `original_bytes` | integer |  |
| `compressed_bytes` | integer |  |
| `byte_savings_pct` | number |  |
| `estimated_original_tokens` | integer |  |
| `estimated_compressed_tokens` | integer |  |
| `token_savings_pct` | number |  |
| `pruned_fields_count` | integer |  |
| `packed_arrays_count` | integer |  |
| `compressed_json` | string |  |
| `compressed_data` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ai_context_compression_json_minifier (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ai_context_compression_json_minifier" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"data":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_context_compression_json_minifier` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
