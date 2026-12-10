# `ai_estimate_prompt_tokens_and_cost` — Multi-Tokenizer Prompt Token Estimator & Monthly Model Cost Calculator

- **Category**: AI FinOps, Prompt Security & RAG Engineering (`ai-finops`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,500 tokens of manual token estimation and per-model cost arithmetic
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_estimate_prompt_tokens_and_cost`

## Workflows & Failure Modes Eliminated

Eliminates stale LLM pricing tables, malformed JSON tool-output parse failures, invisible Unicode prompt-injection blind spots, and miscalculated token/eval budgets.

## Description

METERED (1 credit = $0.002/call). Estimates token counts for o200k, Claude, and Gemini using deterministic char/word/code/JSON/non-ASCII density heuristics, then calculates single-call and monthly batch costs (with optional prompt caching) across live D1 llm_model_catalog models.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `prompt_text` | string | required | Prompt or context text to analyze for token count and API cost. |
| `expected_output_tokens` | integer | optional | Expected completion output tokens per call (default ~25% of input tokens, bounded 128-2048). |
| `tokenizer_family` | enum("o200k" \| "claude" \| "gemini" \| "all") | optional | Tokenizer heuristic family override ("all" selects native family per provider, default "all"). |
| `model_ids` | array\<string\> | optional | Optional list of model IDs in llm_model_catalog to price. |
| `provider` | string | optional | Optional provider filter when model_ids is omitted. |
| `calls_per_month` | integer | optional | Monthly request volume for batch TCO (default 10000). |
| `cached_input_pct` | number | optional | Percentage of input tokens served from prompt cache (0-100, default 0). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `text_metrics` | object |  |
| `token_estimates` | object |  |
| `expected_output_tokens` | integer |  |
| `calls_per_month` | integer |  |
| `cached_input_pct` | number |  |
| `model_cost_estimates` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ai_estimate_prompt_tokens_and_cost (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ai_estimate_prompt_tokens_and_cost" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"prompt_text":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_estimate_prompt_tokens_and_cost` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
