# `ai_eval_metrics_calculator` — AI Eval Suite: Confusion Matrix, Wilson CI, pass@k, MRR & NDCG@k

- **Category**: AI FinOps, Prompt Security & RAG Engineering (`ai-finops`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,000 tokens of error-prone eval statistical math with exact analytical formulas
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_eval_metrics_calculator`

## Workflows & Failure Modes Eliminated

Eliminates stale LLM pricing tables, malformed JSON tool-output parse failures, invisible Unicode prompt-injection blind spots, and miscalculated token/eval budgets.

## Description

METERED (1 credit = $0.002/call). Computes exact AI evaluation statistics: binary classification metrics (accuracy, precision, recall, F1, MCC, Cohen Kappa, Wilson 95% CI), Chen et al. unbiased pass@k, and information retrieval MRR, MAP & NDCG@k.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `confusion_matrix` | object | optional | Binary classification confusion matrix counts { tp, fp, tn, fn }. |
| `y_true` | array\<number \| boolean\> | optional | Ground-truth binary labels (0/1 or boolean). |
| `y_pred` | array\<number \| boolean\> | optional | Predicted binary labels matching y_true length. |
| `pass_at_k` | object | optional | Code/agent generation samples per task (n total, c passing) for Chen et al. unbiased pass@k. |
| `ranking_queries` | array\<object\> | optional | Ordered retrieval results per query with graded or binary relevance scores for MRR, MAP & NDCG@k. |
| `ndcg_k` | integer | optional | Cutoff K for NDCG@k (default 10). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `classification` | object \| null |  |
| `pass_at_k` | object \| null |  |
| `retrieval` | object \| null |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ai_eval_metrics_calculator (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ai_eval_metrics_calculator" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"confusion_matrix":{},"y_true":[10]}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ai_eval_metrics_calculator` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
