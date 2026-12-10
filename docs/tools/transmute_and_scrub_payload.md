# `transmute_and_scrub_payload` — Deterministic Format Transmuter & Zero-Trust PII/PHI Scrubber

- **Category**: Core U.S. Property, FEMA Hazard & Surveying (`core-property-geo`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~6,000 tokens of brittle LLM format parsing + deterministic PII/secret scrubbing
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/transmute_and_scrub_payload`

## Workflows & Failure Modes Eliminated

Eliminates headless browser scraping failures, municipal portal CAPTCHAs/session resets, FIPS disambiguation bugs across 3,144 U.S. counties, and floating-point trigonometry drift.

## Description

METERED (1 credit = $0.002/call). Deterministically converts csv, tsv, psv, x12-edi (850/810), dynamodb-json, mismo-34-xml, county-tax-fixedwidth, alta-settlement-csv, or jsonl into strict-json, jsonl, json-schema-2020, sql-ddl, or zod-schema while scrubbing SSNs, Luhn payment cards, JWTs, API keys, DB URIs, and emails, and quarantining HIPAA HL7/835/837/FHIR PHI. Eliminates ~6,000 tokens of hallucination-prone LLM parsing. Returns structured output, redaction counts, FNV-1a schema_signature, and SHA-256 digest.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `source_format` | enum("csv" \| "tsv" \| "psv" \| "x12-edi" \| "dynamodb-json" \| "mismo-34-xml" \| ...) | required | Input wire/tabular/municipal format identifier. |
| `target_format` | enum("strict-json" \| "jsonl" \| "json-schema-2020" \| "sql-ddl" \| "zod-schema") | required | Deterministic output target format. |
| `payload` | string | required | Raw input payload string (max 256 KiB). |
| `scrub_pii` | boolean | optional | Redact SSNs, Luhn PANs, JWTs, API keys, DB URIs, and emails before output (default true). |
| `quarantine_phi` | boolean | optional | Halt and quarantine payload if HIPAA HL7/X12-835/837/FHIR Patient PHI signatures appear (default true). |
| `table_name` | string | optional | Target model/table identifier for sql-ddl, json-schema-2020, or zod-schema outputs (default "proteus_records"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `status` | string |  |
| `source_format` | string |  |
| `target_format` | string |  |
| `phi_detected` | boolean |  |
| `row_count` | integer |  |
| `redaction_count` | integer |  |
| `categories_redacted` | array\<string\> |  |
| `redaction_breakdown` | object |  |
| `schema_signature` | string |  |
| `sha256_digest` | string |  |
| `field_mappings` | array\<object\> |  |
| `transmuted_output` | string |  |
| `rows` | array\<object\> |  |
| `warnings` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute transmute_and_scrub_payload (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/transmute_and_scrub_payload" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"source_format":"csv","target_format":"strict-json","payload":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/transmute_and_scrub_payload` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
