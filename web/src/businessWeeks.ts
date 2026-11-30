// v0.8.0 (step 8a) "business weeks": a fresh Standard game (seed 1932), no
// orders, six weeks. Each week, for every gang: the closed books (opening,
// closing, legal, illegal, protection, other, wages, purchases, upkeep, tax,
// taxable), the front's takings (gross/declared), the wage bill owed and
// paid with its rule, and the cash, exactly as the private 1.2.91 run of the
// same weeks with its weekly charity drift of squalor held back (that drift
// is step 8b: charityEffects.ts:119); against the unaltered run the legal
// takings and cash within ±20 % (equal in weeks 1-2, a dollar or two apart
// from week 3); the week's random draws within ±20 % (DESIGN 6.7).
import { COUNT, Exports, GANG_FIELD, TABLE } from './core';
import { CheckRow } from './orderCheck';
import { siteOf } from './smoke';
import { BOOK_LINES, booksBalance, readBooks, readTakings } from './books';

const GANG_FIELD_WAGES_OWED = 58;
const BOOK_KEYS = BOOK_LINES.slice(1, 12);
interface GangRef { books: number[]; site: number; takings: string; real: [number, number] }
const REF: { draws: number; gangs: GangRef[] }[] = [
  { draws: 254060, gangs: [
    { books: [6000, 5542, 378, 0, 0, 0, 836, 0, 0, 0, -458], site: 1583, takings: '378/378', real: [378, 5542] },
    { books: [6000, 5570, 381, 0, 0, 0, 811, 0, 0, 0, -430], site: 774, takings: '381/381', real: [381, 5570] },
    { books: [6000, 5633, 384, 0, 0, 0, 751, 0, 0, 0, -367], site: 2984, takings: '384/384', real: [384, 5633] },
    { books: [6000, 5414, 295, 0, 0, 0, 881, 0, 0, 0, -586], site: 3811, takings: '295/295', real: [295, 5414] }] },
  { draws: 229981, gangs: [
    { books: [5542, 5119, 413, 0, 0, 0, 836, 0, 0, 0, -423], site: 1583, takings: '413/413', real: [413, 5119] },
    { books: [5570, 5053, 294, 0, 0, 0, 811, 0, 0, 0, -517], site: 774, takings: '294/294', real: [294, 5053] },
    { books: [5633, 5282, 400, 0, 0, 0, 751, 0, 0, 0, -351], site: 2984, takings: '400/400', real: [400, 5282] },
    { books: [5414, 4937, 404, 0, 0, 0, 881, 0, 0, 0, -477], site: 3811, takings: '404/404', real: [404, 4937] }] },
  { draws: 228706, gangs: [
    { books: [5119, 4577, 294, 0, 0, 0, 836, 0, 0, 0, -542], site: 1583, takings: '294/294', real: [294, 4577] },
    { books: [5053, 4546, 304, 0, 0, 0, 811, 0, 0, 0, -507], site: 774, takings: '304/304', real: [305, 4547] },
    { books: [5282, 4877, 346, 0, 0, 0, 751, 0, 0, 0, -405], site: 2984, takings: '346/346', real: [347, 4878] },
    { books: [4937, 4395, 339, 0, 0, 0, 881, 0, 0, 0, -542], site: 3811, takings: '339/339', real: [340, 4396] }] },
  { draws: 229269, gangs: [
    { books: [4577, 4134, 393, 0, 0, 0, 836, 0, 0, 0, -443], site: 1583, takings: '393/393', real: [394, 4135] },
    { books: [4546, 4041, 306, 0, 0, 0, 811, 0, 0, 0, -505], site: 774, takings: '306/306', real: [307, 4043] },
    { books: [4877, 4529, 403, 0, 0, 0, 751, 0, 0, 0, -348], site: 2984, takings: '403/403', real: [404, 4531] },
    { books: [4395, 3915, 401, 0, 0, 0, 881, 0, 0, 0, -480], site: 3811, takings: '401/401', real: [402, 3917] }] },
  { draws: 229822, gangs: [
    { books: [4134, 3697, 399, 0, 0, 0, 836, 0, 0, 0, -437], site: 1583, takings: '399/399', real: [400, 3699] },
    { books: [4041, 3577, 347, 0, 0, 0, 811, 0, 0, 0, -464], site: 774, takings: '347/347', real: [348, 3580] },
    { books: [4529, 4082, 304, 0, 0, 0, 751, 0, 0, 0, -447], site: 2984, takings: '304/304', real: [305, 4085] },
    { books: [3915, 3331, 297, 0, 0, 0, 881, 0, 0, 0, -584], site: 3811, takings: '297/297', real: [298, 3334] }] },
  { draws: 229055, gangs: [
    { books: [3697, 3228, 367, 0, 0, 0, 836, 0, 0, 0, -469], site: 1583, takings: '367/367', real: [368, 3231] },
    { books: [3577, 3085, 319, 0, 0, 0, 811, 0, 0, 0, -492], site: 774, takings: '319/319', real: [320, 3089] },
    { books: [4082, 3676, 345, 0, 0, 0, 751, 0, 0, 0, -406], site: 2984, takings: '345/345', real: [346, 3680] },
    { books: [3331, 2871, 421, 0, 0, 0, 881, 0, 0, 0, -460], site: 3811, takings: '421/421', real: [422, 2875] }] },

];

