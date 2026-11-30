// v0.7.1 Auto order check: the smoke scenario, the step-5 order check and the
// results scenario in one run, written as one JSON (Debug button and
// tests/autocheck.mjs); v0.8.0 adds the business weeks.
import { Exports } from './core';
import { runSmoke, SmokeResult } from './smoke';
import { runOrderCheck, CheckResult } from './orderCheck';
import { runResults, ResultsResult } from './results';
import { runBusinessWeeks, BusinessWeeksResult } from './businessWeeks';

export interface AutoCheck { schema: string; passed: number; failed: number; smoke: SmokeResult; orderCheck: CheckResult; results: ResultsResult;
  businessWeeks: BusinessWeeksResult }

export function runAutoCheck(core: Exports, now: () => number = () => performance.now()): AutoCheck {
  const smoke = runSmoke(core, now);
  const orderCheck = runOrderCheck(core, now);
  const results = runResults(core, now);
  const businessWeeks = runBusinessWeeks(core, now);
  return { schema: 'ada-hood-autocheck/2', passed: smoke.passed + orderCheck.passed + results.passed + businessWeeks.passed,
    failed: smoke.failed + orderCheck.failed + results.failed + businessWeeks.failed, smoke, orderCheck, results, businessWeeks };
}
