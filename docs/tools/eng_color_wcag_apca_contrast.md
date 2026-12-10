# `eng_color_wcag_apca_contrast` — WCAG 2.1, WCAG 3 APCA & OKLCH Color Contrast Engine

- **Category**: Global Reference, Trade Engineering & Discovery (`global-ref-eng`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,000 tokens of sRGB gamma, OKLCH, and APCA perceptual contrast math
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/eng_color_wcag_apca_contrast`

## Workflows & Failure Modes Eliminated

Eliminates E.164 dialing errors, ZIP-to-FIPS/timezone lookup failures, HVAC/NEC/roofing engineering math drift, and noisy HTML token bloat.

## Description

METERED (1 credit = $0.002/call). Parses Hex, RGB/RGBA, and HSL/HSLA colors (with alpha compositing), converts to sRGB/HSL/OKLCH, computes WCAG 2.1 contrast ratio (AA/AAA) and WCAG 3 APCA Lc score, and synthesizes nearest AA/AAA compliant foreground colors in OKLCH.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `foreground` | string | required | Foreground color (Hex, rgb(), or hsl()). |
| `background` | string | required | Background color (Hex, rgb(), or hsl()). |
| `target_wcag_level` | enum("AA" \| "AAA") | optional | Target compliance level (default "AA"). |
| `font_size_px` | number | optional | Font size in px for APCA guidance (default 16). |
| `font_weight` | integer | optional | Font weight 100..900 for APCA guidance (default 400). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `foreground` | object |  |
| `background` | object |  |
| `wcag21_ratio` | number |  |
| `wcag21_compliance` | object |  |
| `apca_lc` | number |  |
| `apca_abs_lc` | number |  |
| `apca_polarity` | enum("dark_on_light" \| "light_on_dark" \| "zero_contrast") |  |
| `apca_suitability` | string |  |
| `suggested_adjustments` | object |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute eng_color_wcag_apca_contrast (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/eng_color_wcag_apca_contrast" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"foreground":"example","background":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/eng_color_wcag_apca_contrast` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
