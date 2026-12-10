# `sec_iam_policy_least_privilege_auditor` — AWS IAM & S3 Policy Least-Privilege Auditor

- **Category**: Cybersecurity, Network Diagnostics & Cryptography (`sec-net-crypto`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,000 tokens of IAM privilege-escalation graph analysis and wildcard auditing
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/sec_iam_policy_least_privilege_auditor`

## Workflows & Failure Modes Eliminated

Eliminates subnet bitmask mistakes, SSRF IPv4-mapped/obfuscated bypasses, miscalculated FIRST CVSS v3.1 roundups, and silent secret leaks in configs.

## Description

METERED (1 credit = $0.002/call). Audits AWS IAM identity, trust, and S3 bucket JSON policies for wildcard * Actions/Resources/Principals, iam:PassRole and policy-mutation privilege escalation paths, NotAction/NotPrincipal anti-patterns, and missing Condition constraints.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `policy_json` | string \| object | required | AWS IAM or S3 bucket policy JSON string or parsed JSON object. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `policy_version` | string \| null |  |
| `statement_count` | integer |  |
| `least_privilege_score` | integer |  |
| `risk_level` | enum("CRITICAL" \| "HIGH" \| "MEDIUM" \| "LOW") |  |
| `privilege_escalation_paths` | array\<string\> |  |
| `findings` | array\<object\> |  |
| `remediation_recommendations` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute sec_iam_policy_least_privilege_auditor (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/sec_iam_policy_least_privilege_auditor" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"policy_json":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/sec_iam_policy_least_privilege_auditor` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
