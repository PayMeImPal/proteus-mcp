# `ops_semver_constraint_resolver` — SemVer 2.0 & npm Constraint Range Resolver

- **Category**: DevOps, Scheduling & Cloud Infrastructure (`devops-infra`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,500 tokens of manual SemVer caret/tilde/prerelease constraint evaluation
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_semver_constraint_resolver`

## Workflows & Failure Modes Eliminated

Eliminates Quartz/POSIX/systemd cron drift, DST recurrence bugs, unpinned CI action blind spots, catastrophic ReDoS regressions, and multi-cloud egress miscalculations.

## Description

METERED (1 credit = $0.002/call). Full SemVer 2.0 parser, prerelease precedence comparator, and npm-style range resolver (^, ~, >=, <=, >, <, ||, hyphen -) selecting highest and lowest matching versions from candidates[].

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `range` | string | required | npm-style SemVer constraint range (e.g., "^1.4.0 \|\| ~2.1.0"). |
| `candidates` | array\<string\> | required | Candidate version strings to evaluate. |
| `include_prerelease` | boolean | optional | Allow prerelease candidates across non-prerelease ranges (default false). |
| `sort_order` | enum("desc" \| "asc") | optional | Sort order of matching_versions (default "desc"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `range` | string |  |
| `normalized_comparator_sets` | array\<array\<string\>\> |  |
| `match_count` | integer |  |
| `highest_match` | string \| null |  |
| `lowest_match` | string \| null |  |
| `matching_versions` | array\<string\> |  |
| `rejected_candidates` | array\<string\> |  |
| `invalid_candidates` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ops_semver_constraint_resolver (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ops_semver_constraint_resolver" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"range":"^1.4.0 || ~2.1.0","candidates":["1.4.2","1.8.5","2.1.4"]}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_semver_constraint_resolver` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
