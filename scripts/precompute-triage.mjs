// Runs the live triage route once for every seeded message and saves the results to
// src/data/triaged.json, so opening the demo costs nothing and loads instantly.
//
// Usage: start the app (npm run dev), then: npm run precompute -- pt|en [M03 M07 ...]
// With message ids, only those are re-run and merged into the existing file.

import { readFile, writeFile } from 'node:fs/promises';

const BASE = process.env.SHOWCASE_URL ?? 'http://localhost:3000';
const [lang = 'pt', ...only] = process.argv.slice(2);
if (lang !== 'pt' && lang !== 'en') throw new Error('First argument must be pt or en');
const OUT = `src/data/triaged.${lang}.json`;

// The seeded messages live in a TypeScript module; the dev server exposes them as JSON.
const res = await fetch(`${BASE}/api/seed-messages?lang=${lang}`);
if (!res.ok) throw new Error(`Could not load seeded messages (${res.status}). Is the dev server running?`);
const messages = (await res.json()).filter((m) => !only.length || only.includes(m.id));

let existing = {};
try {
  existing = JSON.parse(await readFile(OUT, 'utf8'));
} catch {}

const results = { ...existing };
const CONCURRENCY = 4;
let next = 0;

async function worker() {
  while (next < messages.length) {
    const m = messages[next++];
    const started = Date.now();
    const r = await fetch(`${BASE}/api/triage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...m, lang }),
    });
    const data = await r.json();
    if (!r.ok) {
      console.error(`${m.id} failed: ${data.error}`);
      continue;
    }
    results[m.id] = data;
    const rec = data.record;
    console.log(`${m.id} ${rec.category}/${rec.priority}/${rec.department} ${((Date.now() - started) / 1000).toFixed(1)}s | ${rec.summary}`);
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, worker));
const ordered = Object.fromEntries(Object.entries(results).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(OUT, JSON.stringify(ordered, null, 2) + '\n');
console.log(`Saved ${Object.keys(ordered).length} triage records to ${OUT}`);