export interface BusinessWeeksResult { schema: string; rows: CheckRow[]; passed: number; failed: number; weeks: unknown[]; weekMs: number[] }

export function runBusinessWeeks(core: Exports, now: () => number = () => performance.now()): BusinessWeeksResult {
  const rows: CheckRow[] = [];
  const weeks: unknown[] = [];
  const weekMs: number[] = [];
  const add = (label: string, got: string | number, want: string | number, mode: CheckRow['mode'] = 'exact') => {
    const g = String(got), w = String(want);
    const ok = mode === 'info' ? true : mode === '20%'
      ? Math.abs(Number(got) - Number(want)) <= 0.2 * Math.abs(Number(want)) : g === w;
    rows.push({ label, got: g, want: w, mode, ok });
  };
  core.hs_new_game(1932, 1932, 40, 32);
  REF.forEach((ref, i) => {
    const n = i + 1;
    core.hs_launch_week();
    const t0 = now();
    core.hs_finish_week();
    weekMs.push(Math.round(now() - t0));
    add(`business week ${n}: random draws`, core.hs_count(COUNT.drawsWeek), ref.draws, '20%');
    const gangs: unknown[] = [];
    ref.gangs.forEach((gr, k) => {
      const g = k + 1, b = readBooks(core, g);
      const front = readTakings(core, g).find(t => t.building === siteOf(core, gr.site));
      const owed = core.hs_get(TABLE.gang, g, GANG_FIELD_WAGES_OWED), paid = core.hs_get(TABLE.gang, g, GANG_FIELD.wages);
      const rule = paid === owed ? 'full' : paid === 0 ? 'none' : 'half';
      const cash = core.hs_get(TABLE.gang, g, GANG_FIELD.cash);
      add(`business week ${n}, gang ${g}: books (open, close, legal, illegal, protection, other, wages, purchases, upkeep, tax, taxable)`,
        BOOK_KEYS.map(key => b[key]).join(', '), gr.books.join(', '));
      add(`business week ${n}, gang ${g}: books add up`, booksBalance(b) ? 'yes' : 'no', 'yes');
      add(`business week ${n}, gang ${g}: takings at site ${gr.site} (gross/declared)`, front ? `${front.gross}/${front.declared}` : 'none', gr.takings);
      add(`business week ${n}, gang ${g}: wages owed/paid/rule`, `${owed}/${paid}/${rule}`, `${gr.books[6]}/${gr.books[6]}/full`);
      add(`business week ${n}, gang ${g}: tax`, b.tax, gr.books[9]);
      add(`business week ${n}, gang ${g}: cash`, cash, gr.books[1]);
      add(`business week ${n}, gang ${g}: legal takings, 1.2.91 with the charity drift (step 8b)`, b.legal, gr.real[0], '20%');
      add(`business week ${n}, gang ${g}: cash, 1.2.91 with the charity drift (step 8b)`, cash, gr.real[1], '20%');
      gangs.push({ gang: g, books: b, takings: front ?? null, owed, paid, rule, cash });
    });
    weeks.push({ week: n, draws: core.hs_count(COUNT.drawsWeek), gangs });
  });
  const failed = rows.filter(r => !r.ok).length;
  return { schema: 'ada-hood-business-weeks/1', rows, passed: rows.length - failed, failed, weeks, weekMs };
}
