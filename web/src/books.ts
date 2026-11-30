// v0.8.0 (step 8a): the weekly books, business takings, taxes and the
// accountant, read through hs_get (numbers shared with src/hood-host_abi.ads,
// all proposed there).
import { Exports, PREMISES_FIELD, TABLE } from './core';

export const BOOKS_TABLE = 20;
export const BOOKS_LAST = 20;
export const BOOK_LINES = ['week', 'opening', 'closing', 'legal', 'illegal', 'protection', 'other',
  'wages', 'purchases', 'upkeep', 'tax', 'taxable', 'risky', 'closedUpkeep', 'campaign'] as const;
export type BookLine = typeof BOOK_LINES[number];
export type Books = Record<BookLine, number>;

export const G8 = { accountant: 59, accountantFree: 60, evading: 61, pool: 62, taxDue: 63, taxEvaded: 64,
  auditTarget: 65, auditState: 66, auditPerson: 67, auditBrought: 68, auditDeclared: 69, uncovered: 70 } as const;
export const PR8 = { lastProfit: 11, lastGross: 12, suspicion: 13 } as const;
export const P8 = { takeWeek: 71, takeGross: 72, takeDeclared: 73, canAudit: 74 } as const;
export const CMD8 = { evadeTax: 16, audit: 17 } as const;
export const AUDIT_STATES = ['none', 'result', 'failed'] as const;

/** A gang's books: this week's, or last week's (closed at the week's end). */
export function readBooks(core: Exports, gang: number, last = true): Books {
  const base = last ? BOOKS_LAST : 0;
  const out = {} as Books;
  BOOK_LINES.forEach((k, i) => { out[k] = core.hs_get(BOOKS_TABLE, gang, base + i); });
  return out;
}

/** closing = opening + income − costs (the books add up). */
export function booksBalance(b: Books): boolean {
  return b.closing === b.opening + b.legal + b.illegal + b.protection + b.other - b.wages - b.purchases - b.upkeep - b.tax;
}

export interface Takings { building: number; manager: number; gross: number; declared: number }
/** Last week's takings of each business the gang owns (gross and what the manager turned in). */
export function readTakings(core: Exports, gang: number): Takings[] {
  const out: Takings[] = [];
  // every building index (the Ada city keeps replaced ones), as siteOf does
  for (let b = 0; b < 40000; b++) {
    if (core.hs_get(TABLE.premises, b, PREMISES_FIELD.ownerGang) !== gang) continue;
    const gross = core.hs_get(TABLE.premises, b, PR8.lastGross), declared = core.hs_get(TABLE.premises, b, PR8.lastProfit);
    if (gross === 0 && declared === 0) continue;
    out.push({ building: b, manager: core.hs_get(TABLE.premises, b, PREMISES_FIELD.manager), gross, declared });
  }
  return out;
}

export interface TaxState { accountant: number; free: boolean; evading: boolean; pool: number; due: number; evaded: number;
  audit: { state: typeof AUDIT_STATES[number]; target: number; person: number; brought: number; declared: number } }
export function readTax(core: Exports, gang: number): TaxState {
  const f = (k: number) => core.hs_get(TABLE.gang, gang, k);
  return { accountant: f(G8.accountant), free: f(G8.accountantFree) === 1, evading: f(G8.evading) === 1, pool: f(G8.pool),
    due: f(G8.taxDue), evaded: f(G8.taxEvaded),
    audit: { state: AUDIT_STATES[f(G8.auditState)] ?? 'none', target: f(G8.auditTarget), person: f(G8.auditPerson),
      brought: f(G8.auditBrought), declared: f(G8.auditDeclared) } };
}
