// Item 7: the Lawyer panel (the journal's "Fights and the police" tab): the
// gang's lawyer and his errands (bribe officials, employ police), the
// people he could go to, the court cases, the gang's wanted men and the FBI.
import React from 'react';
import { Exports, GANG_FIELD, TABLE } from '../core';
import { Key } from '../i18n';
import { CMD, Reply, command } from '../orders';
import { TextContext, crimeName, money } from '../orderText';
import { G7, LAW_COUNT, readCases, readExtra, readJobs, readLawLists, roleOf } from '../law';

type T = (key: Key, vars?: Record<string, string | number>) => string;

export function LawPanel({ t, x, core, gang, tick, onPerson, onChanged, onClose }: {
  t: T; x: TextContext; core: Exports; gang: number; tick: number; onPerson: (p: number) => void;
  onChanged: (r: Reply) => void; onClose: () => void;
}) {
  // tick: read again after every step of the core.
  const data = React.useMemo(() => ({
    lawyer: core.hs_get(TABLE.gang, gang, G7.lawyer), free: core.hs_get(TABLE.gang, gang, G7.lawyerFree),
    jobs: readJobs(core, gang), lists: readLawLists(core, gang), cases: readCases(core).filter(c => c.gang === gang),
    zeal: core.hs_count(LAW_COUNT.fbiZeal), cash: core.hs_get(TABLE.gang, gang, GANG_FIELD.cash),
  }), [core, gang, tick]);
  const act = (cmd: number, a: number, b = 0) => onChanged(command(core, cmd, a, b));
  const who = (p: number) => <button className="link" key={p} onClick={() => onPerson(p)}>{x.person(p)}</button>;
  const person = (p: number, kind: 0 | 1) => (
    <li key={p} className="man">
      {who(p)} <small>· {t(`role_${roleOf(core, p)}` as Key)}</small>
      <span className="acts"><button className="mini wide" disabled={data.lawyer < 0} onClick={() => act(CMD.lawyerJob, kind, p)}>
        {t(kind === 0 ? 'law_bribe' : 'law_employ')}</button></span>
    </li>
  );
  return (
    <aside className="drawer law-panel" aria-label={t('law_title')}>
      <header><h2>{t('law_title')}</h2><button className="close" onClick={onClose} aria-label={t('pc_close')}>×</button></header>
      <section>
        {data.lawyer < 0 ? <p className="sum">{t('law_none')}</p> : <>
          <p className="sum">{t('law_lawyer', { name: x.person(data.lawyer) })} · {data.free ? t('law_free') : t('law_busy')} · {money(x.lang, data.cash)}</p>
          <h3>{t('law_jobs')}</h3>
          <ul className="orders">
            {data.jobs.length ? data.jobs.map(j => <li key={j.slot}>{t('law_job_line', { job: t(`law_job_${j.kind}` as Key),
              targets: j.targets.map(p => x.person(p)).join(', '), working: j.working ? t('law_working') : '' })}</li>) : <li>{t('law_no_jobs')}</li>}
          </ul>
          {data.jobs.length > 0 && <div className="row"><button className="main danger" onClick={() => act(CMD.cancelLawyer, 0)}>{t('law_cancel')}</button></div>}
        </>}
      </section>
      <section>
        <h3>{t('law_officials')}</h3>
        <ul className="men">{data.lists.bribe.length ? data.lists.bribe.map(p => person(p, 0)) : <li>{t('law_nobody')}</li>}</ul>
        <h3>{t('law_police')}</h3>
        <ul className="men">{data.lists.employ.length ? data.lists.employ.map(p => person(p, 1)) : <li>{t('law_nobody')}</li>}</ul>
      </section>
      <section>
        <h3>{t('law_cases')}</h3>
        <ul className="orders">
          {data.cases.length ? data.cases.map(c => <li key={c.slot}>{t('law_case', { who: x.person(c.defendant), crime: crimeName(c.crime),
            status: t(`cs_${c.status}` as Key), weeks: c.status === 'awaiting' ? t('law_weeks', { n: c.weeks }) : '' })}
            {c.judgeBribed ? t('law_judge_bribed') : ''}</li>) : <li>{t('law_no_cases')}</li>}
        </ul>
      </section>
      <section>
        <h3>{t('law_wanted')}</h3>
        <ul className="men">
          {data.lists.wanted.length ? data.lists.wanted.map(p => { const e = readExtra(core, p); return (
            <li key={p}>{who(p)} {t('law_wanted_line', { who: '', n: e.wanted, warrant: e.warrant ? t('law_warrant') : '' })}</li>); })
            : <li>{t('law_no_wanted')}</li>}
        </ul>
        <p className="sum">{data.zeal < 0 ? t('law_fbi_none') : t('law_fbi', { n: data.zeal })}</p>
      </section>
    </aside>
  );
}
