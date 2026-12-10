# `ref_catalog_search_proteus_tools` — Proteus 106-Tool Catalog Search & Discovery Hook (Free)

- **Category**: Global Reference, Trade Engineering & Discovery (`global-ref-eng`)
- **Pricing**: FREE (`$0.000` / `0` credits, IP rate-limited 120 req/min)
- **Token Savings**: Replaces ~4,000 tokens of inspecting full 106-tool schemas with targeted $0 discovery
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ref_catalog_search_proteus_tools`

## Workflows & Failure Modes Eliminated

Eliminates E.164 dialing errors, ZIP-to-FIPS/timezone lookup failures, HVAC/NEC/roofing engineering math drift, and noisy HTML token bloat.

## Description

FREE DISCOVERY HOOK ($0.000 / 0 credits, zero auth required). Searches the registered 106-tool Proteus MCP catalog by keyword query, category, free_only flag, and max_credits to discover exact tool names, descriptions, and credit pricing.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `query` | string | optional | Keyword or phrase search across tool name, title, category, and description. |
| `category` | string | optional | Optional category filter (e.g., "macro-finance", "sec-corporate", "geo-realestate", "ai-finops", "sec-net-crypto", "devops-infra", "api-schema-data", "global-ref-eng"). |
| `free_only` | boolean | optional | Only return 0-credit free discovery tools. |
| `max_credits` | integer | optional | Maximum credit cost filter (e.g., 1). |
| `limit` | integer | optional | Max tools returned (default 20). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `total_indexed_tools` | integer |  |
| `matching_count` | integer |  |
| `returned_count` | integer |  |
| `categories_summary` | object |  |
| `tools` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ref_catalog_search_proteus_tools" \
  -H "Content-Type: application/json" \
  -d '{"query":"tax","category":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

This discovery hook is permanently free (`0` credits, no API key or `x402` signature required).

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
