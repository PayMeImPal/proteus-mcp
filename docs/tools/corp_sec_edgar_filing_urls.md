# `corp_sec_edgar_filing_urls` — SEC EDGAR Submissions, XBRL CompanyFacts & Filing URL Builder

- **Category**: SEC EDGAR, Corporate Registry & Payment Rails (`sec-corporate`)
- **Pricing**: **1 credit(s)** = `$0.002 USD` (or **`2000` atomic USDC units** via `x402` on Base Mainnet `eip155:8453`)
- **Token Savings**: Replaces ~2,500 tokens of CIK padding and SEC EDGAR API endpoint construction
- **Target Latency**: `<50ms` Cloudflare edge compute
- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Direct REST / x402**: `POST https://mcp.proteusmatrix.com/api/v1/tools/corp_sec_edgar_filing_urls`

## Workflows & Failure Modes Eliminated

Eliminates CIK zero-padding errors, broken EDGAR URL construction, IBAN/LEI/ABA check-digit hallucinations, and brittle SWIFT/ISO 20022/NACHA/FIX wire parsing.

## Description

METERED (1 credit = $0.002/call). Resolves an issuer via D1 sec_company_tickers (or direct CIK) and emits exact data.sec.gov Submissions JSON, XBRL companyfacts JSON, and sec.gov EDGAR browse/Atom URLs.

## Input Parameters

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `ticker_or_cik` | string | required | Ticker symbol (e.g., "NVDA"), 1-10 digit CIK ("1045810" or "0001045810"), or company name. |
| `form_type` | string | optional | Optional SEC form filter (e.g., "10-K", "10-Q", "8-K", "S-1", "13F-HR"). |

## Output Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `cik_10_digit` | string |  |
| `cik_integer` | integer |  |
| `ticker` | string \| null |  |
| `company_name` | string \| null |  |
| `exchange` | string \| null |  |
| `sic_code` | string \| null |  |
| `sector_hint` | string \| null |  |
| `resolved_from_d1` | boolean |  |
| `form_type_filter` | string \| null |  |
| `submissions_json_url` | string |  |
| `companyfacts_xbrl_json_url` | string |  |
| `edgar_browse_url` | string |  |
| `edgar_filings_atom_url` | string |  |
| `edgar_legacy_search_url` | string |  |
| `sec_required_user_agent_note` | string |  |

## Quick Execution

### 1. Direct REST (`curl`)

```bash
# Mint 50 free trial credits (one-time)
API_KEY=$(curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/keys/trial" \
  -H "Content-Type: application/json" \
  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")

# Execute corp_sec_edgar_filing_urls (1 credit = $0.002)
curl -sS -X POST "https://mcp.proteusmatrix.com/api/v1/tools/corp_sec_edgar_filing_urls" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"ticker_or_cik":"example"}'
```

### 2. Autonomous `x402` Base Mainnet USDC

Send an unauthenticated `POST https://mcp.proteusmatrix.com/api/v1/tools/corp_sec_edgar_filing_urls` (or `POST https://mcp.proteusmatrix.com/mcp` with `Prefer: status=402`) to receive the `PAYMENT-REQUIRED` / `X-Payment-Required` challenge for `2000` atomic USDC (`$0.002` on Base `eip155:8453`, asset `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), then retry with `PAYMENT-SIGNATURE` or `X-PAYMENT`.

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
