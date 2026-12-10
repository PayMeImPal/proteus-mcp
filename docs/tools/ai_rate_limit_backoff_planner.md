# `ai_rate_limit_backoff_planner` — LLM Rate Limit Bottleneck, Little-Law Concurrency & Backoff Planner

- **Category**: AI FinOps, Prompt Security & RAG Engineering (`ai-finops`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,500 tokens of concurrency sizing and retry-jitter calculations
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_rate_limit_backoff_planner`

## Workflows & Failure Modes Eliminated

Eliminates stale LLM pricing tables, malformed JSON tool-output parse failures, invisible Unicode prompt-injection blind spots, and miscalculated token/eval budgets.

## Description

METERED (1 credit = $0.002/call). Identifies RPM vs TPM rate-limit bottlenecks, computes Little-Law max safe concurrency, batch completion ETA, inter-request pacing, and full-jitter exponential backoff intervals.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `rpm_limit` | number | required | Provider Requests-Per-Minute (RPM) quota. |
| `tpm_limit` | number | required | Provider Tokens-Per-Minute (TPM) quota. |
| `avg_tokens_per_request` | number | required | Average total tokens (input + output) per request. |
| `avg_latency_sec` | number | optional | Mean end-to-end request latency in seconds (default 2.0). |
| `total_requests` | integer | optional | Batch size for ETA estimation (default 1000). |
| `target_utilization_pct` | number | optional | Safe headroom utilization % of limits (default 85%). |
| `max_retries` | integer | optional | Number of full-jitter exponential backoff attempts (default 6). |
| `base_delay_ms` | number | optional | Initial backoff base delay in ms (default 500). |
| `max_delay_ms` | number | optional | Maximum backoff cap in ms (default 60000). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `bottleneck` | enum("RPM" \| "TPM" \| "BALANCED") |  |
| `rpm_limit` | number |  |
| `tpm_limit` | number |  |
| `tpm_implied_max_rpm` | number |  |
| `target_utilization_pct` | number |  |
| `effective_sustainable_rpm` | number |  |
| `effective_sustainable_rps` | number |  |
| `effective_tpm_consumed` | number |  |
| `little_law_concurrency` | number |  |
| `max_safe_concurrency` | integer |  |
| `recommended_inter_request_spacing_ms` | number |  |
| `total_requests` | integer |  |
| `estimated_batch_seconds` | number |  |
| `estimated_batch_minutes` | number |  |
| `backoff_schedule` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ai_rate_limit_backoff_planner (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ai_rate_limit_backoff_planner" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"rpm_limit":10,"tpm_limit":10,"avg_tokens_per_request":10}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_rate_limit_backoff_planner` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
