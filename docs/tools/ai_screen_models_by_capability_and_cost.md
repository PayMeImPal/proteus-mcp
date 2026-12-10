# `ai_screen_models_by_capability_and_cost` — Multi-Factor LLM Screener by Capabilities, Context & Blended Cost

- **Category**: AI FinOps, Prompt Security & RAG Engineering (`ai-finops`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~6,000 tokens of cross-provider capability and pricing comparison tables
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_screen_models_by_capability_and_cost`

## Workflows & Failure Modes Eliminated

Eliminates stale LLM pricing tables, malformed JSON tool-output parse failures, invisible Unicode prompt-injection blind spots, and miscalculated token/eval budgets.

## Description

METERED (1 credit = $0.002/call). Filters D1 llm_model_catalog by min_context_window, supports_tools, supports_vision, supports_reasoning, open_weights, modality, provider, and max_blended_usd_per_1m, ranked by blended cost, input/output price, context size, or cost-per-1M-context.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `min_context_window` | integer | optional | Minimum required context window tokens. |
| `supports_tools` | boolean | optional | Filter for native tool/function calling support. |
| `supports_vision` | boolean | optional | Filter for vision / image input support. |
| `supports_reasoning` | boolean | optional | Filter for reasoning / thinking mode support. |
| `open_weights` | boolean | optional | Filter for open-weights models (true) vs proprietary APIs (false). |
| `modality` | string | optional | Optional modality substring filter. |
| `provider` | string | optional | Optional provider substring filter. |
| `max_blended_usd_per_1m` | number | optional | Maximum 75/25 blended input/output USD per 1M tokens. |
| `sort_by` | enum("blended_cost" \| "input_cost" \| "output_cost" \| "context_window" \| "cost_per_context") | optional | Sort order (default "blended_cost"). |
| `limit` | integer | optional | Maximum models returned (1-50, default 15). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `total_matching` | integer |  |
| `returned_count` | integer |  |
| `sort_by` | string |  |
| `models` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ai_screen_models_by_capability_and_cost (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ai_screen_models_by_capability_and_cost" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"min_context_window":1,"supports_tools":true}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_screen_models_by_capability_and_cost` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
