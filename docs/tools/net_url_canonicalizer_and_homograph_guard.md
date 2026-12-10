# `net_url_canonicalizer_and_homograph_guard` — URL Canonicalizer, Tracking Stripper & IDN Homograph Guard

- **Category**: Cybersecurity, Network Diagnostics & Cryptography (`sec-net-crypto`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,500 tokens of manual URL canonicalization, Punycode decoding, and IDN phishing checks
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/net_url_canonicalizer_and_homograph_guard`

## Workflows & Failure Modes Eliminated

Eliminates subnet bitmask mistakes, SSRF IPv4-mapped/obfuscated bypasses, miscalculated FIRST CVSS v3.1 roundups, and silent secret leaks in configs.

## Description

METERED (1 credit = $0.002/call). Canonicalizes URLs, strips UTM/fbclid/gclid/msclkid tracking params, normalizes default ports and query parameter ordering, decodes RFC 3492 Punycode to flag mixed-script IDN homographs, and flags SSRF/IP-literal hosts.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `url` | string | required | Raw HTTP/HTTPS/WS/FTP URL to canonicalize and inspect. |
| `strip_tracking_params` | boolean | optional | Strip UTM/fbclid/gclid/msclkid tracking parameters (default true). |
| `extra_strip_params` | array\<string\> | optional | Additional query parameter names to strip. |
| `sort_query_params` | boolean | optional | Sort remaining query parameters lexicographically (default true). |
| `strip_fragment` | boolean | optional | Remove URL #fragment (default false). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `original_url` | string |  |
| `canonical_url` | string |  |
| `scheme` | string |  |
| `host_ascii` | string |  |
| `host_unicode` | string |  |
| `port` | string \| null |  |
| `pathname` | string |  |
| `stripped_params` | array\<string\> |  |
| `remaining_query_params` | array\<object\> |  |
| `has_embedded_credentials` | boolean |  |
| `is_punycode` | boolean |  |
| `has_mixed_script_homograph` | boolean |  |
| `detected_scripts` | array\<string\> |  |
| `is_ip_literal` | boolean |  |
| `ssrf_risk_flags` | array\<string\> |  |
| `safe_for_external_fetch` | boolean |  |
| `warnings` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute net_url_canonicalizer_and_homograph_guard (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/net_url_canonicalizer_and_homograph_guard" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"url":"https://example.com/login?utm_source=newsletter"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/net_url_canonicalizer_and_homograph_guard` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
