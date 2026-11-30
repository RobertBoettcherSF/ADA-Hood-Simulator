// v0.7.1: what F9 keeps about orders and wages (proposed). An order_given
// action when an order goes in; per-order outcomes, the week's tallies and
// wages owed against paid in week_settled.
import { COUNT, Exports, GANG_FIELD, TABLE } from './core';
import { Draft, Line, ORDER_DEFS, Reply, buildingName, crewName, readCrews, readLastWeek } from './orders';
import { LAW_COUNT, P7, STATUSES, readCases, readCrimeList } from './law';
import { personName, readGangs } from './people';
import { readBooks, readTax } from './books';

/** Owed against paid and the rule used: full, half, or none (cash too low). */
export type WageRule = 'full' | 'half' | 'none';
export function wageRule(owed: number, paid: number): WageRule {
  return paid >= owed ? 'full' : paid === 0 ? 'none' : 'half';
}

export function orderGiven(core: Exports, d: Draft, r: Reply, gang: number) {
  const crew = readCrews(core, gang).find(c => c.slot === d.crew);
  const person = ORDER_DEFS[d.kind].target === 'person' && d.person >= 0;
  return {
    type: d.kind, ok: r.ok, crew: crew ? crewName(crew) : d.crew, men: d.manpower,
    targets: person
      ? [{ name: personName(core, d.person), index: d.person, ref_number: core.hs_get(TABLE.person, d.person, 0) }]
      // Buildings: the index is also the site's place in the building list.
      : d.buildings.map(b => ({ name: buildingName(core, b), index: b, ref_number: b })),
    minute: core.hs_count(COUNT.minute), week: core.hs_count(COUNT.week),
  };
}

export function weekOutcome(core: Exports, gang: number, failText: (l: Line) => string, place: (b: number) => string) {
  const people = core.hs_count(COUNT.people);
  let dead = 0, arrested = 0;
  for (let p = 0; p < people; p++) {
    const s = STATUSES[core.hs_get(TABLE.person, p, P7.status)];
    if (s === 'dead') dead++;
    else if (s === 'arrested' || s === 'onTrial' || s === 'jailed') arrested++;
  }
  return {
    // v0.7.2: an assault or kill target's health after the week's end.
    orders: readLastWeek(core, gang).map(o => ({ type: o.kind, state: o.state,
      reason: o.fail.kind === 'L_None' ? '' : failText(o.fail), finished: o.finished,
      ...((o.kind === 'assault' || o.kind === 'kill') && o.person >= 0
        ? { target: personName(core, o.person), target_health: core.hs_get(TABLE.person, o.person, P7.hp) } : {}) })),
    crimes: core.hs_count(LAW_COUNT.crimes),
    crime_list: readCrimeList(core, q => personName(core, q), place).map(c => c.text),
    dead, beaten_this_week: core.hs_count(LAW_COUNT.beatenWeek), arrested, cases: readCases(core).length,
    wages: readGangs(core).map(g => ({ gang: g.id, owed: g.wagesOwed, paid: g.wages, rule: wageRule(g.wagesOwed, g.wages),
      cash: core.hs_get(TABLE.gang, g.id, GANG_FIELD.cash) })),
    // v0.8.0: each gang's books for the week just closed, and the player's tax.
    books: readGangs(core).map(g => ({ gang: g.id, ...readBooks(core, g.id) })),
    tax: (({ due, evaded, pool, evading, accountant, audit }) => ({ due, held_back: evaded, pool, evading, accountant, audit }))(readTax(core, gang)),
  };
}
