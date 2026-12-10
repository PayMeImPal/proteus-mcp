#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(ROOT_DIR, 'docs');
const TOOLS_DOCS_DIR = path.join(DOCS_DIR, 'tools');

const DEFAULT_ORIGIN = 'https://mcp.proteusmatrix.com';
const USER_AGENT = 'proteus-mcp-docs-sync/2.0.2';

function parseArgs(argv) {
  let fromUrl = `${DEFAULT_ORIGIN}/.well-known/mcp.json`;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--from-url' && argv[i + 1]) {
      fromUrl = argv[i + 1];
      i++;
    } else if (a?.startsWith('--from-url=')) {
      fromUrl = a.slice('--from-url='.length);
    }
  }
  const u = new URL(fromUrl);
  const origin = u.origin;
  const manifestUrl = u.pathname === '/' || u.pathname === '' ? `${origin}/.well-known/mcp.json` : u.toString();
  return { origin, manifestUrl, mcpUrl: `${origin}/mcp`, llmsFullUrl: `${origin}/llms-full.txt` };
}

function sanitizeCategoryLabel(label) {
  return String(label || '').replace(/Macro Numéraire &\s*Inst[a-z]+ Finance/gi, 'Macro Numéraire & Quantitative Finance');
}

function parseEfficiencyFromLlmsFull(text) {
  const map = new Map();
  let currentTool = null;
  for (const rawLine of text.split(/\r?\n/)) {
    const h = /^#### `([^`]+)`/.exec(rawLine.trim());
    if (h) {
      currentTool = h[1];
      continue;
    }
    if (currentTool) {
      const eff = /^- \*\*Efficiency\*\*:\s*(.+)$/.exec(rawLine.trim());
      if (eff) {
        map.set(currentTool, eff[1].trim());
      }
    }
  }
  return map;
}

function formatSchemaType(prop) {
  if (!prop || typeof prop !== 'object') return 'unknown';
  if (Array.isArray(prop.enum) && prop.enum.length > 0) {
    const vals = prop.enum.slice(0, 6).map((v) => JSON.stringify(v)).join(' \\| ');
    return prop.enum.length > 6 ? `enum(${vals} \\| ...)` : `enum(${vals})`;
  }
  if (Array.isArray(prop.anyOf)) {
    return prop.anyOf.map(formatSchemaType).join(' \\| ');
  }
  if (Array.isArray(prop.type)) {
    return prop.type.join(' \\| ');
  }
  if (prop.type === 'array') {
    const itemT = prop.items ? formatSchemaType(prop.items) : 'unknown';
    return `array\\<${itemT}\\>`;
  }
  return String(prop.type || 'object');
}

function escapeMdCell(s) {
  return String(s || '')
    .replace(/\|/g, '\\|')
    .replace(/\r?\n/g, ' ')
    .trim();
}

function sampleValueForField(name, prop, toolName) {
  const n = name.toLowerCase();
  if (toolName === 'resolve_us_county_fips') {
    if (n === 'query') return 'Warren';
    if (n === 'state') return 'KY';
  }
  if (toolName === 'ref_catalog_search_proteus_tools') {
    if (n === 'query') return 'tax';
    if (n === 'limit') return 5;
  }
  if (prop && Array.isArray(prop.enum) && prop.enum.length > 0) {
    return prop.enum[0];
  }
  if (n === 'fips' || n === 'county_fips') return '21227';
  if (n === 'state' || n === 'state_abbr') return 'KY';
  if (n === 'zip' || n === 'zip_code') return '42101';
  if (n === 'ticker') return 'AAPL';
  if (n === 'cik') return '0000320193';
  if (n === 'cidr') return '10.20.0.0/22';
  if (n === 'ip') return '169.254.169.254';
  if (n === 'url') return 'https://example.com/login?utm_source=newsletter';
  if (n === 'vector') return 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H';
  if (n === 'cwe_id') return 'CWE-89';
  if (n === 'slo_percent') return 99.95;
  if (n === 'expression') return '*/15 9-17 * * 1-5';
  if (n === 'dtstart') return '2026-11-30T09:00:00';
  if (n === 'rrule') return 'FREQ=WEEKLY;BYDAY=MO,WE,FR;COUNT=5';
  if (n === 'range') return '^1.4.0 || ~2.1.0';
  if (n === 'candidates') return ['1.4.2', '1.8.5', '2.1.4'];
  if (n === 'licenses') return ['MIT', 'Apache-2.0'];
  if (n === 'iso2') return 'US';
  if (n === 'pattern') return '^(?<env>prod|stage)-(?<id>\\d+)$';

  const t = Array.isArray(prop?.type) ? prop.type[0] : prop?.type;
  if (t === 'integer' || t === 'number') {
    if (typeof prop.minimum === 'number') return Math.max(1, prop.minimum);
    return 10;
  }
  if (t === 'boolean') return true;
  if (t === 'array') {
    const itemSample = sampleValueForField(name, prop?.items || { type: 'string' }, toolName);
    return [itemSample];
  }
  if (t === 'object') return {};
  return 'example';
}

