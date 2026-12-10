# `data_hl7v2_x12_clinical_scrubber_to_fhir` — HL7 v2 / X12 835/837 HIPAA Safe-Harbor Scrubber & FHIR R4 Bundle

- **Category**: API Transpilation, Schema & Clinical/Tabular Data (`api-schema-data`)
- **Pricing**: **2 credit(s)** = `$0.004 USD` (or **`4000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~6,500 tokens of error-prone HL7/X12 EDI parsing while enforcing zero-trust Safe-Harbor PHI redaction
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/data_hl7v2_x12_clinical_scrubber_to_fhir`

## Workflows & Failure Modes Eliminated

Eliminates brittle regex HTML/log scraping, unvalidated OpenAPI/JSON-Patch diffs, and raw HIPAA PHI exposure in clinical HL7/X12-to-FHIR pipelines.

## Description

METERED (2 credits = $0.004/call). Parses HL7 v2 (ADT/ORU) messages or ANSI X12 835/837 healthcare EDI claims into a HIPAA Safe-Harbor (§164.514) de-identified FHIR R4 Bundle + structured financial/clinical audit rows. Never echoes raw SSN, MRN, DOB, patient names, or street addresses.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `format` | enum("auto" \| "hl7v2" \| "x12-835" \| "x12-837") | optional | Clinical payload format (default "auto"). |
| `payload` | string | required | Raw HL7 v2 message or X12 835/837 EDI transaction. |
| `salt` | string | optional | Optional pseudonymization salt for deterministic SHA-256 patient/claim tokens. |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `detected_format` | enum("hl7v2" \| "x12-835" \| "x12-837") |  |
| `hipaa_safe_harbor_compliant` | boolean |  |
| `phi_fields_scrubbed_count` | integer |  |
| `scrubbed_categories` | array\<string\> |  |
| `patient_pseudonym_token` | string |  |
| `fhir_bundle` | object |  |
| `financial_audit_rows` | array\<object\> |  |
| `summary` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute data_hl7v2_x12_clinical_scrubber_to_fhir (2 credit = $0.004)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/data_hl7v2_x12_clinical_scrubber_to_fhir" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"payload":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/data_hl7v2_x12_clinical_scrubber_to_fhir` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `4000` atomic USDC (`$0.004` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
