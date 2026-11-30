// v0.7.1 results scenario: every step-7 violent or minor order (kill,
// assault, smash up, bomb, torch, bribe) on a target the crew can reach in a
// week with four men, each on a fresh Standard game (seed 1932): three of
// the pool moved into the crew, three shotguns bought (and explosives for the
// bomb). Checked against the private 1.2.91 run doing the same (DESIGN 6.6):
// order state, reason, results and finishing minute, the target's fate, the
// crimes on file (kind, victim, site, culprit, witnesses, reported, arrest
// risk), the crew's wanted levels and court cases exactly; the week's random
// draws exactly; cash for information (item 8). A last case is a deviation:
// two men on a police officer walking his beat (v0.7.1 follow range).
import { COUNT, Exports, GANG_FIELD, TABLE } from './core';
import { readCity } from './city';
import { CMD, CREW_FIELD, ORDER_TABLE, OrderKind, buildingName, command, crewName, issueDraft, newDraft, personName, placeName,
  playerGang, readCrews, readLastWeek, readStreets } from './orders';
import { TextContext, lineText } from './orderText';
import { CRIME_FIELD, CRIME_KINDS, CRIME_TABLE, LAW_COUNT, P7, STATUSES, readCases, readCrimeList, siteRank } from './law';
import { NAMES, TYPE_NAMES } from './tables';
import { CheckRow } from './orderCheck';
import { personOf, siteOf } from './smoke';
import { readGangs } from './people';

const BUILDING_STATES = ['trading', 'ceased', 'damaged', 'destroyed', 'empty'];
const PR_STATE = 10;               // F_Pr_State

type Crime = [string, number | null, number | null, number, number, boolean, number];
interface Ref { kind: OrderKind; person?: number; site?: number; men: number; state: string; fail: string; results: string[]; fin: number;
  outcome: string; hp: number | null; crimes: Crime[]; crew: string[]; cases: number; draws: number; cash: number;
  beatenWeek: number; hpEnd: number | null }
// The private 1.2.91 run (numbers only): people by 1.2.91 number, sites by live-building rank.
const REF: Ref[] = [
  { kind: 'kill', person: 9577, men: 4, state: 'done', fail: '', results: ['Marlene Capone is dead.'], fin: 431, outcome: 'dead', hp: 0,
    crimes: [['kill', 9577, null, 17616, 1, true, 314]], crew: ['17616:active:16', '17619:active:0', '17615:active:0', '17617:active:0', '17618:active:0'],
    cases: 0, draws: 252864, cash: 3245, beatenWeek: 0, hpEnd: 0 },
  { kind: 'assault', person: 9699, men: 4, state: 'done', fail: '', results: ['Otto Rizzo took a beating.'], fin: 340, outcome: 'active', hp: 55,
    crimes: [['assault', 9699, null, 17615, 0, false, 174]], crew: ['17616:active:0', '17619:active:0', '17615:active:0', '17617:active:0', '17618:active:0'],
    cases: 0, draws: 253395, cash: 3281, beatenWeek: 1, hpEnd: 90 },
  { kind: 'smashUp', site: 1584, men: 4, state: 'done', fail: '', results: ['Wrecked Residences on Cermak St at Paulina Ave.'], fin: 150, outcome: 'damaged', hp: null,
    crimes: [['smashUp', null, 1584, 17615, 0, false, 147]], crew: ['17616:active:0', '17619:active:0', '17615:active:2', '17617:active:0', '17618:active:0'],
    cases: 0, draws: 253317, cash: 3248, beatenWeek: 0, hpEnd: null },
  { kind: 'bomb', site: 1584, men: 4, state: 'done', fail: '', results: ['Residences on Cermak St at Paulina Ave is a pile of rubble.'], fin: 150, outcome: 'destroyed', hp: null,
    crimes: [['bomb', null, 1584, 17616, 0, false, 234]], crew: ['17616:active:4', '17619:active:0', '17615:active:0', '17617:active:0', '17618:active:0'],
    cases: 0, draws: 252871, cash: 2752, beatenWeek: 0, hpEnd: null },
  { kind: 'torch', site: 1584, men: 4, state: 'done', fail: '', results: ['Put Residences on Cermak St at Paulina Ave to the torch.'], fin: 149, outcome: 'damaged', hp: null,
    crimes: [['torch', null, 1584, 17616, 0, false, 189]], crew: ['17616:active:3', '17619:active:0', '17615:active:0', '17617:active:0', '17618:active:0'],
    cases: 0, draws: 253164, cash: 3253, beatenWeek: 0, hpEnd: null },
  { kind: 'bribe', person: 9700, men: 4, state: 'done', fail: '', results: ['Frank Winslow took the money.'], fin: 28, outcome: 'bribed', hp: 100,
    crimes: [], crew: ['17616:active:0', '17619:active:0', '17615:active:0', '17617:active:0', '17618:active:0'],
    cases: 0, draws: 251594, cash: 2622, beatenWeek: 0, hpEnd: 100 },
];
// The deviation case: 1.2.91 never reaches him in the week (DESIGN 6.6 table).
const WALKING = { kind: 'kill' as OrderKind, person: 11216, men: 2, ref: 'failed: There was not enough time in the week to perform the order.' };

