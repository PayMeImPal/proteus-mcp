# `ops_docker_compose_to_k8s_manifests` — Docker Compose to Hardened Kubernetes Manifests Generator

- **Category**: DevOps, Scheduling & Cloud Infrastructure (`devops-infra`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~4,500 tokens of manual Compose-to-K8s manifest boilerplate and security context hardening
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_docker_compose_to_k8s_manifests`

## Workflows & Failure Modes Eliminated

Eliminates Quartz/POSIX/systemd cron drift, DST recurrence bugs, unpinned CI action blind spots, catastrophic ReDoS regressions, and multi-cloud egress miscalculations.

## Description

METERED (1 credit = $0.002/call). Parses docker-compose.yml into Kubernetes Deployment, Service, and ConfigMap YAML documents with hardened security defaults (runAsNonRoot, drop ALL capabilities, readOnlyRootFilesystem, seccompProfile, resource limits) and flags plaintext secrets in env vars.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `compose_yaml` | string | required | Raw docker-compose.yml YAML string. |
| `namespace` | string | optional | Target Kubernetes namespace (default "default"). |
| `include_security_defaults` | boolean | optional | Apply hardened Pod/Container securityContext & resource limits (default true). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `namespace` | string |  |
| `service_count` | integer |  |
| `manifest_count` | integer |  |
| `multi_doc_yaml` | string |  |
| `manifests` | array\<object\> |  |
| `warnings` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute ops_docker_compose_to_k8s_manifests (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/ops_docker_compose_to_k8s_manifests" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"compose_yaml":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/ops_docker_compose_to_k8s_manifests` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
