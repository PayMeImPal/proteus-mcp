# `ops_regex_redos_and_match_tester` — Static ReDoS Vulnerability Scanner & Bounded Match Tester

- **Category**: DevOps, Scheduling & Cloud Infrastructure (`devops-infra`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,000 tokens of ReDoS AST analysis and prevents catastrophic regex hangs
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_regex_redos_and_match_tester`

## Workflows & Failure Modes Eliminated

Eliminates Quartz/POSIX/systemd cron drift, DST recurrence bugs, unpinned CI action blind spots, catastrophic ReDoS regressions, and multi-cloud egress miscalculations.

## Description

METERED (1 credit = $0.002/call). Statically scans regular expressions for catastrophic backtracking (nested quantifiers like (a+)+, overlapping alternations, adjacent class quantifiers) and executes bounded capture-group match tests safely.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `pattern` | string | required | Regular expression source string (without outer /.../ delimiters). |
| `flags` | string | optional | Optional regex flags (e.g., "gi", "m"). |
| `test_inputs` | array\<string\> | optional | Optional test strings to match and extract capture groups. |
| `max_input_length` | integer | optional | Safety length cap per test string (default 1024). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `pattern` | string |  |
| `flags` | string |  |
| `valid_regex` | boolean |  |
| `compile_error` | string \| null |  |
| `redos_risk` | enum("SAFE" \| "LOW" \| "MEDIUM" \| "HIGH" \| "CRITICAL") |  |
| `complexity_estimate` | enum("O(n)" \| "O(n^2)" \| "O(2^n)") |  |
| `redos_findings` | array\<object\> |  |
| `match_results` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ops_regex_redos_and_match_tester (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ops_regex_redos_and_match_tester" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"pattern":"^(?<env>prod|stage)-(?<id>\\d+)$"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_regex_redos_and_match_tester` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
