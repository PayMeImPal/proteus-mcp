# `ops_cloud_storage_egress_tco_planner` — Cloud Storage & Egress TCO Planner (R2 / D1 vs AWS S3 vs GCS)

- **Category**: DevOps, Scheduling & Cloud Infrastructure (`devops-infra`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,500 tokens of multi-cloud tiered storage/operations/egress pricing math
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_cloud_storage_egress_tco_planner`

## Workflows & Failure Modes Eliminated

Eliminates Quartz/POSIX/systemd cron drift, DST recurrence bugs, unpinned CI action blind spots, catastrophic ReDoS regressions, and multi-cloud egress miscalculations.

## Description

METERED (1 credit = $0.002/call). Calculates monthly & annual storage + Class A/B operations + tiered Internet egress TCO across Cloudflare R2 (plus optional D1 SQLite), AWS S3 Standard, and Google Cloud Storage, returning exact egress savings and break-even metrics.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `storage_gb` | number | required | Stored object data volume in GB-month. |
| `egress_gb` | number | required | Monthly outbound Internet egress in GB. |
| `class_a_ops_millions` | number | required | Monthly Class A write/list ops (PUT/COPY/POST/LIST) in millions. |
| `class_b_ops_millions` | number | required | Monthly Class B read ops (GET/HEAD/SELECT) in millions. |
| `d1_storage_gb` | number | optional | Optional Cloudflare D1 SQLite storage GB for D1 TCO projection. |
| `d1_rows_read_millions` | number | optional | Optional monthly D1 rows read (millions). |
| `d1_rows_written_millions` | number | optional | Optional monthly D1 rows written (millions). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `inputs` | object |  |
| `providers` | object |  |
| `d1_estimate` | object \| null |  |
| `cheapest_provider` | string |  |
| `r2_savings_vs_s3_monthly_usd` | number |  |
| `r2_savings_vs_s3_pct` | number |  |
| `r2_savings_vs_gcs_monthly_usd` | number |  |
| `r2_savings_vs_gcs_pct` | number |  |
| `break_even_egress_gb_vs_s3_standard` | number |  |
| `egress_break_even_vs_s3_ia_gb_per_tb_stored` | number |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ops_cloud_storage_egress_tco_planner (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ops_cloud_storage_egress_tco_planner" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"storage_gb":1,"egress_gb":1,"class_a_ops_millions":1,"class_b_ops_millions":1}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_cloud_storage_egress_tco_planner` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
