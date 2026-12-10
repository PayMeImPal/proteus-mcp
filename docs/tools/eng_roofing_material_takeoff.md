# `eng_roofing_material_takeoff` — Roofing Pitch Multiplier & Complete Material Takeoff Calculator

- **Category**: Global Reference, Trade Engineering & Discovery (`global-ref-eng`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~1,800 tokens of estimator pitch-multiplier and shingle/roll rounding math
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/eng_roofing_material_takeoff`

## Workflows & Failure Modes Eliminated

Eliminates E.164 dialing errors, ZIP-to-FIPS/timezone lookup failures, HVAC/NEC/roofing engineering math drift, and noisy HTML token bloat.

## Description

METERED (1 credit = $0.002/call). Calculates roof pitch multiplier sqrt(1+(rise/12)^2), true sloped area, roofing squares, waste-adjusted shingle bundles, synthetic underlayment rolls, ice & water shield, starter strip, ridge cap bundles, drip edge, and nails.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `footprint_sqft` | number | optional | Horizontal building roof footprint area in sqft (or provide length_ft + width_ft). |
| `length_ft` | number | optional | Optional footprint length in feet (used with width_ft if footprint_sqft omitted). |
| `width_ft` | number | optional | Optional footprint width in feet. |
| `pitch_rise` | number | required | Roof pitch rise in inches per 12" horizontal run (e.g., 6 for 6:12 pitch). |
| `waste_pct` | number | optional | Waste factor percentage (default 10 for gable, 15 recommended for hip). |
| `eave_length_ft` | number | optional | Total horizontal eave length in linear feet (estimated if omitted). |
| `rake_length_ft` | number | optional | Total sloped rake length in linear feet (estimated if omitted). |
| `ridge_and_hip_length_ft` | number | optional | Total ridge + hip length in linear feet (estimated if omitted). |
| `valley_length_ft` | number | optional | Total valley linear feet (default 0). |
| `ice_water_courses` | integer | optional | Number of 3-ft-wide ice & water courses along eaves (default 1). |
| `shingle_bundles_per_square` | number | optional | Shingle bundles per 100 sqft square (default 3). |
| `underlayment_roll_coverage_sqft` | number | optional | Net sqft per underlayment roll (default 1000 for synthetic roll). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `footprint_sqft` | number |  |
| `pitch_label` | string |  |
| `pitch_angle_deg` | number |  |
| `pitch_multiplier` | number |  |
| `sloped_area_sqft` | number |  |
| `net_squares` | number |  |
| `waste_pct` | number |  |
| `waste_adjusted_area_sqft` | number |  |
| `gross_squares` | number |  |
| `shingle_bundles` | integer |  |
| `underlayment_rolls` | integer |  |
| `ice_water_shield_sqft` | number |  |
| `ice_water_shield_rolls` | integer |  |
| `starter_strip_lf` | number |  |
| `starter_strip_bundles` | integer |  |
| `ridge_cap_lf` | number |  |
| `ridge_cap_bundles` | integer |  |
| `drip_edge_10ft_pieces` | integer |  |
| `roofing_nails_lbs` | integer |  |
| `assumptions_used` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute eng_roofing_material_takeoff (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/eng_roofing_material_takeoff" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"pitch_rise":1}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/eng_roofing_material_takeoff` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
