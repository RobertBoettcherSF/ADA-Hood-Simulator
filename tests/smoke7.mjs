// Runs the item-7 smoke scenario (web/src/smoke.ts) on the WebAssembly core
// under Node: true tests/smoke7.mjs [obj/wasm/hood.wasm] [out.json]
// Prints one line per check, writes the JSON the Debug button downloads, and
// exits 1 if an exact or ±20 % check fails. Run build.sh first.
import { build } from '../web/node_modules/esbuild/lib/main.js';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, 'obj', 'check', 'smoke7.mjs');
mkdirSync(path.dirname(out), { recursive: true });
await build({ entryPoints: [path.join(root, 'web/src/smoke.ts')], bundle: true, format: 'esm', platform: 'node',
  outfile: out, logLevel: 'warning' });
const { runSmoke } = await import(pathToFileURL(out).href);
const wasm = readFileSync(process.argv[2] ?? path.join(root, 'obj/wasm/hood.wasm'));
const { instance } = await WebAssembly.instantiate(wasm, { env: { hs_host_error(code, line) {
  throw new Error(`Ada core stopped: code ${code} line ${line}`);
} } });
const r = runSmoke(instance.exports);
for (const row of r.rows) {
  const mark = row.mode === 'info' ? 'info' : row.ok ? 'ok  ' : 'FAIL';
  console.log(`${mark} ${row.mode === '20%' ? '±20%' : row.mode.padEnd(4)} ${row.label}: ${row.got}${row.got === row.want ? '' : `  (1.2.91: ${row.want})`}`);
}
console.log(`week ms: ${r.weekMs.join(', ')}`);
if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify(r, null, 1));
console.log(r.failed ? `smoke FAILED: ${r.failed} of ${r.rows.length}` : `smoke passed (${r.passed} checks)`);
process.exit(r.failed ? 1 : 0);
