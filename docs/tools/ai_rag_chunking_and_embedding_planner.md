# `ai_rag_chunking_and_embedding_planner` — Markdown-Aware RAG Text Splitter & Vector DB Capacity Planner

- **Category**: AI FinOps, Prompt Security & RAG Engineering (`ai-finops`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,000 tokens of ad-hoc chunk splitting and vector memory sizing math
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_rag_chunking_and_embedding_planner`

## Workflows & Failure Modes Eliminated

Eliminates stale LLM pricing tables, malformed JSON tool-output parse failures, invisible Unicode prompt-injection blind spots, and miscalculated token/eval budgets.

## Description

METERED (1 credit = $0.002/call). Splits text/Markdown cleanly along heading hierarchies, paragraphs, and sentences respecting chunk_tokens and overlap_tokens, returning exact chunk spans plus HNSW RAM, disk storage, and embedding API cost projections.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `text` | string | required | Source document or Markdown text to split into RAG chunks. |
| `chunk_tokens` | integer | optional | Target maximum tokens per chunk (default 512). |
| `overlap_tokens` | integer | optional | Token overlap carried from previous chunk (default 64). |
| `embedding_dimensions` | integer | optional | Embedding vector dimension size (default 1536). |
| `embedding_usd_per_1m_tokens` | number | optional | Embedding API cost USD per 1M tokens (default 0.02). |
| `corpus_document_count` | integer | optional | Total documents in target corpus for RAM/disk sizing (default 1). |
| `quantization` | enum("float32" \| "float16" \| "int8" \| "binary") | optional | Vector quantization dtype (default "float32"). |
| `include_chunk_texts` | boolean | optional | Include full chunk text strings in response (default true). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `chunk_tokens_target` | integer |  |
| `overlap_tokens_target` | integer |  |
| `total_document_tokens` | integer |  |
| `chunk_count` | integer |  |
| `avg_tokens_per_chunk` | number |  |
| `chunks` | array\<object\> |  |
| `storage_and_cost_projection` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ai_rag_chunking_and_embedding_planner (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ai_rag_chunking_and_embedding_planner" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"text":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_rag_chunking_and_embedding_planner` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