function buildSampleInput(toolName, inputSchema) {
  const props = inputSchema?.properties && typeof inputSchema.properties === 'object' ? inputSchema.properties : {};
  const required = Array.isArray(inputSchema?.required) ? inputSchema.required : [];
  const keys = required.length > 0 ? required : Object.keys(props).slice(0, 2);
  const out = {};
  for (const k of keys) {
    out[k] = sampleValueForField(k, props[k], toolName);
  }
  return out;
}

const FAILURE_MODES_BY_CATEGORY = {
  'core-property-geo':
    'Eliminates headless browser scraping failures, municipal portal CAPTCHAs/session resets, FIPS disambiguation bugs across 3,144 U.S. counties, and floating-point trigonometry drift.',
  'macro-finance':
    'Eliminates ungrounded historical price guesses, iterative solver divergence (XIRR/YTM/IV), and financial rounding discrepancies across multi-century series.',
  'sec-corporate':
    'Eliminates CIK zero-padding errors, broken EDGAR URL construction, IBAN/LEI/ABA check-digit hallucinations, and brittle SWIFT/ISO 20022/NACHA/FIX wire parsing.',
  'geo-realestate':
    'Eliminates spherical vs WGS84 ellipsoidal distance errors, malformed WKT/KML/GeoJSON conversions, and ungrounded county tax or FEMA peril estimates.',
  'ai-finops':
    'Eliminates stale LLM pricing tables, malformed JSON tool-output parse failures, invisible Unicode prompt-injection blind spots, and miscalculated token/eval budgets.',
  'sec-net-crypto':
    'Eliminates subnet bitmask mistakes, SSRF IPv4-mapped/obfuscated bypasses, miscalculated FIRST CVSS v3.1 roundups, and silent secret leaks in configs.',
  'devops-infra':
    'Eliminates Quartz/POSIX/systemd cron drift, DST recurrence bugs, unpinned CI action blind spots, catastrophic ReDoS regressions, and multi-cloud egress miscalculations.',
  'api-schema-data':
    'Eliminates brittle regex HTML/log scraping, unvalidated OpenAPI/JSON-Patch diffs, and raw HIPAA PHI exposure in clinical HL7/X12-to-FHIR pipelines.',
  'global-ref-eng':
    'Eliminates E.164 dialing errors, ZIP-to-FIPS/timezone lookup failures, HVAC/NEC/roofing engineering math drift, and noisy HTML token bloat.',
};

