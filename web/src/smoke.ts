// Item 7's smoke scenario: a fresh Standard game (seed 1932), weapons
// bought, then Extort, Assault and Smash Up in week 1 and a Kill in week 2,
// three weeks in all. Debug ("Smoke test") downloads the result as one JSON
// file; tests/smoke7.mjs runs it under Node. The 1.2.91 column holds the
// private reference run's numbers (DESIGN 6.6): order outcomes, statuses and
// crimes exactly, the week's random draws within ±20 %, cash for
// information (v0.8.0: the week-1 follow-range deviation moves the random
// stream, so the front's market roll and its takings differ from week 1).
import { COUNT, Exports, GANG_FIELD, TABLE } from './core';
import { readCity } from './city';
import { CMD, CREW_FIELD, ORDER_TABLE, buildingName, command, crewName, issueDraft, newDraft, personName, placeName, playerGang,
  readCrews, readLastWeek, readStreets } from './orders';
import { TextContext, lineText, replyText } from './orderText';
import { CrimeItem, LAW_COUNT, P7, STATUSES, readCases, readCrimeList, readEffects } from './law';
import { NAMES, TYPE_NAMES } from './tables';
import { CheckRow } from './orderCheck';

const REF = {
  setup: { citizen: 14261, rivalHood: 17632, smash: 1586 },
  weeks: [
    { draws: 252487, cash: 4674, orders: [['assault', 'failed', 'There was not enough time in the week to perform the order.'],
      ['smashUp', 'failed', 'Could not get into Residences on Cermak St at Hermitage Ave.']], crimes: 1, dead: 0, beatenWeek: 0, arrested: 0,
      cases: 0, messages: 1, citizen: 'active', hood: 'active', hp: { assault: 100 }, listed: ['smashUp site 1586'] },
    { draws: 229435, cash: 4173, orders: [['kill', 'failed', 'Searched all week but never found Brendan Dolan.']], crimes: 1, dead: 0,
      beatenWeek: 0, arrested: 0, cases: 0, messages: 6, citizen: 'active', hood: 'active', hp: { kill: 100 }, listed: ['smashUp site 1586'] },
    { draws: 228492, cash: 3701, orders: [], crimes: 1, dead: 0, beatenWeek: 0, arrested: 0, cases: 0, messages: 0, citizen: 'active', hood: 'active',
      hp: {}, listed: ['smashUp site 1586'] },
  ],
} as { setup: Record<string, number>; weeks: { draws: number; cash: number; orders: string[][]; crimes: number; dead: number; beatenWeek: number;
  arrested: number; cases: number; messages: number; citizen: string; hood: string; hp: Record<string, number>; listed: string[] }[] };
// v0.7.2: beatenWeek counts knock-downs during the week (1.2.91: the private
// run's people going down, counted each minute); hp is each assault or kill
// target's health after the week's end; listed is each crime on file.

export interface SmokeResult { schema: string; rows: CheckRow[]; passed: number; failed: number;
  weeks: SmokeWeek[]; weekMs: number[]; setup: Record<string, string | number> }
export interface SmokeWeek { week: number; draws: number; cash: number; orders: string[][]; crimes: number; dead: number; beatenWeek: number;
  arrested: number; cases: number; messages: number; effects: number; citizen: string; hood: string;
  targetHealth: Record<string, number>; crimeList: CrimeItem[] }

const MESSAGES = 65;   // ORDER_COUNT.messages

// 1.2.91 numbers its live buildings in order; here the n-th live building.
export function siteOf(core: Exports, rank: number): number {
  let n = -1;
  for (let b = 0; b < 40000; b++) if (core.hs_get(TABLE.building, b, 6) === 0 && ++n === rank) return b;
  return -1;
}
// A person by 1.2.91's number (F_P_Id).
export function personOf(core: Exports, id: number): number {
  const n = core.hs_count(COUNT.people);
  for (let p = 0; p < n; p++) if (core.hs_get(TABLE.person, p, 0) === id) return p;
  return -1;
}

