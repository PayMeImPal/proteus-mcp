# `net_ip_bogon_and_ssrf_classifier` — IPv4/IPv6 Bogon & SSRF Egress Guard

- **Category**: Cybersecurity, Network Diagnostics & Cryptography (`sec-net-crypto`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,500 tokens of IANA special-purpose CIDR matching and SSRF bypass detection
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/net_ip_bogon_and_ssrf_classifier`

## Workflows & Failure Modes Eliminated

Eliminates subnet bitmask mistakes, SSRF IPv4-mapped/obfuscated bypasses, miscalculated FIRST CVSS v3.1 roundups, and silent secret leaks in configs.

## Description

METERED (1 credit = $0.002/call). Classifies IPv4, IPv6, IPv4-mapped IPv6, and obfuscated hex/octal/decimal SSRF IP forms across loopback, rfc1918, cgnat, link_local, cloud_metadata_169_254, multicast, ula_fc00, ipv4_mapped_ipv6, documentation, and public_unicast with safe_for_webhook_egress verdict.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `ip` | string | required | IPv4, IPv6, bracketed IPv6, or obfuscated hex/octal/decimal IP literal to classify. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `input_ip` | string |  |
| `normalized_ip` | string |  |
| `ip_version` | enum(4 \| 6) |  |
| `primary_classification` | string |  |
| `classifications` | array\<string\> |  |
| `cidr_matched` | string |  |
| `rfc_reference` | string |  |
| `is_bogon` | boolean |  |
| `is_private_or_reserved` | boolean |  |
| `is_cloud_metadata` | boolean |  |
| `safe_for_webhook_egress` | boolean |  |
| `ssrf_notation_detected` | string \| null |  |
| `mapped_ipv4` | string \| null |  |
| `risk_reason` | string |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute net_ip_bogon_and_ssrf_classifier (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/net_ip_bogon_and_ssrf_classifier" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"ip":"169.254.169.254"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/net_ip_bogon_and_ssrf_classifier` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
