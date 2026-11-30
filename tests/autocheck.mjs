// Runs the v0.7.1 Auto order check (web/src/autocheck.ts: smoke scenario,
// order check, results scenario, v0.8.0 business weeks) on the WebAssembly core under Node:
// node tests/autocheck.mjs [obj/wasm/hood.wasm] [out.json]
// Prints each part's failures and the totals; exits 1 if any check fails.
import { build } from '../web/node_modules/esbuild/lib/main.js';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, 'obj', 'check', 'autocheck.mjs');
mkdirSync(path.dirname(out), { recursive: true });
await build({ entryPoints: [path.join(root, 'web/src/autocheck.ts')], bundle: true, format: 'esm', platform: 'node',
  outfile: out, logLevel: 'warning' });
const { runAutoCheck } = await import(pathToFileURL(out).href);
const wasm = readFileSync(process.argv[2] ?? path.join(root, 'obj/wasm/hood.wasm'));
const { instance } = await WebAssembly.instantiate(wasm, { env: { hs_host_error(code, line) {
  throw new Error(`Ada core stopped: code ${code} line ${line}`);
} } });
const r = runAutoCheck(instance.exports);
for (const [name, part] of [['smoke', r.smoke], ['order check', r.orderCheck], ['results', r.results], ['business weeks', r.businessWeeks]]) {
  for (const row of part.rows) if (!row.ok) console.log(`FAIL ${name}: ${row.label}: ${row.got}  (1.2.91: ${row.want})`);
  console.log(`${name}: ${part.passed} passed, ${part.failed} failed`);
}
if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify(r, null, 1));
console.log(r.failed ? `auto check FAILED: ${r.failed} of ${r.passed + r.failed}` : `auto check passed (${r.passed} checks)`);
process.exit(r.failed ? 1 : 0);
