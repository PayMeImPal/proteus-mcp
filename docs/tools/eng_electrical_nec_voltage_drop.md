# `eng_electrical_nec_voltage_drop` — NEC 1-Phase & 3-Phase Voltage Drop & Conductor Sizing Calculator

- **Category**: Global Reference, Trade Engineering & Discovery (`global-ref-eng`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,500 tokens of NEC Ch. 9 Table 9 impedance & wire sizing math
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/eng_electrical_nec_voltage_drop`

## Workflows & Failure Modes Eliminated

Eliminates E.164 dialing errors, ZIP-to-FIPS/timezone lookup failures, HVAC/NEC/roofing engineering math drift, and noisy HTML token bloat.

## Description

METERED (1 credit = $0.002/call). Calculates NEC Ch. 9 Table 9 AC voltage drop (V & %) and Table 310.16 ampacity compliance across Copper & Aluminum conductors (14 AWG to 500 kcmil), deriving amps from kW/kVA/PF and finding minimum wire sizes for <=3% branch and <=5% feeder limits.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `phase` | enum("1-phase" \| "3-phase") | required | System phase ("1-phase" or "3-phase"). |
| `voltage_v` | number | required | Nominal line voltage (e.g., 120, 208, 240, 277, 480). |
| `one_way_length_ft` | number | required | One-way circuit conductor length in feet. |
| `conductor_material` | enum("copper" \| "aluminum") | optional | Conductor metal (default "copper"). |
| `wire_size` | string | optional | Conductor size (14 AWG..4/0 AWG, 250..500 kcmil). Optional; defaults to minimum compliant size. |
| `amps` | number | optional | Load current in amperes (supply amps, kw, or kva). |
| `kw` | number | optional | Real power load in kW (converted to amps using power_factor). |
| `kva` | number | optional | Apparent power load in kVA. |
| `power_factor` | number | optional | Power factor cos(theta) (default 0.90 if kw given, else 1.0). |
| `conduit_type` | enum("pvc" \| "aluminum" \| "steel") | optional | Raceway material for NEC Table 9 R/X (default "pvc"). |
| `parallel_sets` | integer | optional | Number of parallel conductors per phase (default 1). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `phase` | enum("1-phase" \| "3-phase") |  |
| `voltage_v` | number |  |
| `calculated_amps` | number |  |
| `power_factor` | number |  |
| `conductor_material` | enum("copper" \| "aluminum") |  |
| `conduit_type` | enum("pvc" \| "aluminum" \| "steel") |  |
| `one_way_length_ft` | number |  |
| `parallel_sets` | integer |  |
| `selected_wire_size` | string |  |
| `nec_ampacity_75c_amps` | number \| null |  |
| `ampacity_compliant` | boolean |  |
| `voltage_drop_v` | number |  |
| `voltage_drop_pct` | number |  |
| `receiving_end_v` | number |  |
| `branch_3pct_compliant` | boolean |  |
| `feeder_5pct_compliant` | boolean |  |
| `min_wire_size_branch_3pct` | string \| null |  |
| `min_wire_size_feeder_5pct` | string \| null |  |
| `min_wire_size_ampacity` | string \| null |  |
| `recommended_wire_size` | string \| null |  |
| `gauge_table` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute eng_electrical_nec_voltage_drop (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/eng_electrical_nec_voltage_drop" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"phase":"1-phase","voltage_v":10,"one_way_length_ft":10}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/eng_electrical_nec_voltage_drop` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
