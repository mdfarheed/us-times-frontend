// Bundle budget check: fails if first-load JS for public article pages exceeds the gzip budget.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const BUDGET_KB = Number(process.env.JS_BUDGET_KB || 120);
const root = path.resolve('.next');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'app-build-manifest.json'), 'utf8')).pages;
const routes = ['/(public)/page', '/(public)/[category]/page', '/(public)/[category]/[...rest]/page'];

let failed = false;
for (const route of routes) {
  const files = [...new Set(manifest[route] || [])].filter((f) => f.endsWith('.js'));
  const bytes = files.reduce((sum, f) => sum + zlib.gzipSync(fs.readFileSync(path.join(root, f))).length, 0);
  const kb = bytes / 1024;
  const ok = kb <= BUDGET_KB;
  if (!ok) failed = true;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${route}: ${kb.toFixed(1)} KB gzipped (budget ${BUDGET_KB} KB)`);
  if (files.some((f) => /tiptap|prosemirror/i.test(fs.readFileSync(path.join(root, f), 'utf8').slice(0, 200000)))) { console.log(`FAIL ${route}: editor code leaked into public bundle`); failed = true; }
}
process.exit(failed ? 1 : 0);
