# `sec_spdx_license_compatibility` — SPDX License Compatibility & Copyleft Risk Evaluator

- **Category**: Cybersecurity, Network Diagnostics & Cryptography (`sec-net-crypto`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,500 tokens of open-source license compatibility matrix analysis
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/sec_spdx_license_compatibility`

## Workflows & Failure Modes Eliminated

Eliminates subnet bitmask mistakes, SSRF IPv4-mapped/obfuscated bypasses, miscalculated FIRST CVSS v3.1 roundups, and silent secret leaks in configs.

## Description

METERED (1 credit = $0.002/call). Evaluates dependency SPDX license IDs and compound OR/AND/WITH expressions against proprietary_saas, proprietary_binary, open_source_apache2, or open_source_mit distribution modes, flagging GPL/AGPL/SSPL/BUSL incompatibilities.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `distribution_mode` | enum("proprietary_saas" \| "proprietary_binary" \| "open_source_apache2" \| "open_source_mit") | required | How the final application or library is distributed. |
| `licenses` | array\<string\> | required | Array of SPDX identifiers or expressions (e.g., ["MIT", "Apache-2.0", "AGPL-3.0-only", "MIT OR GPL-3.0-only"]). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `distribution_mode` | enum("proprietary_saas" \| "proprietary_binary" \| "open_source_apache2" \| "open_source_mit") |  |
| `overall_compatible` | boolean |  |
| `summary` | object |  |
| `incompatible_licenses` | array\<string\> |  |
| `obligations` | array\<string\> |  |
| `evaluations` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute sec_spdx_license_compatibility (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/sec_spdx_license_compatibility" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"distribution_mode":"proprietary_saas","licenses":["MIT","Apache-2.0"]}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/sec_spdx_license_compatibility` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
