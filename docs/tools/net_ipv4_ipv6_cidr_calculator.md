# `net_ipv4_ipv6_cidr_calculator` — BigInt IPv4/IPv6 CIDR & Subnet Calculator

- **Category**: Cybersecurity, Network Diagnostics & Cryptography (`sec-net-crypto`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,000 tokens of error-prone LLM bitmask and IPv6 zero-compression math
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/net_ipv4_ipv6_cidr_calculator`

## Workflows & Failure Modes Eliminated

Eliminates subnet bitmask mistakes, SSRF IPv4-mapped/obfuscated bypasses, miscalculated FIRST CVSS v3.1 roundups, and silent secret leaks in configs.

## Description

METERED (1 credit = $0.002/call). Exact 32-bit/128-bit BigInt IPv4 and IPv6 CIDR calculator computing network, broadcast/last address, netmask, wildcard mask, usable range, RFC 5952 compressed and expanded IPv6, IP containment test, and capped subnet splitting.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `cidr` | string | required | IPv4 or IPv6 CIDR block (e.g., "10.24.0.0/20" or "2001:db8:abcd::/48") or bare IP. |
| `test_ip` | string | optional | Optional IPv4 or IPv6 address to test containment within the CIDR range. |
| `split_prefix` | integer | optional | Optional target prefix length (>= CIDR prefix) to split the network into subnets. |
| `max_subnets` | integer | optional | Maximum subnets returned when split_prefix is provided (1-256, default 64). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `input_cidr` | string |  |
| `normalized_cidr` | string |  |
| `ip_version` | enum(4 \| 6) |  |
| `prefix_length` | integer |  |
| `input_ip_normalized` | string |  |
| `is_host_aligned` | boolean |  |
| `network_address` | string |  |
| `broadcast_or_last_address` | string |  |
| `netmask` | string |  |
| `wildcard_mask` | string |  |
| `usable_first` | string |  |
| `usable_last` | string |  |
| `total_addresses` | string |  |
| `usable_addresses` | string |  |
| `ipv6_expanded_network` | string \| null |  |
| `test_ip_normalized` | string \| null |  |
| `test_ip_in_cidr` | boolean \| null |  |
| `split_summary` | object \| null |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute net_ipv4_ipv6_cidr_calculator (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/net_ipv4_ipv6_cidr_calculator" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"cidr":"10.20.0.0/22"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/net_ipv4_ipv6_cidr_calculator` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
