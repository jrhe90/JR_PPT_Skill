#!/usr/bin/env node
// Screenshot every slide of a deck for visual QA.
//
//   node shoot.mjs <deck.html> [out-dir]
//
// Launches one headless Chrome, walks the deck via its hash router, and writes
// out-dir/slide-01.png ... at the deck's native 1920x1080 stage size.
// Zero npm dependencies — uses Node's built-in WebSocket + CDP.

import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync, rmSync, readdirSync, unlinkSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';

const deck = process.argv[2];
if (!deck) { console.error('usage: node shoot.mjs <deck.html> [out-dir]'); process.exit(1); }
const deckPath = resolve(deck);
if (!existsSync(deckPath)) { console.error('no such deck: ' + deckPath); process.exit(1); }
const outDir = resolve(process.argv[3] || join(dirname(deckPath), '.qa'));

const CHROME = process.env.CHROME ||
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const profile = mkdtempSync(join(tmpdir(), 'deckshot-'));
const chrome = spawn(CHROME, [
  '--headless',
  '--no-sandbox',
  '--disable-gpu',
  '--hide-scrollbars',
  '--no-first-run',
  '--remote-debugging-port=0',
  '--user-data-dir=' + profile,
  'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });

const cleanup = () => {
  try { chrome.kill(); } catch {}
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
};
process.on('exit', cleanup);
process.on('SIGINT', () => { cleanup(); process.exit(130); });

const endpoint = await new Promise((res, rej) => {
  let buf = '';
  const t = setTimeout(() => rej(new Error('Chrome did not expose a debugging port in 20s')), 20000);
  chrome.stderr.on('data', (d) => {
    buf += d;
    const m = buf.match(/ws:\/\/([^\s]+)/);
    if (m) { clearTimeout(t); res(m[0]); }
  });
  chrome.on('exit', (c) => { clearTimeout(t); rej(new Error('Chrome exited early (' + c + ')')); });
});

const host = new URL(endpoint).host;

// Grab the page target's websocket URL.
const targets = await (await fetch(`http://${host}/json/list`)).json();
const page = targets.find((t) => t.type === 'page');
if (!page) { console.error('no page target'); process.exit(1); }

const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));

let id = 0;
const pending = new Map();
const events = new Map();
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve: rs, reject: rj } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? rj(new Error(msg.error.message)) : rs(msg.result);
  } else if (msg.method && events.has(msg.method)) {
    events.get(msg.method).forEach((fn) => fn(msg.params));
    events.delete(msg.method);
  }
});
const send = (method, params = {}) =>
  new Promise((rs, rj) => { pending.set(++id, { resolve: rs, reject: rj }); ws.send(JSON.stringify({ id, method, params })); });
const once = (method) => new Promise((rs) => { events.set(method, [...(events.get(method) || []), rs]); });

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', {
  width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false,
});

const loaded = once('Page.loadEventFired');
await send('Page.navigate', { url: 'file://' + deckPath });
await loaded;
await new Promise((r) => setTimeout(r, 1200)); // webfonts + first paint

const { result } = await send('Runtime.evaluate', {
  expression: 'document.querySelectorAll(".slide").length',
  returnByValue: true,
});
const count = result.value;
if (!count) { console.error('found 0 slides — is this a deck built from deck-template.html?'); process.exit(1); }

mkdirSync(outDir, { recursive: true });
for (const f of readdirSync(outDir)) if (/^slide-\d+\.png$/.test(f)) unlinkSync(join(outDir, f));

for (let n = 1; n <= count; n++) {
  await send('Runtime.evaluate', { expression: `location.hash = '#${n}'` });
  await new Promise((r) => setTimeout(r, 700)); // entrance animation settles
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  const file = join(outDir, `slide-${String(n).padStart(2, '0')}.png`);
  writeFileSync(file, Buffer.from(shot.data, 'base64'));
  console.log(file);
}

console.error(`--- ${count} slides captured in ${outDir} ---`);
ws.close();
process.exit(0);
