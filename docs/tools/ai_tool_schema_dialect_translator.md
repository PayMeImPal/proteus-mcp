# `ai_tool_schema_dialect_translator` — Cross-Provider Tool Schema Translator (OpenAI / Anthropic / Gemini / MCP)

- **Category**: AI FinOps, Prompt Security & RAG Engineering (`ai-finops`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,000 tokens of multi-provider tool definition rewrites
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_tool_schema_dialect_translator`

## Workflows & Failure Modes Eliminated

Eliminates stale LLM pricing tables, malformed JSON tool-output parse failures, invisible Unicode prompt-injection blind spots, and miscalculated token/eval budgets.

## Description

METERED (1 credit = $0.002/call). Losslessly translates LLM function/tool schemas across OpenAI (Chat Completions/Responses), Anthropic (input_schema), Google Gemini (functionDeclarations uppercase Schema), and MCP (inputSchema) formats.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `source_dialect` | enum("openai" \| "anthropic" \| "gemini" \| "mcp") | required | Input tool schema format (openai, anthropic, gemini, mcp). |
| `target_dialect` | enum("openai" \| "anthropic" \| "gemini" \| "mcp") | required | Output tool schema format (openai, anthropic, gemini, mcp). |
| `tools` | array\<object\> | required | Array of tool definitions in source_dialect. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `source_dialect` | enum("openai" \| "anthropic" \| "gemini" \| "mcp") |  |
| `target_dialect` | object |  |
| `translated_count` | integer |  |
| `translated_tools` | array\<object\> |  |
| `warnings` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ai_tool_schema_dialect_translator (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ai_tool_schema_dialect_translator" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"source_dialect":"openai","target_dialect":"openai","tools":[{}]}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_tool_schema_dialect_translator` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