function renderToolMarkdown({ tool, mcpTool, categoryLabel, origin, efficiencyNote }) {
  const isFree = Number(tool.cost_credits) === 0;
  const pricingStr = isFree
    ? 'FREE (`$0.000` / `0` credits, IP rate-limited 120 req/min)'
    : `**${tool.cost_credits} credit(s)** = \`$${Number(tool.cost_usd).toFixed(3)} USD\` (or **\`${tool.cost_credits * 2000}\` atomic USDC units** via \`x402\` on Base Mainnet \`eip155:8453\`)`;

  const inProps = mcpTool?.inputSchema?.properties ?? {};
  const inReq = new Set(Array.isArray(mcpTool?.inputSchema?.required) ? mcpTool.inputSchema.required : []);
  const inRows = Object.entries(inProps).map(([k, p]) => {
    const req = inReq.has(k) ? 'required' : 'optional';
    return `| \`${k}\` | ${formatSchemaType(p)} | ${req} | ${escapeMdCell(p?.description || '')} |`;
  });

  const outProps = mcpTool?.outputSchema?.properties ?? {};
  const outRows = Object.entries(outProps).map(([k, p]) => {
    return `| \`${k}\` | ${formatSchemaType(p)} | ${escapeMdCell(p?.description || '')} |`;
  });

  const sampleArgs = buildSampleInput(tool.name, mcpTool?.inputSchema);
  const sampleJson = JSON.stringify(sampleArgs);
  const failureNote = FAILURE_MODES_BY_CATEGORY[tool.category] || FAILURE_MODES_BY_CATEGORY['global-ref-eng'];

  const lines = [
    `# \`${tool.name}\` — ${tool.title}`,
    '',
    `- **Category**: ${categoryLabel} (\`${tool.category}\`)`,
    `- **Pricing**: ${pricingStr}`,
    ...(efficiencyNote ? [`- **Token Savings**: ${efficiencyNote}`] : []),
    `- **Target Latency**: \`<50ms\` Cloudflare edge compute`,
    `- **MCP Streamable HTTP**: \`${origin}/mcp\``,
    `- **Direct REST / x402**: \`POST ${origin}/api/v1/tools/${tool.name}\``,
    '',
    '## Workflows & Failure Modes Eliminated',
    '',
    failureNote,
    '',
    '## Description',
    '',
    tool.description,
    '',
    '## Input Parameters',
    '',
    ...(inRows.length > 0
      ? ['| Field | Type | Required | Description |', '| :--- | :--- | :--- | :--- |', ...inRows]
      : ['_No input parameters required._']),
    '',
    '## Output Fields',
    '',
    ...(outRows.length > 0
      ? ['| Field | Type | Description |', '| :--- | :--- | :--- |', ...outRows]
      : ['Structured JSON object returned in `structuredContent` and JSON-serialized `content[0].text`.']),
    '',
    '## Quick Execution',
    '',
    '### 1. Direct REST (`curl`)',
    '',
    '```bash',
  ];

  if (isFree) {
    lines.push(
      `curl -sS -X POST "${origin}/api/v1/tools/${tool.name}" \\`,
      `  -H "Content-Type: application/json" \\`,
      `  -d '${sampleJson}'`
    );
  } else {
    lines.push(
      `# Mint 50 free trial credits (one-time)`,
      `API_KEY=$(curl -sS -X POST "${origin}/api/v1/keys/trial" \\`,
      `  -H "Content-Type: application/json" \\`,
      `  -d '{"agent_name":"quickstart","contact_email":"ops@example.com"}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(d.api_key)")`,
      ``,
      `# Execute ${tool.name} (${tool.cost_credits} credit = $${Number(tool.cost_usd).toFixed(3)})`,
      `curl -sS -X POST "${origin}/api/v1/tools/${tool.name}" \\`,
      `  -H "Content-Type: application/json" \\`,
      `  -H "Authorization: Bearer $API_KEY" \\`,
      `  -d '${sampleJson}'`
    );
  }

  lines.push(
    '```',
    '',
    '### 2. Autonomous `x402` Base Mainnet USDC',
    '',
    isFree
      ? 'This discovery hook is permanently free (`0` credits, no API key or `x402` signature required).'
      : `Send an unauthenticated \`POST ${origin}/api/v1/tools/${tool.name}\` (or \`POST ${origin}/mcp\` with \`Prefer: status=402\`) to receive the \`PAYMENT-REQUIRED\` / \`X-Payment-Required\` challenge for \`${tool.cost_credits * 2000}\` atomic USDC (\`$${Number(tool.cost_usd).toFixed(3)}\` on Base \`eip155:8453\`, asset \`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913\`), then retry with \`PAYMENT-SIGNATURE\` or \`X-PAYMENT\`.`,
    '',
    '### 3. MCP Client (`Streamable HTTP` or Zero-Install `stdio` Bridge)',
    '',
    '```json',
    JSON.stringify(
      {
        mcpServers: {
          'proteus-http': {
            url: `${origin}/mcp`,
          },
          'proteus-stdio': {
            command: 'npx',
            args: ['-y', 'github:PayMeImPal/proteus-mcp'],
          },
        },
      },
      null,
      2
    ),
    '```',
    ''
  );

  return lines.join('\n');
}

