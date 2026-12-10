# `ai_model_pricing_and_limits_lookup` — LLM Model Pricing, Context Limits & Capabilities Lookup

- **Category**: AI FinOps, Prompt Security & RAG Engineering (`ai-finops`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,000 tokens of stale model pricing scraping across provider pricing pages
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_model_pricing_and_limits_lookup`

## Workflows & Failure Modes Eliminated

Eliminates stale LLM pricing tables, malformed JSON tool-output parse failures, invisible Unicode prompt-injection blind spots, and miscalculated token/eval budgets.

## Description

METERED (1 credit = $0.002/call). Queries D1 llm_model_catalog by exact/fuzzy model_id, provider, or modality and returns authoritative input/cached/output USD per 1M tokens, 75/25 blended price, context window, max output tokens, and tool/vision/reasoning/open-weights flags.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `model_id` | string | optional | Exact or partial LLM model ID or display name (e.g. "gpt-4o", "claude-sonnet", "gemini-2.5"). |
| `provider` | string | optional | Optional provider filter (e.g. "openai", "anthropic", "google", "deepseek"). |
| `modality` | string | optional | Optional modality filter (e.g. "chat", "text", "multimodal", "embedding"). |
| `limit` | integer | optional | Maximum models returned (1-50, default 15). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `query_model_id` | string \| null |  |
| `provider_filter` | string \| null |  |
| `modality_filter` | string \| null |  |
| `match_count` | integer |  |
| `models` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ai_model_pricing_and_limits_lookup (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ai_model_pricing_and_limits_lookup" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model_id":"example","provider":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_model_pricing_and_limits_lookup` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
