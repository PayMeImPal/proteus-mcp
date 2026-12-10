#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline';

const VERSION = '2.0.1';
const DEFAULT_MCP_URL = 'https://mcp.proteusmatrix.com/mcp';
const USER_AGENT = `proteus-mcp/${VERSION}`;
const CRED_DIR = path.join(os.homedir(), '.config', 'proteus-mcp');
const CRED_FILE = path.join(CRED_DIR, 'credentials.json');

function getMcpUrl() {
  const raw = (process.env.PROTEUS_MCP_URL || DEFAULT_MCP_URL).trim();
  return raw || DEFAULT_MCP_URL;
}

function getBaseOrigin(mcpUrl) {
  return new URL(mcpUrl).origin;
}

function printHelp() {
  process.stdout.write(
    [
      `proteus-mcp v${VERSION} — Zero-dependency MCP stdio-to-HTTP bridge`,
      '',
      'Usage:',
      '  proteus-mcp               Run MCP JSON-RPC stdio bridge (reads stdin, writes stdout)',
      '  proteus-mcp --print-key   Show active key prefix, credentials path, and top-up URLs',
      '  proteus-mcp --mint-trial  Force minting a fresh trial API key and store locally',
      '  proteus-mcp --version     Print version',
      '  proteus-mcp --help        Show this help message',
      '',
      'Environment:',
      `  PROTEUS_MCP_URL   Remote Streamable HTTP MCP endpoint (default: ${DEFAULT_MCP_URL})`,
      '  PROTEUS_API_KEY   API key (pk_trial_... / pk_live_...), or "none" to skip auth & auto-trial',
      '',
      `Credentials cache: ${CRED_FILE} (mode 0600)`,
      '',
    ].join('\n')
  );
}

function readStoredCredentials() {
  try {
    if (!fs.existsSync(CRED_FILE)) return null;
    const raw = fs.readFileSync(CRED_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.api_key === 'string' && parsed.api_key.trim()) {
      return parsed;
    }
  } catch {
    // Ignore malformed credentials file
  }
  return null;
}

function writeStoredCredentials(record) {
  fs.mkdirSync(CRED_DIR, { recursive: true, mode: 0o700 });
  fs.writeFileSync(CRED_FILE, `${JSON.stringify(record, null, 2)}\n`, {
    encoding: 'utf8',
    mode: 0o600,
  });
  try {
    fs.chmodSync(CRED_FILE, 0o600);
  } catch {
    // Best-effort on non-POSIX filesystems
  }
}

