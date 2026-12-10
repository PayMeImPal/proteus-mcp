# `ai_prompt_injection_and_unicode_scanner` — Prompt Injection, Unicode Tags, Bidi Trojan-Source & Smuggling Scanner

- **Category**: AI FinOps, Prompt Security & RAG Engineering (`ai-finops`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Deterministic zero-latency defense replacing LLM-based guardrails (~2,000 tokens/scan)
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_prompt_injection_and_unicode_scanner`

## Workflows & Failure Modes Eliminated

Eliminates stale LLM pricing tables, malformed JSON tool-output parse failures, invisible Unicode prompt-injection blind spots, and miscalculated token/eval budgets.

## Description

METERED (1 credit = $0.002/call). Scans untrusted text for invisible Unicode Tag smuggling (U+E0000-E007F) with full decoding, zero-width chars, Trojan-Source Bidi overrides, Cyrillic/Greek mixed-script homoglyphs, prompt delimiter spoofing, and base64-encoded instructions.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `text` | string | required | Untrusted prompt, retrieved RAG chunk, or user input to inspect. |
| `scan_base64` | boolean | optional | Decode and inspect base64 blobs >= 24 chars for hidden instructions (default true). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `risk_score` | integer |  |
| `severity` | enum("SAFE" \| "LOW" \| "MEDIUM" \| "HIGH" \| "CRITICAL") |  |
| `is_suspicious` | boolean |  |
| `finding_count` | integer |  |
| `findings` | array\<object\> |  |
| `decoded_hidden_tags` | array\<string\> |  |
| `decoded_base64_payloads` | array\<object\> |  |
| `sanitized_text` | string |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ai_prompt_injection_and_unicode_scanner (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ai_prompt_injection_and_unicode_scanner" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"text":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_prompt_injection_and_unicode_scanner` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
