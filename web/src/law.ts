// Item 7: the law and the street, read through hs_get (numbers shared with
// src/hood-host_abi.ads, proposed there): cases, the lawyers' errands, the
// effects ring, weapons, and the people the Lawyer panel lists.
import { COUNT, Exports, TABLE } from './core';
import { ROLES } from './tables';

export const LAW_COUNT = { cases: 114, effectSeq: 115, fbiZeal: 116, crimes: 117, beatenWeek: 118 } as const;

// Table_Crime (v0.7.1) and its kinds; beatenWeek is Count_Beaten_Week (v0.7.2), both proposed.
export const CRIME_TABLE = 19;
export const CRIME_FIELD = { kind: 4, building: 5, victim: 6, perp: 3, witnesses: 7, reported: 8, risk: 10 } as const;
export const CRIME_KINDS = ['bribe', 'extort', 'intimidate', 'kidnap', 'raid', 'ambush', 'assault', 'streetAssault', 'bomb', 'kill',
  'streetKill', 'smashUp', 'torch', 'shootout', 'illegalBusiness', 'taxEvasion', 'racketeering'];
/** A building's place among the live buildings (1.2.91's site numbering). */
export function siteRank(core: Exports, b: number): number {
  let n = 0;
  for (let k = 0; k < b; k++) if (core.hs_get(TABLE.building, k, 6) === 0) n++;
  return n;
}
export interface CrimeItem { kind: string; victim: string | null; site: string | null; key: string; text: string }
/** v0.7.2: each crime on file by kind and name; key uses 1.2.91 numbers (#person, site rank). */
export function readCrimeList(core: Exports, person: (p: number) => string, building: (b: number) => string): CrimeItem[] {
  const out: CrimeItem[] = [];
  for (let k = 1; k <= core.hs_count(LAW_COUNT.crimes); k++) {
    const f = (n: number) => core.hs_get(CRIME_TABLE, k, n);
    const kind = CRIME_KINDS[f(CRIME_FIELD.kind)] ?? '?', v = f(CRIME_FIELD.victim), b = f(CRIME_FIELD.building);
    const victim = v >= 0 ? person(v) : null, site = b >= 0 ? building(b) : null;
    const key = `${kind}${v >= 0 ? ` #${core.hs_get(TABLE.person, v, 0)}` : b >= 0 ? ` site ${siteRank(core, b)}` : ''}`;
    out.push({ kind, victim, site, key, text: `${kind}: ${victim ?? site ?? '-'}` });
  }
  return out;
}
export const LAW_TABLE = { case: 16, job: 17, effect: 18 } as const;
export const P7 = { weapon: 18, hp: 19, wanted: 60, bribedBy: 61, employedBy: 62, jailWeeks: 63, street: 64, retainer: 65,
  canBribe: 66, canEmploy: 67, suspicion: 68, warrant: 69, capturedBy: 70, status: 13, role: 1, gang: 2 } as const;
export const G7 = { arms: 50, lawyer: 56, lawyerFree: 57 } as const;
export const STATUSES = ['active', 'arrested', 'onTrial', 'jailed', 'kidnapped', 'beaten', 'dead'] as const;
export const CASE_STATUSES = ['awaiting', 'onTrial', 'dismissed', 'acquitted', 'convicted'] as const;
export const EFFECTS = ['shot', 'hit', 'death', 'fire', 'explosion', 'throw', 'blow'] as const;
export const MAX_EFFECTS = 256;

export interface Extra { status: string; weapon: number; hp: number; wanted: number; bribedBy: number; employedBy: number;
  jailWeeks: number; street: number; retainer: number; warrant: boolean; capturedBy: number }
export function readExtra(core: Exports, p: number): Extra {
  const f = (k: number) => core.hs_get(TABLE.person, p, k);
  return { status: STATUSES[f(P7.status)] ?? 'active', weapon: f(P7.weapon), hp: f(P7.hp), wanted: f(P7.wanted),
    bribedBy: f(P7.bribedBy), employedBy: f(P7.employedBy), jailWeeks: f(P7.jailWeeks), street: f(P7.street),
    retainer: f(P7.retainer), warrant: f(P7.warrant) === 1, capturedBy: f(P7.capturedBy) };
}

