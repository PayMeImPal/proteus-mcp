# `sec_secret_entropy_and_leak_detector` — Secret Regex & Shannon Entropy Leak Scanner

- **Category**: Cybersecurity, Network Diagnostics & Cryptography (`sec-net-crypto`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,500 tokens of manual regex/entropy credential scanning without echoing raw leaks
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/sec_secret_entropy_and_leak_detector`

## Workflows & Failure Modes Eliminated

Eliminates subnet bitmask mistakes, SSRF IPv4-mapped/obfuscated bypasses, miscalculated FIRST CVSS v3.1 roundups, and silent secret leaks in configs.

## Description

METERED (1 credit = $0.002/call). Scans source code, .env files, YAML, or logs with 28+ provider secret regexes (AWS, Stripe, GitHub, GitLab, Slack, Google, Anthropic, OpenAI, PEM keys, DB URIs, JWT, Twilio, SendGrid, npm, PyPI) plus Shannon entropy scoring, returning line numbers, types, and masked previews.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `content` | string | required | Source text, config, .env, or log snippet to scan (max 256 KiB). |
| `min_entropy` | number | optional | Shannon entropy threshold (bits/char) for generic high-entropy tokens (default 3.8). |
| `scan_entropy_tokens` | boolean | optional | Also flag high-entropy quoted/assigned tokens not matched by named rules (default true). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `lines_scanned` | integer |  |
| `total_findings` | integer |  |
| `has_critical_leaks` | boolean |  |
| `highest_entropy` | number |  |
| `secret_types_detected` | array\<string\> |  |
| `findings` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute sec_secret_entropy_and_leak_detector (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/sec_secret_entropy_and_leak_detector" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"content":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/sec_secret_entropy_and_leak_detector` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
