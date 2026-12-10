# `ops_config_env_tfvars_k8s_converter` — Config Transmuter (.env / .tfvars / K8s ConfigMap / wrangler.toml)

- **Category**: DevOps, Scheduling & Cloud Infrastructure (`devops-infra`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,500 tokens of cross-tool config quoting, escaping, and HCL/TOML/YAML serialization
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_config_env_tfvars_k8s_converter`

## Workflows & Failure Modes Eliminated

Eliminates Quartz/POSIX/systemd cron drift, DST recurrence bugs, unpinned CI action blind spots, catastrophic ReDoS regressions, and multi-cloud egress miscalculations.

## Description

METERED (1 credit = $0.002/call). Deterministically parses and converts configuration maps across .env, Terraform .tfvars, .tfvars.json, Kubernetes ConfigMap YAML, and Cloudflare wrangler.toml [vars].

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `source_format` | enum("dotenv" \| "tfvars" \| "tfvars-json" \| "k8s-configmap-yaml" \| "wrangler-toml") | required | Input config format. |
| `target_format` | enum("dotenv" \| "tfvars" \| "tfvars-json" \| "k8s-configmap-yaml" \| "wrangler-toml" \| "all") | optional | Output target format (default "all"). |
| `content` | string | required | Raw configuration content. |
| `resource_name` | string | optional | ConfigMap metadata.name (default "app-config"). |
| `namespace` | string | optional | ConfigMap metadata.namespace (default "default"). |
| `sort_keys` | boolean | optional | Sort config keys alphabetically (default true). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `source_format` | string |  |
| `target_format` | string |  |
| `key_count` | integer |  |
| `parsed_entries` | object |  |
| `converted_output` | string |  |
| `all_formats` | object |  |
| `warnings` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ops_config_env_tfvars_k8s_converter (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ops_config_env_tfvars_k8s_converter" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"source_format":"dotenv","content":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_config_env_tfvars_k8s_converter` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
