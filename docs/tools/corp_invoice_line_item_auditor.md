# `corp_invoice_line_item_auditor` — B2B Invoice Line-Item, Tax & Penny-Rounding Auditor

- **Category**: SEC EDGAR, Corporate Registry & Payment Rails (`sec-corporate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~3,500 tokens of line-by-line arithmetic checking and duplicate detection
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/corp_invoice_line_item_auditor`

## Workflows & Failure Modes Eliminated

Eliminates CIK zero-padding errors, broken EDGAR URL construction, IBAN/LEI/ABA check-digit hallucinations, and brittle SWIFT/ISO 20022/NACHA/FIX wire parsing.

## Description

METERED (1 credit = $0.002/call). Audits invoice line calculations (qty * unit_price - discount, line tax, subtotal, total) in ISO 4217 minor units, flagging duplicates and penny discrepancies.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `line_items` | array\<object\> | required | Invoice line items to audit. |
| `declared_subtotal` | number | optional | Header declared pre-tax subtotal. |
| `declared_tax_total` | number | optional | Header declared total tax. |
| `declared_invoice_total` | number | optional | Header declared grand total. |
| `invoice_tax_rate_pct` | number | optional | Fallback tax rate % when line item omits tax_rate_pct (default 0). |
| `currency` | string | optional | 3-letter ISO 4217 currency code (default "USD"). |
| `penny_tolerance` | number | optional | Allowed rounding discrepancy in major currency units (default 0.02). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `currency` | string |  |
| `minor_units` | integer |  |
| `line_count` | integer |  |
| `audit_passed` | boolean |  |
| `penny_rounding_only` | boolean |  |
| `computed_subtotal` | number |  |
| `computed_tax_total` | number |  |
| `computed_invoice_total` | number |  |
| `declared_subtotal` | number \| null |  |
| `declared_tax_total` | number \| null |  |
| `declared_invoice_total` | number \| null |  |
| `subtotal_discrepancy` | number \| null |  |
| `tax_discrepancy` | number \| null |  |
| `total_discrepancy` | number \| null |  |
| `duplicate_lines_detected` | array\<object\> |  |
| `audited_lines` | array\<object\> |  |
| `findings` | array\<string\> |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute corp_invoice_line_item_auditor (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/corp_invoice_line_item_auditor" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"line_items":[{}]}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/corp_invoice_line_item_auditor` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
