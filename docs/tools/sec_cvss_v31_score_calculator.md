# `sec_cvss_v31_score_calculator` — FIRST CVSS v3.1 Vector & Roundup Score Calculator

- **Category**: Cybersecurity, Network Diagnostics & Cryptography (`sec-net-crypto`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,000 tokens of brittle manual CVSS v3.1 exponentiation and roundup math
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/sec_cvss_v31_score_calculator`

## Workflows & Failure Modes Eliminated

Eliminates subnet bitmask mistakes, SSRF IPv4-mapped/obfuscated bypasses, miscalculated FIRST CVSS v3.1 roundups, and silent secret leaks in configs.

## Description

METERED (1 credit = $0.002/call). Parses FIRST CVSS:3.1/... base and optional temporal vectors and computes exact FIRST roundup Base Score, Impact subscore, Exploitability subscore, Temporal Score, and Severity rating (NONE|LOW|MEDIUM|HIGH|CRITICAL).

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `vector` | string | required | FIRST CVSS v3.1 vector string, e.g., "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H". |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `vector` | string |  |
| `version` | string |  |
| `base_score` | number |  |
| `base_severity` | enum("NONE" \| "LOW" \| "MEDIUM" \| "HIGH" \| "CRITICAL") |  |
| `impact_score` | number |  |
| `exploitability_score` | number |  |
| `iss` | number |  |
| `temporal_score` | number \| null |  |
| `temporal_severity` | enum("NONE" \| "LOW" \| "MEDIUM" \| "HIGH" \| "CRITICAL") \| null |  |
| `metrics` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute sec_cvss_v31_score_calculator (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/sec_cvss_v31_score_calculator" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"vector":"CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/sec_cvss_v31_score_calculator` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