export interface Case { slot: number; id: number; defendant: number; gang: number; crime: number; weeks: number; status: string; judge: number; judgeBribed: boolean;
  strength: number; witnesses: number[] }
/** The court cases on the books (Table_Case, slots 1 .. 128). */
export function readCases(core: Exports): Case[] {
  const out: Case[] = [];
  for (let k = 1; k <= 128; k++) {
    const f = (n: number) => core.hs_get(LAW_TABLE.case, k, n);
    if (f(0) !== 1) continue;
    out.push({ slot: k, id: f(1), defendant: f(2), gang: f(3), crime: f(4), weeks: f(9), status: CASE_STATUSES[f(10)] ?? 'awaiting',
      judge: f(5), judgeBribed: f(11) === 1, strength: f(12), witnesses: Array.from({ length: f(7) }, (_, i) => f(21 + i)) });
  }
  return out;
}

export interface Job { slot: number; kind: number; person: number; targets: number[]; cursor: number; working: boolean }
/** The gang's lawyer's errands (Table_Job, slots 1 .. 16). */
export function readJobs(core: Exports, gang: number): Job[] {
  const out: Job[] = [];
  for (let k = 1; k <= 16; k++) {
    const f = (n: number) => core.hs_get(LAW_TABLE.job, k, n);
    if (f(0) !== 1 || f(1) !== gang) continue;
    out.push({ slot: k, kind: f(2), person: f(3), targets: Array.from({ length: f(4) }, (_, i) => f(11 + i)),
      cursor: f(5), working: f(6) === 1 });
  }
  return out;
}

/** The people the player's lawyer could go to (eligible this minute), and the gang's wanted men. */
export interface LawLists { bribe: number[]; employ: number[]; wanted: number[] }
export function readLawLists(core: Exports, gang: number): LawLists {
  const n = core.hs_count(COUNT.people), out: LawLists = { bribe: [], employ: [], wanted: [] };
  for (let p = 0; p < n; p++) {
    const f = (k: number) => core.hs_get(TABLE.person, p, k);
    if (f(P7.canBribe) === 1) out.bribe.push(p);
    if (f(P7.canEmploy) === 1) out.employ.push(p);
    if (f(P7.gang) === gang && (f(P7.wanted) > 0 || f(P7.warrant) === 1) && f(P7.status) !== 6) out.wanted.push(p);
  }
  return out;
}
export const roleOf = (core: Exports, p: number) => ROLES[core.hs_get(TABLE.person, p, P7.role)] ?? '';

export interface Effect { kind: string; minute: number; from: number; to: number; x: number; y: number; a: number }
/** Effects made since seq (at most the ring's size), oldest first. */
export function readEffects(core: Exports, since: number): { effects: Effect[]; seq: number } {
  const seq = core.hs_count(LAW_COUNT.effectSeq), from = Math.max(since, seq - MAX_EFFECTS), effects: Effect[] = [];
  for (let s = from; s < seq; s++) {
    const f = (k: number) => core.hs_get(LAW_TABLE.effect, s % MAX_EFFECTS, k);
    effects.push({ kind: EFFECTS[f(0)] ?? 'shot', minute: f(1), from: f(2), to: f(3), x: f(4) / 256, y: f(5) / 256, a: f(6) });
  }
  return { effects, seq };
}

/** Which body a city car wears: most are private, about one in nine a police car (proposed; stable per car). */
export function policeLivery(id: number, truck: boolean): 'civilian' | 'police' | 'paddy' {
  if (truck) return 'civilian';
  const n = id * 17 + 3;
  if (n % 9 !== 0) return 'civilian';
  return n % 45 === 0 ? 'paddy' : 'police';
}