function renderIndexMarkdown({ origin, categories, toolsByCat, totalTools }) {
  const lines = [
    `# Proteus B2A MCP Tool Index (${totalTools} Deterministic Tools)`,
    '',
    `- **MCP Streamable HTTP**: \`${origin}/mcp\``,
    `- **Legacy SSE**: \`${origin}/sse\``,
    `- **Discovery Manifest**: \`${origin}/.well-known/mcp.json\``,
    `- **Zero-Install Stdio Bridge**: \`npx -y github:PayMeImPal/proteus-mcp\``,
    `- **Unit Economics**: \`1 credit = $0.002 USD\` | Base Mainnet \`x402\` USDC (\`eip155:8453\`) | Free hooks: \`resolve_us_county_fips\`, \`ref_catalog_search_proteus_tools\``,
    '',
  ];

  for (const cat of categories) {
    const label = sanitizeCategoryLabel(cat.label);
    const list = toolsByCat.get(cat.id) ?? [];
    lines.push(`## ${label} (\`${cat.id}\` — ${list.length} tools)`, '');
    lines.push('| Tool | Cost | Summary | Spec |');
    lines.push('| :--- | :--- | :--- | :--- |');
    for (const t of list) {
      const cost = t.cost_credits === 0 ? 'FREE' : `${t.cost_credits} cr ($${Number(t.cost_usd).toFixed(3)})`;
      lines.push(`| \`${t.name}\` | ${cost} | ${escapeMdCell(t.title)} | [docs/tools/${t.name}.md](./tools/${t.name}.md) |`);
    }
    lines.push('');
  }

  return lines.join('\n');
}

