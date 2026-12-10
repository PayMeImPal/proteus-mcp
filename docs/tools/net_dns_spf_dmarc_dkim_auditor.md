# `net_dns_spf_dmarc_dkim_auditor` — Email Auth DNS Auditor (SPF, DMARC, DKIM)

- **Category**: Cybersecurity, Network Diagnostics & Cryptography (`sec-net-crypto`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,500 tokens of RFC 7208/7489/6376 tag parsing and lookup budget checks
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/net_dns_spf_dmarc_dkim_auditor`

## Workflows & Failure Modes Eliminated

Eliminates subnet bitmask mistakes, SSRF IPv4-mapped/obfuscated bypasses, miscalculated FIRST CVSS v3.1 roundups, and silent secret leaks in configs.

## Description

METERED (1 credit = $0.002/call). Parses SPF (v=spf1), DMARC (v=DMARC1), and DKIM (v=DKIM1) TXT records; counts SPF DNS lookups vs RFC 7208 10-lookup limit, checks policy enforcement (-all/~all/p=reject), estimates DKIM RSA key bits, and outputs posture grade and warnings.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `spf_record` | string | optional | DNS TXT SPF record starting with "v=spf1 ...". |
| `dmarc_record` | string | optional | DNS TXT DMARC record starting with "v=DMARC1; ...". |
| `dkim_record` | string | optional | DNS TXT DKIM record starting with "v=DKIM1; ...". |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `posture_grade` | enum("A" \| "B" \| "C" \| "D" \| "F") |  |
| `spf` | object \| null |  |
| `dmarc` | object \| null |  |
| `dkim` | object \| null |  |
| `all_warnings` | array\<string\> |  |
| `recommendations` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute net_dns_spf_dmarc_dkim_auditor (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/net_dns_spf_dmarc_dkim_auditor" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"spf_record":"example","dmarc_record":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/net_dns_spf_dmarc_dkim_auditor` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
