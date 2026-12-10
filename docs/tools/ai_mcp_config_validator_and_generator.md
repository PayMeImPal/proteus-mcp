# `ai_mcp_config_validator_and_generator` — MCP Client Config Validator & Multi-IDE Generator

- **Category**: AI FinOps, Prompt Security & RAG Engineering (`ai-finops`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,000 tokens of client-specific mcpServers/servers schema trial-and-error
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_mcp_config_validator_and_generator`

## Workflows & Failure Modes Eliminated

Eliminates stale LLM pricing tables, malformed JSON tool-output parse failures, invisible Unicode prompt-injection blind spots, and miscalculated token/eval budgets.

## Description

METERED (1 credit = $0.002/call). Validates existing MCP JSON configs for structural errors or leaked secret literals and generates ready-to-paste configurations for Claude Desktop, Cursor, Windsurf, VS Code, and Antigravity (streamable-http & stdio).

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `server_name` | string | optional | MCP server key name (default "proteus-mcp"). |
| `transport` | enum("streamable-http" \| "stdio") | required | MCP transport type. |
| `url` | string | optional | Streamable HTTP endpoint URL (required for streamable-http). |
| `command` | string | optional | Executable command (required for stdio, e.g. "npx"). |
| `args` | array\<string\> | optional | Command arguments array for stdio transport. |
| `env` | object | optional | Environment variables map for stdio transport. |
| `headers` | object | optional | HTTP headers map for streamable-http (e.g. Authorization). |
| `existing_config_json` | string | optional | Optional existing MCP config JSON string to validate for errors/secrets. |
| `targets` | array\<enum("claude-desktop" \| "cursor" \| "windsurf" \| "vscode" \| "antigravity")\> | optional | Target MCP clients (defaults to all 5). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `valid` | boolean |  |
| `server_name` | string |  |
| `transport` | enum("streamable-http" \| "stdio") |  |
| `validation_issues` | array\<object\> |  |
| `generated_configs` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ai_mcp_config_validator_and_generator (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ai_mcp_config_validator_and_generator" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"transport":"streamable-http"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_mcp_config_validator_and_generator` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
