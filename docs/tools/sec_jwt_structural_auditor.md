# `sec_jwt_structural_auditor` — Offline JWT Structural Decoder & Security Auditor

- **Category**: Cybersecurity, Network Diagnostics & Cryptography (`sec-net-crypto`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,000 tokens of manual Base64URL decoding, epoch math, and JWT RFC 8725 auditing
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/sec_jwt_structural_auditor`

## Workflows & Failure Modes Eliminated

Eliminates subnet bitmask mistakes, SSRF IPv4-mapped/obfuscated bypasses, miscalculated FIRST CVSS v3.1 roundups, and silent secret leaks in configs.

## Description

METERED (1 credit = $0.002/call). Decodes Base64URL JWT header & payload offline and audits alg:none critical vulnerabilities, HS256 vs RS256/ES256 algorithm choices, jku/x5u/kid injection risks, exp/nbf/iat clock skew, and missing iss/aud/jti claims.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `token` | string | required | Raw JWT string (with or without leading "Bearer "). |
| `expected_issuer` | string | optional | Optional expected iss claim to verify against payload. |
| `expected_audience` | string | optional | Optional expected aud claim to verify against payload. |
| `reference_epoch_sec` | integer | optional | Optional Unix epoch seconds for deterministic exp/nbf evaluation (defaults to current time). |
| `clock_skew_sec` | integer | optional | Allowed clock skew seconds (default 60). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `valid_structure` | boolean |  |
| `token_type` | enum("JWS" \| "JWE" \| "INVALID") |  |
| `algorithm` | string \| null |  |
| `signature_present` | boolean |  |
| `header` | object |  |
| `payload` | object |  |
| `timing` | object |  |
| `missing_claims` | array\<string\> |  |
| `risk_level` | enum("CRITICAL" \| "HIGH" \| "MEDIUM" \| "LOW") |  |
| `findings` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute sec_jwt_structural_auditor (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/sec_jwt_structural_auditor" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"token":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/sec_jwt_structural_auditor` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
