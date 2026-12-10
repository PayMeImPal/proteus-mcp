# `data_stats_and_ab_significance` — Descriptive Statistics, Correlation, Welch t-Test & A/B Significance

- **Category**: API Transpilation, Schema & Clinical/Tabular Data (`api-schema-data`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,500 tokens of statistical table guesswork with exact Beta/Normal/t math
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/data_stats_and_ab_significance`

## Workflows & Failure Modes Eliminated

Eliminates brittle regex HTML/log scraping, unvalidated OpenAPI/JSON-Patch diffs, and raw HIPAA PHI exposure in clinical HL7/X12-to-FHIR pipelines.

## Description

METERED (1 credit = $0.002/call). Computes exact descriptive quantiles (p5/p25/median/p75/p95/p99, IQR, skewness, kurtosis), Pearson & Spearman correlations, Welch two-sample t-test (exact Student-t CDF p-value & CI), and two-proportion A/B z-test with lift %, CI, and required power sample size.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `sample_a` | array\<number\> | optional | Primary numeric sample array. |
| `sample_b` | array\<number\> | optional | Optional second numeric sample array for correlation / Welch t-test. |
| `ab_test` | object | optional | Optional two-proportion conversion A/B test inputs. |
| `alpha` | number | optional | Significance level alpha (default 0.05). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `alpha` | number |  |
| `descriptive_a` | object \| null |  |
| `descriptive_b` | object \| null |  |
| `correlation` | object \| null |  |
| `welch_t_test` | object \| null |  |
| `ab_proportion_test` | object \| null |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute data_stats_and_ab_significance (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/data_stats_and_ab_significance" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"sample_a":[10],"sample_b":[10]}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/data_stats_and_ab_significance` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
