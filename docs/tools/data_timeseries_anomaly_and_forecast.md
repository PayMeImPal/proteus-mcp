# `data_timeseries_anomaly_and_forecast` — Time-Series Anomaly Detector & Holt Linear Forecaster

- **Category**: API Transpilation, Schema & Clinical/Tabular Data (`api-schema-data`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,000 tokens of time-series statistics and forecasting approximation
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/data_timeseries_anomaly_and_forecast`

## Workflows & Failure Modes Eliminated

Eliminates brittle regex HTML/log scraping, unvalidated OpenAPI/JSON-Patch diffs, and raw HIPAA PHI exposure in clinical HL7/X12-to-FHIR pipelines.

## Description

METERED (1 credit = $0.002/call). Computes trailing SMA, EMA, lag-1 autocorrelation, Modified Z-score (MAD) & IQR fence anomaly detection, OLS linear trend slope/R², and Holt double-exponential linear trend forecasts with 95% intervals.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `values` | array\<number\> | required | Ordered numeric time-series observations. |
| `timestamps` | array\<string\> | optional | Optional parallel timestamp/label strings. |
| `sma_window` | integer | optional | Trailing SMA window size (default min(5, values.length)). |
| `ema_alpha` | number | optional | EMA smoothing factor alpha (default 2/(sma_window+1)). |
| `mad_z_threshold` | number | optional | Modified Z-score anomaly threshold (default 3.5). |
| `iqr_multiplier` | number | optional | Tukey IQR fence multiplier (default 1.5). |
| `forecast_horizon` | integer | optional | Forecast steps ahead (default 6). |
| `holt_alpha` | number | optional | Holt level smoothing alpha (default 0.4). |
| `holt_beta` | number | optional | Holt trend smoothing beta (default 0.2). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `count` | integer |  |
| `summary` | object |  |
| `trend` | object |  |
| `sma` | array\<number \| null\> |  |
| `ema` | array\<number\> |  |
| `anomalies` | array\<object\> |  |
| `forecast` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute data_timeseries_anomaly_and_forecast (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/data_timeseries_anomaly_and_forecast" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"values":[10]}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/data_timeseries_anomaly_and_forecast` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
