# `data_xml_yaml_toml_ini_converter` — XML / YAML / TOML / INI / Sorted-JSON Converter

- **Category**: API Transpilation, Schema & Clinical/Tabular Data (`api-schema-data`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,500 tokens of brittle multi-format config translation
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/data_xml_yaml_toml_ini_converter`

## Workflows & Failure Modes Eliminated

Eliminates brittle regex HTML/log scraping, unvalidated OpenAPI/JSON-Patch diffs, and raw HIPAA PHI exposure in clinical HL7/X12-to-FHIR pipelines.

## Description

METERED (1 credit = $0.002/call). Losslessly converts structured configuration and data documents across XML, YAML, TOML, INI, and deterministic sorted-key JSON without external dependencies.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `source_format` | enum("auto" \| "xml" \| "yaml" \| "toml" \| "ini" \| "json") | optional | Input format (default "auto"). |
| `target_format` | enum("xml" \| "yaml" \| "toml" \| "ini" \| "json") | required | Desired output format. |
| `payload` | string | required | Raw document in source format. |
| `root_element` | string | optional | Root XML element tag when outputting XML (default "root"). |
| `sort_keys` | boolean | optional | Sort object keys alphabetically (default true). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `detected_source_format` | enum("xml" \| "yaml" \| "toml" \| "ini" \| "json") |  |
| `target_format` | enum("xml" \| "yaml" \| "toml" \| "ini" \| "json") |  |
| `top_level_keys` | array\<string\> |  |
| `converted_output` | string |  |
| `parsed_preview` | object |  |
| `warnings` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute data_xml_yaml_toml_ini_converter (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/data_xml_yaml_toml_ini_converter" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"target_format":"xml","payload":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/data_xml_yaml_toml_ini_converter` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
