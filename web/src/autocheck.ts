// v0.7.1 Auto order check: the smoke scenario, the step-5 order check and the
// results scenario in one run, written as one JSON (Debug button and
// tests/autocheck.mjs).
import { Exports } from './core';
import { runSmoke, SmokeResult } from './smoke';
import { runOrderCheck, CheckResult } from './orderCheck';
import { runResults, ResultsResult } from './results';

export interface AutoCheck { schema: string; passed: number; failed: number; smoke: SmokeResult; orderCheck: CheckResult; results: ResultsResult }

export function runAutoCheck(core: Exports, now: () => number = () => performance.now()): AutoCheck {
  const smoke = runSmoke(core, now);
  const orderCheck = runOrderCheck(core, now);
  const results = runResults(core, now);
  return { schema: 'ada-hood-autocheck/1', passed: smoke.passed + orderCheck.passed + results.passed,
    failed: smoke.failed + orderCheck.failed + results.failed, smoke, orderCheck, results };
}
