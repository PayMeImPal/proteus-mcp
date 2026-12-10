# `ops_github_actions_security_auditor` — GitHub Actions Workflow Security & Supply-Chain Auditor

- **Category**: DevOps, Scheduling & Cloud Infrastructure (`devops-infra`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,000 tokens of GitHub Actions pwn-request and expression-injection auditing
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_github_actions_security_auditor`

## Workflows & Failure Modes Eliminated

Eliminates Quartz/POSIX/systemd cron drift, DST recurrence bugs, unpinned CI action blind spots, catastrophic ReDoS regressions, and multi-cloud egress miscalculations.

## Description

METERED (1 credit = $0.002/call). Audits GitHub Actions .yml workflows for unpinned uses: tags (requiring 40-hex commit SHAs), pull_request_target + PR head checkout RCE, ${{ github.event... }} script injections in run: blocks, overly broad permissions, and self-hosted PR runners.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `workflow_yaml` | string | required | Raw GitHub Actions .yml workflow content. |
| `filename` | string | optional | Optional workflow file path for reporting (default ".github/workflows/ci.yml"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `filename` | string |  |
| `triggers` | array\<string\> |  |
| `job_count` | integer |  |
| `step_count` | integer |  |
| `security_score` | integer |  |
| `risk_level` | enum("CRITICAL" \| "HIGH" \| "MEDIUM" \| "LOW") |  |
| `unpinned_actions` | array\<object\> |  |
| `script_injections` | array\<object\> |  |
| `findings` | array\<object\> |  |
| `recommended_permissions_block` | string |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ops_github_actions_security_auditor (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ops_github_actions_security_auditor" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"workflow_yaml":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_github_actions_security_auditor` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
