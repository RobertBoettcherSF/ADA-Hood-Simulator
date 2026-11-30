# ADA Hood Simulator

A browser strategy game set in Saint Volstead, 1932: run a gang, take the city block by block, and outlast the rival gangs.

**Play it live:** https://rawcdn.githack.com/RobertBoettcherSF/ADA-Hood-Simulator/a644e3a9bbf04cf30f6899592f03727cb6509bb4/dist/index.html

- **Logic in plain Ada.** The whole simulation (city, people, orders, movement, combat, police, economy, rival gangs and the autoplayer) is plain Ada 2022 with contracts, compiled to WebAssembly.
- **TypeScript only for the view.** The Three.js street view, panels, sound and input read the Ada core through an integer-only interface.
- **Reference.** The TypeScript version, [Hood-Simulator](https://github.com/RobertBoettcherSF/Hood-Simulator) (1.2.91 / 1.2.92), is the behaviour reference this port is measured against.

## What is in it so far

Version **v0.8.0**. A whole city is generated (Small, Standard or Large); people walk the pavements, crews drive to their orders, trams and cars run on the streets. You give crews peaceful, minor and violent orders, fight street battles, deal with police, courts, the FBI and bribes, and keep weekly books with takings, wages and tax. The design is in [docs/DESIGN.md](docs/DESIGN.md); the step-by-step build history is in [docs/HOW_WE_GOT_HERE.md](docs/HOW_WE_GOT_HERE.md).

## Build

Needs Node.js 18 or later for the page (TypeScript, Vite), and AdaWebPack 24 (GNAT-LLVM) in `~/toolchains/adawebpack-24`, or wherever `ADAWEBPACK` points, and `wasm-ld` (`sudo apt install lld`).
`build.sh` never downloads anything. To get the toolchain once (about 58 MB), run `tools/get-toolchain.sh`; it asks first.

```sh
(cd web && npm ci)  # once: the pinned page tools and libraries
./build.sh          # writes dist/ (index.html, app.js, app.css, vendor/, version.txt)
```

Serve `dist/` over HTTP and open `index.html` (the page loads `app.js` as a module, which browsers do not allow from `file://`).

`tools/gen-tables.py` regenerates `src/hood-tables.ads` and `web/src/tables.ts` from `data/tables.json` (both committed; only needed if the tables change).

## Test

The native smoke test calls every `hs_` export with contracts on and prints the values the page shows (build id, state hash, crash file:line). Run `./build.sh` first; it writes `obj/gen/hood-version.ads`.

```sh
gprbuild -P tests/smoke.gpr   # GNAT 12.3 or 14 on PATH
obj/native/smoke
```

The build id, random numbers, number checks, grid size, world hash and the `city …` and `people …` lines it prints must match the page; each `ok` line compares a value with 1.2.91, and three weeks are run on Standard and Large, and the crash test must name the same file and line. `tools/gen-trig.py` regenerates `src/hood-trig_table.ads` (committed; only needed if the table changes).

The browser build is checked in Node against the same lines:

```sh
obj/native/smoke > /tmp/smoke.txt
node tests/wasm-check.mjs /tmp/smoke.txt   # exits non-zero unless every city line matches
node tests/order-check.mjs                 # step 5: the scripted four weeks against 1.2.91 (needs web/node_modules)
node tests/smoke7.mjs obj/wasm/hood.wasm smoke7.json  # step 7: the combat and law scenario, 52 checks, one JSON
node tests/autocheck.mjs obj/wasm/hood.wasm autocheck.json  # v0.7.1: smoke + order check + results scenario (v0.8.0: + business weeks), one JSON, exits non-zero on any failure
```

In the page, Debug → Smoke test (one JSON) runs the same step 7 scenario and downloads `ada-hood-smoke7.json`. Debug → Auto order check (v0.7.1, next to Run order check) runs the smoke test, the order check, the results scenario (every violent order type succeeding once against 1.2.91) and, from v0.8.0, the business weeks scenario (six weeks with no orders: every gang's books, takings, wages and tax against 1.2.91) and downloads `ada-hood-autocheck.json` with a pass/fail count.