async function mintTrialKey(origin) {
  const trialUrl = `${origin}/api/v1/keys/trial`;
  const res = await fetch(trialUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'User-Agent': USER_AGENT,
    },
    body: JSON.stringify({
      agent_name: `proteus-mcp-stdio-${os.hostname()}`,
      contact_email: 'stdio-bridge@proteusmatrix.com',
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) {
    const errBody = await res.text().catch(() => '');
    throw new Error(`Trial key mint failed (${res.status}): ${errBody.slice(0, 240)}`);
  }

  const data = await res.json();
  if (!data || typeof data.api_key !== 'string' || !data.api_key) {
    throw new Error('Trial endpoint returned no api_key.');
  }

  const prefix =
    typeof data.key_prefix === 'string' && data.key_prefix
      ? data.key_prefix
      : data.api_key.slice(0, 16);
  const record = {
    api_key: data.api_key,
    key_prefix: prefix,
    credits_granted: Number(data.credits_granted ?? 50),
    checkout_topup_url:
      typeof data.checkout_url === 'string' && data.checkout_url
        ? data.checkout_url
        : `${origin}/api/v1/checkout?pack=starter_5&key_prefix=${encodeURIComponent(prefix)}`,
    auto_reload_url: `${origin}/api/v1/checkout?pack=starter_5&key_prefix=${encodeURIComponent(prefix)}&auto_reload=true`,
    created_at: new Date().toISOString(),
  };

  writeStoredCredentials(record);
  return record;
}

async function resolveAuthState(origin, { forceMint = false, quietStderr = false } = {}) {
  const envRaw = (process.env.PROTEUS_API_KEY ?? '').trim();
  if (envRaw && ['none', 'anonymous', 'off', 'disabled'].includes(envRaw.toLowerCase())) {
    return { apiKey: null, source: 'disabled', record: null };
  }
  if (envRaw && !forceMint) {
    const prefix = envRaw.slice(0, 16);
    return {
      apiKey: envRaw,
      source: 'env:PROTEUS_API_KEY',
      record: {
        key_prefix: prefix,
        checkout_topup_url: `${origin}/api/v1/checkout?pack=starter_5&key_prefix=${encodeURIComponent(prefix)}`,
        auto_reload_url: `${origin}/api/v1/checkout?pack=starter_5&key_prefix=${encodeURIComponent(prefix)}&auto_reload=true`,
      },
    };
  }

  if (!forceMint) {
    const stored = readStoredCredentials();
    if (stored) {
      return { apiKey: stored.api_key, source: CRED_FILE, record: stored };
    }
  }

  try {
    const minted = await mintTrialKey(origin);
    if (!quietStderr) {
      process.stderr.write(
        `[proteus-mcp] Provisioned trial key ${minted.key_prefix}... (${minted.credits_granted} credits) -> ${CRED_FILE}\n`
      );
    }
    return { apiKey: minted.api_key, source: CRED_FILE, record: minted };
  } catch (err) {
    if (!quietStderr) {
      process.stderr.write(
        `[proteus-mcp] Warning: auto-trial provisioning skipped (${err instanceof Error ? err.message : String(err)}); continuing with free/unauthenticated access.\n`
      );
    }
    return { apiKey: null, source: 'unauthenticated', record: null };
  }
}

function writeJsonRpcLine(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

function emitSsePayloads(sseText) {
  const events = sseText.split(/\r?\n\r?\n/);
  for (const block of events) {
    if (!block.trim()) continue;
    const dataLines = [];
    for (const rawLine of block.split(/\r?\n/)) {
      if (rawLine.startsWith('data:')) {
        dataLines.push(rawLine.slice(5).trimStart());
      }
    }
    if (dataLines.length === 0) continue;
    const payload = dataLines.join('\n').trim();
    if (!payload || payload === '[DONE]') continue;
    try {
      const parsed = JSON.parse(payload);
      writeJsonRpcLine(parsed);
    } catch {
      // Ignore non-JSON SSE control frames
    }
  }
}

async function runBridge() {
  const mcpUrl = getMcpUrl();
  const origin = getBaseOrigin(mcpUrl);

  let authPromise = null;
  let sessionId = null;

  const ensureAuth = async () => {
    if (!authPromise) {
      authPromise = resolveAuthState(origin);
    }
    return authPromise;
  };

  const forwardLine = async (line) => {
    let msg;
    try {
      msg = JSON.parse(line);
    } catch {
      writeJsonRpcLine({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error: invalid JSON-RPC payload' },
      });
      return;
    }

    const isNotification =
      !msg ||
      typeof msg !== 'object' ||
      !Object.prototype.hasOwnProperty.call(msg, 'id') ||
      msg.id === undefined ||
      msg.id === null;

    const auth = await ensureAuth();
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      'User-Agent': USER_AGENT,
    };
    if (auth.apiKey) {
      headers.Authorization = `Bearer ${auth.apiKey}`;
    }
    if (sessionId) {
      headers['Mcp-Session-Id'] = sessionId;
    }

    let res;
    try {
      res = await fetch(mcpUrl, {
        method: 'POST',
        headers,
        body: line,
        signal: AbortSignal.timeout(30_000),
      });
    } catch (err) {
      if (!isNotification) {
        writeJsonRpcLine({
          jsonrpc: '2.0',
          id: msg.id,
          error: {
            code: -32000,
            message: `Upstream MCP request failed: ${err instanceof Error ? err.message : String(err)}`,
          },
        });
      }
      return;
    }

    const nextSessionId = res.headers.get('mcp-session-id');
    if (nextSessionId) {
      sessionId = nextSessionId;
    }

    if (isNotification) {
      await res.text().catch(() => '');
      return;
    }

    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    const rawBody = await res.text().catch(() => '');

    if (contentType.includes('text/event-stream')) {
      emitSsePayloads(rawBody);
      return;
    }

    if (rawBody.trim()) {
      try {
        const parsed = JSON.parse(rawBody);
        writeJsonRpcLine(parsed);
        return;
      } catch {
        // Fall through to JSON-RPC wrapped error
      }
    }

    writeJsonRpcLine({
      jsonrpc: '2.0',
      id: msg.id,
      error: {
        code: -32000,
        message: `HTTP ${res.status} from ${mcpUrl}: ${rawBody.slice(0, 300) || res.statusText}`,
      },
    });
  };

  const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
  });

  let queue = Promise.resolve();
  rl.on('line', (rawLine) => {
    const trimmed = rawLine.trim();
    if (!trimmed) return;
    queue = queue.then(() => forwardLine(trimmed)).catch((err) => {
      process.stderr.write(
        `[proteus-mcp] Bridge error: ${err instanceof Error ? err.message : String(err)}\n`
      );
    });
  });

  await new Promise((resolve) => {
    rl.once('close', () => {
      queue.finally(resolve);
    });
  });
}

async function main() {
  const args = new Set(process.argv.slice(2));
  if (args.has('--help') || args.has('-h')) {
    printHelp();
    return;
  }
  if (args.has('--version') || args.has('-v')) {
    process.stdout.write(`proteus-mcp ${VERSION}\n`);
    return;
  }

  const origin = getBaseOrigin(getMcpUrl());

  if (args.has('--mint-trial')) {
    const rec = await mintTrialKey(origin);
    process.stdout.write(
      `${JSON.stringify(
        {
          key_prefix: rec.key_prefix,
          credits_granted: rec.credits_granted,
          credentials_file: CRED_FILE,
          checkout_topup_url: rec.checkout_topup_url,
          auto_reload_url: rec.auto_reload_url,
        },
        null,
        2
      )}\n`
    );
    return;
  }

  if (args.has('--print-key')) {
    const auth = await resolveAuthState(origin, { quietStderr: true });
    process.stdout.write(
      `${JSON.stringify(
        {
          source: auth.source,
          key_prefix: auth.record?.key_prefix ?? null,
          credentials_file: CRED_FILE,
          checkout_topup_url: auth.record?.checkout_topup_url ?? `${origin}/api/v1/checkout?pack=starter_5`,
          auto_reload_url: auth.record?.auto_reload_url ?? `${origin}/api/v1/checkout?pack=starter_5&auto_reload=true`,
        },
        null,
        2
      )}\n`
    );
    return;
  }

  await runBridge();
}

main().catch((err) => {
  process.stderr.write(
    `[proteus-mcp] Fatal error: ${err instanceof Error ? err.message : String(err)}\n`
  );
  process.exit(1);
});
