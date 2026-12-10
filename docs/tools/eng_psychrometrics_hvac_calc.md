# `eng_psychrometrics_hvac_calc` — ASHRAE Psychrometrics, Heat Index, Wind Chill & HVAC Load Tons

- **Category**: Global Reference, Trade Engineering & Discovery (`global-ref-eng`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,000 tokens of iterative wet-bulb/enthalpy math and ASHRAE chart approximations
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/eng_psychrometrics_hvac_calc`

## Workflows & Failure Modes Eliminated

Eliminates E.164 dialing errors, ZIP-to-FIPS/timezone lookup failures, HVAC/NEC/roofing engineering math drift, and noisy HTML token bloat.

## Description

METERED (1 credit = $0.002/call). Computes ASHRAE Magnus-Tetens psychrometrics (dew point, thermodynamic wet-bulb, humidity ratio grains/lb, enthalpy BTU/lb, specific volume), NOAA Heat Index & Wind Chill, and estimated HVAC cooling tons.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `dry_bulb` | number | required | Dry-bulb air temperature. |
| `temp_unit` | enum("F" \| "C") | optional | Temperature unit ("F" or "C", default "F"). |
| `relative_humidity_pct` | number | required | Relative humidity percentage (0 < RH <= 100). |
| `elevation_ft` | number | optional | Site elevation in feet above sea level (default 0). |
| `wind_speed_mph` | number | optional | Wind speed in mph for Wind Chill calculation (default 5). |
| `airflow_cfm` | number | optional | Optional HVAC supply airflow in CFM for coil cooling ton calculation. |
| `conditioned_area_sqft` | number | optional | Optional building floor area in sqft to estimate Manual-J cooling load (defaults to 2000 sqft / 1200 CFM reference if both omitted). |
| `supply_dry_bulb_f` | number | optional | Leaving coil dry-bulb °F (default 55). |
| `supply_rh_pct` | number | optional | Leaving coil RH % (default 90). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `input` | object |  |
| `atmospheric_pressure_kpa` | number |  |
| `atmospheric_pressure_psia` | number |  |
| `dew_point_f` | number |  |
| `dew_point_c` | number |  |
| `wet_bulb_f` | number |  |
| `wet_bulb_c` | number |  |
| `humidity_ratio_lb_per_lb` | number |  |
| `humidity_ratio_grains_per_lb` | number |  |
| `enthalpy_btu_per_lb` | number |  |
| `enthalpy_kj_per_kg` | number |  |
| `specific_volume_cuft_per_lb` | number |  |
| `vapor_pressure_kpa` | number |  |
| `noaa_heat_index_f` | number |  |
| `noaa_heat_index_category` | string |  |
| `noaa_wind_chill_f` | number \| null |  |
| `hvac_cooling_tons_estimate` | number |  |
| `hvac_total_btuh` | number |  |
| `hvac_sensible_btuh` | number |  |
| `hvac_latent_btuh` | number |  |
| `comfort_notes` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute eng_psychrometrics_hvac_calc (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/eng_psychrometrics_hvac_calc" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"dry_bulb":1,"relative_humidity_pct":10}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/eng_psychrometrics_hvac_calc` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
