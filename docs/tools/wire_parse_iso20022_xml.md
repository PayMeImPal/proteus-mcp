# `wire_parse_iso20022_xml` — ISO 20022 pain.001 & camt.053 XML Payment Parser

- **Category**: SEC EDGAR, Corporate Registry & Payment Rails (`sec-corporate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~5,500 tokens of namespace-aware ISO 20022 XML parsing
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/wire_parse_iso20022_xml`

## Workflows & Failure Modes Eliminated

Eliminates CIK zero-padding errors, broken EDGAR URL construction, IBAN/LEI/ABA check-digit hallucinations, and brittle SWIFT/ISO 20022/NACHA/FIX wire parsing.

## Description

METERED (1 credit = $0.002/call). Extracts headers, IBANs, balances, debtor/creditor parties, EndToEndIds, and control-sum reconciliation from ISO 20022 pain.001 and camt.053 XML.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `xml` | string | required | ISO 20022 XML document (pain.001 CustomerCreditTransferInitiation or camt.053 BankToCustomerStatement). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `message_schema` | enum("pain.001" \| "camt.053" \| "unknown") |  |
| `msg_id` | string \| null |  |
| `created_at` | string \| null |  |
| `declared_tx_count` | integer \| null |  |
| `parsed_tx_count` | integer |  |
| `declared_control_sum` | number \| null |  |
| `computed_amount_sum` | number |  |
| `control_sum_matches` | boolean \| null |  |
| `account_iban` | string \| null |  |
| `initiating_or_owner_name` | string \| null |  |
| `balances` | array\<object\> |  |
| `transactions` | array\<object\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute wire_parse_iso20022_xml (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/wire_parse_iso20022_xml" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"xml":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/wire_parse_iso20022_xml` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
