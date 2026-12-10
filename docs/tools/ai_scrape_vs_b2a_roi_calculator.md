# `ai_scrape_vs_b2a_roi_calculator` — DIY Browser/LLM Scraping TCO vs. B2A MCP Call ROI Calculator

- **Category**: AI FinOps, Prompt Security & RAG Engineering (`ai-finops`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,000 tokens of multi-line FinOps TCO and ROI spreadsheet modeling
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_scrape_vs_b2a_roi_calculator`

## Workflows & Failure Modes Eliminated

Eliminates stale LLM pricing tables, malformed JSON tool-output parse failures, invisible Unicode prompt-injection blind spots, and miscalculated token/eval budgets.

## Description

METERED (1 credit = $0.002/call). Compares total monthly TCO of DIY headless browser + residential proxy + LLM DOM-parsing + maintenance engineering hours against deterministic $0.002/credit B2A MCP calls, outputting net monthly/annual savings and ROI %.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `monthly_calls` | integer | required | Monthly data extraction / lookup volume. |
| `avg_html_input_tokens_per_call` | number | optional | Raw HTML/DOM input tokens sent to LLM per DIY scrape (default 18000). |
| `avg_output_tokens_per_call` | number | optional | Structured JSON output tokens generated per DIY scrape (default 600). |
| `llm_input_usd_per_1m` | number | optional | DIY extraction LLM input price USD/1M tokens (default 2.50). |
| `llm_output_usd_per_1m` | number | optional | DIY extraction LLM output price USD/1M tokens (default 10.00). |
| `diy_retry_multiplier` | number | optional | Retry multiplier for anti-bot blocks/parse failures (default 1.25). |
| `proxy_gb_per_1k_calls` | number | optional | Residential proxy bandwidth GB per 1,000 calls (default 1.5). |
| `proxy_usd_per_gb` | number | optional | Residential proxy price USD/GB (default 8.00). |
| `headless_compute_usd_per_1k_calls` | number | optional | Headless browser worker compute USD per 1,000 calls (default 0.75). |
| `monthly_engineering_maintenance_hours` | number | optional | Monthly engineering hours fixing broken selectors/parsers (default 8). |
| `engineering_hourly_rate_usd` | number | optional | Loaded engineering hourly rate USD (default 125). |
| `b2a_credits_per_call` | number | optional | B2A MCP credits per call (default 1). |
| `b2a_usd_per_credit` | number | optional | B2A MCP price USD per credit (default 0.002). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `monthly_calls` | integer |  |
| `diy_breakdown` | object |  |
| `b2a_breakdown` | object |  |
| `comparison` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ai_scrape_vs_b2a_roi_calculator (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ai_scrape_vs_b2a_roi_calculator" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"monthly_calls":1}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_scrape_vs_b2a_roi_calculator` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
