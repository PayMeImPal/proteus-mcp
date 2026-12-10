# `sec_hash_hmac_digest_suite` — Cryptographic Hash & HMAC Digest Suite

- **Category**: Cybersecurity, Network Diagnostics & Cryptography (`sec-net-crypto`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~1,500 tokens with exact hardware-accelerated Web Crypto & checksum digests
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/sec_hash_hmac_digest_suite`

## Workflows & Failure Modes Eliminated

Eliminates subnet bitmask mistakes, SSRF IPv4-mapped/obfuscated bypasses, miscalculated FIRST CVSS v3.1 roundups, and silent secret leaks in configs.

## Description

METERED (1 credit = $0.002/call). Computes SHA-256, SHA-384, SHA-512, SHA-1, FNV-1a-32, CRC32, and optional HMAC-SHA256/HMAC-SHA512 using Web Crypto crypto.subtle, returning hex, base64, and base64url encodings.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `input` | string | required | Payload to hash/authenticate (UTF-8, hex, or base64). |
| `input_encoding` | enum("utf8" \| "hex" \| "base64") | optional | Encoding of input string (default "utf8"). |
| `hmac_key` | string | optional | Optional secret key to compute HMAC-SHA256 and HMAC-SHA512. |
| `hmac_key_encoding` | enum("utf8" \| "hex" \| "base64") | optional | Encoding of hmac_key (default "utf8"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `byte_length` | integer |  |
| `sha256` | object |  |
| `sha384` | object |  |
| `sha512` | object |  |
| `sha1` | object |  |
| `fnv1a_32` | object |  |
| `crc32` | object |  |
| `hmac_sha256` | object \| null |  |
| `hmac_sha512` | object \| null |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute sec_hash_hmac_digest_suite (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/sec_hash_hmac_digest_suite" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"input":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/sec_hash_hmac_digest_suite` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
