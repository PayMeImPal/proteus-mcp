# `eng_html_to_clean_markdown_extractor` — Token-Lean HTML to Clean Markdown, Metadata & JSON-LD Extractor

- **Category**: Global Reference, Trade Engineering & Discovery (`global-ref-eng`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Typically eliminates 65-90% of raw HTML token bloat before LLM context ingestion
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/eng_html_to_clean_markdown_extractor`

## Workflows & Failure Modes Eliminated

Eliminates E.164 dialing errors, ZIP-to-FIPS/timezone lookup failures, HVAC/NEC/roofing engineering math drift, and noisy HTML token bloat.

## Description

METERED (1 credit = $0.002/call). Strips <script>/<style>/<nav>/<footer>/<svg>/base64 noise from HTML, extracts page title, canonical URL, meta tags, JSON-LD blocks, links, and GFM tables, and emits token-lean Markdown with byte/token savings metrics.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `html` | string | required | Raw HTML document or fragment. |
| `base_url` | string | optional | Optional base URL for resolving relative links. |
| `include_links` | boolean | optional | Render Markdown hyperlinks [text](url) instead of plain text (default true). |
| `strip_nav_footer` | boolean | optional | Strip <nav>, <footer>, and <aside> chrome (default true). |
| `max_markdown_chars` | integer | optional | Optional output truncation limit. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `title` | string \| null |  |
| `canonical_url` | string \| null |  |
| `meta` | object |  |
| `json_ld` | array\<object\> |  |
| `links_count` | integer |  |
| `links` | array\<object\> |  |
| `tables_count` | integer |  |
| `tables` | array\<object\> |  |
| `markdown` | string |  |
| `metrics` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute eng_html_to_clean_markdown_extractor (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/eng_html_to_clean_markdown_extractor" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"html":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/eng_html_to_clean_markdown_extractor` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
