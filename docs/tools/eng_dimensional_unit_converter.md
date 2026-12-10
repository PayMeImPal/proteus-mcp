# `eng_dimensional_unit_converter` — 120+ Unit Engineering & US Survey Dimensional Converter

- **Category**: Global Reference, Trade Engineering & Discovery (`global-ref-eng`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~1,500 tokens of multi-step unit conversion arithmetic and US survey-foot errors
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/eng_dimensional_unit_converter`

## Workflows & Failure Modes Eliminated

Eliminates E.164 dialing errors, ZIP-to-FIPS/timezone lookup failures, HVAC/NEC/roofing engineering math drift, and noisy HTML token bloat.

## Description

METERED (1 credit = $0.002/call). Converts deterministically across 190+ engineering, scientific, and US PLSS survey units in 14 dimensions (length, survey_length, area, volume, mass, temperature, pressure, energy, power, data_size, data_rate, speed, torque, flow).

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `value` | number | required | Numeric magnitude to convert. |
| `from_unit` | string | required | Source unit symbol or name (e.g., "ch", "psi", "kWh", "MiB", "cfm", "C"). |
| `to_unit` | string | optional | Optional target unit. Omit to return all conversions in the dimension. |
| `dimension` | string | optional | Optional dimension hint (e.g., "length", "survey_length", "pressure", "data_size"). |
| `precision` | integer | optional | Decimal places for rounding (default 8). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `input_value` | number |  |
| `from_unit` | string |  |
| `from_label` | string |  |
| `to_unit` | string \| null |  |
| `to_label` | string \| null |  |
| `dimension` | string |  |
| `converted_value` | number \| null |  |
| `conversion_factor` | number \| null |  |
| `formula_note` | string |  |
| `all_dimension_units` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute eng_dimensional_unit_converter (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/eng_dimensional_unit_converter" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"value":10,"from_unit":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/eng_dimensional_unit_converter` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
