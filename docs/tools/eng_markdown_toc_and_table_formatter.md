# `eng_markdown_toc_and_table_formatter` — Markdown Heading TOC, GFM Table Aligner & Anchor Linter

- **Category**: Global Reference, Trade Engineering & Discovery (`global-ref-eng`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~1,500 tokens of manual TOC slug deduplication and table spacing edits
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/eng_markdown_toc_and_table_formatter`

## Workflows & Failure Modes Eliminated

Eliminates E.164 dialing errors, ZIP-to-FIPS/timezone lookup failures, HVAC/NEC/roofing engineering math drift, and noisy HTML token bloat.

## Description

METERED (1 credit = $0.002/call). Extracts Markdown heading hierarchy (skipping fenced code blocks), generates GitHub-compatible anchor slugs & nested TOC, aligns GFM pipe tables to exact column widths, and audits internal #anchor links.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `markdown` | string | required | Markdown document text. |
| `min_toc_depth` | integer | optional | Minimum heading level included in TOC (default 1). |
| `max_toc_depth` | integer | optional | Maximum heading level included in TOC (default 4). |
| `align_tables` | boolean | optional | Pad and align GFM pipe tables in formatted_markdown (default true). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `heading_count` | integer |  |
| `headings` | array\<object\> |  |
| `toc_markdown` | string |  |
| `tables_formatted_count` | integer |  |
| `formatted_markdown` | string |  |
| `anchor_audit` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute eng_markdown_toc_and_table_formatter (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/eng_markdown_toc_and_table_formatter" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"markdown":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/eng_markdown_toc_and_table_formatter` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
