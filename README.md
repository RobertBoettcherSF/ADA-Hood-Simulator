# ADA Hood Simulator

A browser strategy game set in Saint Volstead, 1932: run a gang, take the city block by block, and outlast the rival gangs.

- **Logic in plain Ada.** The whole simulation (city, people, orders, movement, combat, police, economy, rival gangs and the autoplayer) is plain Ada 2022 with contracts, compiled to WebAssembly.
- **TypeScript only for the view.** The Three.js street view, panels, sound and input read the Ada core through an integer-only interface.
- **Reference.** The TypeScript version, [Hood-Simulator](https://github.com/RobertBoettcherSF/Hood-Simulator) (1.2.91 / 1.2.92), is the behaviour reference this port is measured against.

## Status

Design approved: [docs/DESIGN.md](docs/DESIGN.md). Built so far (see [docs/HOW_WE_GOT_HERE.md](docs/HOW_WE_GOT_HERE.md)): step 1, the skeleton page (stamp, four languages, Sound off, Debug / F9 report, crash test with the Ada file and line); step 2, random numbers identical to 1.2.91, whole-number positions, table trigonometry, the 220 × 175 grid and the world hash. Step 3, city generation identical to 1.2.91 (Small, Standard and Large), shown in a placeholder street view and a city plan, with a building card. Step 4, the people set up as in 1.2.91, walking in the street view, Launch week / Finish week with the clock, and the week-end wages, loyalty and desertion, with a Gangs panel and a person card. Step 5, crews and the peaceful orders with the crew commands: a Crews and orders panel, a job card that picks sites in the street or on the plan and shows the estimate, markers over order sites, last week's orders and this week's messages, and a start menu on the title page. Step 6, walking along pavements, the city's cars, gang cars that crews drive to their orders (with Buy buttons on each crew) and trams, all minute for minute as 1.2.91 in the first week. Step 7 (v0.7.0), combat, police and the FBI: street fights and office defence, the minor and violent orders (bribe, intimidate, extort, raid, kidnap, smash up, assault, torch, bomb, kill, ambush) and street orders, hunting a man down, fires and building damage, crimes, courts, officials and bribes, a Lawyer panel, weapons to buy for each crew, and the FBI's searches, warrants and raids; new lines are in English (other languages show English until translated). v0.7.1: orders on a man walking his beat can succeed (a proposed 24 m follow range), the Auto order check, order outcomes and wages owed against paid in the F9 report and the Gangs panel. v0.7.2: beatings counted during the week, the assault or kill target's health at the week's end, and each crime on file by kind and name, in the smoke test, the Auto order check and the F9 report. v0.8.0 (step 8a): business takings at the week's end (the manager's skim, booked before the wages), weekly books for every gang, the upkeep of closed sites in the wage bill, the weekly tax (Standard levy, 20 % of taxable profit), the accountant (recruit "as accountant", tax evasion into a launder pool, audits of a man's takings), a Finances panel on the Money tab, books and tax in the F9 report, and a six-week business scenario in the Auto order check. Each step ends with a link to test in the browser.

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
