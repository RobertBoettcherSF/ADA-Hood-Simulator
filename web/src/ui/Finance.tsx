// v0.8.0 (step 8a): the Finances panel (the journal's "Money" tab), laid out
// as the 1.2.91 Accountant tab and written fresh: last week's books, the
// takings of each business, the tax, the money held back and the launder
// pool, the tax-evasion switch and the Audit button.
import React from 'react';
import { COUNT, Exports, TABLE } from '../core';
import { Key } from '../i18n';
import { Reply, command } from '../orders';
import { TextContext, money } from '../orderText';
import { CMD8, P8, readBooks, readTakings, readTax } from '../books';

type T = (key: Key, vars?: Record<string, string | number>) => string;

export function FinancePanel({ t, x, core, gang, tick, onPerson, onChanged, onClose }: {
  t: T; x: TextContext; core: Exports; gang: number; tick: number; onPerson: (p: number) => void;
  onChanged: (r: Reply) => void; onClose: () => void;
}) {
  const week = core.hs_count(COUNT.week);
  // the books and the takings change once a week; the tax state and who can be audited after every step
  const books = React.useMemo(() => readBooks(core, gang), [core, gang, week]);
  const takings = React.useMemo(() => readTakings(core, gang), [core, gang, week]);
  const live = React.useMemo(() => {
    const n = core.hs_count(COUNT.people), auditable: number[] = [];
    for (let p = 0; p < n; p++) if (core.hs_get(TABLE.person, p, P8.canAudit) === 1) auditable.push(p);
    return { tax: readTax(core, gang), auditable };
  }, [core, gang, tick]);
  const m = (n: number) => money(x.lang, n);
  const who = (p: number) => <button className="link" key={p} onClick={() => onPerson(p)}>{x.person(p)}</button>;
  const { tax } = live;
  const income = books.legal + books.illegal + books.protection + books.other;
  const costs = books.wages + books.purchases + books.upkeep + books.tax;
  const row = (k: Key, n: number) => <li key={k}>{t(k)}: {m(n)}</li>;
  return (
    <aside className="drawer law-panel" aria-label={t('fin_title')}>
      <header><h2>{t('fin_title')}</h2><button className="close" onClick={onClose} aria-label={t('pc_close')}>×</button></header>
      <section>
        {books.week <= 0 ? <p className="sum">{t('fin_none')}</p> : <>
          <h3>{t('fin_week', { n: books.week })}</h3>
          <ul className="orders">
            {row('fin_opening', books.opening)}
            <li>{t('fin_income')}: {m(income)}</li>
            <ul className="orders">{row('fin_legal', books.legal)}{row('fin_illegal', books.illegal)}{row('fin_protection', books.protection)}{row('fin_other', books.other)}</ul>
            <li>{t('fin_costs')}: {m(costs)}</li>
            <ul className="orders">{row('fin_wages', books.wages)}{row('fin_purchases', books.purchases)}{row('fin_upkeep', books.upkeep)}{row('fin_tax', books.tax)}</ul>
            {row('fin_closing', books.closing)}
            {row('fin_taxable', books.taxable)}
          </ul>
        </>}
      </section>
      <section>
        <h3>{t('fin_takings')}</h3>
        <ul className="orders">
          {takings.length ? takings.map(k => <li key={k.building}>{t('fin_taking', { place: x.place(k.building), gross: m(k.gross),
            declared: m(k.declared), by: k.manager >= 0 ? t('fin_by', { name: x.person(k.manager) }) : '' })}</li>) : <li>{t('fin_no_takings')}</li>}
        </ul>
      </section>
      <section>
        <h3>{t('fin_tax_title')}</h3>
        {tax.accountant < 0 ? <p className="sum">{t('fin_no_accountant')}</p>
          : <p className="sum">{t('fin_accountant', { name: x.person(tax.accountant) })} · {tax.free ? t('law_free') : t('law_busy')}</p>}
        <p className="sum">{t('fin_tax_due', { due: m(tax.due) })}</p>
        <p className="sum">{t('fin_held', { held: m(tax.evaded) })}</p>
        <p className="sum">{t('fin_pool', { pool: m(tax.pool) })}</p>
        <div className="row"><button className="main" aria-pressed={tax.evading} title={t('fin_evade_toggle')}
          onClick={() => onChanged(command(core, CMD8.evadeTax, 0))}>{t(tax.evading ? 'fin_evade_on' : 'fin_evade_off')}</button></div>
      </section>
      <section>
        <h3>{t('fin_audit_title')}</h3>
        {tax.audit.target >= 0 && <p className="sum">{t('fin_audit_pending', { name: x.person(tax.audit.target) })}</p>}
        {tax.audit.state === 'result' && <p className="sum">{t('fin_audit_result', { name: x.person(tax.audit.person),
          brought: m(tax.audit.brought), declared: m(tax.audit.declared) })}</p>}
        {tax.audit.state === 'failed' && <p className="sum">{t('fin_audit_failed')}</p>}
        <ul className="men">
          {live.auditable.length ? live.auditable.map(p => (
            <li key={p} className="man">{who(p)}
              <span className="acts"><button className="mini wide" disabled={tax.accountant < 0}
                onClick={() => onChanged(command(core, CMD8.audit, p))}>{t('fin_audit')}</button></span></li>))
            : <li>{t('fin_audit_none')}</li>}
        </ul>
      </section>
    </aside>
  );
}
