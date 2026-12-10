# `api_curl_har_postman_transpiler` — cURL / HAR / Postman API Transpiler

- **Category**: API Transpilation, Schema & Clinical/Tabular Data (`api-schema-data`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,500 tokens of manual cURL/HAR/Postman parsing and SDK boilerplate generation
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/api_curl_har_postman_transpiler`

## Workflows & Failure Modes Eliminated

Eliminates brittle regex HTML/log scraping, unvalidated OpenAPI/JSON-Patch diffs, and raw HIPAA PHI exposure in clinical HL7/X12-to-FHIR pipelines.

## Description

METERED (1 credit = $0.002/call). Deterministically parses shell cURL commands, HAR 1.2 archives, or Postman v2.1 collections into typed TypeScript fetch functions, Python httpx clients, or OpenAPI 3.1 YAML/JSON specs with automatic secret/credential redaction.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `source_format` | enum("auto" \| "curl" \| "har" \| "postman") | optional | Source format (default "auto"). |
| `target_format` | enum("typescript-fetch" \| "python-httpx" \| "openapi-3.1-yaml" \| "openapi-3.1-json") | required | Output code or specification format. |
| `payload` | string | required | Raw cURL command(s), HAR 1.2 JSON, or Postman v2.1 JSON. |
| `redact_secrets` | boolean | optional | Redact Authorization headers, API keys, cookies, and secret query params (default true). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `detected_source_format` | enum("curl" \| "har" \| "postman") |  |
| `target_format` | string |  |
| `endpoint_count` | integer |  |
| `secrets_redacted_count` | integer |  |
| `redacted_locations` | array\<string\> |  |
| `endpoints` | array\<object\> |  |
| `generated_code` | string |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute api_curl_har_postman_transpiler (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/api_curl_har_postman_transpiler" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"target_format":"typescript-fetch","payload":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/api_curl_har_postman_transpiler` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