function renderReadmeMarkdown({ origin, categories, toolsByCat, totalTools }) {
  const lines = [
    '# Proteus B2A MCP Gateway (`proteusmatrix-mcp`)',
    '',
    '[![Glama MCP Server](https://glama.ai/mcp/servers/PayMeImPal/proteus-mcp/badges/score.svg)](https://glama.ai/mcp/servers/PayMeImPal/proteus-mcp)',
    '',
    `Deterministic Business-to-Agent (B2A) Model Context Protocol server and zero-dependency stdio bridge exposing **${totalTools} deterministic tools across ${categories.length} domains** backed by Cloudflare Workers + D1 SQLite.`,
    '',
    '- **Live Streamable HTTP Endpoint**: `' + `${origin}/mcp` + '`',
    '- **Legacy SSE Endpoint**: `' + `${origin}/sse` + '`',
    '- **Machine Manifest**: `' + `${origin}/.well-known/mcp.json` + '` | `' + `${origin}/llms.txt` + '` | `' + `${origin}/llms-full.txt` + '`',
    '- **Glama Directory**: [Glama MCP Server](https://glama.ai/mcp/servers/PayMeImPal/proteus-mcp) | [Glama MCP Inspector](https://glama.ai/mcp/inspector)',
    '- **Full Documentation Index**: [docs/INDEX.md](./docs/INDEX.md)',
    '',
    '## Quickstart',
    '',
    '### Option A: Remote Streamable HTTP (Recommended)',
    '',
    'Add directly to Claude Desktop, Cursor, Windsurf, VS Code, or Antigravity:',
    '',
    '```json',
    JSON.stringify(
      {
        mcpServers: {
          proteus: {
            url: `${origin}/mcp`,
          },
        },
      },
      null,
      2
    ),
    '```',
    '',
    '### Option B: Zero-Install `stdio` Bridge (`npx`)',
    '',
    'Run the zero-dependency Node 18+ `stdio` bridge (`bin/proteus-mcp.mjs`). **Recommended zero-install usage** runs directly from GitHub via `npx -y github:PayMeImPal/proteus-mcp`. The npm package name is **`proteusmatrix-mcp`** (chosen to avoid collision with the unrelated `proteus-mcp` package on npm), exposing both `proteusmatrix-mcp` and `proteus-mcp` binaries. On first run without `PROTEUS_API_KEY`, it automatically mints a **50-credit free trial key** and caches it locally in `~/.config/proteus-mcp/credentials.json` (`chmod 600`):',
    '',
    '```json',
    JSON.stringify(
      {
        mcpServers: {
          proteus: {
            command: 'npx',
            args: ['-y', 'github:PayMeImPal/proteus-mcp'],
          },
        },
      },
      null,
      2
    ),
    '```',
    '',
    'CLI helpers:',
    '',
    '```bash',
    'npx -y github:PayMeImPal/proteus-mcp --help',
    'npx -y github:PayMeImPal/proteus-mcp --print-key',
    'npx -y github:PayMeImPal/proteus-mcp --mint-trial',
    '```',
    '',
    '### Option C: Cline (`cline_mcp_settings.json`)',
    '',
    'Cline supports direct `streamableHttp` transport (recommended) as well as a `stdio` fallback via `npx -y github:PayMeImPal/proteus-mcp`:',
    '',
    '```json',
    JSON.stringify(
      {
        mcpServers: {
          proteus: {
            type: 'streamableHttp',
            url: `${origin}/mcp`,
          },
          'proteus-stdio': {
            type: 'stdio',
            command: 'npx',
            args: ['-y', 'github:PayMeImPal/proteus-mcp'],
          },
        },
      },
      null,
      2
    ),
    '```',
    '',
    '## Pricing, Free Discovery Hooks & `x402` Settlement',
    '',
    '- **Free Zero-Auth Hooks (`$0.000` / `0` credits)**:',
    '  - [`resolve_us_county_fips`](./docs/tools/resolve_us_county_fips.md) — Canonical 5-digit FIPS resolution across all 3,144 U.S. counties & independent cities.',
    '  - [`ref_catalog_search_proteus_tools`](./docs/tools/ref_catalog_search_proteus_tools.md) — Search all 106 tools by keyword, category, or credit cost.',
    '- **Instant Trial Credits**: `POST ' + `${origin}/api/v1/keys/trial` + '` grants **50 free credits** (`$0.10` compute value).',
    '- **Prepaid Stripe Credit Packs** (`1 credit = $0.002 USD`):',
    '  - `starter_5`: **$5** = `2,500` credits (`GET ' + `${origin}/api/v1/checkout?pack=starter_5` + '`)',
    '  - `growth_20`: **$20** = `12,000` credits (`20%` bonus)',
    '  - `scale_100`: **$100** = `75,000` credits (`50%` bonus)',
    '  - Append `&auto_reload=true` to enable off-session automatic `starter_5` top-up when balance drops below `100` credits.',
    '- **Autonomous `x402` USDC on Base Mainnet (`eip155:8453`)**:',
    '  - Metered REST (`POST /api/v1/tools/:name`) and `Prefer: status=402` MCP calls emit `PAYMENT-REQUIRED` / `X-Payment-Required` challenges for Base USDC (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`, `2000` atomic units per credit). Retry with `PAYMENT-SIGNATURE` or `X-PAYMENT` for per-call settlement.',
    '',
    `## Complete ${totalTools}-Tool Catalog (${categories.length} Categories)`,
    '',
  ];

  for (const cat of categories) {
    const label = sanitizeCategoryLabel(cat.label);
    const list = toolsByCat.get(cat.id) ?? [];
    lines.push(`### ${label} (\`${cat.id}\` — ${list.length} tools)`, '');
    for (const t of list) {
      const badge = t.cost_credits === 0 ? 'FREE' : `${t.cost_credits} cr`;
      lines.push(`- [\`${t.name}\`](./docs/tools/${t.name}.md) (${badge}) — ${t.title}`);
    }
    lines.push('');
  }

  return lines.join('\n');
}

