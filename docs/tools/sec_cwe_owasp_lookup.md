# `sec_cwe_owasp_lookup` — D1 MITRE CWE & OWASP Top 10 / LLM Top 10 Lookup

- **Category**: Cybersecurity, Network Diagnostics & Cryptography (`sec-net-crypto`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,500 tokens of MITRE CWE & OWASP taxonomy retrieval with grounded SQL lookup
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/sec_cwe_owasp_lookup`

## Workflows & Failure Modes Eliminated

Eliminates subnet bitmask mistakes, SSRF IPv4-mapped/obfuscated bypasses, miscalculated FIRST CVSS v3.1 roundups, and silent secret leaks in configs.

## Description

METERED (1 credit = $0.002/call). Queries seeded D1 cwe_and_owasp_catalog by CWE ID (e.g., "CWE-79" or "79"), OWASP Top 10 / OWASP LLM category, severity, or keyword, returning canonical detection patterns and remediations.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `cwe_id` | string | optional | CWE identifier (e.g., "CWE-89" or "89"). |
| `owasp_category` | string | optional | OWASP 2021/2025 or LLM Top 10 filter (e.g., "A03", "LLM01", "Injection"). |
| `severity` | enum("CRITICAL" \| "HIGH" \| "MEDIUM" \| "LOW") | optional | Severity filter. |
| `keyword` | string | optional | Keyword search across name, detection_pattern, and remediation. |
| `limit` | integer | optional | Maximum matching CWE entries (1-50, default 15). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `filters_applied` | object |  |
| `total_matching` | integer |  |
| `returned_count` | integer |  |
| `entries` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute sec_cwe_owasp_lookup (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/sec_cwe_owasp_lookup" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"cwe_id":"CWE-89","owasp_category":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/sec_cwe_owasp_lookup` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
