# `net_iana_port_and_http_rfc_lookup` — D1 IANA Ports & HTTP Status RFC Lookup

- **Category**: Cybersecurity, Network Diagnostics & Cryptography (`sec-net-crypto`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,500 tokens of IANA port registry and HTTP RFC semantics verification
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/net_iana_port_and_http_rfc_lookup`

## Workflows & Failure Modes Eliminated

Eliminates subnet bitmask mistakes, SSRF IPv4-mapped/obfuscated bypasses, miscalculated FIRST CVSS v3.1 roundups, and silent secret leaks in configs.

## Description

METERED (1 credit = $0.002/call). Queries seeded D1 iana_ports_and_http_status by TCP/UDP port number, HTTP status code (e.g., 402, 429, 451), or protocol keyword, returning RFC spec, retryability, cacheability, and summary.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `entry_type` | enum("all" \| "port" \| "http_status") | optional | Filter by entry_type ("port", "http_status", or "all", default "all"). |
| `code` | integer | optional | Exact port number (0-65535) or HTTP status code (100-599). |
| `keyword` | string | optional | Search protocol name, service summary, or RFC number (e.g., "postgres", "RFC 9110", "payment"). |
| `retryable_only` | boolean | optional | Return only retryable HTTP status codes / services. |
| `cacheable_only` | boolean | optional | Return only cacheable HTTP status codes. |
| `limit` | integer | optional | Maximum entries returned (1-100, default 20). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `entry_type_filter` | string |  |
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

# Execute net_iana_port_and_http_rfc_lookup (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/net_iana_port_and_http_rfc_lookup" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"entry_type":"all","code":1}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/net_iana_port_and_http_rfc_lookup` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