async function main() {
  const { origin, manifestUrl, mcpUrl, llmsFullUrl } = parseArgs(process.argv.slice(2));
  const headers = { 'User-Agent': USER_AGENT, Accept: 'application/json' };

  const manifestRes = await fetch(manifestUrl, { headers, signal: AbortSignal.timeout(15_000) });
  if (!manifestRes.ok) {
    throw new Error(`Failed to fetch manifest ${manifestUrl}: HTTP ${manifestRes.status}`);
  }
  const manifest = await manifestRes.json();

  let mcpToolsMap = new Map();
  try {
    const rpcRes = await fetch(mcpUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
        'User-Agent': USER_AGENT,
      },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} }),
      signal: AbortSignal.timeout(15_000),
    });
    if (rpcRes.ok) {
      const rpcData = await rpcRes.json();
      for (const mt of rpcData?.result?.tools ?? []) {
        mcpToolsMap.set(mt.name, mt);
      }
    }
  } catch (err) {
    process.stderr.write(`[sync-docs] Warning: could not fetch tools/list from ${mcpUrl}: ${err.message}\n`);
  }

  let efficiencyMap = new Map();
  try {
    const llmsRes = await fetch(llmsFullUrl, {
      headers: { 'User-Agent': USER_AGENT },
      signal: AbortSignal.timeout(15_000),
    });
    if (llmsRes.ok) {
      efficiencyMap = parseEfficiencyFromLlmsFull(await llmsRes.text());
    }
  } catch {
    // Optional enrichment
  }

  fs.mkdirSync(TOOLS_DOCS_DIR, { recursive: true });

  const categories = Array.isArray(manifest.categories) ? manifest.categories : [];
  const catLabelMap = new Map(categories.map((c) => [c.id, sanitizeCategoryLabel(c.label)]));
  const toolsByCat = new Map();
  const tools = Array.isArray(manifest.tools) ? manifest.tools : [];

  for (const t of tools) {
    const arr = toolsByCat.get(t.category) ?? [];
    arr.push(t);
    toolsByCat.set(t.category, arr);

    const md = renderToolMarkdown({
      tool: t,
      mcpTool: mcpToolsMap.get(t.name) ?? null,
      categoryLabel: catLabelMap.get(t.category) ?? t.category,
      origin,
      efficiencyNote: efficiencyMap.get(t.name) ?? null,
    });
    fs.writeFileSync(path.join(TOOLS_DOCS_DIR, `${t.name}.md`), md, 'utf8');
  }

  fs.writeFileSync(
    path.join(DOCS_DIR, 'INDEX.md'),
    renderIndexMarkdown({ origin, categories, toolsByCat, totalTools: tools.length }),
    'utf8'
  );
  fs.writeFileSync(
    path.join(ROOT_DIR, 'README.md'),
    renderReadmeMarkdown({ origin, categories, toolsByCat, totalTools: tools.length }),
    'utf8'
  );

  process.stdout.write(
    `Synced ${tools.length} tool docs (${mcpToolsMap.size} full MCP schemas) + docs/INDEX.md + README.md from ${manifestUrl}\n`
  );
}

main().catch((err) => {
  process.stderr.write(`sync-docs error: ${err instanceof Error ? err.stack : String(err)}\n`);
  process.exit(1);
});