export interface ResultsCase { kind: string; target: string; state: string; fail: string; results: string[]; fin: number; outcome: string;
  hp: number | null; crimes: Crime[]; crew: string[]; cases: number; draws: number; cash: number;
  beatenWeek: number; hpEnd: number | null; crimeList: string[] }
export interface ResultsResult { schema: string; rows: CheckRow[]; passed: number; failed: number; cases: ResultsCase[]; weekMs: number[] }

export function runResults(core: Exports, now: () => number = () => performance.now()): ResultsResult {
  const rows: CheckRow[] = [];
  const cases: ResultsCase[] = [];
  const weekMs: number[] = [];
  const add = (label: string, got: string | number, want: string | number, mode: CheckRow['mode'] = 'exact') => {
    const g = String(got), w = String(want);
    rows.push({ label, got: g, want: w, mode, ok: mode === 'info' ? true : g === w });
  };
  const play = (kind: OrderKind, person: number | undefined, site: number | undefined, men: number): ResultsCase => {
    core.hs_new_game(1932, 1932, 40, 32);
    const city = readCity(core, 1932), streets = readStreets(core);
    const G = playerGang(core);
    const x: TextContext = { lang: 'en-GB', me: G, place: b => placeName(core, city, streets, b), building: b => buildingName(core, b),
      person: p => personName(core, p), gang: g => `The ${NAMES[core.hs_get(TABLE.gang, g, GANG_FIELD.surname)]} Gang`,
      crew: s => crewName({ nameFirst: core.hs_get(ORDER_TABLE.crews, s, CREW_FIELD.nameFirst) }), type: t => TYPE_NAMES[t] ?? '?' };
    const crew = readCrews(core, G)[0].slot;
    for (const p of [...readGangs(core)[G - 1].pool]) command(core, CMD.moveToCrew, p, crew);
    for (let i = 0; i < 3; i++) command(core, CMD.buyWeapon, 1, crew);
    if (kind === 'bomb') command(core, CMD.buyWeapon, 5, crew);
    const p = person != null ? personOf(core, person) : -1;
    const b = site != null ? siteOf(core, site) : -1;
    const r = issueDraft(core, { ...newDraft(crew, kind), manpower: men, person: p, buildings: b >= 0 ? [b] : [] });
    core.hs_launch_week();
    const t0 = now();
    core.hs_tick(2399);                     // the fate is read before the week's end resets it
    const idOf = (q: number) => (q >= 0 ? core.hs_get(TABLE.person, q, 0) : null);
    const rankOf = (q: number) => (q < 0 ? null : siteRank(core, q));
    const st = (q: number) => STATUSES[core.hs_get(TABLE.person, q, P7.status)] ?? '?';
    const outcome = kind === 'bribe' ? (core.hs_get(TABLE.person, p, P7.bribedBy) === G ? 'bribed' : 'not bribed')
      : p >= 0 ? st(p) : BUILDING_STATES[core.hs_get(TABLE.premises, b, PR_STATE)] ?? '?';
    const hp = p >= 0 ? core.hs_get(TABLE.person, p, P7.hp) : null;
    const c = readCrews(core, G)[0];
    const crewMen = [c.lieutenant, ...c.members].map(q => `${idOf(q)}:${st(q)}:${core.hs_get(TABLE.person, q, P7.wanted)}`);
    const crimes: Crime[] = [];
    for (let k = 1; k <= core.hs_count(LAW_COUNT.crimes); k++) {
      const f = (n: number) => core.hs_get(CRIME_TABLE, k, n);
      crimes.push([CRIME_KINDS[f(CRIME_FIELD.kind)] ?? '?', idOf(f(CRIME_FIELD.victim)), rankOf(f(CRIME_FIELD.building)), idOf(f(CRIME_FIELD.perp)) ?? -1,
        f(CRIME_FIELD.witnesses), f(CRIME_FIELD.reported) === 1, f(CRIME_FIELD.risk)]);
    }
    const nCases = readCases(core).length;
    const beatenWeek = core.hs_count(LAW_COUNT.beatenWeek);
    const crimeList = readCrimeList(core, q => personName(core, q), q => placeName(core, city, streets, q)).map(c => `${c.text} (${c.key})`);
    core.hs_finish_week();
    const hpEnd = p >= 0 ? core.hs_get(TABLE.person, p, P7.hp) : null;
    weekMs.push(Math.round(now() - t0));
    const o = readLastWeek(core, G)[0];
    return { kind, target: p >= 0 ? `${personName(core, p)} #${person}` : `${buildingName(core, b)} (${site})`,
      state: o ? o.state : r.ok ? 'missing' : `refused ${r.kind}`, fail: o && o.fail.kind !== 'L_None' ? lineText(x, o.fail) : '',
      results: o ? o.results.map(l => lineText(x, l)) : [], fin: o ? o.finished : -1, outcome, hp, crimes, crew: crewMen, cases: nCases,
      draws: core.hs_count(COUNT.drawsWeek), cash: core.hs_get(TABLE.gang, G, GANG_FIELD.cash), beatenWeek, hpEnd, crimeList };
  };
  for (const ref of REF) {
    const got = play(ref.kind, ref.person, ref.site, ref.men);
    cases.push(got);
    const n = `${ref.kind} (${got.target}, ${ref.men} men)`;
    add(`${n}: state`, got.state, ref.state);
    add(`${n}: reason`, got.fail, ref.fail);
    add(`${n}: results`, got.results.join(' | '), ref.results.join(' | '));
    add(`${n}: finished at minute`, got.fin, ref.fin);
    add(`${n}: target`, got.outcome, ref.outcome);
    if (ref.hp != null) add(`${n}: target health at minute 2,399`, got.hp ?? '-', ref.hp);
    if (ref.hpEnd != null) add(`${n}: target health at week end`, got.hpEnd ?? '-', ref.hpEnd);
    add(`${n}: beaten this week`, got.beatenWeek, ref.beatenWeek);
    add(`${n}: crimes listed`, got.crimeList.join('; ') || '-',
      ref.crimes.map(c => `${c[0]}${c[1] != null ? ` #${c[1]}` : c[2] != null ? ` site ${c[2]}` : ''}`).join('; ') || '-', 'info');
    add(`${n}: crimes on file`, got.crimes.length, ref.crimes.length);
    ref.crimes.forEach((rc, i) => {
      const gc = got.crimes[i];
      add(`${n}: crime ${i + 1} (kind, victim, site, culprit)`, gc ? gc.slice(0, 4).join(', ') : 'missing', rc.slice(0, 4).join(', '));
      add(`${n}: crime ${i + 1} witnesses`, gc ? gc[4] : 'missing', rc[4]);
      add(`${n}: crime ${i + 1} reported to the police`, gc ? String(gc[5]) : 'missing', String(rc[5]));
      add(`${n}: crime ${i + 1} arrest risk (per mille)`, gc ? gc[6] : 'missing', rc[6]);
    });
    add(`${n}: crew status and wanted`, [...got.crew].sort().join(' '), [...ref.crew].sort().join(' '));
    add(`${n}: court cases`, got.cases, ref.cases);
    add(`${n}: random draws`, got.draws, ref.draws);
    add(`${n}: cash (1.2.91 books business income, item 8)`, got.cash, ref.cash, 'info');
  }
  const w = play(WALKING.kind, WALKING.person, undefined, WALKING.men);
  cases.push(w);
  const n = `kill (${w.target}, walking his beat, ${WALKING.men} men; v0.7.1 follow range)`;
  add(`${n}: target`, w.outcome, 'dead');
  add(`${n}: state`, w.state, 'done');
  add(`${n}: crimes on file`, w.crimes.length > 0 ? 'yes' : 'no', 'yes');
  add(`${n}: target health at week end`, w.hpEnd ?? '-', 0);
  add(`${n}: crimes listed`, w.crimeList.join('; ') || '-', '-', 'info');
  add(`${n}: 1.2.91 for the same order`, WALKING.ref, '-', 'info');
  const failed = rows.filter(r => !r.ok).length;
  return { schema: 'ada-hood-results/1', rows, passed: rows.length - failed, failed, cases, weekMs };
}