export function runSmoke(core: Exports, now: () => number = () => performance.now()): SmokeResult {
  const rows: CheckRow[] = [];
  const weekMs: number[] = [];
  const weeks: SmokeWeek[] = [];
  const setup: Record<string, string | number> = {};
  // v0.7.1: a crew keeps working on a walking man within the follow range
  // (DESIGN 6.6, a deviation), so the week-1 assault on a walking citizen now
  // succeeds and what follows from it is shown for information.
  const DEVIATES = /^week 1: assault (state|reason)$|^week \d: crimes on file$|^week 2: kill reason$|^week 1: beaten this week$|^week 1: assault target health at week end$|^week \d: crimes listed$/;
  const add = (label: string, got: string | number, want: string | number, mode: CheckRow['mode'] = 'exact') => {
    if (mode !== 'info' && DEVIATES.test(label)) { mode = 'info'; label += ' (v0.7.1 follow range)'; }
    const g = String(got), w = String(want);
    const ok = mode === 'info' ? true : mode === '20%'
      ? Math.abs(Number(got) - Number(want)) <= 0.2 * Math.abs(Number(want)) : g === w;
    rows.push({ label, got: g, want: w, mode, ok });
  };
  core.hs_new_game(1932, 1932, 40, 32);
  const city = readCity(core, 1932), streets = readStreets(core);
  const G = playerGang(core);
  const x: TextContext = {
    lang: 'en-GB', me: G,
    place: b => placeName(core, city, streets, b), building: b => buildingName(core, b),
    person: p => personName(core, p), gang: g => `The ${NAMES[core.hs_get(TABLE.gang, g, GANG_FIELD.surname)]} Gang`,
    crew: s => crewName({ nameFirst: core.hs_get(ORDER_TABLE.crews, s, CREW_FIELD.nameFirst) }), type: t => TYPE_NAMES[t] ?? '?',
  };
  const crew = readCrews(core, G)[0].slot;
  const office = core.hs_get(TABLE.gang, G, GANG_FIELD.office);
  const officeBlock = core.hs_get(TABLE.building, office, 1);
  const citizen = personOf(core, REF.setup.citizen), rivalHood = personOf(core, REF.setup.rivalHood), smash = siteOf(core, REF.setup.smash);
  add('citizen (1.2.91 number 14261) found', citizen >= 0 ? 'yes' : 'no', 'yes');
  add('rival hood (1.2.91 number 17632) found', rivalHood >= 0 ? 'yes' : 'no', 'yes');
  add('smash-up site (1.2.91 number 1586) found', smash >= 0 ? 'yes' : 'no', 'yes');
  setup.citizen = citizen; setup.rivalHood = rivalHood; setup.smash = smash; setup.office = office;
  setup.buyShotgun = replyText(x, command(core, CMD.buyWeapon, 1, crew));
  setup.buyPistol = replyText(x, command(core, CMD.buyWeapon, 0, -1));
  add('buy a shotgun for the crew', setup.buyShotgun, 'Bought a Shotgun.');
  add('buy a pistol for the office', setup.buyPistol, 'Bought a Pistol.');
  add('crew shotguns', core.hs_get(ORDER_TABLE.crews, crew, 13 + 1), 1);
  const order = (label: string, d: Parameters<typeof issueDraft>[1]) => {
    const r = issueDraft(core, d);
    setup[label] = r.ok ? 'ok' : replyText(x, r);
    add(`${label}: reply`, replyText(x, r), r.ok ? replyText(x, r) : '(refused)', 'info');
  };
  order('extort', { ...newDraft(crew, 'extort'), blocks: [officeBlock] });
  order('assault', { ...newDraft(crew, 'assault'), person: citizen });
  order('smashUp', { ...newDraft(crew, 'smashUp'), buildings: [smash] });
  const status = (p: number) => p < 0 ? 'missing' : STATUSES[core.hs_get(TABLE.person, p, P7.status)] ?? '?';
  let seq = 0;
  const targets: [string, number][] = [['assault', citizen]];
  const week = (n: number) => {
    core.hs_launch_week();
    const t0 = now();
    core.hs_finish_week();
    weekMs.push(Math.round(now() - t0));
    const fx = readEffects(core, seq);
    const made = fx.seq - seq;
    seq = fx.seq;
    const people = core.hs_count(COUNT.people);
    let dead = 0, arrested = 0;
    for (let p = 0; p < people; p++) {
      const s = STATUSES[core.hs_get(TABLE.person, p, P7.status)];
      if (s === 'dead') dead++;
      else if (s === 'arrested' || s === 'onTrial' || s === 'jailed') arrested++;
    }
    const targetHealth: Record<string, number> = {};
    for (const [kind, p] of targets) targetHealth[kind] = core.hs_get(TABLE.person, p, P7.hp);
    targets.length = 0;
    const mine = readLastWeek(core, G);
    const w: SmokeWeek = { week: n, draws: core.hs_count(COUNT.drawsWeek), cash: core.hs_get(TABLE.gang, G, GANG_FIELD.cash),
      orders: mine.map(o => [o.kind, o.state, o.fail.kind === 'L_None' ? '' : lineText(x, o.fail)]),
      crimes: core.hs_count(LAW_COUNT.crimes), dead, beatenWeek: core.hs_count(LAW_COUNT.beatenWeek), arrested, cases: readCases(core).length,
      messages: core.hs_count(MESSAGES), effects: made, citizen: status(citizen), hood: status(rivalHood), targetHealth,
      crimeList: readCrimeList(core, q => personName(core, q), q => x.place(q)) };
    weeks.push(w);
    const ref = REF.weeks[n - 1];
    add(`week ${n}: random draws`, w.draws, ref.draws, '20%');
    add(`week ${n}: cash (the stream differs from week 1: v0.7.1 follow range)`, w.cash, ref.cash, 'info');
    add(`week ${n}: orders`, w.orders.length, ref.orders.length);
    ref.orders.forEach((o, i) => {
      const got = w.orders.find(g => g[0] === o[0]);
      add(`week ${n}: ${o[0]} state`, got?.[1] ?? 'missing', o[1]);
      add(`week ${n}: ${o[0]} reason`, got?.[2] ?? 'missing', o[2]);
      void i;
    });
    add(`week ${n}: crimes on file`, w.crimes, ref.crimes);
    add(`week ${n}: crimes listed`, w.crimeList.map(c => `${c.text} (${c.key})`).join('; ') || '-', ref.listed.join('; ') || '-');
    add(`week ${n}: dead`, w.dead, ref.dead);
    add(`week ${n}: beaten this week`, w.beatenWeek, ref.beatenWeek);
    for (const [kind, hp] of Object.entries(ref.hp)) add(`week ${n}: ${kind} target health at week end`, w.targetHealth[kind] ?? '-', hp);
    add(`week ${n}: arrested, on trial or jailed`, w.arrested, ref.arrested);
    add(`week ${n}: court cases`, w.cases, ref.cases);
    add(`week ${n}: messages`, w.messages, ref.messages, 'info');
    add(`week ${n}: citizen`, w.citizen, ref.citizen);
    add(`week ${n}: rival hood`, w.hood, ref.hood);
    add(`week ${n}: effects drawn`, w.effects, '-', 'info');
  };
  week(1);
  order('kill', { ...newDraft(crew, 'kill'), person: rivalHood });
  targets.push(['kill', rivalHood]);
  week(2);
  week(3);
  const failed = rows.filter(r => !r.ok).length;
  return { schema: 'ada-hood-smoke7/1', rows, passed: rows.length - failed, failed, weeks, weekMs, setup };
}
