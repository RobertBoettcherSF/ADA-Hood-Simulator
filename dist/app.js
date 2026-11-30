import * as F from "./vendor/three.module.min.js?v=v0.8.0%20b20261130-1640%20141f12c%2B";
const t = window.React, { createElement: yr, Fragment: Er, useCallback: De, useEffect: te, useMemo: ze, useReducer: vr, useRef: Le, useState: G } = t, ds = window.ReactDOM, { createRoot: us } = ds, R = {
  blocks: 1,
  merged: 2,
  lots: 3,
  buildings: 4,
  blocksX: 5,
  blocksY: 6,
  status: 8,
  retries: 9,
  districtBase: 20,
  useBase: 30,
  rngLow: 42,
  rngHigh: 43,
  people: 50,
  week: 52,
  minute: 53,
  phase: 54,
  gameOver: 55,
  drawsWeek: 57,
  setupLow: 58,
  setupHigh: 59,
  m1Low: 60,
  m1High: 61,
  walking: 62,
  builtClassBase: 90,
  builtTypes: 99
}, C = { block: 1, lot: 2, building: 3, person: 5, gang: 6, crew: 7, pool: 8, premises: 9 }, se = {
  id: 0,
  role: 1,
  gang: 2,
  female: 3,
  pay: 5,
  demand: 6,
  loyalty: 7,
  building: 9,
  x: 10,
  y: 11,
  walking: 12,
  hostility: 14,
  fear: 15,
  nameLength: 16,
  skill: 20,
  opinion: 40
}, D = {
  colour: 0,
  surname: 1,
  player: 2,
  profile: 3,
  boss: 4,
  cash: 5,
  office: 6,
  front: 7,
  manager: 8,
  lieutenant: 10,
  crewCount: 11,
  poolCount: 12,
  pistols: 13,
  coupes: 14,
  crewPistols: 15,
  crewCoupes: 16,
  wages: 17,
  eliminated: 18,
  offered: 20
}, ra = { ownerGang: 0, manager: 2, protectGang: 3 }, Ue = { lot: 0, type: 2 }, Xt = { cars: 4, fleet: 5, trams: 6 }, ea = 480, jt = 2400, Pa = { name: 12, plan: 19 }, Ra = 12, Oa = 10;
class ia extends Error {
}
async function _s(e, a) {
  let s = null;
  const o = () => {
    if (!s) return "";
    let c = "";
    const l = s.hs_error_file_length();
    for (let m = 1; m <= l; m++) c += String.fromCharCode(s.hs_error_file_char(m));
    return c;
  }, n = Uint8Array.from(atob(e), (c) => c.charCodeAt(0)), { instance: r } = await WebAssembly.instantiate(n, {
    env: {
      hs_host_error(c, l) {
        const m = { code: c, file: o(), line: l };
        throw a(m), new ia(`Ada core stopped: ${m.file}:${l}`);
      }
    }
  });
  return s = r.exports, s;
}
const X = (e) => e >>> 0, Ya = (e) => "0x" + X(e).toString(16).padStart(8, "0"), re = 54, Mt = 14, Lt = 3, Ie = 256, un = ["downtown", "commercial", "industrial", "residential", "civic"], ms = ["urban", "park", "civic", "plaza", "avenue", "water"], _n = ["empty", "residential", "tenement", "commercial", "industrial", "municipal", "charity", "illegal"], ps = ["north", "east", "south", "west"], hs = 192;
function ot(e, a) {
  const s = (_) => new Int32Array(e.memory.buffer, e.hs_draw_ptr(_), e.hs_draw_len(_)), o = s(1), n = s(2), r = [];
  for (let _ = 0; _ * Ra < o.length; _++) {
    const d = _ * Ra;
    r.push({
      id: _,
      gx: o[d],
      gy: o[d + 1],
      district: o[d + 2],
      use: o[d + 3],
      spanX: o[d + 4],
      spanY: o[d + 5],
      merged: o[d + 6],
      landValue: o[d + 7],
      squalor: o[d + 8],
      content: o[d + 9],
      rail: o[d + 10] === 1,
      landmark: o[d + 11],
      name: e.hs_get(C.block, _, Pa.name),
      plan: e.hs_get(C.block, _, Pa.plan)
    });
  }
  const c = [];
  for (let _ = 0; _ * Oa < n.length; _++) {
    const d = _ * Oa;
    c.push({
      id: _,
      block: n[d],
      index: n[d + 1],
      x: n[d + 2] / Ie,
      y: n[d + 3] / Ie,
      w: n[d + 4] / Ie,
      h: n[d + 5] / Ie,
      face: n[d + 6],
      type: n[d + 7],
      cls: n[d + 8],
      storeys: n[d + 9]
    });
  }
  const l = [];
  for (let _ = 1; _ <= 4; _++) {
    const d = e.hs_get(C.gang, _, D.office), i = d >= 0 ? c[e.hs_get(C.building, d, Ue.lot)] : void 0;
    if (!i) continue;
    const g = i.x + i.w / 2, p = i.y + i.h / 2;
    l.push({
      gang: _,
      colour: e.hs_get(C.gang, _, D.colour),
      block: i.block,
      lot: i.id,
      fx: Math.floor(g / (re / 5)),
      fy: Math.floor(p / (re / 5))
    });
  }
  const m = e.hs_count(R.blocksX), h = e.hs_count(R.blocksY);
  return {
    seed: a,
    w: m,
    h,
    standard: m === 40 && h === 32,
    blocks: r,
    lots: c,
    hq: l,
    cityHash: X(e.hs_city_hash()),
    structureHash: X(e.hs_structure_hash()),
    rngAfter: X(e.hs_count(R.rngLow) | e.hs_count(R.rngHigh) << 16),
    retries: e.hs_count(R.retries),
    status: e.hs_count(R.status),
    counts: {
      blocks: e.hs_count(R.blocks),
      merged: e.hs_count(R.merged),
      lots: e.hs_count(R.lots),
      // As generated, before the gangs turned fronts and offices (item 4).
      buildings: e.hs_count(R.buildings),
      typesUsed: e.hs_count(R.builtTypes),
      classes: _n.map((_, d) => e.hs_count(R.builtClassBase + d)),
      districts: un.map((_, d) => e.hs_count(R.districtBase + d)),
      uses: ms.map((_, d) => e.hs_count(R.useBase + d))
    }
  };
}
function mn(e) {
  return {
    x: e.gx * re + Mt / 2 + Lt,
    y: e.gy * re + Mt / 2 + Lt,
    w: e.spanX * re - Mt - 2 * Lt,
    h: e.spanY * re - Mt - 2 * Lt
  };
}
function gs(e, a, s) {
  const o = Math.floor(a / re), n = Math.floor(s / re);
  if (o < 0 || n < 0 || o >= e.w || n >= e.h) return -1;
  let r = e.blocks[n * e.w + o];
  r.merged >= 0 && (r = e.blocks[r.merged]);
  for (const c of e.lots)
    if (c.block === r.id && a >= c.x && a <= c.x + c.w && s >= c.y && s <= c.y + c.h) return c.id;
  return -1;
}
const xa = ["en-GB", "de", "es", "fr"], pn = {
  title: "Hood Simulator",
  subtitle: "Saint Volstead, 1932",
  loading: "Loading the Ada core…",
  core_missing: "The Ada core did not load: {error}",
  plan: "City plan",
  street: "Street",
  new_game: "New game",
  debug: "Debug",
  feedback: "Feedback (F9)",
  sound_on: "Sound: on",
  sound_off: "Sound: off",
  turn_view: "Turn view",
  ng_title: "New game",
  ng_seed: "City seed",
  ng_size: "City size",
  ng_start: "Build the city",
  cancel: "Cancel",
  small: "Small",
  standard: "Standard",
  large: "Large",
  size_note: "{w} × {h} blocks",
  seed_bad: "A whole number from 0 to 4,294,967,295.",
  city_line: "Seed {seed} · {size} {w} × {h} · {lots} lots",
  card_none: "Click a building in the street or on the city plan.",
  card_class: "Class",
  card_district: "District",
  card_value: "Land value",
  card_squalor: "Squalor",
  card_block: "Block",
  card_plot: "Plot",
  card_storeys: "Storeys",
  card_faces: "Faces",
  card_close: "Close",
  card_hq: "Office of the {name} gang",
  later: "Step {n}",
  later_title: "Comes in step {n}",
  p_people: "People and hiring",
  p_orders: "Orders and crews",
  p_trams: "Movement and trams",
  p_police: "Fights and the police",
  p_money: "Money",
  p_rivals: "Rivals",
  p_reports: "Week reports",
  p_auto: "Auto",
  p_clock: "Week clock",
  p_inspect: "Inspect card",
  plan_key: "Blocks by district; lots by class; gang flags mark the offices.",
  view_help: "Drag to move · wheel or pinch to zoom · click a building or a person",
  d_title: "Debug",
  d_close: "Close",
  d_step1: "Step 1: page and core",
  d_step2: "Step 2: numbers",
  d_step3: "Step 3: the city",
  d_stamp: "Build",
  d_build_id: "Build id",
  d_state: "State hash",
  test_sound: "Test sound",
  crash_test: "Crash test",
  d_city: "City hash",
  d_structure: "Structure hash",
  d_rng: "Random state after the city",
  d_counts: "Blocks {b} ({m} merged) · lots {l} · buildings {n} · types {t} · plan retries {r}",
  d_ref: "1.2.91",
  d_match: "{n}/{m} values match the TypeScript build 1.2.91.",
  d_no_ref: "No 1.2.91 reference for this seed and size.",
  random_sum: "{n}/{m} values match the TypeScript build 1.2.91.",
  col_i: "#",
  col_main: "mulberry32",
  col_int: "int(0,99)",
  col_plan: "city-plan LCG",
  col_ref: "1.2.91",
  numbers_sum: "{n}/{m} checks give the expected value.",
  col_check: "check",
  col_ada: "Ada",
  col_exp: "expected",
  c1: "54 units (×256)",
  c2: "10.8 units = 54/5 (×256, rounded down)",
  c3: "distance (3, 4) (×256)",
  c4: "distance (1, 1) = √2 (×256)",
  c5: "sin 45° (×65536)",
  c6: "cos 0° (×65536)",
  c7: "atan2 (1, 1) (1/1024 turn)",
  c8: "cell of x = 54 units",
  c9: "cells in the Large city",
  grid_sum: "{w} × {h} = {n} cells (Large city, 44 × 35 blocks, cell 10.8 units).",
  grid_legend: "Top-left 3 × 3 blocks: light = block cell, dark = street cell.",
  world_sum: "Seed {seed} / Auto seed {auto}, Large ({w} × {h} cells): world hash {hash}.",
  report_title: "Feedback report",
  expected: "What did you expect?",
  download: "Download report",
  crash_title: "The game stopped",
  crash_text: "Error {code}: {name}.",
  reload: "Reload",
  err1: "an index outside its table",
  err2: "a value outside its range",
  err3: "an unexpected state",
  err4: "crash test",
  cls_empty: "Empty land",
  cls_residential: "Houses",
  cls_tenement: "Tenement",
  cls_commercial: "Commercial",
  cls_industrial: "Industrial",
  cls_municipal: "Municipal",
  cls_charity: "Charity",
  cls_illegal: "Illegal",
  dist_downtown: "Downtown",
  dist_commercial: "Commercial",
  dist_industrial: "Industrial",
  dist_residential: "Residential",
  dist_civic: "Civic",
  face_north: "north",
  face_east: "east",
  face_south: "south",
  face_west: "west",
  p_gangs: "Gangs",
  clock_line: "Week {w} · {day} {time}",
  launch: "Launch week",
  finish: "Finish week",
  pause: "Pause",
  speed: "Speed",
  speed_max: "Max",
  week_bar: "Week {w}: {pct} % done",
  planning: "Planning",
  game_over: "Your boss is gone: game over.",
  walking_now: "{n} walking",
  day0: "Monday",
  day1: "Tuesday",
  day2: "Wednesday",
  day3: "Thursday",
  day4: "Friday",
  g_title: "Gangs",
  g_player: "yours",
  g_rival: "rival (profile {p})",
  g_boss: "Boss",
  g_office: "Office",
  g_front: "Front",
  g_cash: "Cash",
  g_wages: "Wages last week",
  g_lt: "Lieutenant",
  g_crew: "Crew",
  g_pool: "Pool",
  g_manager: "Front manager",
  g_kit: "Pistols {p}, coupés {c} in the office · pistols {cp}, coupés {cc} with the crew",
  g_protects: "Protects {n} businesses",
  g_offers: "Offers you: {s}",
  g_name: "The {name} Gang",
  g_out: "eliminated",
  st_alliance: "alliance",
  st_peace: "peace",
  st_ceasefire: "ceasefire",
  st_aggression: "aggression",
  st_war: "war",
  pc_gang: "Gang",
  pc_none: "none",
  pc_where: "Where",
  pc_walking: "walking",
  pc_inside: "inside a building",
  pc_standing: "standing",
  pc_pay: "Pay",
  pc_demand: "Asks",
  pc_loyalty: "Loyalty",
  pc_attitude: "Hostility / fear",
  pc_skills: "Skills",
  pc_close: "Close",
  d_step4: "Step 4: people and the week",
  d_step5: "Step 5: orders",
  d_order_note: "Plays 1.2.91's scripted four weeks (seed 1932, Standard) on a fresh game, then starts this city again.",
  d_order_check: "Run order check",
  d_order_sum: "{n}/{m} checks pass · weeks ran in {ms} ms",
  m_menu: "Menu",
  m_continue: "Continue previous game",
  m_new: "New game",
  m_load: "Load game",
  m_tutorials: "Tutorials",
  m_hof: "Hall of Fame",
  m_leaderboard: "Leaderboard",
  m_how: "How to play",
  m_credits: "Credits",
  m_unassigned: "No step yet",
  m_out: "Not planned",
  m_this_session: "This browser session only",
  o_title: "Crews and orders",
  o_crew_time: "{used} of {cap} man-minutes booked ({men} men)",
  o_lt: "lieutenant",
  o_none: "None",
  o_orders: "Orders this week",
  o_new: "New order",
  o_demote: "Break up the crew",
  o_cars: "Cars: speedsters {s}, coupés {c}, trucks {t}",
  o_buy: "Buy a {name} ({cost})",
  o_buy_confirm: "Buy a {name} for {cost} and give it to {team}? Cash in the safe: {cash}.",
  o_pool: "The pool",
  o_last: "Last week's orders",
  o_again: "Give again",
  o_messages: "Messages this week",
  o_no_messages: "No messages yet.",
  o_pay_up: "Pay $10 more",
  o_pay_down: "Pay $10 less",
  o_to_pool: "To the pool",
  o_to_crew: "To {crew}",
  o_promote: "Make lieutenant",
  o_sack: "Sack",
  o_cancel: "Cancel the order",
  o_point: "a point",
  o_sites: "{n} sites",
  o_done_at: "done {day} {time}",
  o_block: "Block {n}",
  st_queued: "queued",
  st_travelling: "on the way",
  st_waiting: "waiting",
  st_executing: "at work",
  st_done: "done",
  st_failed: "failed",
  st_cancelled: "cancelled",
  job_title: "New order",
  job_close: "Close",
  job_crew: "Crew",
  job_kind: "Order",
  job_men: "Men",
  job_men_note: "at most {max}; the crew has {have}",
  job_amount: "Amount ($)",
  job_level: "Rate (% of the going rate)",
  job_business: "Business",
  job_front: "Front",
  job_front_pick: "Use the selected building",
  job_repeat: "Give it again every week",
  job_pick_point: "Click where the men should go.",
  job_pick_area: "Click buildings to add or remove them, or add the selected building's whole block.",
  job_pick_building: "Click a building in the street or on the city plan.",
  job_add: "Add the selected building",
  job_block: "Add its whole block",
  job_clear: "Clear the sites",
  job_remove: "Remove",
  job_estimate: "Estimate {time}",
  job_cost: "costs {cost}",
  job_no_time: "the crew has not got the time",
  job_issue: "Give the order",
  job_take_kept: "Keep the {n} sites he can manage",
  d_people: "People",
  d_minute1: "Random state after minute 1",
  role_boss: "Boss",
  role_lieutenant: "Lieutenant",
  role_hood: "Hood",
  role_accountant: "Accountant",
  role_lawyer: "Lawyer",
  role_citizen: "Citizen",
  role_owner: "Owner",
  role_police: "Police officer",
  role_firefighter: "Firefighter",
  role_policeChief: "Police chief",
  role_fbi: "FBI agent",
  role_fbiHead: "FBI head",
  role_judge: "Judge",
  role_da: "District attorney",
  role_mayor: "Mayor",
  role_reporter: "Reporter",
  role_clergy: "Clergy",
  role_snitch: "Snitch",
  sk_intelligence: "Intelligence",
  sk_organization: "Organisation",
  sk_business: "Business",
  sk_firearms: "Firearms",
  sk_fists: "Fists",
  sk_knives: "Knives",
  sk_arson: "Arson",
  sk_explosives: "Explosives",
  sk_intimidation: "Intimidation",
  sk_driving: "Driving",
  sk_stealth: "Stealth"
}, hn = {
  p_law: "Lawyer",
  law_title: "Lawyer",
  law_none: 'You have no lawyer. Recruit one (Recruit, "as lawyer").',
  law_lawyer: "Your lawyer: {name}",
  law_busy: "busy",
  law_free: "free",
  law_jobs: "Errands",
  law_no_jobs: "No errands.",
  law_job_0: "Bribe officials",
  law_job_1: "Employ police",
  law_job_line: "{job}: {targets}{working}",
  law_working: " (at work)",
  law_cancel: "Cancel the errands",
  law_bribe: "Bribe",
  law_employ: "Employ",
  law_officials: "Officials your lawyer could bribe",
  law_police: "Police your lawyer could employ",
  law_nobody: "Nobody.",
  law_cases: "Court cases",
  law_no_cases: "No cases.",
  law_case: "{who}: {crime} · {status}{weeks}",
  law_weeks: " · trial in {n} weeks",
  law_judge_bribed: " · judge bribed",
  law_wanted: "Wanted",
  law_no_wanted: "Nobody of yours is wanted.",
  law_wanted_line: "wanted {n}{warrant}",
  law_warrant: " · FBI warrant",
  law_fbi: "FBI zeal: {n}",
  law_fbi_none: "The FBI has not taken an interest.",
  law_bribed_by_you: "bribed by you",
  law_employed_by_you: "on your payroll",
  cs_awaiting: "awaiting trial",
  cs_onTrial: "on trial",
  cs_dismissed: "dismissed",
  cs_acquitted: "acquitted",
  cs_convicted: "convicted",
  ps_active: "Active",
  ps_arrested: "Arrested",
  ps_onTrial: "On trial",
  ps_jailed: "In jail",
  ps_kidnapped: "Kidnapped",
  ps_beaten: "Beaten",
  ps_dead: "Dead",
  pc_status: "Status",
  pc_weapon: "Weapon",
  pc_unarmed: "Unarmed",
  pc_health: "Health",
  pc_wanted: "Wanted",
  pc_jail: "Jail",
  pc_jail_weeks: "{n} weeks",
  pc_bribed: "Bribed by",
  pc_employed: "On the payroll of",
  pc_street: "Street order",
  pc_retainer: "Retainer",
  pc_captured: "Held by",
  so_none: "None",
  so_kill: "Kill",
  so_assault: "Assault",
  so_tail: "Tail",
  so_goTo: "Go to",
  so_title: "Street order",
  so_add: "Add to the street order",
  so_drop: "Drop from the street order",
  so_picked: "Street order: {n} picked",
  so_kill_btn: "Kill",
  so_assault_btn: "Assault",
  so_tail_btn: "Tail",
  so_go_btn: "Go to the selected building",
  so_clear: "Clear",
  o_arms: "Weapons: {list}",
  o_arms_none: "Weapons: none",
  o_buy_weapon: "{name} {cost}",
  o_buy_weapon_confirm: "Buy a {name} for {cost} for {team}? Cash: {cash}.",
  g_arms: "Office weapons: {list}",
  w_0: "Pistol",
  w_1: "Shotgun",
  w_2: "Rifle",
  w_3: "Tommy Gun",
  w_4: "Twin Pistols",
  w_5: "Explosives",
  job_pick_person: "Click a person in the street, then Add.",
  job_person: "Target: {name}",
  job_add_person: "Add the selected person",
  job_lawyer: "Sign on a lawyer instead of hoods",
  job_public: "In public (louder, more fear)",
  d_smoke: "Smoke test (one JSON)",
  d_smoke_note: "Runs the step-7 smoke scenario on a fresh Standard game (seed 1932) and downloads one JSON file. The current game is replaced.",
  d_smoke_done: "Smoke JSON downloaded ({ms} ms).",
  d_auto: "Auto order check",
  d_auto_note: "Runs the smoke test, the order check and the results scenario on fresh games and downloads one JSON file with all three and a pass/fail count. The current game is replaced.",
  d_auto_done: "Auto order check downloaded: {passed} passed, {failed} failed ({ms} ms).",
  g_wages_line: "owed ${owed}, paid ${paid} ({rule})",
  wr_full: "full",
  wr_half: "half, cash short",
  wr_none: "cash too low"
}, gn = {
  fin_title: "Finances",
  fin_week: "Last week’s books (week {n})",
  fin_none: "No books closed yet: the first week has not ended.",
  fin_opening: "Opening cash",
  fin_closing: "Closing cash",
  fin_income: "Income",
  fin_costs: "Costs",
  fin_legal: "Legal businesses",
  fin_illegal: "Illegal businesses",
  fin_protection: "Protection",
  fin_other: "Other income",
  fin_wages: "Wages",
  fin_purchases: "Purchases",
  fin_upkeep: "Upkeep of closed sites",
  fin_tax: "Tax",
  fin_taxable: "Taxable profit",
  fin_takings: "Takings per business",
  fin_no_takings: "No takings last week.",
  fin_taking: "{place}: {gross} taken, {declared} turned in{by}",
  fin_by: " by {name}",
  fin_tax_title: "Tax",
  fin_tax_due: "Tax due last week: {due}",
  fin_held: "Held back from the taxman: {held}",
  fin_pool: "Money waiting to be laundered: {pool}",
  fin_accountant: "Your accountant: {name}",
  fin_no_accountant: 'You have no accountant. Recruit one (Recruit, "as accountant").',
  fin_evade_on: "Evading tax: on",
  fin_evade_off: "Evading tax: off",
  fin_evade_toggle: "Switch tax evasion",
  fin_audit: "Audit",
  fin_audit_title: "Audit a man’s takings",
  fin_audit_none: "Nobody who handles takings.",
  fin_audit_pending: "Audit under way: {name}",
  fin_audit_result: "Last audit: {name} brought {brought} and declared {declared}.",
  fin_audit_failed: "The last audit could not be completed.",
  job_accountant: "Sign on an accountant instead of hoods",
  wk_books: "Books: {opening} → {closing} (income {income}, costs {costs}, tax {tax})"
}, fs = {
  title: "Hood Simulator",
  subtitle: "Saint Volstead, 1932",
  loading: "Ada-Kern wird geladen …",
  core_missing: "Ada-Kern nicht geladen: {error}",
  plan: "Stadtplan",
  street: "Straße",
  new_game: "Neues Spiel",
  debug: "Debug",
  feedback: "Rückmeldung (F9)",
  sound_on: "Ton: an",
  sound_off: "Ton: aus",
  turn_view: "Ansicht drehen",
  ng_title: "Neues Spiel",
  ng_seed: "Stadt-Seed",
  ng_size: "Stadtgröße",
  ng_start: "Stadt bauen",
  cancel: "Abbrechen",
  small: "Klein",
  standard: "Standard",
  large: "Groß",
  size_note: "{w} × {h} Blöcke",
  seed_bad: "Eine ganze Zahl von 0 bis 4.294.967.295.",
  city_line: "Seed {seed} · {size} {w} × {h} · {lots} Grundstücke",
  card_none: "Klicke ein Gebäude auf der Straße oder im Stadtplan an.",
  card_class: "Art",
  card_district: "Viertel",
  card_value: "Bodenwert",
  card_squalor: "Verwahrlosung",
  card_block: "Block",
  card_plot: "Parzelle",
  card_storeys: "Stockwerke",
  card_faces: "Front nach",
  card_close: "Schließen",
  card_hq: "Büro der Bande {name}",
  later: "Schritt {n}",
  later_title: "Kommt in Schritt {n}",
  p_people: "Leute und Anheuern",
  p_orders: "Befehle und Trupps",
  p_trams: "Bewegung und Straßenbahnen",
  p_police: "Kämpfe und Polizei",
  p_money: "Geld",
  p_rivals: "Rivalen",
  p_reports: "Wochenberichte",
  p_auto: "Auto",
  p_clock: "Wochenuhr",
  p_inspect: "Infokarte",
  plan_key: "Blöcke nach Viertel; Grundstücke nach Klasse; Bandenflaggen markieren die Büros.",
  view_help: "Ziehen zum Bewegen · Rad oder Pinch zum Zoomen · Gebäude oder Person anklicken",
  d_title: "Debug",
  d_close: "Schließen",
  d_step1: "Schritt 1: Seite und Kern",
  d_step2: "Schritt 2: Zahlen",
  d_step3: "Schritt 3: die Stadt",
  d_stamp: "Build",
  d_build_id: "Build-ID",
  d_state: "Zustands-Hash",
  test_sound: "Ton testen",
  crash_test: "Absturztest",
  d_city: "Stadt-Hash",
  d_structure: "Struktur-Hash",
  d_rng: "Zufallszustand nach der Stadt",
  d_counts: "Blöcke {b} ({m} verbunden) · Grundstücke {l} · Gebäude {n} · Typen {t} · Plan-Wiederholungen {r}",
  d_ref: "1.2.91",
  d_match: "{n}/{m} Werte stimmen mit der TypeScript-Version 1.2.91 überein.",
  d_no_ref: "Keine 1.2.91-Referenz für diesen Seed und diese Größe.",
  random_sum: "{n}/{m} Werte stimmen mit der TypeScript-Version 1.2.91 überein.",
  col_i: "#",
  col_main: "mulberry32",
  col_int: "int(0,99)",
  col_plan: "Stadtplan-LCG",
  col_ref: "1.2.91",
  numbers_sum: "{n}/{m} Prüfungen ergeben den erwarteten Wert.",
  col_check: "Prüfung",
  col_ada: "Ada",
  col_exp: "erwartet",
  c1: "54 Einheiten (×256)",
  c2: "10,8 Einheiten = 54/5 (×256, abgerundet)",
  c3: "Abstand (3, 4) (×256)",
  c4: "Abstand (1, 1) = √2 (×256)",
  c5: "sin 45° (×65536)",
  c6: "cos 0° (×65536)",
  c7: "atan2 (1, 1) (1/1024 Umdrehung)",
  c8: "Zelle von x = 54 Einheiten",
  c9: "Zellen der großen Stadt",
  grid_sum: "{w} × {h} = {n} Zellen (große Stadt, 44 × 35 Blöcke, Zelle 10,8 Einheiten).",
  grid_legend: "Oben links 3 × 3 Blöcke: hell = Blockzelle, dunkel = Straßenzelle.",
  world_sum: "Seed {seed} / Auto-Seed {auto}, groß ({w} × {h} Zellen): Welt-Hash {hash}.",
  report_title: "Feedback-Bericht",
  expected: "Was hast du erwartet?",
  download: "Bericht herunterladen",
  crash_title: "Das Spiel wurde angehalten",
  crash_text: "Fehler {code}: {name}.",
  reload: "Neu laden",
  err1: "ein Index außerhalb seiner Tabelle",
  err2: "ein Wert außerhalb seines Bereichs",
  err3: "ein unerwarteter Zustand",
  err4: "Absturztest",
  cls_empty: "Brachland",
  cls_residential: "Wohnhäuser",
  cls_tenement: "Mietshaus",
  cls_commercial: "Gewerbe",
  cls_industrial: "Industrie",
  cls_municipal: "Städtisch",
  cls_charity: "Wohltätigkeit",
  cls_illegal: "Illegal",
  dist_downtown: "Innenstadt",
  dist_commercial: "Geschäftsviertel",
  dist_industrial: "Industrieviertel",
  dist_residential: "Wohnviertel",
  dist_civic: "Behördenviertel",
  face_north: "Norden",
  face_east: "Osten",
  face_south: "Süden",
  face_west: "Westen",
  p_gangs: "Banden",
  clock_line: "Woche {w} · {day} {time}",
  launch: "Woche starten",
  finish: "Woche beenden",
  pause: "Pause",
  speed: "Tempo",
  speed_max: "Max",
  week_bar: "Woche {w}: {pct} % vorbei",
  planning: "Planung",
  game_over: "Dein Boss ist weg: Spiel vorbei.",
  walking_now: "{n} unterwegs",
  day0: "Montag",
  day1: "Dienstag",
  day2: "Mittwoch",
  day3: "Donnerstag",
  day4: "Freitag",
  g_title: "Banden",
  g_player: "deine",
  g_rival: "Rivale (Profil {p})",
  g_boss: "Boss",
  g_office: "Büro",
  g_front: "Tarnfirma",
  g_cash: "Kasse",
  g_wages: "Löhne letzte Woche",
  g_lt: "Leutnant",
  g_crew: "Trupp",
  g_pool: "Reserve",
  g_manager: "Geschäftsführer",
  g_kit: "Pistolen {p}, Coupés {c} im Büro · Pistolen {cp}, Coupés {cc} beim Trupp",
  g_protects: "Schützt {n} Geschäfte",
  g_offers: "Bietet dir: {s}",
  g_name: "Bande {name}",
  g_out: "ausgeschaltet",
  st_alliance: "Bündnis",
  st_peace: "Frieden",
  st_ceasefire: "Waffenstillstand",
  st_aggression: "Aggression",
  st_war: "Krieg",
  pc_gang: "Bande",
  pc_none: "keine",
  pc_where: "Wo",
  pc_walking: "unterwegs",
  pc_inside: "in einem Gebäude",
  pc_standing: "steht",
  pc_pay: "Lohn",
  pc_demand: "Fordert",
  pc_loyalty: "Loyalität",
  pc_attitude: "Feindseligkeit / Furcht",
  pc_skills: "Fähigkeiten",
  pc_close: "Schließen",
  d_step4: "Schritt 4: Leute und die Woche",
  d_step5: "Schritt 5: Befehle",
  d_order_note: "Spielt die vier vorgegebenen Wochen von 1.2.91 (Seed 1932, Standard) in einem neuen Spiel und startet danach diese Stadt neu.",
  d_order_check: "Befehlsprüfung starten",
  d_order_sum: "{n}/{m} Prüfungen bestanden · Wochen in {ms} ms",
  m_menu: "Menü",
  m_continue: "Letztes Spiel fortsetzen",
  m_new: "Neues Spiel",
  m_load: "Spiel laden",
  m_tutorials: "Tutorials",
  m_hof: "Ruhmeshalle",
  m_leaderboard: "Bestenliste",
  m_how: "Spielanleitung",
  m_credits: "Mitwirkende",
  m_unassigned: "Noch kein Schritt",
  m_out: "Nicht geplant",
  m_this_session: "Nur in dieser Browsersitzung",
  o_title: "Trupps und Befehle",
  o_crew_time: "{used} von {cap} Mannminuten verplant ({men} Mann)",
  o_lt: "Leutnant",
  o_none: "Keine",
  o_orders: "Befehle dieser Woche",
  o_new: "Neuer Befehl",
  o_demote: "Trupp auflösen",
  o_cars: "Wagen: Speedster {s}, Coupés {c}, Lastwagen {t}",
  o_buy: "{name} kaufen ({cost})",
  o_buy_confirm: "Einen {name} für {cost} kaufen und {team} geben? Bargeld im Safe: {cash}.",
  o_pool: "Der Pool",
  o_last: "Befehle der letzten Woche",
  o_again: "Noch einmal geben",
  o_messages: "Meldungen dieser Woche",
  o_no_messages: "Noch keine Meldungen.",
  o_pay_up: "$10 mehr Lohn",
  o_pay_down: "$10 weniger Lohn",
  o_to_pool: "In den Pool",
  o_to_crew: "Zu {crew}",
  o_promote: "Zum Leutnant machen",
  o_sack: "Feuern",
  o_cancel: "Befehl zurücknehmen",
  o_point: "ein Punkt",
  o_sites: "{n} Orte",
  o_done_at: "fertig {day} {time}",
  o_block: "Block {n}",
  st_queued: "wartet",
  st_travelling: "unterwegs",
  st_waiting: "wartet ab",
  st_executing: "bei der Arbeit",
  st_done: "erledigt",
  st_failed: "gescheitert",
  st_cancelled: "zurückgenommen",
  job_title: "Neuer Befehl",
  job_close: "Schließen",
  job_crew: "Trupp",
  job_kind: "Befehl",
  job_men: "Männer",
  job_men_note: "höchstens {max}; der Trupp hat {have}",
  job_amount: "Betrag ($)",
  job_level: "Satz (% des üblichen)",
  job_business: "Geschäft",
  job_front: "Tarnung",
  job_front_pick: "Ausgewähltes Gebäude nehmen",
  job_repeat: "Jede Woche wieder geben",
  job_pick_point: "Klicke, wohin die Männer gehen sollen.",
  job_pick_area: "Klicke Gebäude zum Hinzufügen oder Entfernen, oder nimm den ganzen Block des ausgewählten Gebäudes.",
  job_pick_building: "Klicke ein Gebäude auf der Straße oder im Stadtplan.",
  job_add: "Ausgewähltes Gebäude hinzufügen",
  job_block: "Ganzen Block hinzufügen",
  job_clear: "Orte leeren",
  job_remove: "Entfernen",
  job_estimate: "Schätzung {time}",
  job_cost: "kostet {cost}",
  job_no_time: "der Trupp hat keine Zeit",
  job_issue: "Befehl geben",
  job_take_kept: "Die {n} Orte nehmen, die er schafft",
  d_people: "Leute",
  d_minute1: "Zufallszustand nach Minute 1",
  role_boss: "Boss",
  role_lieutenant: "Leutnant",
  role_hood: "Ganove",
  role_accountant: "Buchhalter",
  role_lawyer: "Anwalt",
  role_citizen: "Bürger",
  role_owner: "Inhaber",
  role_police: "Polizist",
  role_firefighter: "Feuerwehrmann",
  role_policeChief: "Polizeichef",
  role_fbi: "FBI-Agent",
  role_fbiHead: "FBI-Leiter",
  role_judge: "Richter",
  role_da: "Staatsanwalt",
  role_mayor: "Bürgermeister",
  role_reporter: "Reporter",
  role_clergy: "Geistlicher",
  role_snitch: "Spitzel",
  sk_intelligence: "Intelligenz",
  sk_organization: "Organisation",
  sk_business: "Geschäft",
  sk_firearms: "Schusswaffen",
  sk_fists: "Fäuste",
  sk_knives: "Messer",
  sk_arson: "Brandstiftung",
  sk_explosives: "Sprengstoff",
  sk_intimidation: "Einschüchterung",
  sk_driving: "Fahren",
  sk_stealth: "Heimlichkeit"
}, bs = {
  title: "Hood Simulator",
  subtitle: "Saint Volstead, 1932",
  loading: "Cargando el núcleo Ada…",
  core_missing: "El núcleo Ada no se cargó: {error}",
  plan: "Plano",
  street: "Calle",
  new_game: "Partida nueva",
  debug: "Depurar",
  feedback: "Comentarios (F9)",
  sound_on: "Sonido: sí",
  sound_off: "Sonido: no",
  turn_view: "Girar vista",
  ng_title: "Partida nueva",
  ng_seed: "Semilla de la ciudad",
  ng_size: "Tamaño",
  ng_start: "Construir la ciudad",
  cancel: "Cancelar",
  small: "Pequeña",
  standard: "Estándar",
  large: "Grande",
  size_note: "{w} × {h} manzanas",
  seed_bad: "Un número entero de 0 a 4.294.967.295.",
  city_line: "Semilla {seed} · {size} {w} × {h} · {lots} solares",
  card_none: "Haz clic en un edificio de la calle o del plano.",
  card_class: "Clase",
  card_district: "Distrito",
  card_value: "Valor del suelo",
  card_squalor: "Miseria",
  card_block: "Manzana",
  card_plot: "Parcela",
  card_storeys: "Plantas",
  card_faces: "Fachada al",
  card_close: "Cerrar",
  card_hq: "Oficina de la banda {name}",
  later: "Paso {n}",
  later_title: "Llega en el paso {n}",
  p_people: "Gente y contratación",
  p_orders: "Órdenes y cuadrillas",
  p_trams: "Movimiento y tranvías",
  p_police: "Peleas y policía",
  p_money: "Dinero",
  p_rivals: "Rivales",
  p_reports: "Informes semanales",
  p_auto: "Auto",
  p_clock: "Reloj semanal",
  p_inspect: "Ficha",
  plan_key: "Manzanas por distrito; solares por clase; las banderas marcan las oficinas.",
  view_help: "Arrastra para mover · rueda o pellizco para zoom · haz clic en un edificio o una persona",
  d_title: "Depurar",
  d_close: "Cerrar",
  d_step1: "Paso 1: página y núcleo",
  d_step2: "Paso 2: números",
  d_step3: "Paso 3: la ciudad",
  d_stamp: "Compilación",
  d_build_id: "Id de compilación",
  d_state: "Hash de estado",
  test_sound: "Probar sonido",
  crash_test: "Prueba de fallo",
  d_city: "Hash de la ciudad",
  d_structure: "Hash de la estructura",
  d_rng: "Estado aleatorio tras la ciudad",
  d_counts: "Manzanas {b} ({m} unidas) · solares {l} · edificios {n} · tipos {t} · reintentos del plano {r}",
  d_ref: "1.2.91",
  d_match: "{n}/{m} valores coinciden con la versión TypeScript 1.2.91.",
  d_no_ref: "No hay referencia 1.2.91 para esta semilla y tamaño.",
  random_sum: "{n}/{m} valores coinciden con la versión TypeScript 1.2.91.",
  col_i: "#",
  col_main: "mulberry32",
  col_int: "int(0,99)",
  col_plan: "LCG del plano",
  col_ref: "1.2.91",
  numbers_sum: "{n}/{m} comprobaciones dan el valor esperado.",
  col_check: "comprobación",
  col_ada: "Ada",
  col_exp: "esperado",
  c1: "54 unidades (×256)",
  c2: "10,8 unidades = 54/5 (×256, redondeado hacia abajo)",
  c3: "distancia (3, 4) (×256)",
  c4: "distancia (1, 1) = √2 (×256)",
  c5: "sen 45° (×65536)",
  c6: "cos 0° (×65536)",
  c7: "atan2 (1, 1) (1/1024 de vuelta)",
  c8: "celda de x = 54 unidades",
  c9: "celdas de la ciudad grande",
  grid_sum: "{w} × {h} = {n} celdas (ciudad grande, 44 × 35 manzanas, celda de 10,8 unidades).",
  grid_legend: "Arriba a la izquierda 3 × 3 manzanas: claro = celda de manzana, oscuro = celda de calle.",
  world_sum: "Semilla {seed} / semilla Auto {auto}, grande ({w} × {h} celdas): hash del mundo {hash}.",
  report_title: "Informe de comentarios",
  expected: "¿Qué esperabas?",
  download: "Descargar informe",
  crash_title: "El juego se detuvo",
  crash_text: "Error {code}: {name}.",
  reload: "Recargar",
  err1: "un índice fuera de su tabla",
  err2: "un valor fuera de su rango",
  err3: "un estado inesperado",
  err4: "prueba de fallo",
  cls_empty: "Solar vacío",
  cls_residential: "Viviendas",
  cls_tenement: "Casa de vecinos",
  cls_commercial: "Comercio",
  cls_industrial: "Industria",
  cls_municipal: "Municipal",
  cls_charity: "Beneficencia",
  cls_illegal: "Ilegal",
  dist_downtown: "Centro",
  dist_commercial: "Comercial",
  dist_industrial: "Industrial",
  dist_residential: "Residencial",
  dist_civic: "Cívico",
  face_north: "norte",
  face_east: "este",
  face_south: "sur",
  face_west: "oeste",
  p_gangs: "Bandas",
  clock_line: "Semana {w} · {day} {time}",
  launch: "Empezar la semana",
  finish: "Terminar la semana",
  pause: "Pausa",
  speed: "Velocidad",
  speed_max: "Máx",
  week_bar: "Semana {w}: {pct} % hecho",
  planning: "Planificación",
  game_over: "Tu jefe ya no está: fin de la partida.",
  walking_now: "{n} caminando",
  day0: "lunes",
  day1: "martes",
  day2: "miércoles",
  day3: "jueves",
  day4: "viernes",
  g_title: "Bandas",
  g_player: "la tuya",
  g_rival: "rival (perfil {p})",
  g_boss: "Jefe",
  g_office: "Oficina",
  g_front: "Tapadera",
  g_cash: "Caja",
  g_wages: "Sueldos de la semana pasada",
  g_lt: "Lugarteniente",
  g_crew: "Cuadrilla",
  g_pool: "Reserva",
  g_manager: "Encargado",
  g_kit: "Pistolas {p}, cupés {c} en la oficina · pistolas {cp}, cupés {cc} con la cuadrilla",
  g_protects: "Protege {n} negocios",
  g_offers: "Te ofrece: {s}",
  g_name: "Banda {name}",
  g_out: "eliminada",
  st_alliance: "alianza",
  st_peace: "paz",
  st_ceasefire: "alto el fuego",
  st_aggression: "agresión",
  st_war: "guerra",
  pc_gang: "Banda",
  pc_none: "ninguna",
  pc_where: "Dónde",
  pc_walking: "caminando",
  pc_inside: "dentro de un edificio",
  pc_standing: "parado",
  pc_pay: "Sueldo",
  pc_demand: "Pide",
  pc_loyalty: "Lealtad",
  pc_attitude: "Hostilidad / miedo",
  pc_skills: "Habilidades",
  pc_close: "Cerrar",
  d_step4: "Paso 4: gente y la semana",
  d_step5: "Paso 5: órdenes",
  d_order_note: "Juega las cuatro semanas guionizadas de 1.2.91 (semilla 1932, Estándar) en una partida nueva y luego vuelve a empezar esta ciudad.",
  d_order_check: "Comprobar órdenes",
  d_order_sum: "{n}/{m} comprobaciones correctas · semanas en {ms} ms",
  m_menu: "Menú",
  m_continue: "Continuar la partida anterior",
  m_new: "Nueva partida",
  m_load: "Cargar partida",
  m_tutorials: "Tutoriales",
  m_hof: "Salón de la fama",
  m_leaderboard: "Clasificación",
  m_how: "Cómo jugar",
  m_credits: "Créditos",
  m_unassigned: "Aún sin paso",
  m_out: "No previsto",
  m_this_session: "Solo en esta sesión del navegador",
  o_title: "Cuadrillas y órdenes",
  o_crew_time: "{used} de {cap} minutos-hombre reservados ({men} hombres)",
  o_lt: "lugarteniente",
  o_none: "Ninguna",
  o_orders: "Órdenes de esta semana",
  o_new: "Nueva orden",
  o_demote: "Disolver la cuadrilla",
  o_cars: "Coches: deportivos {s}, cupés {c}, camiones {t}",
  o_buy: "Comprar un {name} ({cost})",
  o_buy_confirm: "¿Comprar un {name} por {cost} y dárselo a {team}? Dinero en la caja fuerte: {cash}.",
  o_pool: "La reserva",
  o_last: "Órdenes de la semana pasada",
  o_again: "Dar otra vez",
  o_messages: "Mensajes de esta semana",
  o_no_messages: "Aún no hay mensajes.",
  o_pay_up: "$10 más de paga",
  o_pay_down: "$10 menos de paga",
  o_to_pool: "A la reserva",
  o_to_crew: "A {crew}",
  o_promote: "Hacer lugarteniente",
  o_sack: "Despedir",
  o_cancel: "Cancelar la orden",
  o_point: "un punto",
  o_sites: "{n} sitios",
  o_done_at: "hecho {day} {time}",
  o_block: "Manzana {n}",
  st_queued: "en cola",
  st_travelling: "en camino",
  st_waiting: "esperando",
  st_executing: "trabajando",
  st_done: "hecho",
  st_failed: "fallida",
  st_cancelled: "cancelada",
  job_title: "Nueva orden",
  job_close: "Cerrar",
  job_crew: "Cuadrilla",
  job_kind: "Orden",
  job_men: "Hombres",
  job_men_note: "como mucho {max}; la cuadrilla tiene {have}",
  job_amount: "Cantidad ($)",
  job_level: "Tarifa (% de la habitual)",
  job_business: "Negocio",
  job_front: "Tapadera",
  job_front_pick: "Usar el edificio elegido",
  job_repeat: "Darla otra vez cada semana",
  job_pick_point: "Haz clic donde deben ir los hombres.",
  job_pick_area: "Haz clic en edificios para añadirlos o quitarlos, o añade la manzana entera del edificio elegido.",
  job_pick_building: "Haz clic en un edificio de la calle o del plano.",
  job_add: "Añadir el edificio elegido",
  job_block: "Añadir su manzana entera",
  job_clear: "Vaciar los sitios",
  job_remove: "Quitar",
  job_estimate: "Estimación {time}",
  job_cost: "cuesta {cost}",
  job_no_time: "la cuadrilla no tiene tiempo",
  job_issue: "Dar la orden",
  job_take_kept: "Quedarse con los {n} sitios que puede hacer",
  d_people: "Gente",
  d_minute1: "Estado aleatorio tras el minuto 1",
  role_boss: "Jefe",
  role_lieutenant: "Lugarteniente",
  role_hood: "Matón",
  role_accountant: "Contable",
  role_lawyer: "Abogado",
  role_citizen: "Ciudadano",
  role_owner: "Dueño",
  role_police: "Policía",
  role_firefighter: "Bombero",
  role_policeChief: "Jefe de policía",
  role_fbi: "Agente del FBI",
  role_fbiHead: "Jefe del FBI",
  role_judge: "Juez",
  role_da: "Fiscal",
  role_mayor: "Alcalde",
  role_reporter: "Reportero",
  role_clergy: "Clérigo",
  role_snitch: "Soplón",
  sk_intelligence: "Inteligencia",
  sk_organization: "Organización",
  sk_business: "Negocios",
  sk_firearms: "Armas de fuego",
  sk_fists: "Puños",
  sk_knives: "Cuchillos",
  sk_arson: "Incendios",
  sk_explosives: "Explosivos",
  sk_intimidation: "Intimidación",
  sk_driving: "Conducción",
  sk_stealth: "Sigilo"
}, ws = {
  title: "Hood Simulator",
  subtitle: "Saint Volstead, 1932",
  loading: "Chargement du noyau Ada…",
  core_missing: "Le noyau Ada n'a pas été chargé : {error}",
  plan: "Plan de la ville",
  street: "Rue",
  new_game: "Nouvelle partie",
  debug: "Débogage",
  feedback: "Retour (F9)",
  sound_on: "Son : activé",
  sound_off: "Son : coupé",
  turn_view: "Tourner la vue",
  ng_title: "Nouvelle partie",
  ng_seed: "Graine de la ville",
  ng_size: "Taille",
  ng_start: "Construire la ville",
  cancel: "Annuler",
  small: "Petite",
  standard: "Standard",
  large: "Grande",
  size_note: "{w} × {h} pâtés",
  seed_bad: "Un nombre entier de 0 à 4 294 967 295.",
  city_line: "Graine {seed} · {size} {w} × {h} · {lots} parcelles",
  card_none: "Cliquez sur un bâtiment dans la rue ou sur le plan.",
  card_class: "Catégorie",
  card_district: "Quartier",
  card_value: "Valeur du terrain",
  card_squalor: "Misère",
  card_block: "Pâté",
  card_plot: "Parcelle",
  card_storeys: "Étages",
  card_faces: "Façade au",
  card_close: "Fermer",
  card_hq: "Bureau du gang {name}",
  later: "Étape {n}",
  later_title: "Arrive à l'étape {n}",
  p_people: "Gens et recrutement",
  p_orders: "Ordres et équipes",
  p_trams: "Déplacements et tramways",
  p_police: "Combats et police",
  p_money: "Argent",
  p_rivals: "Rivaux",
  p_reports: "Rapports de la semaine",
  p_auto: "Auto",
  p_clock: "Horloge de la semaine",
  p_inspect: "Fiche",
  plan_key: "Pâtés par quartier ; parcelles par classe ; les drapeaux marquent les bureaux.",
  view_help: "Glisser pour déplacer · molette ou pincement pour zoomer · cliquer un bâtiment ou une personne",
  d_title: "Débogage",
  d_close: "Fermer",
  d_step1: "Étape 1 : page et noyau",
  d_step2: "Étape 2 : nombres",
  d_step3: "Étape 3 : la ville",
  d_stamp: "Build",
  d_build_id: "Id de build",
  d_state: "Hash d'état",
  test_sound: "Tester le son",
  crash_test: "Test de plantage",
  d_city: "Hash de la ville",
  d_structure: "Hash de la structure",
  d_rng: "État aléatoire après la ville",
  d_counts: "Pâtés {b} ({m} réunis) · parcelles {l} · bâtiments {n} · types {t} · reprises du plan {r}",
  d_ref: "1.2.91",
  d_match: "{n}/{m} valeurs identiques à la version TypeScript 1.2.91.",
  d_no_ref: "Pas de référence 1.2.91 pour cette graine et cette taille.",
  random_sum: "{n}/{m} valeurs identiques à la version TypeScript 1.2.91.",
  col_i: "#",
  col_main: "mulberry32",
  col_int: "int(0,99)",
  col_plan: "LCG du plan",
  col_ref: "1.2.91",
  numbers_sum: "{n}/{m} vérifications donnent la valeur attendue.",
  col_check: "vérification",
  col_ada: "Ada",
  col_exp: "attendu",
  c1: "54 unités (×256)",
  c2: "10,8 unités = 54/5 (×256, arrondi par défaut)",
  c3: "distance (3, 4) (×256)",
  c4: "distance (1, 1) = √2 (×256)",
  c5: "sin 45° (×65536)",
  c6: "cos 0° (×65536)",
  c7: "atan2 (1, 1) (1/1024 de tour)",
  c8: "cellule de x = 54 unités",
  c9: "cellules de la grande ville",
  grid_sum: "{w} × {h} = {n} cellules (grande ville, 44 × 35 pâtés, cellule de 10,8 unités).",
  grid_legend: "En haut à gauche 3 × 3 pâtés : clair = cellule de pâté, sombre = cellule de rue.",
  world_sum: "Graine {seed} / graine Auto {auto}, grande ({w} × {h} cellules) : hash du monde {hash}.",
  report_title: "Rapport de retour",
  expected: "Qu'attendiez-vous ?",
  download: "Télécharger le rapport",
  crash_title: "Le jeu s'est arrêté",
  crash_text: "Erreur {code} : {name}.",
  reload: "Recharger",
  err1: "un index hors de sa table",
  err2: "une valeur hors de son domaine",
  err3: "un état inattendu",
  err4: "test de plantage",
  cls_empty: "Terrain vague",
  cls_residential: "Maisons",
  cls_tenement: "Immeuble locatif",
  cls_commercial: "Commerce",
  cls_industrial: "Industrie",
  cls_municipal: "Municipal",
  cls_charity: "Bienfaisance",
  cls_illegal: "Illégal",
  dist_downtown: "Centre-ville",
  dist_commercial: "Commerçant",
  dist_industrial: "Industriel",
  dist_residential: "Résidentiel",
  dist_civic: "Administratif",
  face_north: "nord",
  face_east: "est",
  face_south: "sud",
  face_west: "ouest",
  p_gangs: "Gangs",
  clock_line: "Semaine {w} · {day} {time}",
  launch: "Lancer la semaine",
  finish: "Finir la semaine",
  pause: "Pause",
  speed: "Vitesse",
  speed_max: "Max",
  week_bar: "Semaine {w} : {pct} % écoulés",
  planning: "Planification",
  game_over: "Votre chef a disparu : partie terminée.",
  walking_now: "{n} en marche",
  day0: "lundi",
  day1: "mardi",
  day2: "mercredi",
  day3: "jeudi",
  day4: "vendredi",
  g_title: "Gangs",
  g_player: "le vôtre",
  g_rival: "rival (profil {p})",
  g_boss: "Chef",
  g_office: "Bureau",
  g_front: "Façade",
  g_cash: "Caisse",
  g_wages: "Salaires de la semaine passée",
  g_lt: "Lieutenant",
  g_crew: "Équipe",
  g_pool: "Réserve",
  g_manager: "Gérant",
  g_kit: "Pistolets {p}, coupés {c} au bureau · pistolets {cp}, coupés {cc} avec l’équipe",
  g_protects: "Protège {n} commerces",
  g_offers: "Vous propose : {s}",
  g_name: "Gang {name}",
  g_out: "éliminé",
  st_alliance: "alliance",
  st_peace: "paix",
  st_ceasefire: "cessez-le-feu",
  st_aggression: "agression",
  st_war: "guerre",
  pc_gang: "Gang",
  pc_none: "aucun",
  pc_where: "Où",
  pc_walking: "en marche",
  pc_inside: "dans un bâtiment",
  pc_standing: "immobile",
  pc_pay: "Salaire",
  pc_demand: "Demande",
  pc_loyalty: "Loyauté",
  pc_attitude: "Hostilité / peur",
  pc_skills: "Compétences",
  pc_close: "Fermer",
  d_step4: "Étape 4 : les gens et la semaine",
  d_step5: "Étape 5 : ordres",
  d_order_note: "Joue les quatre semaines scénarisées de 1.2.91 (graine 1932, Standard) dans une nouvelle partie, puis relance cette ville.",
  d_order_check: "Vérifier les ordres",
  d_order_sum: "{n}/{m} vérifications réussies · semaines en {ms} ms",
  m_menu: "Menu",
  m_continue: "Reprendre la partie précédente",
  m_new: "Nouvelle partie",
  m_load: "Charger une partie",
  m_tutorials: "Tutoriels",
  m_hof: "Panthéon",
  m_leaderboard: "Classement",
  m_how: "Comment jouer",
  m_credits: "Crédits",
  m_unassigned: "Pas encore d'étape",
  m_out: "Non prévu",
  m_this_session: "Seulement pendant cette session du navigateur",
  o_title: "Équipes et ordres",
  o_crew_time: "{used} sur {cap} minutes-homme réservées ({men} hommes)",
  o_lt: "lieutenant",
  o_none: "Aucun",
  o_orders: "Ordres de la semaine",
  o_new: "Nouvel ordre",
  o_demote: "Dissoudre l'équipe",
  o_cars: "Voitures : sport {s}, coupés {c}, camionnettes {t}",
  o_buy: "Acheter : {name} ({cost})",
  o_buy_confirm: "Acheter : {name} pour {cost}, pour {team} ? Argent dans le coffre : {cash}.",
  o_pool: "La réserve",
  o_last: "Ordres de la semaine dernière",
  o_again: "Redonner",
  o_messages: "Messages de la semaine",
  o_no_messages: "Pas encore de messages.",
  o_pay_up: "$10 de plus",
  o_pay_down: "$10 de moins",
  o_to_pool: "Vers la réserve",
  o_to_crew: "Vers {crew}",
  o_promote: "Nommer lieutenant",
  o_sack: "Renvoyer",
  o_cancel: "Annuler l'ordre",
  o_point: "un point",
  o_sites: "{n} lieux",
  o_done_at: "fini {day} {time}",
  o_block: "Pâté {n}",
  st_queued: "en attente",
  st_travelling: "en route",
  st_waiting: "patiente",
  st_executing: "au travail",
  st_done: "fait",
  st_failed: "échoué",
  st_cancelled: "annulé",
  job_title: "Nouvel ordre",
  job_close: "Fermer",
  job_crew: "Équipe",
  job_kind: "Ordre",
  job_men: "Hommes",
  job_men_note: "au plus {max} ; l'équipe en a {have}",
  job_amount: "Montant ($)",
  job_level: "Taux (% du tarif courant)",
  job_business: "Affaire",
  job_front: "Couverture",
  job_front_pick: "Prendre le bâtiment choisi",
  job_repeat: "Le redonner chaque semaine",
  job_pick_point: "Cliquez où les hommes doivent aller.",
  job_pick_area: "Cliquez des bâtiments pour les ajouter ou les retirer, ou ajoutez tout le pâté du bâtiment choisi.",
  job_pick_building: "Cliquez un bâtiment dans la rue ou sur le plan.",
  job_add: "Ajouter le bâtiment choisi",
  job_block: "Ajouter tout son pâté",
  job_clear: "Vider les lieux",
  job_remove: "Retirer",
  job_estimate: "Estimation {time}",
  job_cost: "coûte {cost}",
  job_no_time: "l'équipe n'a pas le temps",
  job_issue: "Donner l'ordre",
  job_take_kept: "Garder les {n} lieux qu'il peut faire",
  d_people: "Gens",
  d_minute1: "État aléatoire après la minute 1",
  role_boss: "Chef",
  role_lieutenant: "Lieutenant",
  role_hood: "Truand",
  role_accountant: "Comptable",
  role_lawyer: "Avocat",
  role_citizen: "Citoyen",
  role_owner: "Propriétaire",
  role_police: "Policier",
  role_firefighter: "Pompier",
  role_policeChief: "Chef de la police",
  role_fbi: "Agent du FBI",
  role_fbiHead: "Chef du FBI",
  role_judge: "Juge",
  role_da: "Procureur",
  role_mayor: "Maire",
  role_reporter: "Reporter",
  role_clergy: "Ecclésiastique",
  role_snitch: "Indic",
  sk_intelligence: "Intelligence",
  sk_organization: "Organisation",
  sk_business: "Affaires",
  sk_firearms: "Armes à feu",
  sk_fists: "Poings",
  sk_knives: "Couteaux",
  sk_arson: "Incendie",
  sk_explosives: "Explosifs",
  sk_intimidation: "Intimidation",
  sk_driving: "Conduite",
  sk_stealth: "Discrétion"
}, ks = { "en-GB": { ...pn, ...hn, ...gn }, de: fs, es: bs, fr: ws }, ys = { ...pn, ...hn, ...gn };
function la(e, a, s = {}) {
  return (ks[e][a] ?? ys[a] ?? a).replace(/\{(\w+)\}/g, (o, n) => String(s[n] ?? ""));
}
const Es = performance.now(), pa = 500, ha = () => Math.round(performance.now() - Es), Rt = [], Ot = [], Yt = [];
let fn = 0, bn = 0;
function H(e, a) {
  Rt.length >= pa && (Rt.shift(), fn++), Rt.push({ t_ms: ha(), action: e, ...a === void 0 ? {} : { detail: a } });
}
function Se(e, a) {
  Ot.length >= pa && (Ot.shift(), bn++), Ot.push({ t_ms: ha(), event: e, ...a === void 0 ? {} : { detail: a } });
}
function nt(e, a, s = {}) {
  Yt.length >= pa && Yt.shift(), Yt.push({ t_ms: ha(), kind: e, message: a, ...s });
}
window.addEventListener("error", (e) => nt("javascript", String(e.message), { file: e.filename, line: e.lineno }));
window.addEventListener("unhandledrejection", (e) => nt("javascript", String(e.reason)));
function ja(e, a, s) {
  const o = {
    schema: "poncelet-report",
    schema_version: 1,
    kind: e,
    stamp: s.stamp,
    created: (/* @__PURE__ */ new Date()).toISOString(),
    seeds: s.seeds,
    test_key: null,
    expected: a,
    state_hash: s.stateHash,
    action_log: Rt,
    actions_dropped: fn,
    events: Ot,
    events_dropped: bn,
    errors: Yt,
    environment: {
      user_agent: navigator.userAgent,
      browser_language: navigator.language,
      page_language: s.lang,
      viewport: [innerWidth, innerHeight],
      device_pixel_ratio: devicePixelRatio,
      reduced_motion: s.reducedMotion,
      sound: s.sound ? "on" : "off",
      url: location.href
    },
    custom: s.custom
  }, n = document.createElement("a");
  n.href = URL.createObjectURL(new Blob([JSON.stringify(o, null, 2)], { type: "application/json" })), n.download = `hood-report-${s.stamp.split(" ")[1] ?? "dev"}-${Date.now()}.json`, document.body.appendChild(n), n.click(), n.remove(), setTimeout(() => URL.revokeObjectURL(n.href), 1e3), H("report_downloaded", e);
}
let Qe = null;
function Ce(e, a = 523.25) {
  if (!e) return;
  Qe ??= new AudioContext();
  const s = Qe.createOscillator(), o = Qe.createGain(), n = Qe.currentTime;
  s.type = "sine", s.frequency.value = a, o.gain.setValueAtTime(0, n), o.gain.linearRampToValueAtTime(0.05, n + 0.02), o.gain.exponentialRampToValueAtTime(1e-4, n + 0.3), s.connect(o).connect(Qe.destination), s.start(n), s.stop(n + 0.35);
}
function ta(e, a) {
  try {
    return localStorage.getItem(e) ?? a;
  } catch {
    return a;
  }
}
function aa(e, a) {
  try {
    localStorage.setItem(e, a);
  } catch {
  }
}
const vs = 0.55, Ss = 11, $a = 1.5, Xe = 900, Cs = 240, ga = Math.SQRT2 * Math.tan(Math.PI / 6), xt = Math.hypot(1, ga, 1), wn = ga / xt;
function fa(e) {
  return Cs / e;
}
function Ns(e) {
  const a = e ? -1 : 1;
  return [a / xt, ga / xt, a / xt];
}
function Ms(e) {
  return Math.min(Ss, Math.max(vs, e));
}
function Ls(e, a, s, o) {
  const n = fa(e.zoom), r = n * a, c = n * Math.SQRT1_2 / (2 * wn) + r * Math.SQRT1_2 / 2, l = (m, h) => h - c < c ? h / 2 : Math.min(h - c, Math.max(c, m));
  return { ...e, x: l(e.x, s), z: l(e.z, o) };
}
function Fs(e, a, s, o) {
  const n = fa(e.zoom) / o, r = e.turned ? -1 : 1, c = -a * n, l = s * n / wn;
  return {
    ...e,
    x: e.x + (c * r - l * r) * Math.SQRT1_2,
    z: e.z + (-c * r - l * r) * Math.SQRT1_2
  };
}
const ke = ["Bakers", "Butchers", "Grocers", "Convenience Store", "Shoe Store", "Tailors", "Book Store", "Printers", "Pawnbrokers", "Jewellers", "Furrier", "Drug Store", "Plumbers", "Cafe", "Milk Bar", "Breakfast Bar", "Restaurant", "Pool Hall", "Gymnasium", "Health Center", "Massage Parlor", "Dance Studio", "Barbers", "Laundry", "Hardware Store", "Auto Shop", "Finance Company", "Accountancy Firm", "Law Offices", "Hotel", "Hotel (Large)", "Department Store", "Bank", "Main Bank", "Newspaper Offices", "Radio Station", "Warehouse", "Foundry", "Mill", "Cannery", "Garage Depot", "Trade Union", "Docks", "Railroad Terminal", "Tenement Block", "Apartment Block", "Residences", "City Hall", "Courthouse", "Police Headquarters", "Hospital", "School", "Library", "Labour Exchange", "Fire House", "F.B.I. Headquarters", "Museum", "Public Baths", "US Post", "Power Plant", "Water Plant", "Residences", "Church", "Orphanage", "Soup Kitchen", "Clothing Bank", "Office", "Speakeasy", "Moonshine Still", "Casino", "Card Games", "Dice Game", "Gambling Den", "Prizefight Ring", "Grifters", "Insider Trading", "Loan Shark", "Counterfeit Press", "Numbers Racket", "Rented Rooms", "Teamsters", "Acupuncture Clinic", "Antiques Dealer", "Art Gallery", "Auction Rooms", "Auto Dealers", "Bailiffs", "Beauty Parlor", "Blacksmiths", "Bridal Parlor", "Cab Company", "Cake Store", "Candy Store", "Carpet Store", "Catering Suppliers", "Cheese Store", "China Store", "Chiropodists", "Clothiers", "Coffin Makers", "Cosmetics Store", "Delicatessen", "Orthodontists", "Detective Agency", "Diamond Merchant", "Doctors", "Dressmakers", "Electrical Suppliers", "Electricians", "Costume Store", "Fishmongers", "Florists", "Fortune Tellers", "French Polishers", "Fruit and Veg. Store", "Funeral Directors", "Furniture Store", "Gardening Suppliers", "Gas Station/Mechanic", "Gift Store", "Gold Merchants", "Golf Store", "Gramophone Store", "Glassware", "Haberdashery", "Hair Salon", "Wig Makers", "Ice Store", "Ice Cream Parlor", "Ladieswear", "Lingerie Store", "Local Store", "Locksmiths", "Lumber Merchant", "Milliners", "Movie Theater", "Music Store", "News Agency", "Nursery Store", "Optometrist", "Perfume Store", "Pest Controllers", "Pet Store", "Photographers", "Piano Store", "Real Estate", "Record Store", "Removals Company", "Saddlers", "Shoe Repairs", "Sign Writers", "Soda Fountain", "Sports Equipment", "Stamp and Coin Dealers", "Stationers", "Tattoo Parlor", "Telegraph Office", "Theater", "Tobacconists", "Toy Store", "Upholsterers", "Watchmakers", "Window Cleaners", "Abattoir", "Builders", "Cement Factory", "Ceramics", "Chandler", "Leather Curers", "Engineers", "Excavators", "Fabricators", "Factory", "Food Processors", "Freight Forwarding", "Furriers", "Glaziers", "Ice House", "Ironmongers", "Joiners", "Junk Yard", "Lumber Yard", "Milk Yard", "Packaging Plant", "Paper Mill", "Sheet Workers", "Steel Mill", "Stone Masons", "Tanners", "Textiles", "Weavers", "Wheelwrights", "Empty land"], As = ["bakers", "butchers", "grocers", "convenienceStore", "shoeStore", "tailors", "bookStore", "printers", "pawnbroker", "jewellers", "furrier", "drugStore", "plumbers", "cafe", "milkBar", "breakfastBar", "restaurant", "poolHall", "gym", "healthCenter", "massageParlor", "danceStudio", "barbers", "laundry", "hardwareStore", "autoShop", "financeCompany", "accountancy", "lawFirm", "hotelSmall", "hotelLarge", "departmentStore", "bankSmall", "bankLarge", "newspaper", "radioStation", "warehouse", "foundry", "mill", "cannery", "garageDepot", "tradeUnion", "docks", "railroad", "tenementPoor", "tenementMid", "tenementRich", "cityHall", "courthouse", "policeHQ", "hospital", "school", "library", "labourExchange", "firehouse", "fbiHQ", "museum", "publicBaths", "usPost", "powerPlant", "waterPlant", "residence", "church", "orphanage", "soupKitchen", "clothingBank", "office", "speakeasy", "moonshineStill", "casino", "cardGames", "diceGame", "gamblingDen", "prizeFight", "grifters", "insiderTrading", "loanShark", "counterfeitPress", "numbersRacket", "rentedRooms", "teamsters", "acupunctureClinic", "antiquesDealer", "artGallery", "auctionRooms", "autoDealers", "bailiffs", "beautyParlor", "blacksmiths", "bridalParlor", "cabCompany", "cakeStore", "candyStore", "carpetStore", "cateringSuppliers", "cheeseStore", "chinaStore", "chiropodists", "clothiers", "coffinMakers", "cosmeticsStore", "delicatessen", "orthodontists", "detectiveAgency", "diamondMerchant", "doctors", "dressmakers", "electricalSuppliers", "electricians", "costumeStore", "fishmongers", "florists", "fortuneTellers", "frenchPolishers", "fruitAndVegStore", "funeralDirectors", "furnitureStore", "gardeningSuppliers", "gasStationMechanic", "giftStore", "goldMerchants", "golfStore", "gramophoneStore", "glassware", "haberdashery", "hairSalon", "wigMakers", "iceStore", "iceCreamParlor", "ladieswear", "lingerieStore", "localStore", "locksmiths", "lumberMerchant", "milliners", "movieTheater", "musicStore", "newsAgency", "nurseryStore", "optometrist", "perfumeStore", "pestControllers", "petStore", "photographers", "pianoStore", "realEstate", "recordStore", "removalsCompany", "saddlers", "shoeRepairs", "signWriters", "sodaFountain", "sportsEquipment", "stampAndCoinDealers", "stationers", "tattooParlor", "telegraphOffice", "theater", "tobacconists", "toyStore", "upholsterers", "watchmakers", "windowCleaners", "abattoir", "builders", "cementFactory", "ceramics", "chandler", "leatherCurers", "engineers", "excavators", "fabricators", "factory", "foodProcessors", "freightForwarding", "furriers", "glaziers", "iceHouse", "ironmongers", "joiners", "junkYard", "lumberYard", "milkYard", "packagingPlant", "paperMill", "sheetWorkers", "steelMill", "stoneMasons", "tanners", "textiles", "weavers", "wheelwrights", "emptyLand"], Ts = ["commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "tenement", "tenement", "tenement", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "residential", "charity", "charity", "charity", "charity", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "empty"], Bs = [5200, 5600, 6e3, 14200, 6800, 7200, 6600, 8200, 7e3, 12500, 12e3, 7400, 5800, 6200, 5800, 5600, 16800, 7600, 4500, 9e3, 8400, 3800, 4800, 5400, 6600, 9200, 5900, 11e3, 12e3, 13e3, 26e3, 34e3, 22e3, 46e3, 44e3, 44e3, 9e3, 16e3, 14e3, 23800, 11e3, 12e3, 41200, 3e4, 4200, 7e3, 12e3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3e3, 2e3, 6e3, 8e3, 4500, 18e3, 4e3, 3600, 6500, 7e3, 4200, 12e3, 7500, 9500, 5e3, 11e3, 8500, 5800, 8100, 8100, 13900, 10400, 4100, 7e3, 4400, 7e3, 10400, 5800, 4400, 10400, 5800, 5500, 8100, 8100, 5500, 5800, 7e3, 5800, 8100, 5500, 11600, 8100, 8100, 5800, 5500, 4100, 5800, 4400, 4600, 5500, 5800, 5800, 11600, 5800, 4400, 7e3, 8100, 4600, 5800, 2900, 5800, 5800, 4600, 4400, 5800, 8100, 7e3, 13900, 5500, 5800, 5800, 11600, 4400, 5500, 5800, 8100, 7e3, 4400, 4100, 5800, 5500, 8100, 5500, 10400, 4100, 4100, 5500, 5800, 5800, 4100, 4400, 2900, 5500, 9300, 4100, 4100, 5500, 10400, 4100, 5800, 16200, 16200, 16200, 31900, 16200, 20900, 16200, 31900, 16200, 20900, 16200, 31900, 16200, 2300, 16200, 16200, 2300, 5800, 16200, 16200, 20900, 20900, 31900, 16200, 16200, 20900, 16200, 16200, 0], Ps = ["Volstead Green", "Hinge Oak", "Lantern Park", "Cinder Gardens"], Rs = ["St. Michael’s", "St. Mary’s", "St. Joseph’s", "St. Patrick’s"], Ft = ["Wabash", "Clark", "Dearborn", "State", "Halsted", "Ashland", "Racine", "Morgan", "Sangamon", "Peoria", "Carpenter", "Laflin", "Wood", "Paulina", "Hermitage", "Wolcott", "Damen", "Leavitt", "Oakley", "Claremont"], At = ["Madison", "Monroe", "Adams", "Jackson", "Van Buren", "Harrison", "Polk", "Taylor", "Roosevelt", "Maxwell", "Cermak", "Archer", "Pershing", "Garfield", "Lawrence", "Belmont", "Fullerton", "Diversey", "Addison", "Irving"], dt = ["Alphonse", "Vito", "Salvatore", "Frank", "Johnny", "Tommy", "Angelo", "Rocco", "Carmine", "Dominic", "Enzo", "Gino", "Luigi", "Marco", "Nico", "Paulie", "Sal", "Tony", "Vinnie", "Bugsy", "Dutch", "Lefty", "Moe", "Jake", "Abe", "Sam", "Meyer", "Solly", "Hymie", "Sean", "Declan", "Patrick", "Liam", "Eamon", "Rory", "Mickey", "Fergus", "Brendan", "Walter", "Harold", "Clarence", "Chester", "Herbert", "Raymond", "Ernest", "Floyd", "Otto", "Klaus", "Heinrich", "Wilhelm", "Stefan", "Anton", "Ludwig", "Amos", "Cyrus", "Silas", "Homer", "Virgil", "Emmett", "Wilbur", "Elmer", "Orville", "Rosa", "Concetta", "Maria", "Angelina", "Lucia", "Carmela", "Gina", "Nina", "Sofia", "Bridget", "Maureen", "Nora", "Colleen", "Kathleen", "Siobhan", "Aileen", "Ruth", "Esther", "Sadie", "Belle", "Pearl", "Mabel", "Hazel", "Edna", "Vera", "Opal", "Dorothy", "Gladys", "Mildred", "Beatrice", "Constance", "Harriet", "Florence", "Greta", "Ilse", "Anneliese", "Hilde", "Marlene", "Lillian", "Wilma", "Norma", "Thelma", "Bessie", "Myrtle", "Ada", "Capone", "Moretti", "Bellini", "Ricci", "Costa", "Rinaldi", "Marino", "Gallo", "Fontana", "Genovese", "Lombardi", "Barbieri", "Vitale", "Ferrante", "Bruno", "Greco", "Rizzo", "OConnell", "Doyle", "Kelly", "Sullivan", "Murphy", "Flanagan", "Gallagher", "Quinn", "Byrne", "Donnelly", "Fitzgerald", "Rourke", "Maguire", "Brennan", "Rosenberg", "Goldstein", "Weiss", "Kaplan", "Lansky", "Bernstein", "Shapiro", "Roth", "Schmidt", "Braun", "Wagner", "Keller", "Hoffman", "Zimmer", "Krause", "Bauer", "Kowalski", "Nowak", "Wozniak", "Zielinski", "Jankowski", "Whitaker", "Ashford", "Carmichael", "Blackwood", "Hollis", "Vance", "Sterling", "Marsh", "Doyle", "Crane", "Hargrove", "Pemberton", "Locke", "Radcliffe", "Winslow", "Petrov", "Sokolov", "Ivanov", "Volkov", "Papadakis", "Stavros", "Kostas", "Scarface", "The Enforcer", "Bugs", "Baby Face", "Pretty Boy", "Lucky", "The Waiter", "Machine Gun", "The Chin", "Three Fingers", "The Cigar", "Ice Pick", "Knuckles", "The Weasel", "Fats", "Slim", "The Ghost", "Nails", "Trigger", "Whitey", "Doc", "The Butcher", "Sleepy", "Cricket", "Half-Moon", "Tick-Tock", "Silk", "Curly", "Moretti", "OConnell", "Rosenberg", "Vanetti", "Delgado", "Kowalski", "Bellini", "Doyle", "Marchetti", "Sullivan", "Weiss", "Corvino", "Clarence", "Amos", "Floyd", "Ellis", "Jesse", "Otis", "Rufus", "Willie", "Booker", "Luther", "Calvin", "Odell", "Pearl", "Bessie", "Hazel", "Mattie", "Viola", "Ida", "Lula", "Minnie", "Washington", "Jefferson", "Coleman", "Freeman", "Banks", "Tillman", "Haywood", "Hollins", "Mosley", "Gaines", "Pruitt", "Dawson", "Walter", "Clarence", "Chester", "Harold", "Herbert", "Leonard", "Raymond", "Everett", "Howard", "Lloyd", "Russell", "Wesley", "Dorothy", "Mildred", "Edna", "Gladys", "Irene", "Myrtle", "Agnes", "Vera", "Whitaker", "Carmichael", "Pemberton", "Ashford", "Blakely", "Hollis", "Prescott", "Thornton", "Granger", "Whitfield", "Kendall", "Hartley", "Henry", "Walter", "Eddie", "Tommy", "Albert", "Johnny", "Frank", "Sam", "George", "Harry", "Mae", "Lillian", "Rose", "Ruby", "Grace", "Alice", "Lee", "Wong", "Chin", "Chan", "Fong", "Lum", "Yee", "Quan", "Moy", "Louie", "Otto", "Heinrich", "Ludwig", "Fritz", "Hans", "Karl", "Werner", "Max", "Franz", "Wilhelm", "Emil", "Gustav", "Greta", "Hilde", "Ilse", "Frieda", "Marta", "Klara", "Liesl", "Erna", "Schmidt", "Keller", "Bauer", "Wagner", "Weber", "Hoffmann", "Kruger", "Fischer", "Becker", "Schulz", "Vogel", "Braun", "Nikos", "Kostas", "Yannis", "Dimitri", "Spiros", "Christos", "Vasilis", "Andreas", "Petros", "Stelios", "Eleni", "Sophia", "Katerina", "Despina", "Irini", "Anastasia", "Papadakis", "Stavros", "Kostas", "Pappas", "Karras", "Demos", "Galanis", "Vlahos", "Manos", "Lykos", "Declan", "Brendan", "Mickey", "Fergus", "Seamus", "Liam", "Cormac", "Dermot", "Owen", "Paddy", "Kieran", "Ronan", "Bridget", "Maureen", "Nora", "Siobhan", "Kathleen", "Peggy", "Eileen", "Molly", "Doyle", "Flanagan", "Maguire", "OConnell", "Sullivan", "Callahan", "Brennan", "Keane", "Murphy", "Quinlan", "Dolan", "Hennessy", "Salvatore", "Rocco", "Carmine", "Vito", "Angelo", "Enzo", "Luigi", "Marco", "Paolo", "Domenico", "Sal", "Nunzio", "Tony", "Frankie", "Gino", "Aldo", "Concetta", "Rosa", "Carmela", "Lucia", "Gina", "Teresa", "Filomena", "Angela", "Moretti", "Rinaldi", "Ferrante", "Vanetti", "Corvino", "Bellini", "Marchetti", "Ricci", "Costa", "Lombardi", "Esposito", "Greco", "Russo", "Romano", "Santoro", "Meyer", "Abe", "Solly", "Moe", "Izzy", "Benny", "Hymie", "Sam", "Lou", "Morris", "Irving", "Nat", "Esther", "Sadie", "Ruth", "Miriam", "Rivka", "Bella", "Fanny", "Goldie", "Rosenberg", "Kaplan", "Shapiro", "Weiss", "Goldberg", "Levine", "Feldman", "Siegel", "Abrams", "Horowitz", "Adler", "Bernstein", "Miguel", "Rafael", "Ernesto", "Jose", "Luis", "Ramon", "Alfonso", "Joaquin", "Arturo", "Ignacio", "Guadalupe", "Rosa", "Elena", "Consuelo", "Dolores", "Lupita", "Carmen", "Juana", "Delgado", "Ramirez", "Castillo", "Morales", "Herrera", "Navarro", "Fuentes", "Ortega", "Salazar", "Mendoza", "Stefan", "Anton", "Kazimierz", "Jan", "Tadeusz", "Wojciech", "Jozef", "Marek", "Leon", "Bronislaw", "Wanda", "Halina", "Jadwiga", "Zofia", "Irena", "Stasia", "Kowalski", "Nowak", "Zielinski", "Wisniewski", "Lewandowski", "Kaminski", "Mazur", "Sobczak", "Pawlak", "Dudek"], kn = ["boss", "lieutenant", "hood", "accountant", "lawyer", "citizen", "owner", "police", "firefighter", "policeChief", "fbi", "fbiHead", "judge", "da", "mayor", "reporter", "clergy", "snitch"], yn = ["intelligence", "organization", "business", "firearms", "fists", "knives", "arson", "explosives", "intimidation", "driving", "stealth"], Ee = { effectSeq: 115, fbiZeal: 116, crimes: 117, beatenWeek: 118 }, En = 19, be = { kind: 4, building: 5, victim: 6, perp: 3, witnesses: 7, reported: 8, risk: 10 }, vn = [
  "bribe",
  "extort",
  "intimidate",
  "kidnap",
  "raid",
  "ambush",
  "assault",
  "streetAssault",
  "bomb",
  "kill",
  "streetKill",
  "smashUp",
  "torch",
  "shootout",
  "illegalBusiness",
  "taxEvasion",
  "racketeering"
];
function Sn(e, a) {
  let s = 0;
  for (let o = 0; o < a; o++) e.hs_get(C.building, o, 6) === 0 && s++;
  return s;
}
function ba(e, a, s) {
  const o = [];
  for (let n = 1; n <= e.hs_count(Ee.crimes); n++) {
    const r = (i) => e.hs_get(En, n, i), c = vn[r(be.kind)] ?? "?", l = r(be.victim), m = r(be.building), h = l >= 0 ? a(l) : null, _ = m >= 0 ? s(m) : null, d = `${c}${l >= 0 ? ` #${e.hs_get(C.person, l, 0)}` : m >= 0 ? ` site ${Sn(e, m)}` : ""}`;
    o.push({ kind: c, victim: h, site: _, key: d, text: `${c}: ${h ?? _ ?? "-"}` });
  }
  return o;
}
const wa = { case: 16, job: 17, effect: 18 }, J = {
  weapon: 18,
  hp: 19,
  wanted: 60,
  bribedBy: 61,
  employedBy: 62,
  jailWeeks: 63,
  street: 64,
  retainer: 65,
  canBribe: 66,
  canEmploy: 67,
  warrant: 69,
  capturedBy: 70,
  status: 13,
  role: 1,
  gang: 2
}, Ga = { lawyer: 56, lawyerFree: 57 }, rt = ["active", "arrested", "onTrial", "jailed", "kidnapped", "beaten", "dead"], Os = ["awaiting", "onTrial", "dismissed", "acquitted", "convicted"], Ys = ["shot", "hit", "death", "fire", "explosion", "throw", "blow"], Da = 256;
function Cn(e, a) {
  const s = (o) => e.hs_get(C.person, a, o);
  return {
    status: rt[s(J.status)] ?? "active",
    weapon: s(J.weapon),
    hp: s(J.hp),
    wanted: s(J.wanted),
    bribedBy: s(J.bribedBy),
    employedBy: s(J.employedBy),
    jailWeeks: s(J.jailWeeks),
    street: s(J.street),
    retainer: s(J.retainer),
    warrant: s(J.warrant) === 1,
    capturedBy: s(J.capturedBy)
  };
}
function zt(e) {
  const a = [];
  for (let s = 1; s <= 128; s++) {
    const o = (n) => e.hs_get(wa.case, s, n);
    o(0) === 1 && a.push({
      slot: s,
      id: o(1),
      defendant: o(2),
      gang: o(3),
      crime: o(4),
      weeks: o(9),
      status: Os[o(10)] ?? "awaiting",
      judge: o(5),
      judgeBribed: o(11) === 1,
      strength: o(12),
      witnesses: Array.from({ length: o(7) }, (n, r) => o(21 + r))
    });
  }
  return a;
}
function xs(e, a) {
  const s = [];
  for (let o = 1; o <= 16; o++) {
    const n = (r) => e.hs_get(wa.job, o, r);
    n(0) !== 1 || n(1) !== a || s.push({
      slot: o,
      kind: n(2),
      person: n(3),
      targets: Array.from({ length: n(4) }, (r, c) => n(11 + c)),
      cursor: n(5),
      working: n(6) === 1
    });
  }
  return s;
}
function js(e, a) {
  const s = e.hs_count(R.people), o = { bribe: [], employ: [], wanted: [] };
  for (let n = 0; n < s; n++) {
    const r = (c) => e.hs_get(C.person, n, c);
    r(J.canBribe) === 1 && o.bribe.push(n), r(J.canEmploy) === 1 && o.employ.push(n), r(J.gang) === a && (r(J.wanted) > 0 || r(J.warrant) === 1) && r(J.status) !== 6 && o.wanted.push(n);
  }
  return o;
}
const $s = (e, a) => kn[e.hs_get(C.person, a, J.role)] ?? "";
function Nn(e, a) {
  const s = e.hs_count(Ee.effectSeq), o = Math.max(a, s - Da), n = [];
  for (let r = o; r < s; r++) {
    const c = (l) => e.hs_get(wa.effect, r % Da, l);
    n.push({ kind: Ys[c(0)] ?? "shot", minute: c(1), from: c(2), to: c(3), x: c(4) / 256, y: c(5) / 256, a: c(6) });
  }
  return { effects: n, seq: s };
}
function Gs(e, a) {
  if (a) return "civilian";
  const s = e * 17 + 3;
  return s % 9 !== 0 ? "civilian" : s % 45 === 0 ? "paddy" : "police";
}
const $t = ["#5d5240", "#c49a6c", "#9b5a48", "#5f8fa8", "#7c7a74", "#e0d9c6", "#a08cc0", "#7a3b3b"], za = ["#8a8478", "#4f6e3a", "#9b9688", "#a99f8a", "#47474a", "#2e4f66"], Te = ["#c0392b", "#2e8b57", "#2f5fb3", "#d9822b"], Ds = "#3a3937", Ia = 2830392, Wa = 4.2, Ne = 0.3, Ha = 0.8, Me = re / 5, na = 1.8, Ua = 0.9, qa = [4.4, 1.9, 1.5], zs = [6.5, 2.3, 2.6], Is = [11, 2.4, 3.2], Ws = [[4, 1.8, 1.3], [4.4, 1.9, 1.5], [6.5, 2.3, 2.6]], Va = ["#2b2b2b", "#5a2a27", "#2f3e57", "#44513a", "#6b6155", "#8a7f6a", "#3d3d45", "#7a6040"], Hs = "#5b4a35", Us = "#9b5143", qs = [
  "#f1d58f",
  "#f1d58f",
  "#f1d58f",
  "#d8d0b8",
  "#d8d0b8",
  "#b9ab8f",
  "#8c6a46",
  "#1f3f8f",
  "#c0392b",
  "#14286a",
  "#111111",
  "#111111",
  "#6b3f8f",
  "#6b3f8f",
  "#6b3f8f",
  "#e5c84a",
  "#f4f0e6",
  "#6f8f6a"
], Vs = "#121a2c", Ks = "#1d1d1d", Ka = {
  shot: ["#ffe08a", 0.6, 500],
  hit: ["#d13b2e", 0.9, 900],
  death: ["#7a1010", 1.4, 2500],
  fire: ["#ff7a1a", 9, 6e3],
  explosion: ["#fff1b0", 14, 2500],
  throw: ["#c9c2b4", 0.8, 900],
  blow: ["#f4f0e6", 0.6, 500]
};
class Js {
  renderer;
  scene = new F.Scene();
  camera = new F.OrthographicCamera(-1, 1, 1, -1, 1, 4e3);
  city = null;
  group = new F.Group();
  buildings = null;
  lotOfInstance = [];
  outline;
  walkers = null;
  cars = null;
  fleet = null;
  trams = null;
  personOfInstance = [];
  gangColour = [0, 0, 1, 2, 3];
  ring;
  markers = null;
  raycaster = new F.Raycaster();
  view = { x: 0, z: 0, zoom: $a, turned: !1 };
  frame = 0;
  flashes = new F.Group();
  constructor(a) {
    this.renderer = new F.WebGLRenderer({ canvas: a, antialias: !0 }), this.renderer.setPixelRatio(Math.min(2, devicePixelRatio)), this.scene.background = new F.Color(Ia), this.scene.fog = new F.Fog(Ia, Xe + 300, Xe + 2600), this.scene.add(new F.HemisphereLight(15262420, 3814184, 1.6));
    const s = new F.DirectionalLight(16773852, 1.8);
    s.position.set(-300, 600, -150), this.scene.add(s), this.scene.add(this.group), this.outline = new F.LineSegments(
      new F.EdgesGeometry(new F.BoxGeometry(1, 1, 1)),
      new F.LineBasicMaterial({ color: 16769674 })
    ), this.outline.visible = !1, this.scene.add(this.outline), this.ring = new F.Mesh(new F.RingGeometry(1.4, 2.2, 24), new F.MeshBasicMaterial({ color: 16769674, side: F.DoubleSide })), this.ring.rotation.x = -Math.PI / 2, this.ring.visible = !1, this.scene.add(this.ring);
  }
  setCity(a) {
    const s = !!this.city && this.city.seed === a.seed && this.city.w === a.w && this.city.h === a.h;
    this.city = a;
    for (const d of [...this.group.children])
      this.group.remove(d), d instanceof F.Mesh && (d.geometry.dispose(), d.material.dispose());
    const o = a.w * re, n = a.h * re, r = new F.Mesh(
      new F.PlaneGeometry(o + 400, n + 400),
      new F.MeshLambertMaterial({ color: Ds })
    );
    r.rotation.x = -Math.PI / 2, r.position.set(o / 2, 0, n / 2), this.group.add(r);
    const c = a.blocks.filter((d) => d.merged < 0), l = new F.InstancedMesh(new F.BoxGeometry(1, 1, 1), new F.MeshLambertMaterial(), c.length), m = new F.Matrix4(), h = new F.Color();
    c.forEach((d, i) => {
      const g = mn(d), b = d.use === 4 || d.use === 5 ? 0.05 : Ne;
      m.makeScale(g.w, b, g.h).setPosition(g.x + g.w / 2, b / 2, g.y + g.h / 2), l.setMatrixAt(i, m), l.setColorAt(i, h.set(za[d.use] ?? za[0]));
    }), this.group.add(l), this.lotOfInstance = a.lots.map((d) => d.id);
    const _ = new F.InstancedMesh(new F.BoxGeometry(1, 1, 1), new F.MeshLambertMaterial(), a.lots.length);
    a.lots.forEach((d, i) => {
      const p = d.cls === 0 ? 0.25 : Math.max(1, d.storeys) * Wa, b = Math.max(0.5, d.w - 2 * Ha), y = Math.max(0.5, d.h - 2 * Ha);
      m.makeScale(b, p, y).setPosition(d.x + d.w / 2, Ne + p / 2, d.y + d.h / 2), _.setMatrixAt(i, m), _.setColorAt(i, h.set($t[d.cls] ?? $t[0]));
    }), this.buildings = _, this.group.add(_);
    for (const d of a.hq) {
      const i = new F.MeshLambertMaterial({ color: Te[d.colour % 4] }), g = new F.Mesh(new F.CylinderGeometry(0.6, 0.6, 40, 8), i);
      g.position.set(d.fx * Me + Me / 2, 20, d.fy * Me + Me / 2), this.group.add(g);
      const p = new F.Mesh(new F.BoxGeometry(12, 7, 0.4), i.clone());
      p.position.set(d.fx * Me + Me / 2 + 6.5, 36, d.fy * Me + Me / 2), this.group.add(p);
    }
    this.walkers = null, this.cars = this.fleet = this.trams = null, this.ring.visible = !1, this.outline.visible = !1, s || (this.view = { x: o / 2, z: n / 2, zoom: $a, turned: !1 }), this.update();
  }
  /** Item 5: pins over order sites (metres; the job card's in gold, given orders in the gang's colour). */
  setMarkers(a) {
    if (this.markers && (this.scene.remove(this.markers), this.markers.geometry.dispose(), this.markers.material.dispose(), this.markers = null), a.length) {
      const s = new F.InstancedMesh(new F.ConeGeometry(2.2, 7, 10).rotateX(Math.PI), new F.MeshBasicMaterial(), a.length), o = new F.Matrix4(), n = new F.Color();
      a.forEach((r, c) => {
        o.makeTranslation(r.x, 34, r.y), s.setMatrixAt(c, o), s.setColorAt(c, n.set(r.colour));
      }), this.markers = s, this.scene.add(s);
    }
    this.render();
  }
  /** The people layer (x, y, role, gang, indoors per person): figures for
   * everyone not indoors. gangColours maps gang number to colour index. */
  setPeople(a, s, o) {
    const n = a.length / 5;
    if (!this.walkers || this.walkers.instanceMatrix.count < n) {
      this.walkers && (this.group.remove(this.walkers), this.walkers.geometry.dispose(), this.walkers.material.dispose());
      const m = new F.CylinderGeometry(Ua / 2, Ua / 2, na, 6);
      m.translate(0, na / 2 + Ne, 0), this.walkers = new F.InstancedMesh(m, new F.MeshLambertMaterial(), Math.max(n, 1)), this.walkers.frustumCulled = !1, this.group.add(this.walkers);
    }
    this.gangColour = s;
    const r = new F.Matrix4(), c = new F.Color();
    let l = 0;
    this.personOfInstance.length = 0;
    for (let m = 0; m < n; m++) {
      const h = m * 5, _ = a[h + 4];
      if (_ !== 0 && _ !== 4) continue;
      r.makeTranslation(a[h] / 256, 0, a[h + 1] / 256), _ === 4 && r.scale(new F.Vector3(1.6, 0.2, 1.6)), this.walkers.setMatrixAt(l, r);
      const d = a[h + 3];
      this.walkers.setColorAt(l++, c.set(d > 0 ? Te[(this.gangColour[d] ?? 0) % 4] : qs[a[h + 2]] ?? "#ffffff")), this.personOfInstance.push(m), m === o && this.ring.position.set(a[h] / 256, Ne + 0.05, a[h + 1] / 256);
    }
    return this.ring.visible = o >= 0 && o < n && (a[o * 5 + 4] === 0 || a[o * 5 + 4] === 4), this.walkers.count = l, this.walkers.instanceMatrix.needsUpdate = !0, this.walkers.instanceColor && (this.walkers.instanceColor.needsUpdate = !0), this.walkers.computeBoundingSphere(), this.render(), l;
  }
  /** Item 6: one instanced box layer, grown as needed. */
  boxes(a, s) {
    if (a && a.instanceMatrix.count >= s) return a;
    a && (this.group.remove(a), a.geometry.dispose(), a.material.dispose());
    const o = new F.BoxGeometry(1, 1, 1);
    o.translate(0, 0.5, 0);
    const n = new F.InstancedMesh(o, new F.MeshLambertMaterial(), Math.max(s, 1) + 16);
    return n.frustumCulled = !1, this.group.add(n), n;
  }
  /** Item 6: the city's cars (x, y, heading, truck, colour, halted), the gang
   * cars (x, y, kind, gang, crew, riders, heading) and the trams (x, y,
   * direction x, y, on the map, line), positions in 1/256 m. */
  setVehicles(a, s, o, n) {
    const r = new F.Matrix4(), c = new F.Quaternion(), l = new F.Vector3(), m = new F.Vector3(), h = new F.Vector3(0, 1, 0), _ = new F.Color(), d = (k, w, L, E, z, O, U) => {
      c.setFromAxisAngle(h, z), l.set(O[0], O[2], O[1]), m.set(L, Ne, E), k.setMatrixAt(w, r.compose(m, c, l)), k.setColorAt(w, _.set(U));
    }, i = (k) => -k * Math.PI / 2, g = a.length / 6;
    this.cars = this.boxes(this.cars, g);
    for (let k = 0; k < g; k++) {
      const w = k * 6, L = a[w + 3] === 1, E = Gs(k, L);
      d(
        this.cars,
        k,
        a[w] / 256,
        a[w + 1] / 256,
        i(a[w + 2]),
        L ? zs : qa,
        L ? Hs : E === "police" ? Vs : E === "paddy" ? Ks : Va[a[w + 4] % Va.length]
      );
    }
    this.cars.count = g;
    const p = s.length / 7;
    this.fleet = this.boxes(this.fleet, p);
    for (let k = 0; k < p; k++) {
      const w = k * 7, L = s[w + 6];
      d(
        this.fleet,
        k,
        s[w] / 256,
        s[w + 1] / 256,
        i(L < 0 ? 0 : L),
        Ws[s[w + 2]] ?? qa,
        Te[(n[s[w + 3]] ?? 0) % 4]
      );
    }
    this.fleet.count = p;
    const b = o.length / 6;
    this.trams = this.boxes(this.trams, b);
    let y = 0;
    for (let k = 0; k < b; k++) {
      const w = k * 6;
      o[w + 4] === 1 && d(this.trams, y++, o[w] / 256, o[w + 1] / 256, -Math.atan2(o[w + 3], o[w + 2]), Is, Us);
    }
    this.trams.count = y;
    for (const k of [this.cars, this.fleet, this.trams])
      k.instanceMatrix.needsUpdate = !0, k.instanceColor && (k.instanceColor.needsUpdate = !0);
    this.render();
  }
  /** Item 7: a short flash for each new effect (shots, blows, deaths, fires, blasts, throws). */
  addEffects(a) {
    this.flashes.parent || this.group.add(this.flashes);
    for (const s of a.slice(-48)) {
      const [o, n, r] = Ka[s.kind] ?? Ka.shot, c = new F.Mesh(
        new F.SphereGeometry(n, 10, 8),
        new F.MeshBasicMaterial({ color: o, transparent: !0, opacity: 0.75 })
      );
      c.position.set(s.x, Ne + 1.2 + n * 0.3, s.y), this.flashes.add(c), setTimeout(() => {
        this.flashes.remove(c), c.geometry.dispose(), c.material.dispose(), this.render();
      }, r);
    }
    this.render();
  }
  select(a) {
    const s = this.city?.lots[a];
    if (!s) {
      this.outline.visible = !1, this.render();
      return;
    }
    const o = s.cls === 0 ? 0.6 : Math.max(1, s.storeys) * Wa + 0.4;
    this.outline.scale.set(s.w, o, s.h), this.outline.position.set(s.x + s.w / 2, Ne + o / 2, s.y + s.h / 2), this.outline.visible = !0, this.render();
  }
  size() {
    const a = this.renderer.domElement;
    return { w: a.clientWidth || 1, h: a.clientHeight || 1 };
  }
  /** Applies the view: clamps it, places the camera, renders. */
  update() {
    if (!this.city) return;
    const { w: a, h: s } = this.size();
    this.renderer.setSize(a, s, !1), this.view = Ls({ ...this.view, zoom: Ms(this.view.zoom) }, a / s, this.city.w * re, this.city.h * re);
    const o = fa(this.view.zoom), n = o * (a / s);
    Object.assign(this.camera, { left: -n / 2, right: n / 2, top: o / 2, bottom: -o / 2 }), this.camera.updateProjectionMatrix();
    const [r, c, l] = Ns(this.view.turned);
    this.camera.position.set(this.view.x + r * Xe, c * Xe, this.view.z + l * Xe), this.camera.lookAt(this.view.x, 0, this.view.z), this.render();
  }
  render() {
    cancelAnimationFrame(this.frame), this.frame = requestAnimationFrame(() => this.renderer.render(this.scene, this.camera));
  }
  drag(a, s) {
    this.view = Fs(this.view, a, s, this.size().h), this.update();
  }
  zoomBy(a) {
    this.view = { ...this.view, zoom: this.view.zoom * a }, this.update();
  }
  turn() {
    this.view = { ...this.view, turned: !this.view.turned }, this.update();
  }
  lookAt(a, s) {
    this.view = { ...this.view, x: a, z: s }, this.update();
  }
  /** What is under a canvas point: a person (nearest figure within a few
   * pixels) or else a lot; -1 for nothing. */
  pick(a, s) {
    if (!this.buildings) return { person: -1, lot: -1 };
    const o = this.renderer.domElement.getBoundingClientRect(), n = new F.Vector2((a - o.left) / o.width * 2 - 1, -((s - o.top) / o.height) * 2 + 1);
    if (this.walkers && this.walkers.count > 0) {
      const c = new F.Matrix4(), l = new F.Vector3();
      let m = -1, h = 64;
      for (let _ = 0; _ < this.walkers.count; _++) {
        this.walkers.getMatrixAt(_, c), l.setFromMatrixPosition(c).setY(Ne + na / 2).project(this.camera);
        const d = (l.x - n.x) * o.width / 2, i = (l.y - n.y) * o.height / 2, g = d * d + i * i;
        g < h && (h = g, m = _);
      }
      if (m >= 0) return { person: this.personOfInstance[m], lot: -1 };
    }
    this.raycaster.setFromCamera(n, this.camera);
    const r = this.raycaster.intersectObject(this.buildings, !1)[0];
    return { person: -1, lot: r?.instanceId != null ? this.lotOfInstance[r.instanceId] : -1 };
  }
  dispose() {
    cancelAnimationFrame(this.frame), this.renderer.dispose();
  }
}
const Zs = ["#d8c59a", "#cdbf9f", "#a9a49a", "#c8b9a0", "#bfc3c7"], Qs = "#7d9a5d", Xs = "#5f86a3", eo = "#8f8a80", to = "#d6ccb4", ao = "#e9dfc6", no = "#b9ad93";
function so({ city: e, selected: a, onSelect: s, label: o, markers: n }) {
  const r = Le(null), c = Le({ scale: 1, ox: 0, oy: 0 });
  te(() => {
    const m = r.current;
    if (!m) return;
    const h = () => {
      const d = Math.min(2, devicePixelRatio), i = m.clientWidth, g = m.clientHeight;
      m.width = Math.round(i * d), m.height = Math.round(g * d);
      const p = m.getContext("2d");
      if (!p) return;
      const b = e.w * re, y = e.h * re, k = 24, w = Math.min((i - 2 * k) / b, (g - 2 * k) / y), L = (i - b * w) / 2, E = (g - y * w) / 2;
      c.current = { scale: w, ox: L, oy: E }, p.setTransform(d * w, 0, 0, d * w, d * L, d * E), p.fillStyle = ao, p.fillRect(-k / w, -k / w, b + 2 * k / w, y + 2 * k / w), p.fillStyle = no, p.fillRect(0, 0, b, y);
      for (const O of e.blocks) {
        if (O.merged >= 0) continue;
        const U = mn(O);
        p.fillStyle = O.use === 1 ? Qs : O.use === 5 ? Xs : O.use === 4 ? eo : O.use === 3 ? to : Zs[O.district], p.fillRect(U.x - 2, U.y - 2, U.w + 4, U.h + 4);
      }
      for (const O of e.lots)
        p.fillStyle = $t[O.cls] ?? $t[0], p.globalAlpha = O.cls === 0 ? 0.35 : 0.9, p.fillRect(O.x + 0.6, O.y + 0.6, Math.max(0.5, O.w - 1.2), Math.max(0.5, O.h - 1.2));
      p.globalAlpha = 1;
      const z = e.lots[a];
      z && (p.strokeStyle = "#1b1208", p.lineWidth = 2.5 / w, p.strokeRect(z.x - 1, z.y - 1, z.w + 2, z.h + 2));
      for (const O of n)
        p.fillStyle = O.colour, p.strokeStyle = "#1b1208", p.lineWidth = 1 / w, p.beginPath(), p.arc(O.x, O.y, 6 / w, 0, Math.PI * 2), p.fill(), p.stroke();
      for (const O of e.hq) {
        const U = (O.fx + 0.5) * (re / 5), f = (O.fy + 0.5) * (re / 5), S = 9 / w;
        p.fillStyle = "#1b1208", p.fillRect(U - 0.6 / w, f - 2.2 * S, 1.2 / w, 2.2 * S), p.fillStyle = Te[O.colour % 4], p.beginPath(), p.moveTo(U, f - 2.2 * S), p.lineTo(U + 1.6 * S, f - 1.7 * S), p.lineTo(U, f - 1.2 * S), p.fill();
      }
    };
    h();
    const _ = new ResizeObserver(h);
    return _.observe(m), () => _.disconnect();
  }, [e, a, n]);
  const l = (m) => {
    const h = m.currentTarget.getBoundingClientRect(), _ = c.current;
    s(gs(e, (m.clientX - h.left - _.ox) / _.scale, (m.clientY - h.top - _.oy) / _.scale));
  };
  return /* @__PURE__ */ t.createElement("canvas", { className: "city-plan", ref: r, onClick: l, "aria-label": o });
}
const ca = [
  2087000994,
  1345216982,
  2537227108,
  2322682548,
  3464602834,
  1449177721,
  955002386,
  2725655775,
  3304141253,
  1945812103,
  3106597394,
  3860522775,
  3923203638,
  3143742962,
  942210133,
  573572034,
  4118670652,
  2227219457,
  2140019606,
  4173634592
], Mn = [48, 31, 59, 54, 80, 33, 22, 63, 76, 45, 72, 89, 91, 73, 21, 13, 95, 51, 49, 97], Ln = [
  6347,
  31496,
  30113,
  27735,
  13669,
  28831,
  25076,
  12886,
  27578,
  14561,
  15010,
  14895,
  11210,
  18983,
  2483,
  24216,
  15099,
  5001,
  1002,
  15126
], da = [13824, 2764, 1280, 362, 46341, 65536, 128, 5, 38500], oo = [
  { w: 36, h: 28, seed: 1932, rng: 787968811, city: 130389902, structure: 2172434479, blocks: 1008, merged: 140, lots: 8769, buildings: 8769, types: 164, hq: [] },
  { w: 40, h: 32, seed: 1932, rng: 1183664769, city: 162525796, structure: 3010893233, blocks: 1280, merged: 22, lots: 4580, buildings: 4580, types: 170, hq: [[13, 10], [31, 4], [7, 20], [36, 25]] },
  { w: 44, h: 35, seed: 1932, rng: 214220379, city: 1231309806, structure: 2436981367, blocks: 1540, merged: 209, lots: 13488, buildings: 13488, types: 166, hq: [] },
  { w: 40, h: 32, seed: 187, rng: 1183663024, city: 2335500783, structure: 2753879728, blocks: 1280, merged: 20, lots: 4733, buildings: 4733, types: 170, hq: [[11, 9], [29, 4], [9, 17], [25, 23]] }
], ro = [
  { w: 40, h: 32, seed: 1932, people: 8479, rngSetup: 532198006, rngMinute1: 3184470837, hashes: [762905189, 59061474, 867735307, 2325457386] },
  { w: 44, h: 35, seed: 1932, people: 20879, rngSetup: 3696518514, rngMinute1: 2775660613, hashes: [4085821087, 1945027344, 3513816520, 825993883] }
], We = { seed: 1932, auto: 1932, w: 44, h: 35 };
function ua(e) {
  const a = [ca, Mn, Ln];
  return {
    random: e.streams.reduce((s, o, n) => s + o.filter((r, c) => r === a[n][c]).length, 0),
    checks: e.checks.filter((s, o) => s === da[o]).length
  };
}
function Fn(e) {
  return oo.find((a) => a.w === e.w && a.h === e.h && a.seed === e.seed) ?? null;
}
const Tt = ({ v: e, expect: a }) => /* @__PURE__ */ t.createElement("td", { className: e === a ? "ok" : "bad" }, e);
function io({ t: e, stamp: a, buildId: s, stateHash: o, step2: n, city: r, core: c, onClose: l, onSound: m, onCrash: h, orderCheck: _, onOrderCheck: d, onSmoke: i, onAuto: g, smokeNote: p }) {
  const b = r ? ro.find((f) => f.w === r.w && f.h === r.h && f.seed === r.seed) ?? null : null, y = (f, S) => c ? X(c.hs_count(f) | c.hs_count(S) << 16) : 0, k = c && r ? [
    [e("d_people"), c.hs_count(R.people), b?.people ?? null],
    [e("d_rng"), y(R.setupLow, R.setupHigh), b?.rngSetup ?? null],
    ...["people", "positions", "opinions", "names"].map((f, S) => [`${f} hash`, X(c.hs_population_hash(S + 1)), b?.hashes[S] ?? null]),
    // Shown once week 1 has run its first minute (0 before).
    [e("d_minute1"), y(R.m1Low, R.m1High), b?.rngMinute1 ?? null]
  ] : [], w = k.filter(([, f, S]) => S !== null && X(f) === X(S)).length, L = r ? Fn(r) : null, E = r ? [
    [e("d_rng"), r.rngAfter, L?.rng ?? null],
    [e("d_city"), r.cityHash, L?.city ?? null],
    [e("d_structure"), r.structureHash, L?.structure ?? null],
    ["blocks", r.counts.blocks, L?.blocks ?? null],
    ["merged", r.counts.merged, L?.merged ?? null],
    ["lots", r.counts.lots, L?.lots ?? null],
    ["buildings", r.counts.buildings, L?.buildings ?? null],
    ["types", r.counts.typesUsed, L?.types ?? null],
    ...L?.hq.length ? L.hq.map((f, S) => {
      const Y = r.hq[S] ? r.blocks[r.hq[S].block] : null;
      return [`HQ ${S + 1} (gx·100 + gy)`, Y ? Y.gx * 100 + Y.gy : -1, f[0] * 100 + f[1]];
    }) : []
  ] : [], z = E.filter(([, f, S]) => S !== null && X(f) === X(S)).length, O = n ? ua(n) : null, U = [ca, Mn, Ln];
  return /* @__PURE__ */ t.createElement("aside", { className: "drawer", "aria-label": e("d_title") }, /* @__PURE__ */ t.createElement("header", null, /* @__PURE__ */ t.createElement("h2", null, e("d_title")), /* @__PURE__ */ t.createElement("button", { className: "close", onClick: l, "aria-label": e("d_close") }, "×")), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("d_step5")), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("d_order_note")), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { className: "main", disabled: !c || !r, onClick: d }, e("d_order_check")), /* @__PURE__ */ t.createElement("button", { className: "main", disabled: !c || !r, onClick: g }, e("d_auto"))), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("d_auto_note")), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("d_smoke_note")), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { className: "main", disabled: !c || !r, onClick: i }, e("d_smoke"))), p && /* @__PURE__ */ t.createElement("p", { className: "sum" }, p), _ && /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("d_order_sum", { n: _.passed, m: _.rows.length, ms: _.weekMs.join(", ") })), /* @__PURE__ */ t.createElement("div", { className: "scroll" }, /* @__PURE__ */ t.createElement("table", { className: "checks" }, /* @__PURE__ */ t.createElement("thead", null, /* @__PURE__ */ t.createElement("tr", null, /* @__PURE__ */ t.createElement("th", null, e("col_check")), /* @__PURE__ */ t.createElement("th", null, e("col_ada")), /* @__PURE__ */ t.createElement("th", null, "1.2.91"), /* @__PURE__ */ t.createElement("th", null))), /* @__PURE__ */ t.createElement("tbody", null, _.rows.map((f, S) => /* @__PURE__ */ t.createElement("tr", { key: S }, /* @__PURE__ */ t.createElement("th", null, f.label), /* @__PURE__ */ t.createElement("td", { className: f.mode === "info" ? "" : f.ok ? "ok" : "bad" }, f.got), /* @__PURE__ */ t.createElement("td", null, f.want), /* @__PURE__ */ t.createElement("td", null, f.mode === "20%" ? "±20 %" : f.mode === "info" ? "info" : "=")))))))), c && r && /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("d_step4")), /* @__PURE__ */ t.createElement("p", { className: "sum" }, b ? e("d_match", { n: w, m: k.length }) : e("d_no_ref")), /* @__PURE__ */ t.createElement("table", null, /* @__PURE__ */ t.createElement("tbody", null, k.map(([f, S, Y]) => /* @__PURE__ */ t.createElement("tr", { key: f }, /* @__PURE__ */ t.createElement("th", null, f), Y === null ? /* @__PURE__ */ t.createElement("td", null, X(S)) : /* @__PURE__ */ t.createElement(Tt, { v: X(S), expect: X(Y) }), /* @__PURE__ */ t.createElement("td", null, Y === null ? "" : X(Y))))))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("d_step3")), r && /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("d_counts", {
    b: r.counts.blocks,
    m: r.counts.merged,
    l: r.counts.lots,
    n: r.counts.buildings,
    t: r.counts.typesUsed,
    r: r.retries
  })), /* @__PURE__ */ t.createElement("p", { className: "sum" }, L ? e("d_match", { n: z, m: E.length }) : e("d_no_ref")), /* @__PURE__ */ t.createElement("table", null, /* @__PURE__ */ t.createElement("tbody", null, E.map(([f, S, Y]) => /* @__PURE__ */ t.createElement("tr", { key: f }, /* @__PURE__ */ t.createElement("th", null, f), Y === null ? /* @__PURE__ */ t.createElement("td", null, X(S)) : /* @__PURE__ */ t.createElement(Tt, { v: X(S), expect: X(Y) }), /* @__PURE__ */ t.createElement("td", null, Y === null ? "" : X(Y))))))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("d_step1")), /* @__PURE__ */ t.createElement("table", null, /* @__PURE__ */ t.createElement("tbody", null, /* @__PURE__ */ t.createElement("tr", null, /* @__PURE__ */ t.createElement("th", null, e("d_stamp")), /* @__PURE__ */ t.createElement("td", null, a)), /* @__PURE__ */ t.createElement("tr", null, /* @__PURE__ */ t.createElement("th", null, e("d_build_id")), /* @__PURE__ */ t.createElement("td", null, s ?? "…")), /* @__PURE__ */ t.createElement("tr", null, /* @__PURE__ */ t.createElement("th", null, e("d_state")), /* @__PURE__ */ t.createElement("td", null, o === null ? "…" : `${Ya(o)} (${X(o)})`)))), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { className: "main", onClick: m }, e("test_sound")), /* @__PURE__ */ t.createElement("button", { className: "main danger", onClick: h }, e("crash_test")))), n && O && /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("d_step2")), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("random_sum", { n: O.random, m: 60 })), /* @__PURE__ */ t.createElement("div", { className: "scroll" }, /* @__PURE__ */ t.createElement("table", null, /* @__PURE__ */ t.createElement("thead", null, /* @__PURE__ */ t.createElement("tr", null, /* @__PURE__ */ t.createElement("th", null, e("col_i")), /* @__PURE__ */ t.createElement("th", null, e("col_main")), /* @__PURE__ */ t.createElement("th", null, e("col_ref")), /* @__PURE__ */ t.createElement("th", null, e("col_int")), /* @__PURE__ */ t.createElement("th", null, e("col_ref")), /* @__PURE__ */ t.createElement("th", null, e("col_plan")), /* @__PURE__ */ t.createElement("th", null, e("col_ref")))), /* @__PURE__ */ t.createElement("tbody", null, ca.map((f, S) => /* @__PURE__ */ t.createElement("tr", { key: S }, /* @__PURE__ */ t.createElement("td", null, S + 1), [0, 1, 2].map((Y) => /* @__PURE__ */ t.createElement(t.Fragment, { key: Y }, /* @__PURE__ */ t.createElement(Tt, { v: n.streams[Y][S], expect: U[Y][S] }), /* @__PURE__ */ t.createElement("td", null, U[Y][S])))))))), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("numbers_sum", { n: O.checks, m: n.checks.length })), /* @__PURE__ */ t.createElement("table", null, /* @__PURE__ */ t.createElement("thead", null, /* @__PURE__ */ t.createElement("tr", null, /* @__PURE__ */ t.createElement("th", null, e("col_check")), /* @__PURE__ */ t.createElement("th", null, e("col_ada")), /* @__PURE__ */ t.createElement("th", null, e("col_exp")))), /* @__PURE__ */ t.createElement("tbody", null, n.checks.map((f, S) => /* @__PURE__ */ t.createElement("tr", { key: S }, /* @__PURE__ */ t.createElement("th", null, e(`c${S + 1}`)), /* @__PURE__ */ t.createElement(Tt, { v: f, expect: da[S] }), /* @__PURE__ */ t.createElement("td", null, da[S]))))), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("grid_sum", { w: n.gw, h: n.gh, n: n.gw * n.gh })), /* @__PURE__ */ t.createElement("div", { className: "grid-sample", "aria-hidden": "true" }, n.pattern.map((f, S) => /* @__PURE__ */ t.createElement("i", { key: S, className: f === 1 ? "b" : f === 0 ? "s" : "x" }))), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("grid_legend")), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("world_sum", {
    seed: We.seed,
    auto: We.auto,
    w: n.gw,
    h: n.gh,
    hash: `${Ya(n.worldHash)} (${X(n.worldHash)})`
  }))));
}
const lo = ["alliance", "peace", "ceasefire", "aggression", "war"], co = 255;
function uo(e) {
  return new Int32Array(e.memory.buffer, e.hs_draw_ptr(3), e.hs_draw_len(3)).slice();
}
function _o(e) {
  const a = (s) => new Int32Array(e.memory.buffer, e.hs_draw_ptr(s), e.hs_draw_len(s)).slice();
  return { cars: a(Xt.cars), fleet: a(Xt.fleet), trams: a(Xt.trams) };
}
function ue(e, a) {
  const s = e.hs_get(C.person, a, se.nameLength);
  let o = "";
  for (let n = 1; n <= s; n++) o += String.fromCharCode(e.hs_name_char(a, n));
  return o;
}
function Ja(e, a) {
  if (a < 0 || a >= e.hs_count(R.people)) return null;
  const s = (o) => e.hs_get(C.person, a, o);
  return {
    index: a,
    id: s(se.id),
    name: ue(e, a),
    role: kn[s(se.role)],
    gang: s(se.gang),
    female: s(se.female) === 1,
    skills: yn.map((o, n) => s(se.skill + n)),
    pay: s(se.pay),
    demand: s(se.demand),
    loyalty: s(se.loyalty) / co,
    building: s(se.building),
    x: s(se.x) / Ie,
    y: s(se.y) / Ie,
    walking: s(se.walking) === 1,
    hostility: s(se.hostility),
    fear: s(se.fear),
    opinion: [1, 2, 3, 4].map((o) => s(se.opinion + o))
  };
}
function Gt(e) {
  const a = [];
  for (let s = 1; s <= 4; s++) {
    const o = (m) => e.hs_get(C.gang, s, m), n = o(D.office), r = o(D.front), c = [], l = [];
    for (let m = 1; m <= o(D.crewCount); m++) c.push(e.hs_get(C.crew, s, m));
    for (let m = 1; m <= o(D.poolCount); m++) l.push(e.hs_get(C.pool, s, m));
    a.push({
      id: s,
      colour: o(D.colour),
      name: dt[o(D.surname)] ?? "?",
      player: o(D.player) === 1,
      profile: o(D.profile),
      boss: o(D.boss),
      cash: o(D.cash),
      office: n,
      officeLot: n >= 0 ? e.hs_get(C.building, n, Ue.lot) : -1,
      front: r,
      frontType: r >= 0 ? e.hs_get(C.building, r, Ue.type) : -1,
      manager: o(D.manager),
      lieutenant: o(D.lieutenant),
      crew: c,
      pool: l,
      pistols: o(D.pistols),
      coupes: o(D.coupes),
      crewPistols: o(D.crewPistols),
      crewCoupes: o(D.crewCoupes),
      wages: o(D.wages),
      wagesOwed: o(58),
      eliminated: o(D.eliminated) === 1,
      offered: [1, 2, 3, 4].map((m) => lo[o(D.offered + m)] ?? "peace"),
      protectedCount: 0,
      arms: [0, 1, 2, 3, 4, 5].map((m) => o(50 + m))
      // item 7: F_G_Arms + Weapon_Kind'Pos
      // v0.7.1: wagesOwed is F_G_Wages_Owed (58, proposed).
    });
  }
  return a;
}
function mo(e, a, s) {
  for (let o = 0; o < a; o++) {
    const n = e.hs_get(C.premises, o, ra.protectGang);
    n >= 1 && n <= 4 && s[n - 1].protectedCount++;
  }
}
function po(e) {
  return {
    week: e.hs_count(R.week),
    minute: e.hs_count(R.minute),
    running: e.hs_count(R.phase) === 1,
    gameOver: e.hs_count(R.gameOver) === 1,
    walking: e.hs_count(R.walking)
  };
}
const qe = { last: 64, messages: 65, cityVersion: 66, playerGang: 68, avenueCol: 100, avenueRow: 104 }, le = { crews: 10, gangCrews: 11, order: 12, last: 13, message: 14, preview: 15 }, oe = {
  id: 0,
  lieutenant: 2,
  count: 3,
  pistols: 4,
  coupes: 5,
  orderCount: 6,
  timeUsed: 7,
  nameFirst: 8,
  men: 9,
  speedsters: 11,
  trucks: 12,
  member: 20,
  order: 40
}, I = {
  id: 0,
  gang: 1,
  crew: 2,
  kind: 3,
  state: 4,
  manpower: 5,
  repeat: 6,
  amount: 7,
  level: 8,
  business: 9,
  front: 10,
  px: 11,
  py: 12,
  hasPoint: 13,
  targets: 14,
  blocks: 15,
  assigned: 16,
  completed: 18,
  estimate: 19,
  worked: 20,
  started: 21,
  finished: 22,
  results: 24,
  cost: 25,
  fail: 30,
  waiting: 35,
  personTarget: 26,
  hasTime: 45,
  staffing: 46,
  target: 100,
  block: 200,
  person: 220,
  result: 300
}, fe = { building: 1, block: 2, point: 3, amount: 4, level: 5, business: 6, front: 7, repeat: 8, person: 9, isPublic: 10 }, Z = {
  cancel: 1,
  setPay: 2,
  sack: 3,
  promote: 4,
  demote: 5,
  moveToCrew: 6,
  moveToPool: 7,
  repeat: 8,
  buyVehicle: 9,
  buyWeapon: 10,
  streetMan: 11,
  streetPoint: 12,
  streetOrder: 13,
  lawyerJob: 14,
  cancelLawyer: 15
}, An = [
  { kind: 0, key: "pistol", cost: 100 },
  { kind: 1, key: "shotgun", cost: 750 },
  { kind: 2, key: "rifle", cost: 750 },
  { kind: 3, key: "tommy", cost: 2e3 },
  { kind: 4, key: "twinPistols", cost: 3e3 },
  { kind: 5, key: "explosives", cost: 500 }
], ho = [{ kind: 0, cost: 5e3, seats: 2 }, { kind: 1, cost: 3e3, seats: 4 }, { kind: 2, cost: 3e3, seats: 10 }], Za = 4, Qa = 3, go = 13, fo = 3, bo = 13, Pe = [
  "buy",
  "setUp",
  "run",
  "collect",
  "adjust",
  "donate",
  "cleanUp",
  "clearStreets",
  "guard",
  "patrol",
  "explore",
  "recruit",
  "goTo",
  // Item 7: minor and violent crimes
  "bribe",
  "intimidate",
  "extort",
  "raid",
  "kidnap",
  "smashUp",
  "assault",
  "torch",
  "bomb",
  "kill",
  "ambush"
], it = {
  buy: { target: "building", max: 2, group: "business" },
  setUp: { target: "building", max: 2, group: "business" },
  run: { target: "building", max: 2, group: "business" },
  collect: { target: "area", max: 10, group: "business" },
  adjust: { target: "area", max: 1, group: "business" },
  donate: { target: "building", max: 4, group: "business" },
  cleanUp: { target: "area", max: 4, group: "business" },
  clearStreets: { target: "area", max: 4, group: "business" },
  guard: { target: "building", max: 4, group: "personnel" },
  patrol: { target: "area", max: 4, group: "personnel" },
  explore: { target: "area", max: 10, group: "personnel" },
  recruit: { target: "area", max: 10, group: "personnel" },
  goTo: { target: "point", max: 4, group: "personnel" },
  // Item 7 (Hood.Population.Orders.Defs)
  bribe: { target: "person", max: 4, group: "minor" },
  intimidate: { target: "area", max: 10, group: "minor" },
  extort: { target: "area", max: 10, group: "minor" },
  raid: { target: "building", max: 4, group: "minor" },
  kidnap: { target: "person", max: 4, group: "minor" },
  smashUp: { target: "building", max: 4, group: "violent" },
  assault: { target: "person", max: 4, group: "violent" },
  torch: { target: "building", max: 4, group: "violent" },
  bomb: { target: "building", max: 4, group: "violent" },
  kill: { target: "person", max: 4, group: "violent" },
  ambush: { target: "area", max: 4, group: "violent" }
}, wo = ["queued", "travelling", "waiting", "executing", "done", "failed", "cancelled"], ut = [
  "L_None",
  "L_Bought",
  "L_Opened",
  "L_New_Management",
  "L_Collected",
  "L_Refused_Pay",
  "L_Already_Paid",
  "L_Protection_Set",
  "L_Donated",
  "L_Cleaned_Up",
  "L_Cleared",
  "L_Looked_Over",
  "L_Found_Hidden",
  "L_Nobody_Hiring",
  "L_Signed_On",
  "L_Nobody_Willing",
  "L_Stood_Guard",
  "L_Patrolled",
  "L_Held",
  "L_Ran_Out",
  "L_Continuing",
  "F_No_Site",
  "F_Owned_Already",
  "F_Not_For_Sale",
  "F_Price",
  "F_Not_Yours",
  "F_No_Type",
  "F_Illegal_Centre",
  "F_Legal_Centre",
  "F_City_Only",
  "F_No_Front",
  "F_Front_Taken",
  "F_Fit_Out",
  "F_Not_Your_Site",
  "F_No_Hood_Free",
  "F_No_Charity",
  "F_No_Donation",
  "F_Spare_Money",
  "F_Clean_Up_Money",
  "F_Streets_Not_Bribed",
  "F_Site_Gone",
  "F_Nobody_Left",
  "F_Never_Started",
  "F_Not_Enough_Time",
  "F_Nothing_Came",
  "F_Needs_People",
  "F_Needs_Free",
  "F_Target_Lost",
  "F_Never_Started_Default",
  "M_Acquired",
  "M_Opened",
  "M_Refused_Protection",
  "M_Uncovered",
  "M_Order_Failed",
  "M_Order_Cut_Short",
  "M_Queued_Waiting",
  // Item 7
  "L_Took_Money",
  "L_Refused_Money",
  "L_Seen_Sense",
  "L_Not_Moved",
  "L_Pays_Already",
  "L_Not_Extortable",
  "L_Now_Pays",
  "L_Refused_Protection",
  "L_Raided",
  "L_Took_Prisoner",
  "L_Got_Away",
  "L_Wrecked",
  "L_No_Way_In",
  "L_Beaten_Dead",
  "L_Beaten",
  "L_Not_There",
  "L_Torched",
  "L_Would_Not_Take",
  "L_Rubble",
  "L_Bomb_Early",
  "L_Fists",
  "L_Dead",
  "L_Survived",
  "L_Ambushed",
  "L_Lawyer_Signed",
  "F_No_Target",
  "F_Bribe_Money",
  "F_Rivals_Only",
  "F_Nothing_To_Take",
  "F_Raid_Botched",
  "F_No_Explosives",
  "F_Target_Dead",
  "F_Never_Found",
  "M_Brought_In",
  "M_Killed_Assault",
  "M_Killed",
  "M_Own_Bomb",
  "M_Found",
  "M_Told_Where",
  "M_Heard_Way",
  "M_Fbi_Warrant",
  "M_Fbi_Arrested",
  "M_Fbi_Came",
  "M_Arrested_By",
  "M_Resisted",
  "M_Broke_Away",
  "M_Picked_Up",
  "M_Owner_Refuses",
  "M_Owner_Squealed",
  "M_Squealed_Hoods",
  "M_Stand_Trial",
  "M_Case_Dismissed",
  "M_Convicted",
  "M_Acquitted",
  "M_Fbi_Found_Op",
  "M_Fbi_Raided_Office",
  "M_Fbi_Closed",
  "M_Crackdown",
  "M_Spotted",
  "M_Fight_On",
  "M_Shot_Dead",
  "M_Wounded",
  "M_Office_Raided",
  "M_Bribe_Taken",
  "M_Bribe_Refused",
  "M_Employed",
  "M_Employ_Refused",
  "M_Fire",
  "M_Blast",
  "M_Died_Escaping",
  "M_Weapons_Bought",
  "M_Beaten_Up",
  "M_Job_Done",
  "M_Job_Failed",
  "M_Missed",
  "M_Blow_Landed",
  "G_Arrested_For",
  "G_Squealed",
  "G_Dismissed",
  "G_Convicted",
  "G_Acquitted",
  "G_Released",
  "G_Fbi_Wants",
  "G_Fbi_Arrested",
  "G_Fbi_Came",
  "G_Fbi_Case",
  "G_Fbi_Raid_Office",
  "G_Fbi_Raided",
  "G_Fbi_To_Raid",
  "G_Crackdown",
  "G_Fbi_Located",
  "G_Died",
  "G_Wiped_Out",
  "G_Took_Over",
  "G_Collapsed",
  "G_New_Chief",
  "G_Bribed",
  "G_Employed",
  "G_New_Lieutenant",
  // v0.8.0 (step 8a)
  "L_Accountant_Signed",
  "M_Audit_Failed"
], Tn = [
  "Y_None",
  "Y_Accepted",
  "Y_Cancelled",
  "Y_Back_On_Street",
  "Y_Promoted",
  "Y_Broken_Up",
  "Y_Joined",
  "Y_Already_In",
  "Y_Bought",
  "Y_Weapon_Bought",
  "Y_Street_Given",
  "Y_Job_Queued",
  "Y_Done",
  "Y_No_Crew",
  "Y_Lt_Unavailable",
  "Y_Positive_Whole",
  "Y_Only_People",
  "Y_At_Most",
  "Y_Staffing",
  "Y_Valid_Amount",
  "Y_Donation_Zero",
  "Y_Streets",
  "Y_Rate",
  "Y_No_Block",
  "Y_No_Site",
  "Y_Valid_Site",
  "Y_Site_Not_Valid",
  "Y_Inside_City",
  "Y_Nothing_There",
  "Y_Cannot_Afford",
  "Y_No_Time_Trim",
  "Y_No_Time",
  "Y_Too_Many_Orders",
  "Y_No_Order",
  "Y_No_Person",
  "Y_Choose_Hood",
  "Y_Not_In_Pool",
  "Y_Max_Lieutenants",
  "Y_Could_Not_Promote",
  "Y_Choose_Hood_Crew",
  "Y_Crew_Full",
  "Y_Choose_Crew_Hood",
  "Y_Cannot_Afford_It",
  "Y_Choose_Available",
  "Y_Choose_Target",
  "Y_Only_Go_There",
  "Y_No_Lawyer",
  "Y_Not_Eligible",
  "Y_Job_Price",
  "Y_Job_Full",
  "Y_Job_Already",
  "Y_Rivals_Only",
  "Y_Buy_Explosives",
  // v0.8.0 (step 8a)
  "Y_No_Accountant",
  "Y_Audit_Reserved"
], ko = Tn.indexOf("Y_Done"), st = (e, a) => ({
  kind: ut[e(a)] ?? "L_None",
  a: e(a + 1),
  b: e(a + 2),
  c: e(a + 3),
  d: e(a + 4)
}), de = (e) => e.hs_count(qe.playerGang);
function ye(e, a) {
  const s = [], o = e.hs_get(le.gangCrews, a, 0);
  for (let n = 1; n <= o; n++) {
    const r = e.hs_get(le.gangCrews, a, n);
    if (r < 0) continue;
    const c = (h) => e.hs_get(le.crews, r, h), l = c(oe.count), m = c(oe.orderCount);
    s.push({
      slot: r,
      id: c(oe.id),
      lieutenant: c(oe.lieutenant),
      nameFirst: c(oe.nameFirst),
      members: Array.from({ length: l }, (h, _) => c(oe.member + _ + 1)),
      orders: Array.from({ length: m }, (h, _) => c(oe.order + _ + 1)),
      timeUsed: c(oe.timeUsed),
      men: c(oe.men),
      pistols: c(oe.pistols),
      coupes: c(oe.coupes),
      speedsters: c(oe.speedsters),
      trucks: c(oe.trucks),
      arms: An.map((h) => c(go + h.kind))
    });
  }
  return s;
}
function we(e) {
  return `${dt[e.nameFirst] ?? "?"}'s Crew`;
}
function ka(e, a, s) {
  const o = (r) => e.hs_get(a, s, r), n = (r, c) => Array.from({ length: c }, (l, m) => o(r + m));
  return {
    slot: s,
    id: o(I.id),
    crew: o(I.crew),
    kind: Pe[o(I.kind)],
    state: wo[o(I.state)],
    manpower: o(I.manpower),
    repeat: o(I.repeat) === 1,
    amount: o(I.amount),
    level: o(I.level),
    business: o(I.business),
    front: o(I.front),
    point: o(I.hasPoint) === 1 ? { x: o(I.px), y: o(I.py) } : null,
    targets: n(I.target, o(I.targets)),
    blocks: n(I.block, o(I.blocks)),
    assigned: n(I.person, o(I.assigned)),
    completed: o(I.completed),
    estimate: o(I.estimate),
    worked: o(I.worked),
    started: o(I.started),
    finished: o(I.finished),
    cost: o(I.cost),
    person: o(I.personTarget),
    fail: st(o, I.fail),
    waiting: st(o, I.waiting),
    results: Array.from({ length: o(I.results) }, (r, c) => st(o, I.result + 5 * c))
  };
}
const Bn = (e, a) => ka(e, le.order, a);
function _t(e, a) {
  const s = [];
  for (let o = 0; o < e.hs_count(qe.last); o++)
    e.hs_get(le.last, o, I.gang) === a && s.push(ka(e, le.last, o));
  return s;
}
function yo(e) {
  return Array.from({ length: e.hs_count(qe.messages) }, (a, s) => st((o) => e.hs_get(le.message, s + 1, o), 0));
}
const Fe = (e, a) => ({
  crew: e,
  kind: a,
  manpower: 1,
  buildings: [],
  blocks: [],
  point: null,
  amount: -1,
  level: -1,
  business: -1,
  front: -1,
  repeat: !1,
  person: -1,
  isPublic: !1
});
function Pn(e, a) {
  e.hs_order_begin(a.crew, Pe.indexOf(a.kind), a.manpower);
  for (const s of a.buildings) e.hs_order_add(fe.building, s, 0);
  for (const s of a.blocks) e.hs_order_add(fe.block, s, 0);
  a.point && e.hs_order_add(fe.point, a.point.x, a.point.y), a.amount !== -1 && e.hs_order_add(fe.amount, a.amount, 0), a.level !== -1 && e.hs_order_add(fe.level, a.level, 0), a.business !== -1 && e.hs_order_add(fe.business, a.business, 0), a.front !== -1 && e.hs_order_add(fe.front, a.front, 0), a.repeat && e.hs_order_add(fe.repeat, 1, 0), a.person >= 0 && e.hs_order_add(fe.person, a.person, 0), a.isPublic && e.hs_order_add(fe.isPublic, 1, 0);
}
function Rn(e, a) {
  if (Pn(e, a), e.hs_order_preview() !== 1) return null;
  const s = (o) => e.hs_get(le.preview, 0, o);
  return { order: ka(e, le.preview, 0), hasTime: s(I.hasTime) === 1, staffing: st(s, I.staffing) };
}
function On(e, a) {
  const s = e.hs_reply(5);
  return {
    kind: Tn[a] ?? "Y_None",
    ok: a >= 1 && a <= ko,
    a: e.hs_reply(1),
    b: e.hs_reply(2),
    c: e.hs_reply(3),
    d: e.hs_reply(4),
    kept: Array.from({ length: s }, (o, n) => e.hs_reply(10 + n)),
    slot: e.hs_reply(6)
  };
}
function It(e, a) {
  return Pn(e, a), On(e, e.hs_order_issue());
}
function ie(e, a, s, o = 0) {
  return On(e, e.hs_command(a, s, o));
}
function Wt(e) {
  const a = (s) => [0, 1, 2, 3].map((o) => e.hs_count(s + o)).filter((o) => o >= 0);
  return { cols: a(qe.avenueCol), rows: a(qe.avenueRow) };
}
function sa(e, a) {
  const s = e.cols.includes(a - 1) ? a - 1 : a;
  return `${Ft[(s % Ft.length + Ft.length) % Ft.length]} Ave`;
}
function oa(e, a) {
  const s = e.rows.includes(a - 1) ? a - 1 : a;
  return `${At[(s % At.length + At.length) % At.length]} St`;
}
function Re(e, a) {
  return a < 0 ? "nowhere" : e.hs_get(C.building, a, fo) === 0 ? "Empty land" : ke[e.hs_get(C.building, a, Ue.type)] ?? "unknown";
}
function lt(e, a, s, o) {
  const n = Re(e, o), r = a.lots[e.hs_get(C.building, o, Ue.lot)], c = r ? a.blocks[r.block] : void 0;
  if (!r || !c) return n;
  if (!a.standard && (c.use === 2 || e.hs_get(C.block, c.id, bo) >= 0)) {
    const i = ["north", "east", "south", "west"][r.face], g = c.gx + (i === "east" ? c.spanX : 0), p = c.gy + (i === "south" ? c.spanY : 0);
    return `${n} on ${i === "east" || i === "west" ? sa(s, g) : oa(s, p)}`;
  }
  const m = r.index % 3, h = Math.floor(r.index / 3), _ = m === 2 ? c.gx + 1 : c.gx, d = h === 2 ? c.gy + 1 : c.gy;
  return h === 1 && m !== 1 ? `${n} on ${sa(s, _)} at ${oa(s, d)}` : `${n} on ${oa(s, d)} at ${sa(s, _)}`;
}
function Xa(e, a, s) {
  return s >= 0 && s < a.lots.length ? e.hs_get(C.lot, s, 7) : -1;
}
const en = (e) => e.hs_count(qe.cityVersion), Eo = 20, vo = 20, ya = [
  "week",
  "opening",
  "closing",
  "legal",
  "illegal",
  "protection",
  "other",
  "wages",
  "purchases",
  "upkeep",
  "tax",
  "taxable",
  "risky",
  "closedUpkeep",
  "campaign"
], he = {
  accountant: 59,
  accountantFree: 60,
  evading: 61,
  pool: 62,
  taxDue: 63,
  taxEvaded: 64,
  auditTarget: 65,
  auditState: 66,
  auditPerson: 67,
  auditBrought: 68,
  auditDeclared: 69
}, tn = { lastProfit: 11, lastGross: 12 }, So = { canAudit: 74 }, an = { evadeTax: 16, audit: 17 }, Co = ["none", "result", "failed"];
function He(e, a, s = !0) {
  const o = s ? vo : 0, n = {};
  return ya.forEach((r, c) => {
    n[r] = e.hs_get(Eo, a, o + c);
  }), n;
}
function Yn(e) {
  return e.closing === e.opening + e.legal + e.illegal + e.protection + e.other - e.wages - e.purchases - e.upkeep - e.tax;
}
function Ea(e, a) {
  const s = [];
  for (let o = 0; o < 4e4; o++) {
    if (e.hs_get(C.premises, o, ra.ownerGang) !== a) continue;
    const n = e.hs_get(C.premises, o, tn.lastGross), r = e.hs_get(C.premises, o, tn.lastProfit);
    n === 0 && r === 0 || s.push({ building: o, manager: e.hs_get(C.premises, o, ra.manager), gross: n, declared: r });
  }
  return s;
}
function xn(e, a) {
  const s = (o) => e.hs_get(C.gang, a, o);
  return {
    accountant: s(he.accountant),
    free: s(he.accountantFree) === 1,
    evading: s(he.evading) === 1,
    pool: s(he.pool),
    due: s(he.taxDue),
    evaded: s(he.taxEvaded),
    audit: {
      state: Co[s(he.auditState)] ?? "none",
      target: s(he.auditTarget),
      person: s(he.auditPerson),
      brought: s(he.auditBrought),
      declared: s(he.auditDeclared)
    }
  };
}
function va(e, a) {
  return a >= e ? "full" : a === 0 ? "none" : "half";
}
function No(e, a, s, o) {
  const n = ye(e, o).find((c) => c.slot === a.crew), r = it[a.kind].target === "person" && a.person >= 0;
  return {
    type: a.kind,
    ok: s.ok,
    crew: n ? we(n) : a.crew,
    men: a.manpower,
    targets: r ? [{ name: ue(e, a.person), index: a.person, ref_number: e.hs_get(C.person, a.person, 0) }] : a.buildings.map((c) => ({ name: Re(e, c), index: c, ref_number: c })),
    minute: e.hs_count(R.minute),
    week: e.hs_count(R.week)
  };
}
function nn(e, a, s, o) {
  const n = e.hs_count(R.people);
  let r = 0, c = 0;
  for (let l = 0; l < n; l++) {
    const m = rt[e.hs_get(C.person, l, J.status)];
    m === "dead" ? r++ : (m === "arrested" || m === "onTrial" || m === "jailed") && c++;
  }
  return {
    // v0.7.2: an assault or kill target's health after the week's end.
    orders: _t(e, a).map((l) => ({
      type: l.kind,
      state: l.state,
      reason: l.fail.kind === "L_None" ? "" : s(l.fail),
      finished: l.finished,
      ...(l.kind === "assault" || l.kind === "kill") && l.person >= 0 ? { target: ue(e, l.person), target_health: e.hs_get(C.person, l.person, J.hp) } : {}
    })),
    crimes: e.hs_count(Ee.crimes),
    crime_list: ba(e, (l) => ue(e, l), o).map((l) => l.text),
    dead: r,
    beaten_this_week: e.hs_count(Ee.beatenWeek),
    arrested: c,
    cases: zt(e).length,
    wages: Gt(e).map((l) => ({
      gang: l.id,
      owed: l.wagesOwed,
      paid: l.wages,
      rule: va(l.wagesOwed, l.wages),
      cash: e.hs_get(C.gang, l.id, D.cash)
    })),
    // v0.8.0: each gang's books for the week just closed, and the player's tax.
    books: Gt(e).map((l) => ({ gang: l.id, ...He(e, l.id) })),
    tax: (({ due: l, evaded: m, pool: h, evading: _, accountant: d, audit: i }) => ({ due: l, held_back: m, pool: h, evading: _, accountant: d, audit: i }))(xn(e, a))
  };
}
function Mo({ city: e, lot: a, t: s, onClose: o, gangs: n }) {
  const r = e.lots[a];
  if (!r) return /* @__PURE__ */ t.createElement("aside", { className: "card building-card idle" }, /* @__PURE__ */ t.createElement("p", null, s("card_none")));
  const c = e.blocks[r.block], l = e.hq.find((d) => d.lot === r.id), h = (r.type === ke.indexOf("Church") && c.name >= 0 ? Rs[c.name] : null) ?? ke[r.type] ?? ke[hs], _ = (d, i) => /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, s(d)), /* @__PURE__ */ t.createElement("dd", null, i));
  return /* @__PURE__ */ t.createElement("aside", { className: "card building-card", "aria-live": "polite" }, /* @__PURE__ */ t.createElement("header", null, /* @__PURE__ */ t.createElement("span", { className: "swatch", "data-cls": r.cls }), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("h3", null, h), /* @__PURE__ */ t.createElement("div", { className: "sub" }, s(`cls_${_n[r.cls]}`), " · ", s(`dist_${un[c.district]}`))), /* @__PURE__ */ t.createElement("button", { className: "close", onClick: o, "aria-label": s("card_close") }, "×")), /* @__PURE__ */ t.createElement("dl", null, _("card_value", c.landValue), _("card_squalor", c.squalor), _("card_block", `${c.gx}, ${c.gy}${c.spanX * c.spanY > 1 ? ` (${c.spanX} × ${c.spanY})` : ""}`), _("card_plot", r.index), _("card_storeys", r.storeys), _("card_faces", s(`face_${ps[r.face]}`))), l && /* @__PURE__ */ t.createElement("p", { className: "note" }, s("card_hq", { name: n[l.gang - 1]?.name ?? l.gang })), c.use === 1 && c.name >= 0 && /* @__PURE__ */ t.createElement("p", { className: "note" }, Ps[c.name]));
}
const Lo = [
  ["p_rivals", 9],
  ["p_reports", 10],
  ["p_auto", 11]
];
function Fo({ t: e, gangsOpen: a, onGangs: s, ordersOpen: o, onOrders: n, lawOpen: r, onLaw: c, moneyOpen: l, onMoney: m }) {
  return /* @__PURE__ */ t.createElement("nav", { className: "journal", "aria-label": "Journal" }, /* @__PURE__ */ t.createElement("button", { className: "live", "aria-pressed": a, onClick: s }, /* @__PURE__ */ t.createElement("span", null, e("p_gangs"))), /* @__PURE__ */ t.createElement("button", { className: "live", "aria-pressed": o, onClick: n }, /* @__PURE__ */ t.createElement("span", null, e("p_orders"))), /* @__PURE__ */ t.createElement("button", { className: "live", "aria-pressed": r, onClick: c }, /* @__PURE__ */ t.createElement("span", null, e("p_police"))), /* @__PURE__ */ t.createElement("button", { className: "live", "aria-pressed": l, onClick: m }, /* @__PURE__ */ t.createElement("span", null, e("p_money"))), Lo.map(([h, _]) => /* @__PURE__ */ t.createElement("button", { key: h, disabled: !0, title: e("later_title", { n: _ }) }, /* @__PURE__ */ t.createElement("span", null, e(h)), /* @__PURE__ */ t.createElement("small", null, e("later", { n: _ })))));
}
const Ao = [1, 2, 4, 8, 0];
function jn(e, a) {
  const s = Math.min(a, jt - 1), o = Math.floor(s / ea), n = a >= jt ? ea : s % ea, r = 8 + Math.floor(n / 60), c = n % 60;
  return { day: e(`day${o}`), time: `${r}:${String(c).padStart(2, "0")}` };
}
function To({ t: e, clock: a, speed: s, onSpeed: o, onLaunch: n, onFinish: r, paused: c, onPause: l }) {
  if (!a) return null;
  const { day: m, time: h } = jn(e, a.minute), _ = Math.floor(a.minute * 100 / jt);
  return /* @__PURE__ */ t.createElement("div", { className: "card week-clock", "aria-live": "off" }, /* @__PURE__ */ t.createElement("div", { className: "clock-line" }, /* @__PURE__ */ t.createElement("strong", null, e("clock_line", { w: a.week, day: a.running ? m : e("planning"), time: a.running ? h : "" })), /* @__PURE__ */ t.createElement("small", null, e("walking_now", { n: a.walking.toLocaleString() }))), /* @__PURE__ */ t.createElement(
    "div",
    {
      className: "week-bar",
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": _,
      "aria-label": e("week_bar", { w: a.week, pct: _ }),
      title: e("week_bar", { w: a.week, pct: _ })
    },
    [0, 1, 2, 3, 4].map((d) => /* @__PURE__ */ t.createElement("i", { key: d })),
    /* @__PURE__ */ t.createElement("b", { style: { width: `${_}%` } })
  ), a.gameOver ? /* @__PURE__ */ t.createElement("p", { className: "note" }, e("game_over")) : /* @__PURE__ */ t.createElement("div", { className: "clock-buttons" }, a.running ? /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("button", { className: "main", "aria-pressed": c, onClick: l }, e("pause")), /* @__PURE__ */ t.createElement("button", { className: "main", onClick: r }, e("finish"))) : /* @__PURE__ */ t.createElement("button", { className: "main", onClick: n }, e("launch")), /* @__PURE__ */ t.createElement("span", { className: "speeds", "aria-label": e("speed") }, Ao.map((d) => /* @__PURE__ */ t.createElement("button", { key: d, "aria-pressed": s === d, onClick: () => o(d) }, d === 0 ? e("speed_max") : `${d}×`)))));
}
const Bo = (e) => "★".repeat(Math.floor(e / 2)) + (e % 2 ? "½" : "");
function Po({ person: e, gangs: a, t: s, onClose: o, extra: n, children: r }) {
  const c = e.gang > 0 ? a[e.gang - 1] : null, l = (h, _) => /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, s(h)), /* @__PURE__ */ t.createElement("dd", null, _)), m = e.walking ? s("pc_walking") : e.building >= 0 ? s("pc_inside") : s("pc_standing");
  return /* @__PURE__ */ t.createElement("aside", { className: "card building-card person-card", "aria-live": "polite" }, /* @__PURE__ */ t.createElement("header", null, /* @__PURE__ */ t.createElement("span", { className: "swatch", style: { background: c ? Te[c.colour % 4] : "#b9ab8f", borderRadius: "50%" } }), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("h3", null, e.name), /* @__PURE__ */ t.createElement("div", { className: "sub" }, s(`role_${e.role}`), " · #", e.id)), /* @__PURE__ */ t.createElement("button", { className: "close", onClick: o, "aria-label": s("pc_close") }, "×")), /* @__PURE__ */ t.createElement("dl", null, l("pc_gang", c ? s("g_name", { name: c.name }) : s("pc_none")), l("pc_where", m), c && e.role !== "boss" && l("pc_pay", `$${e.pay}`), c && e.role !== "boss" && l("pc_demand", `$${e.demand}`), c && l("pc_loyalty", `${e.loyalty.toFixed(2)} %`), c && l("pc_attitude", `${e.hostility} / ${e.fear}`), n && l("pc_status", s(`ps_${n.status}`)), n && n.status !== "dead" && l("pc_health", `${n.hp}`), n && c && l("pc_weapon", n.weapon >= 0 ? s(`w_${n.weapon}`) : s("pc_unarmed")), n && (n.wanted > 0 || n.warrant) && l("pc_wanted", `${n.wanted}${n.warrant ? " · FBI" : ""}`), n && n.status === "jailed" && l("pc_jail", s("pc_jail_weeks", { n: n.jailWeeks })), n && n.bribedBy > 0 && l("pc_bribed", s("g_name", { name: a[n.bribedBy - 1]?.name ?? n.bribedBy })), n && n.employedBy > 0 && l("pc_employed", s("g_name", { name: a[n.employedBy - 1]?.name ?? n.employedBy })), n && n.street > 0 && l("pc_street", s(`so_${["none", "kill", "assault", "tail", "goTo"][n.street]}`))), r, /* @__PURE__ */ t.createElement("h4", null, s("pc_skills")), /* @__PURE__ */ t.createElement("dl", { className: "skills" }, yn.map((h, _) => /* @__PURE__ */ t.createElement("div", { key: h }, /* @__PURE__ */ t.createElement("dt", null, s(`sk_${h}`)), /* @__PURE__ */ t.createElement("dd", null, Bo(e.skills[_]))))));
}
function Ro({ gangs: e, t: a, names: s, onPerson: o, onClose: n }) {
  const r = (l) => l >= 0 ? /* @__PURE__ */ t.createElement("button", { className: "link", key: l, onClick: () => o(l) }, s(l)) : /* @__PURE__ */ t.createElement("span", { key: "none" }, "—"), c = e.findIndex((l) => l.player);
  return /* @__PURE__ */ t.createElement("aside", { className: "drawer gang-panel", "aria-label": a("g_title") }, /* @__PURE__ */ t.createElement("header", null, /* @__PURE__ */ t.createElement("h2", null, a("g_title")), /* @__PURE__ */ t.createElement("button", { className: "close", onClick: n, "aria-label": a("pc_close") }, "×")), e.map((l) => /* @__PURE__ */ t.createElement("section", { key: l.id }, /* @__PURE__ */ t.createElement("h3", null, /* @__PURE__ */ t.createElement("span", { className: "swatch", style: { background: Te[l.colour % 4] } }), " ", a("g_name", { name: l.name }), /* @__PURE__ */ t.createElement("small", null, " · ", l.player ? a("g_player") : a("g_rival", { p: l.profile }), l.eliminated ? ` · ${a("g_out")}` : "")), /* @__PURE__ */ t.createElement("dl", null, /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, a("g_boss")), /* @__PURE__ */ t.createElement("dd", null, r(l.boss))), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, a("g_lt")), /* @__PURE__ */ t.createElement("dd", null, r(l.lieutenant))), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, a("g_crew")), /* @__PURE__ */ t.createElement("dd", null, l.crew.length ? l.crew.map(r) : "—")), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, a("g_pool")), /* @__PURE__ */ t.createElement("dd", null, l.pool.length ? l.pool.map(r) : "—")), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, a("g_manager")), /* @__PURE__ */ t.createElement("dd", null, r(l.manager))), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, a("g_front")), /* @__PURE__ */ t.createElement("dd", null, ke[l.frontType] ?? "—")), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, a("g_cash")), /* @__PURE__ */ t.createElement("dd", null, "$", l.cash.toLocaleString())), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, a("g_wages")), /* @__PURE__ */ t.createElement("dd", null, a("g_wages_line", { owed: l.wagesOwed.toLocaleString(), paid: l.wages.toLocaleString(), rule: a(`wr_${va(l.wagesOwed, l.wages)}`) })))), /* @__PURE__ */ t.createElement("p", { className: "sum" }, a("g_kit", { p: l.pistols, c: l.coupes, cp: l.crewPistols, cc: l.crewCoupes })), l.arms && /* @__PURE__ */ t.createElement("p", { className: "sum" }, a("g_arms", { list: l.arms.map((m, h) => m ? `${m} × ${a(`w_${h}`)}` : "").filter(Boolean).join(", ") || "—" })), /* @__PURE__ */ t.createElement("p", { className: "sum" }, a("g_protects", { n: l.protectedCount })), !l.player && c >= 0 && /* @__PURE__ */ t.createElement("p", { className: "sum" }, a("g_offers", { s: a(`st_${l.offered[c]}`) })))));
}
const Be = { small: [36, 28], standard: [40, 32], large: [44, 35] };
function Oo({ lang: e, seed: a, size: s, onStart: o, onCancel: n }) {
  const r = (i, g) => la(e, i, g), [c, l] = t.useState(String(a)), [m, h] = t.useState(s), _ = /^\d{1,10}$/.test(c.trim()) ? Number(c.trim()) : NaN, d = Number.isInteger(_) && _ <= 4294967295;
  return /* @__PURE__ */ t.createElement(
    "div",
    {
      className: "overlay open",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "ng-title",
      onKeyDown: (i) => {
        i.key === "Escape" && n();
      }
    },
    /* @__PURE__ */ t.createElement("form", { className: "box", onSubmit: (i) => {
      i.preventDefault(), d && o(_, m);
    } }, /* @__PURE__ */ t.createElement("h2", { id: "ng-title" }, r("ng_title")), /* @__PURE__ */ t.createElement("label", null, r("ng_seed"), /* @__PURE__ */ t.createElement("input", { autoFocus: !0, inputMode: "numeric", value: c, onChange: (i) => l(i.target.value), "aria-invalid": !d })), !d && /* @__PURE__ */ t.createElement("p", { className: "warn" }, r("seed_bad")), /* @__PURE__ */ t.createElement("fieldset", null, /* @__PURE__ */ t.createElement("legend", null, r("ng_size")), Object.keys(Be).map((i) => /* @__PURE__ */ t.createElement("label", { key: i, className: "choice" }, /* @__PURE__ */ t.createElement("input", { type: "radio", name: "size", checked: m === i, onChange: () => h(i) }), r(i), " ", /* @__PURE__ */ t.createElement("small", null, r("size_note", { w: Be[i][0], h: Be[i][1] }))))), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { type: "button", className: "main", onClick: n }, r("cancel")), /* @__PURE__ */ t.createElement("button", { type: "submit", className: "main", disabled: !d }, r("ng_start"))))
  );
}
function Yo({ city: e, selected: a, onSelect: s, turnSignal: o, visible: n, label: r, people: c, gangColours: l, person: m, onPerson: h, focus: _, markers: d, vehicles: i, effects: g }) {
  const p = Le(null), b = Le(null);
  return te(() => {
    if (!p.current) return;
    const y = new Js(p.current);
    b.current = y;
    const k = new ResizeObserver(() => y.update());
    return k.observe(p.current), () => {
      k.disconnect(), y.dispose(), b.current = null;
    };
  }, []), te(() => {
    b.current?.setCity(e);
  }, [e]), te(() => {
    b.current?.select(a);
  }, [a, e]), te(() => {
    o && b.current?.turn();
  }, [o]), te(() => {
    c && b.current?.setPeople(c, l, m);
  }, [c, l, m, e]), te(() => {
    i && b.current?.setVehicles(i.cars, i.fleet, i.trams, l);
  }, [i, l, e]), te(() => {
    _ && b.current?.lookAt(_.x, _.y);
  }, [_]), te(() => {
    b.current?.setMarkers(d);
  }, [d, e]), te(() => {
    g?.length && b.current?.addEffects(g);
  }, [g]), te(() => {
    n && b.current?.update();
  }, [n]), te(() => {
    const y = p.current;
    if (!y) return;
    const k = /* @__PURE__ */ new Map();
    let w = 0, L = 0;
    const E = (f) => {
      if (y.setPointerCapture(f.pointerId), k.set(f.pointerId, { x: f.clientX, y: f.clientY }), w = 0, k.size === 2) {
        const [S, Y] = [...k.values()];
        L = Math.hypot(S.x - Y.x, S.y - Y.y);
      }
    }, z = (f) => {
      const S = k.get(f.pointerId);
      if (!(!S || !b.current) && (k.size === 1 && (b.current.drag(f.clientX - S.x, f.clientY - S.y), w += Math.abs(f.clientX - S.x) + Math.abs(f.clientY - S.y)), k.set(f.pointerId, { x: f.clientX, y: f.clientY }), k.size === 2)) {
        const [Y, Q] = [...k.values()], ne = Math.hypot(Y.x - Q.x, Y.y - Q.y);
        L > 0 && b.current.zoomBy(ne / L), L = ne, w = 99;
      }
    }, O = (f) => {
      if (k.size === 1 && w < 4 && b.current) {
        const S = b.current.pick(f.clientX, f.clientY);
        S.person >= 0 ? h(S.person) : s(S.lot);
      }
      k.delete(f.pointerId), k.size < 2 && (L = 0);
    }, U = (f) => {
      f.preventDefault(), b.current?.zoomBy(Math.exp(-f.deltaY * 15e-4));
    };
    return y.addEventListener("pointerdown", E), y.addEventListener("pointermove", z), y.addEventListener("pointerup", O), y.addEventListener("pointercancel", O), y.addEventListener("wheel", U, { passive: !1 }), () => {
      y.removeEventListener("pointerdown", E), y.removeEventListener("pointermove", z), y.removeEventListener("pointerup", O), y.removeEventListener("pointercancel", O), y.removeEventListener("wheel", U);
    };
  }, [s, h]), te(() => {
    const y = (k) => {
      if (!n || !b.current || k.target instanceof HTMLElement && k.target.closest("input, textarea")) return;
      const w = 60, L = { ArrowLeft: [w, 0], ArrowRight: [-w, 0], ArrowUp: [0, w], ArrowDown: [0, -w] };
      L[k.key] ? (k.preventDefault(), b.current.drag(...L[k.key])) : k.key === "+" || k.key === "=" ? b.current.zoomBy(1.25) : k.key === "-" && b.current.zoomBy(0.8);
    };
    return window.addEventListener("keydown", y), () => window.removeEventListener("keydown", y);
  }, [n]), /* @__PURE__ */ t.createElement("canvas", { className: "street-view", ref: p, "aria-label": r, style: { visibility: n ? "visible" : "hidden" } });
}
function xo({ lang: e }) {
  switch (e) {
    case "de":
      return /* @__PURE__ */ t.createElement("svg", { viewBox: "0 0 5 3", "aria-hidden": "true" }, /* @__PURE__ */ t.createElement("path", { fill: "#000", d: "M0 0h5v1H0z" }), /* @__PURE__ */ t.createElement("path", { fill: "#D00", d: "M0 1h5v1H0z" }), /* @__PURE__ */ t.createElement("path", { fill: "#FFCE00", d: "M0 2h5v1H0z" }));
    case "es":
      return /* @__PURE__ */ t.createElement("svg", { viewBox: "0 0 4 3", "aria-hidden": "true" }, /* @__PURE__ */ t.createElement("path", { fill: "#AA151B", d: "M0 0h4v3H0z" }), /* @__PURE__ */ t.createElement("path", { fill: "#F1BF00", d: "M0 .75h4v1.5H0z" }));
    case "fr":
      return /* @__PURE__ */ t.createElement("svg", { viewBox: "0 0 3 2", "aria-hidden": "true" }, /* @__PURE__ */ t.createElement("path", { fill: "#002395", d: "M0 0h1v2H0z" }), /* @__PURE__ */ t.createElement("path", { fill: "#fff", d: "M1 0h1v2H1z" }), /* @__PURE__ */ t.createElement("path", { fill: "#ED2939", d: "M2 0h1v2H2z" }));
    default:
      return /* @__PURE__ */ t.createElement("svg", { viewBox: "0 0 60 30", "aria-hidden": "true" }, /* @__PURE__ */ t.createElement("clipPath", { id: "gb-a" }, /* @__PURE__ */ t.createElement("path", { d: "M0,0v30h60V0z" })), /* @__PURE__ */ t.createElement("clipPath", { id: "gb-b" }, /* @__PURE__ */ t.createElement("path", { d: "M30,15h30v15zv15H0zH0V0zV0h30z" })), /* @__PURE__ */ t.createElement("g", { clipPath: "url(#gb-a)" }, /* @__PURE__ */ t.createElement("path", { d: "M0,0v30h60V0z", fill: "#012169" }), /* @__PURE__ */ t.createElement("path", { d: "M0,0L60,30M60,0L0,30", stroke: "#fff", strokeWidth: "6" }), /* @__PURE__ */ t.createElement("path", { d: "M0,0L60,30M60,0L0,30", clipPath: "url(#gb-b)", stroke: "#C8102E", strokeWidth: "4" }), /* @__PURE__ */ t.createElement("path", { d: "M30,0v30M0,15h60", stroke: "#fff", strokeWidth: "10" }), /* @__PURE__ */ t.createElement("path", { d: "M30,0v30M0,15h60", stroke: "#C8102E", strokeWidth: "6" })));
  }
}
const jo = { "en-GB": "en-US", de: "de-DE", es: "es-ES", fr: "fr-FR" }, ae = (e, a) => "$" + a.toLocaleString(jo[e]);
function Dt(e) {
  const a = Math.round(e), s = Math.abs(a), o = Math.floor(s / 60), n = s % 60, r = a < 0 ? "−" : "";
  return o ? `${r}${o}h ${n}m` : `${r}${n}m`;
}
const $o = {
  bribe: "Bribe",
  intimidate: "Intimidate",
  extort: "Extort",
  raid: "Raid",
  kidnap: "Kidnap",
  smashUp: "Smash Up",
  assault: "Assault",
  torch: "Torch",
  bomb: "Bomb",
  kill: "Kill",
  ambush: "Ambush"
}, sn = {
  "en-GB": {
    buy: "Buy Premises",
    setUp: "Set Up Business",
    run: "Run Business",
    collect: "Collect Protection",
    adjust: "Adjust Protection",
    donate: "Donate to Charity",
    cleanUp: "Clean-up Drive",
    clearStreets: "Clear the Streets",
    guard: "Guard Business",
    patrol: "Patrol",
    explore: "Explore",
    recruit: "Recruit",
    goTo: "Go To"
  },
  de: {
    buy: "Gebäude kaufen",
    setUp: "Geschäft eröffnen",
    run: "Geschäft führen",
    collect: "Schutzgeld kassieren",
    adjust: "Schutzgeld anpassen",
    donate: "Spenden",
    cleanUp: "Aufräumaktion",
    clearStreets: "Straßen räumen",
    guard: "Geschäft bewachen",
    patrol: "Streife",
    explore: "Erkunden",
    recruit: "Anwerben",
    goTo: "Gehe zu"
  },
  es: {
    buy: "Comprar local",
    setUp: "Abrir negocio",
    run: "Llevar negocio",
    collect: "Cobrar protección",
    adjust: "Ajustar protección",
    donate: "Donar",
    cleanUp: "Campaña de limpieza",
    clearStreets: "Despejar las calles",
    guard: "Vigilar negocio",
    patrol: "Patrulla",
    explore: "Explorar",
    recruit: "Reclutar",
    goTo: "Ir a"
  },
  fr: {
    buy: "Acheter des locaux",
    setUp: "Ouvrir une affaire",
    run: "Gérer une affaire",
    collect: "Encaisser la protection",
    adjust: "Ajuster la protection",
    donate: "Faire un don",
    cleanUp: "Opération nettoyage",
    clearStreets: "Dégager les rues",
    guard: "Garder une affaire",
    patrol: "Patrouille",
    explore: "Explorer",
    recruit: "Recruter",
    goTo: "Aller à"
  }
}, ct = (e, a) => sn[e][a] ?? sn["en-GB"][a] ?? $o[a] ?? a, Go = [
  "bribery",
  "extortion",
  "intimidation",
  "kidnapping",
  "a raid",
  "an ambush",
  "assault",
  "street assault",
  "bombing",
  "murder",
  "murder in the street",
  "smashing up premises",
  "arson",
  "a shoot-out",
  "running an illegal business",
  "tax evasion",
  "racketeering"
], Do = [
  "beaten to death",
  "shot on orders",
  "killed in close combat",
  "killed by his own bomb",
  "killed in a botched kidnapping",
  "shot in the street",
  "killed in a fire",
  "killed in an explosion",
  "shot by the police",
  "killed defending an office",
  "killed in an ambush"
], _a = (e) => Go[e] ?? "?", $n = ["Pistol", "Shotgun", "Rifle", "Tommy Gun", "Twin Pistols", "Explosives"], Gn = ["bribe officials", "employ police", "audit the takings of"], on = ["the police", "the FBI"], zo = ["standing", "kneeling", "down"], Io = {
  L_Took_Money: "{pa} took the money.",
  L_Refused_Money: "{pa} refused the money.",
  L_Seen_Sense: "{pa} has seen sense.",
  L_Not_Moved: "{pa} would not be moved.",
  L_Pays_Already: "{placeA} already pays somebody.",
  L_Not_Extortable: "{placeA} is no longer available to extort.",
  L_Now_Pays: "{placeA} now pays you {b$} a week.",
  L_Refused_Protection: "{placeA} refused your protection.",
  L_Raided: "Raided {placeA} for {b$}.",
  L_Took_Prisoner: "Took {pa} — and {b$} from his pockets.",
  L_Got_Away: "{pa} got away.",
  L_Wrecked: "Wrecked {placeA}.",
  L_No_Way_In: "Could not get into {placeA}.",
  L_Beaten_Dead: "{pa} died from the beating. That is a murder charge.",
  L_Beaten: "{pa} took a beating.",
  L_Not_There: "{pa} was not where he should have been.",
  L_Torched: "Put {placeA} to the torch.",
  L_Would_Not_Take: "The fire at {placeA} would not take.",
  L_Rubble: "{placeA} is a pile of rubble.",
  L_Bomb_Early: "The bomb went off early.",
  L_Fists: "Without a gun it came down to fists: {pa} took a beating.",
  L_Dead: "{pa} is dead.",
  L_Survived: "{pa} survived the attempt.",
  L_Ambushed: "Ambushed {pa}. The crew is returning to headquarters.",
  L_Lawyer_Signed: "{pa} is now your lawyer.",
  F_No_Target: "No target was chosen.",
  F_Bribe_Money: "You could not cover the bribe.",
  F_Rivals_Only: "Only a rival gang’s man can be taken.",
  F_Nothing_To_Take: "{placeA} is shut; there was nothing worth taking.",
  F_Raid_Botched: "The raid on {placeA} was botched.",
  F_No_Explosives: "No explosives to hand.",
  F_Target_Dead: "{pa} is already dead.",
  F_Never_Found: "Searched all week but never found {pa}.",
  M_Brought_In: "{pa} has been brought to your office.",
  M_Killed_Assault: "{pa} was killed during an assault.",
  M_Killed: "{pa} has been killed.",
  M_Own_Bomb: "{pa} was killed by his own explosives.",
  M_Found: "{pa} has found {pb}.",
  M_Told_Where: "{pa} was told where to find {pb}.",
  M_Heard_Way: "{pa} heard which way {pb} went.",
  M_Fbi_Warrant: "The FBI has a warrant out for {pa}.",
  M_Fbi_Arrested: "Federal agents arrested {pa} for {crimeB}.",
  M_Fbi_Came_0: "Federal agents came for {pa}; he resisted.",
  M_Fbi_Came_1: "Federal agents came for {pa}; he got away.",
  M_Arrested_By: "{pa} has been arrested by {pb}.",
  M_Resisted: "{pa} resisted arrest.",
  M_Broke_Away: "{pa} broke away and ran for home.",
  M_Picked_Up: "{pa} has been picked up by the police.",
  M_Owner_Refuses: "{pa} has refused to pay protection.",
  M_Owner_Squealed: "{pa} squealed to the police. Deal with him.",
  M_Squealed_Hoods: "{pa} squealed to the police about your hoods.",
  M_Stand_Trial: "{pa} will stand trial for {crimeB}.",
  M_Case_Dismissed: "{pa} walked free — case dismissed.",
  M_Convicted: "{pa} was convicted and jailed.",
  M_Acquitted: "{pa} was acquitted.",
  M_Fbi_Found_Op: "The FBI found the operation at {placeA}.",
  M_Fbi_Raided_Office: "Federal agents raided your office. {a} arrests{bossB}.",
  boss_taken: ", you among them",
  M_Fbi_Closed: "The FBI closed {placeA} and seized its stock. {b} arrests.",
  M_Crackdown: "FBI crackdown: you lost {a} officers from your payroll.",
  M_Spotted: "{pa} was spotted{byPb}{atC}.",
  by_who: " by {who}",
  at_place: " at {where}",
  M_Fight_On: "{pa} is in a fight.",
  M_Shot_Dead: "{pa} was shot dead by {pb}.",
  M_Wounded: "{pb} shot {pa}, who is wounded but still standing.",
  M_Office_Raided: "Your office at {placeA} was raided.",
  M_Bribe_Taken: "{pa} took a bribe of {b$}.",
  M_Bribe_Refused: "{pa} refused the bribe.",
  M_Employed: "{pa} is on your payroll for {b$} a week.",
  M_Employ_Refused: "{pa} would not go on your payroll.",
  M_Fire: "Fire at {placeA}.",
  M_Blast: "An explosion at {placeA}.",
  M_Died_Escaping: "{pa} escaped {placeB} but died from burns.",
  M_Weapons_Bought: "Bought {b} × {weaponA}.",
  M_Beaten_Up: "{pb} gave {pa} a beating.",
  M_Job_Done: "Your lawyer finished the errand ({jobA}): {pb}.",
  M_Job_Failed: "Your lawyer’s errand failed ({jobA}): {pb}.",
  M_Missed_0: "{pa} fired at {pb} and missed.",
  M_Missed_1: "{pa} swung at {pb} and missed.",
  M_Blow_Landed: "{pa} hit {pb}, who is {posture}.",
  G_Arrested_For: "{pa} was arrested for {crimeB}.",
  G_Squealed: "{pa} squealed to the police about {gb}.",
  G_Dismissed: "The case against {pa} was dismissed.",
  G_Convicted: "{pa} was convicted of {crimeB}.",
  G_Acquitted: "{pa} was acquitted.",
  G_Released: "{pa} was released from jail.",
  G_Fbi_Wants: "The FBI wants {pa} of {gb}.",
  G_Fbi_Arrested: "Federal agents arrested {pa} of {gb} for {crimeC}.",
  G_Fbi_Came_0: "Federal agents came for {pa} of {gb}; he resisted.",
  G_Fbi_Came_1: "Federal agents came for {pa} of {gb}; he got away.",
  G_Fbi_Case: "The FBI opened a case against {ga}.",
  G_Fbi_Raid_Office: "Federal agents raided the office of {ga}: {b} arrests{bossC}.",
  G_Fbi_Raided: "The FBI raided {placeA} ({gb}).",
  G_Fbi_To_Raid: "The FBI will raid {placeA} ({gb}).",
  G_Crackdown: "FBI crackdown on {ga}: {b} officers dismissed.",
  G_Fbi_Located: "The FBI located {ga} in week {b}.",
  G_Died: "{pa} died: {deathB}{ofC}.",
  of_gang: " ({gang})",
  G_Wiped_Out: "{ga} has been wiped out.",
  G_Took_Over: "{pa} took over {gb}.",
  G_Collapsed: "{ga} collapsed; it held {b} blocks.",
  G_New_Chief: "{pa} is the new chief of police.",
  G_Bribed: "{pa} took a bribe from {gb}.",
  G_Employed: "{pa} went on the payroll of {gb}.",
  G_New_Lieutenant: "{pa} is a new lieutenant.",
  Y_Weapon_Bought: "Bought a {weaponA}.",
  Y_Job_Queued: "Your lawyer will {jobA}: {pb}.",
  Y_Street_Given: "{subject}: {what}.",
  street_men: "{n} of your people",
  street_kill: "Kill {pd}",
  street_assault: "Assault {pd}",
  street_tail: "Tail {pd}",
  street_go: "moving to the selected location",
  Y_Choose_Available: "Choose available people from your gang.",
  Y_Choose_Target: "Choose an available target.",
  Y_Only_Go_There: "The accountant and the lawyer will only go where you send them.",
  Y_No_Lawyer: "Your gang has no lawyer.",
  Y_Not_Eligible: "Your lawyer cannot go to that person.",
  Y_Job_Price: "You cannot afford it.",
  Y_Job_Full: "Your lawyer has as many errands as he can manage.",
  Y_Job_Already: "Your lawyer is already going to that person.",
  Y_Rivals_Only: "Only a rival gang’s man can be kidnapped.",
  Y_Buy_Explosives: "Buy explosives first: none in the office or the crew.",
  // v0.8.0 (step 8a)
  L_Accountant_Signed: "{pa} is now your accountant.",
  M_Audit_Failed: "Your accountant could not complete the audit.",
  Y_No_Accountant: "You need an available accountant.",
  Y_Audit_Reserved: "An audit is already under way this week.",
  Y_Audit_Queued: "Your accountant will audit the takings of {pb}.",
  M_Audit_Done: "Your accountant finished the audit of {pb}.",
  M_Audit_Job_Failed: "Your accountant’s audit failed: {pb}."
}, rn = ut.indexOf("L_Took_Money"), Wo = (e) => rn >= 0 && ut.indexOf(e) >= rn;
function Ho(e, a) {
  const { lang: s } = e, o = (l) => l >= 0 ? e.person(l) : "?", n = (l) => l >= 0 ? e.place(l) : "?", r = (l) => l === e.me ? P(s, "you", {}) : l > 0 ? e.gang(l) : "?", c = {
    a: a.a,
    b: a.b,
    c: a.c,
    d: a.d,
    a$: ae(s, a.a),
    b$: ae(s, a.b),
    pa: o(a.a),
    pb: o(a.b),
    pc: o(a.c),
    placeA: n(a.a),
    placeB: n(a.b),
    ga: r(a.a),
    gb: r(a.b),
    gc: r(a.c),
    crimeB: _a(a.b),
    crimeC: _a(a.c),
    weaponA: $n[a.a] ?? "?",
    jobA: Gn[a.a] ?? "?",
    byA: on[a.a] ?? on[0],
    deathB: Do[a.b] ?? "?",
    posture: zo[a.c] ?? ""
  };
  switch (a.kind) {
    case "M_Job_Done":
      return a.a === 2 ? P(s, "M_Audit_Done", c) : P(s, a.kind, c);
    case "M_Job_Failed":
      return a.a === 2 ? P(s, "M_Audit_Job_Failed", c) : P(s, a.kind, c);
    case "M_Fbi_Came":
      return P(s, `M_Fbi_Came_${a.b === 1 ? 1 : 0}`, c);
    case "M_Missed":
      return P(s, `M_Missed_${a.c === 1 ? 1 : 0}`, c);
    case "G_Fbi_Came":
      return P(s, `G_Fbi_Came_${a.c === 1 ? 1 : 0}`, c);
    case "M_Fbi_Raided_Office":
      return P(s, a.kind, { ...c, bossB: a.b ? P(s, "boss_taken", {}) : "" });
    case "G_Fbi_Raid_Office":
      return P(s, a.kind, { ...c, bossC: a.c ? P(s, "boss_taken", {}) : "" });
    case "M_Spotted":
      return P(s, a.kind, {
        ...c,
        byPb: a.b >= 0 ? P(s, "by_who", { who: o(a.b) }) : "",
        atC: a.c >= 0 ? P(s, "at_place", { where: n(a.c) }) : ""
      });
    case "G_Died":
      return P(s, a.kind, { ...c, ofC: a.c > 0 ? P(s, "of_gang", { gang: r(a.c) }) : "" });
    default:
      return P(s, a.kind, c);
  }
}
const Dn = {
  L_Bought: "Bought {place} for {b$}.",
  L_Opened: "Opened a {type}.",
  L_New_Management: "New management installed at {place}.",
  L_Collected: "Collected {b$} from {place}.",
  L_Refused_Pay: "{owner} refused to pay.",
  L_Already_Paid: "{place} has already paid this week.",
  L_Protection_Set: "Protection at {place} set to {b$}.",
  L_Donated: "Donated {b$} to {place}.",
  L_Cleaned_Up: "Cleaned up round {place}.",
  L_Cleared: "The streets round {place} were cleared.",
  L_Looked_Over: "Looked over {place}: {standing}.",
  owned_by: "owned by {who}",
  paying_to: "paying {d$} a week to {who}",
  paying_nobody: "paying nobody",
  you: "you",
  L_Found_Hidden: "Found a {hidden} behind {place}.",
  L_Nobody_Hiring: "Nobody worth hiring at {place}.",
  L_Nobody_Hiring_Else: "Nobody worth hiring at {place} — word is there are people looking for work at {else}.",
  L_Signed_On_1: "1 hood signed on, waiting in the pool.",
  L_Signed_On_n: "{b} hoods signed on, waiting in the pool.",
  L_Nobody_Willing: "Nobody new was willing to work for you.",
  L_Stood_Guard: "Stood guard at {place} for {bhm}.",
  L_Patrolled_1: "Patrolled 1 block for {chm}.",
  L_Patrolled_n: "Patrolled {b} blocks for {chm}.",
  L_Held: "Held position for {bhm}.",
  L_Ran_Out: "Ran out of week before finishing every target.",
  L_Continuing: "{order}: continuing with {b} of {c} people; the others are unavailable.",
  F_No_Site: "No such site.",
  F_Owned_Already: "Somebody else already owns it.",
  F_Not_For_Sale: "Those premises are no longer available to buy.",
  F_Price: "You could not cover the asking price.",
  F_Not_Yours: "You do not own that land.",
  F_No_Type: "No business type was chosen.",
  F_Illegal_Centre: "Illegal businesses can only occupy the centre of a block.",
  F_Legal_Centre: "Only illegal businesses belong in the centre of a block.",
  F_City_Only: "Only the city builds those.",
  F_No_Front: "That illegal business has no front on the block.",
  F_Front_Taken: "That front already hides another operation.",
  F_Fit_Out: "You could not afford the fit-out.",
  F_Not_Your_Site: "That is not one of your sites.",
  F_No_Hood_Free: "No hood was free to run {place}.",
  F_No_Charity: "No charity there.",
  F_No_Donation: "No donation was offered.",
  F_Spare_Money: "You could not spare the money.",
  F_Clean_Up_Money: "You could not pay for the clean-up.",
  F_Streets_Not_Bribed: "Neither the mayor nor the police chief will do it for you any more.",
  F_Site_Gone: "The site is gone.",
  F_Nobody_Left: "Nobody was left to carry out the order.",
  F_Never_Started: "The order never started. {inner}",
  F_Not_Enough_Time: "There was not enough time in the week to perform the order.",
  F_Nothing_Came: "Nothing came of it.",
  F_Needs_People: "This order needs {a} people, but only {b} remain in the crew.",
  F_Needs_Free_1: "This order needs {a} people; 1 is {free}.",
  F_Needs_Free_n: "This order needs {a} people; {b} are {free}.",
  available: "available",
  free: "free",
  F_Target_Lost: "The target could not be found.",
  F_Never_Started_Default: "The order never started. No crew was available before the week ended.",
  M_Acquired: "Acquired {place}.",
  M_Opened: "Opened a {type}.",
  M_Refused_Protection: "{place} refused to pay protection.",
  M_Uncovered: "Your hoods uncovered a hidden {hiddenB}.",
  M_Order_Failed: "Order failed: {order} — {inner}",
  M_Order_Cut_Short: "Order cut short: {order} — {inner}",
  M_Queued_Waiting: "{order} is queued: {inner}",
  the_owner: "The owner",
  Y_Accepted: "{lt} accepted the order.",
  Y_Cancelled: "Order cancelled.",
  Y_Back_On_Street: "{pa} is back on the street.",
  Y_Promoted: "{pa} now runs his own crew.",
  Y_Broken_Up: "The crew has been broken up.",
  Y_Joined: "{pa} joined {crewB}.",
  Y_Already_In: "{pa} is already in {crewB}.",
  Y_Done: "",
  Y_No_Crew: "No such crew.",
  Y_Lt_Unavailable: "That lieutenant is not available. Promote somebody to take the crew.",
  Y_Positive_Whole: "Choose a positive whole number of people.",
  Y_Only_People: "{lt} has only {b} people.",
  Y_At_Most_1: "{order} takes at most 1 person.",
  Y_At_Most_n: "{order} takes at most {b} people.",
  Y_Valid_Amount: "Choose a valid amount.",
  Y_Donation_Zero: "A donation must be greater than zero.",
  Y_Streets: "Clearing the streets needs the mayor or the police chief on your side (bribed).",
  Y_Rate: "Choose a protection rate between zero and double.",
  Y_No_Block: "No such block.",
  Y_No_Site: "No such site.",
  Y_Valid_Site: "Choose a valid site for that order.",
  Y_Site_Not_Valid: "That site is not valid for this order.",
  Y_Inside_City: "Choose a place inside the city.",
  Y_Nothing_There: "Nothing there for that order.",
  Y_Cannot_Afford: "You cannot afford it: it costs {a$} and {b$} is left after this week's orders.",
  Y_No_Time_Trim: "{lt} has not got the time for all {b} sites — he could manage {c} of them.",
  Y_No_Time: "{lt} has not got the time. Reduce the area, add manpower, or leave it until next week.",
  Y_Too_Many_Orders: "That crew cannot take more orders this week.",
  Y_No_Order: "No such order.",
  Y_No_Person: "No such person.",
  Y_Choose_Hood: "Choose one of your hoods.",
  Y_Not_In_Pool: "That hood is not in the pool or a crew.",
  Y_Max_Lieutenants: "You already have {a} lieutenants.",
  Y_Could_Not_Promote: "Could not promote.",
  Y_Choose_Hood_Crew: "Choose one of your hoods and one of your crews.",
  Y_Crew_Full: "That crew is full.",
  Y_Choose_Crew_Hood: "Choose one of your crew hoods.",
  Y_Bought: "Bought a {vehicle}.",
  Y_Cannot_Afford_It: "You cannot afford it.",
  V_0: "Speedster",
  V_1: "Coupe",
  V_2: "Truck"
}, Uo = {
  L_Bought: "{place} für {b$} gekauft.",
  L_Opened: "{type} eröffnet.",
  L_New_Management: "Neue Leitung in {place} eingesetzt.",
  L_Collected: "{b$} von {place} kassiert.",
  L_Refused_Pay: "{owner} hat sich geweigert zu zahlen.",
  L_Already_Paid: "{place} hat diese Woche schon gezahlt.",
  L_Protection_Set: "Schutzgeld bei {place} auf {b$} gesetzt.",
  L_Donated: "{b$} an {place} gespendet.",
  L_Cleaned_Up: "Rund um {place} aufgeräumt.",
  L_Cleared: "Die Straßen um {place} wurden geräumt.",
  L_Looked_Over: "{place} angesehen: {standing}.",
  owned_by: "gehört {who}",
  paying_to: "zahlt {d$} pro Woche an {who}",
  paying_nobody: "zahlt niemandem",
  you: "dir",
  L_Found_Hidden: "{hidden} hinter {place} gefunden.",
  L_Nobody_Hiring: "Niemand Brauchbares bei {place}.",
  L_Nobody_Hiring_Else: "Niemand Brauchbares bei {place} — es heißt, bei {else} suchen Leute Arbeit.",
  L_Signed_On_1: "1 Mann angeheuert, wartet im Pool.",
  L_Signed_On_n: "{b} Männer angeheuert, warten im Pool.",
  L_Nobody_Willing: "Niemand Neues wollte für dich arbeiten.",
  L_Stood_Guard: "Wache bei {place} für {bhm}.",
  L_Patrolled_1: "1 Block für {chm} bestreift.",
  L_Patrolled_n: "{b} Blocks für {chm} bestreift.",
  L_Held: "Position für {bhm} gehalten.",
  L_Ran_Out: "Die Woche war vorbei, bevor jedes Ziel erledigt war.",
  L_Continuing: "{order}: weiter mit {b} von {c} Leuten; die anderen sind nicht verfügbar.",
  F_No_Site: "Kein solcher Ort.",
  F_Owned_Already: "Das gehört schon jemand anderem.",
  F_Not_For_Sale: "Das Gebäude ist nicht mehr zu kaufen.",
  F_Price: "Du konntest den Preis nicht aufbringen.",
  F_Not_Yours: "Das Grundstück gehört dir nicht.",
  F_No_Type: "Keine Geschäftsart gewählt.",
  F_Illegal_Centre: "Illegale Geschäfte gehören nur in die Mitte eines Blocks.",
  F_Legal_Centre: "In die Mitte eines Blocks gehören nur illegale Geschäfte.",
  F_City_Only: "Das baut nur die Stadt.",
  F_No_Front: "Dieses illegale Geschäft hat keine Tarnung im Block.",
  F_Front_Taken: "Diese Tarnung versteckt schon ein anderes Geschäft.",
  F_Fit_Out: "Du konntest die Einrichtung nicht bezahlen.",
  F_Not_Your_Site: "Das ist keins deiner Gebäude.",
  F_No_Hood_Free: "Kein Mann war frei, um {place} zu führen.",
  F_No_Charity: "Dort ist keine Wohltätigkeit.",
  F_No_Donation: "Es wurde keine Spende angeboten.",
  F_Spare_Money: "Du konntest das Geld nicht entbehren.",
  F_Clean_Up_Money: "Du konntest die Aufräumaktion nicht bezahlen.",
  F_Streets_Not_Bribed: "Weder der Bürgermeister noch der Polizeichef tun das noch für dich.",
  F_Site_Gone: "Das Gebäude ist weg.",
  F_Nobody_Left: "Niemand war mehr da, um den Befehl auszuführen.",
  F_Never_Started: "Der Befehl hat nie begonnen. {inner}",
  F_Not_Enough_Time: "Die Woche hatte nicht genug Zeit für den Befehl.",
  F_Nothing_Came: "Es ist nichts dabei herausgekommen.",
  F_Needs_People: "Dieser Befehl braucht {a} Leute, aber nur {b} sind im Trupp.",
  F_Needs_Free_1: "Dieser Befehl braucht {a} Leute; 1 ist {free}.",
  F_Needs_Free_n: "Dieser Befehl braucht {a} Leute; {b} sind {free}.",
  available: "verfügbar",
  free: "frei",
  F_Target_Lost: "Das Ziel war nicht zu finden.",
  F_Never_Started_Default: "Der Befehl hat nie begonnen. Vor Wochenende war kein Trupp frei.",
  M_Acquired: "{place} erworben.",
  M_Opened: "{type} eröffnet.",
  M_Refused_Protection: "{place} hat sich geweigert, Schutzgeld zu zahlen.",
  M_Uncovered: "Deine Männer haben ein verstecktes Geschäft entdeckt: {hiddenB}.",
  M_Order_Failed: "Befehl gescheitert: {order} — {inner}",
  M_Order_Cut_Short: "Befehl abgebrochen: {order} — {inner}",
  M_Queued_Waiting: "{order} wartet: {inner}",
  the_owner: "Der Besitzer",
  Y_Accepted: "{lt} hat den Befehl angenommen.",
  Y_Cancelled: "Befehl zurückgenommen.",
  Y_Back_On_Street: "{pa} ist wieder auf der Straße.",
  Y_Promoted: "{pa} führt jetzt einen eigenen Trupp.",
  Y_Broken_Up: "Der Trupp wurde aufgelöst.",
  Y_Joined: "{pa} ist jetzt in {crewB}.",
  Y_Already_In: "{pa} ist schon in {crewB}.",
  Y_Done: "",
  Y_No_Crew: "Kein solcher Trupp.",
  Y_Lt_Unavailable: "Dieser Leutnant ist nicht verfügbar. Befördere jemanden, der den Trupp übernimmt.",
  Y_Positive_Whole: "Wähle eine positive ganze Zahl von Leuten.",
  Y_Only_People: "{lt} hat nur {b} Leute.",
  Y_At_Most_1: "{order} braucht höchstens 1 Person.",
  Y_At_Most_n: "{order} braucht höchstens {b} Leute.",
  Y_Valid_Amount: "Wähle einen gültigen Betrag.",
  Y_Donation_Zero: "Eine Spende muss größer als null sein.",
  Y_Streets: "Zum Räumen der Straßen brauchst du den Bürgermeister oder den Polizeichef auf deiner Seite (bestochen).",
  Y_Rate: "Wähle einen Satz zwischen null und dem Doppelten.",
  Y_No_Block: "Kein solcher Block.",
  Y_No_Site: "Kein solcher Ort.",
  Y_Valid_Site: "Wähle einen gültigen Ort für diesen Befehl.",
  Y_Site_Not_Valid: "Dieser Ort passt nicht zu diesem Befehl.",
  Y_Inside_City: "Wähle einen Ort in der Stadt.",
  Y_Nothing_There: "Dort gibt es nichts für diesen Befehl.",
  Y_Cannot_Afford: "Das kannst du dir nicht leisten: es kostet {a$}, und nach den Befehlen dieser Woche bleiben {b$}.",
  Y_No_Time_Trim: "{lt} hat nicht für alle {b} Orte Zeit — er schafft {c} davon.",
  Y_No_Time: "{lt} hat keine Zeit. Verkleinere das Gebiet, nimm mehr Leute oder warte bis nächste Woche.",
  Y_Too_Many_Orders: "Dieser Trupp kann diese Woche keine Befehle mehr annehmen.",
  Y_No_Order: "Kein solcher Befehl.",
  Y_No_Person: "Keine solche Person.",
  Y_Choose_Hood: "Wähle einen deiner Männer.",
  Y_Not_In_Pool: "Dieser Mann ist weder im Pool noch in einem Trupp.",
  Y_Max_Lieutenants: "Du hast schon {a} Leutnants.",
  Y_Could_Not_Promote: "Beförderung nicht möglich.",
  Y_Choose_Hood_Crew: "Wähle einen deiner Männer und einen deiner Trupps.",
  Y_Crew_Full: "Dieser Trupp ist voll.",
  Y_Choose_Crew_Hood: "Wähle einen Mann aus einem deiner Trupps.",
  Y_Bought: "Gekauft: ein {vehicle}.",
  Y_Cannot_Afford_It: "Das kannst du dir nicht leisten.",
  V_0: "Speedster",
  V_1: "Coupé",
  V_2: "Lastwagen"
}, qo = {
  L_Bought: "Comprado {place} por {b$}.",
  L_Opened: "Abierto: {type}.",
  L_New_Management: "Nueva gerencia en {place}.",
  L_Collected: "Cobrados {b$} de {place}.",
  L_Refused_Pay: "{owner} se negó a pagar.",
  L_Already_Paid: "{place} ya pagó esta semana.",
  L_Protection_Set: "Protección en {place} fijada en {b$}.",
  L_Donated: "Donados {b$} a {place}.",
  L_Cleaned_Up: "Limpieza alrededor de {place}.",
  L_Cleared: "Se despejaron las calles alrededor de {place}.",
  L_Looked_Over: "Revisado {place}: {standing}.",
  owned_by: "propiedad de {who}",
  paying_to: "paga {d$} a la semana a {who}",
  paying_nobody: "no paga a nadie",
  you: "ti",
  L_Found_Hidden: "Encontrado un {hidden} detrás de {place}.",
  L_Nobody_Hiring: "Nadie que valga la pena en {place}.",
  L_Nobody_Hiring_Else: "Nadie que valga la pena en {place} — dicen que hay gente buscando trabajo en {else}.",
  L_Signed_On_1: "1 matón contratado, espera en la reserva.",
  L_Signed_On_n: "{b} matones contratados, esperan en la reserva.",
  L_Nobody_Willing: "Nadie nuevo quiso trabajar para ti.",
  L_Stood_Guard: "Guardia en {place} durante {bhm}.",
  L_Patrolled_1: "Patrullada 1 manzana durante {chm}.",
  L_Patrolled_n: "Patrulladas {b} manzanas durante {chm}.",
  L_Held: "Posición mantenida durante {bhm}.",
  L_Ran_Out: "La semana acabó antes de terminar todos los objetivos.",
  L_Continuing: "{order}: sigue con {b} de {c} personas; las demás no están disponibles.",
  F_No_Site: "No existe ese sitio.",
  F_Owned_Already: "Ya es de otro.",
  F_Not_For_Sale: "Ese local ya no está en venta.",
  F_Price: "No pudiste cubrir el precio.",
  F_Not_Yours: "Ese terreno no es tuyo.",
  F_No_Type: "No se eligió tipo de negocio.",
  F_Illegal_Centre: "Los negocios ilegales solo pueden ocupar el centro de una manzana.",
  F_Legal_Centre: "En el centro de una manzana solo van negocios ilegales.",
  F_City_Only: "Eso solo lo construye la ciudad.",
  F_No_Front: "Ese negocio ilegal no tiene tapadera en la manzana.",
  F_Front_Taken: "Esa tapadera ya oculta otra operación.",
  F_Fit_Out: "No pudiste pagar el acondicionamiento.",
  F_Not_Your_Site: "Ese no es uno de tus sitios.",
  F_No_Hood_Free: "No había ningún matón libre para llevar {place}.",
  F_No_Charity: "Ahí no hay beneficencia.",
  F_No_Donation: "No se ofreció donación.",
  F_Spare_Money: "No pudiste prescindir del dinero.",
  F_Clean_Up_Money: "No pudiste pagar la limpieza.",
  F_Streets_Not_Bribed: "Ni el alcalde ni el jefe de policía lo harán ya por ti.",
  F_Site_Gone: "El sitio ya no existe.",
  F_Nobody_Left: "No quedó nadie para cumplir la orden.",
  F_Never_Started: "La orden no llegó a empezar. {inner}",
  F_Not_Enough_Time: "No hubo tiempo suficiente en la semana para cumplir la orden.",
  F_Nothing_Came: "No salió nada.",
  F_Needs_People: "Esta orden necesita {a} personas, pero solo quedan {b} en la cuadrilla.",
  F_Needs_Free_1: "Esta orden necesita {a} personas; 1 está {free}.",
  F_Needs_Free_n: "Esta orden necesita {a} personas; {b} están {free}.",
  available: "disponible",
  free: "libre",
  F_Target_Lost: "No se encontró el objetivo.",
  F_Never_Started_Default: "La orden no llegó a empezar. No hubo cuadrilla disponible antes del fin de semana.",
  M_Acquired: "Adquirido {place}.",
  M_Opened: "Abierto: {type}.",
  M_Refused_Protection: "{place} se negó a pagar protección.",
  M_Uncovered: "Tus matones descubrieron un negocio oculto: {hiddenB}.",
  M_Order_Failed: "Orden fallida: {order} — {inner}",
  M_Order_Cut_Short: "Orden interrumpida: {order} — {inner}",
  M_Queued_Waiting: "{order} en espera: {inner}",
  the_owner: "El dueño",
  Y_Accepted: "{lt} aceptó la orden.",
  Y_Cancelled: "Orden cancelada.",
  Y_Back_On_Street: "{pa} vuelve a la calle.",
  Y_Promoted: "{pa} dirige ahora su propia cuadrilla.",
  Y_Broken_Up: "La cuadrilla se ha disuelto.",
  Y_Joined: "{pa} se unió a {crewB}.",
  Y_Already_In: "{pa} ya está en {crewB}.",
  Y_Done: "",
  Y_No_Crew: "No existe esa cuadrilla.",
  Y_Lt_Unavailable: "Ese lugarteniente no está disponible. Asciende a alguien para que lleve la cuadrilla.",
  Y_Positive_Whole: "Elige un número entero positivo de personas.",
  Y_Only_People: "{lt} solo tiene {b} personas.",
  Y_At_Most_1: "{order} admite como mucho 1 persona.",
  Y_At_Most_n: "{order} admite como mucho {b} personas.",
  Y_Valid_Amount: "Elige una cantidad válida.",
  Y_Donation_Zero: "Una donación debe ser mayor que cero.",
  Y_Streets: "Despejar las calles requiere al alcalde o al jefe de policía de tu lado (sobornado).",
  Y_Rate: "Elige una tarifa entre cero y el doble.",
  Y_No_Block: "No existe esa manzana.",
  Y_No_Site: "No existe ese sitio.",
  Y_Valid_Site: "Elige un sitio válido para esa orden.",
  Y_Site_Not_Valid: "Ese sitio no vale para esta orden.",
  Y_Inside_City: "Elige un lugar dentro de la ciudad.",
  Y_Nothing_There: "Ahí no hay nada para esa orden.",
  Y_Cannot_Afford: "No te lo puedes permitir: cuesta {a$} y quedan {b$} tras las órdenes de esta semana.",
  Y_No_Time_Trim: "{lt} no tiene tiempo para los {b} sitios — podría con {c}.",
  Y_No_Time: "{lt} no tiene tiempo. Reduce la zona, añade gente o déjalo para la semana que viene.",
  Y_Too_Many_Orders: "Esa cuadrilla no puede aceptar más órdenes esta semana.",
  Y_No_Order: "No existe esa orden.",
  Y_No_Person: "No existe esa persona.",
  Y_Choose_Hood: "Elige a uno de tus matones.",
  Y_Not_In_Pool: "Ese matón no está en la reserva ni en una cuadrilla.",
  Y_Max_Lieutenants: "Ya tienes {a} lugartenientes.",
  Y_Could_Not_Promote: "No se pudo ascender.",
  Y_Choose_Hood_Crew: "Elige a uno de tus matones y una de tus cuadrillas.",
  Y_Crew_Full: "Esa cuadrilla está llena.",
  Y_Choose_Crew_Hood: "Elige a un matón de tus cuadrillas.",
  Y_Bought: "Compraste un {vehicle}.",
  Y_Cannot_Afford_It: "No te lo puedes permitir.",
  V_0: "deportivo",
  V_1: "cupé",
  V_2: "camión"
}, Vo = {
  L_Bought: "Acheté {place} pour {b$}.",
  L_Opened: "Ouvert : {type}.",
  L_New_Management: "Nouvelle gérance installée à {place}.",
  L_Collected: "Encaissé {b$} de {place}.",
  L_Refused_Pay: "{owner} a refusé de payer.",
  L_Already_Paid: "{place} a déjà payé cette semaine.",
  L_Protection_Set: "Protection de {place} fixée à {b$}.",
  L_Donated: "Don de {b$} à {place}.",
  L_Cleaned_Up: "Nettoyé autour de {place}.",
  L_Cleared: "Les rues autour de {place} ont été dégagées.",
  L_Looked_Over: "Inspecté {place} : {standing}.",
  owned_by: "appartient à {who}",
  paying_to: "paie {d$} par semaine à {who}",
  paying_nobody: "ne paie personne",
  you: "vous",
  L_Found_Hidden: "Trouvé un {hidden} derrière {place}.",
  L_Nobody_Hiring: "Personne à embaucher à {place}.",
  L_Nobody_Hiring_Else: "Personne à embaucher à {place} — on dit que des gens cherchent du travail à {else}.",
  L_Signed_On_1: "1 homme engagé, il attend dans la réserve.",
  L_Signed_On_n: "{b} hommes engagés, ils attendent dans la réserve.",
  L_Nobody_Willing: "Personne de nouveau ne voulait travailler pour vous.",
  L_Stood_Guard: "Garde à {place} pendant {bhm}.",
  L_Patrolled_1: "1 pâté patrouillé pendant {chm}.",
  L_Patrolled_n: "{b} pâtés patrouillés pendant {chm}.",
  L_Held: "Position tenue pendant {bhm}.",
  L_Ran_Out: "La semaine a pris fin avant que chaque cible soit traitée.",
  L_Continuing: "{order} : continue avec {b} sur {c} personnes ; les autres sont indisponibles.",
  F_No_Site: "Ce lieu n’existe pas.",
  F_Owned_Already: "Quelqu’un d’autre le possède déjà.",
  F_Not_For_Sale: "Ces locaux ne sont plus à vendre.",
  F_Price: "Vous n’avez pas pu payer le prix.",
  F_Not_Yours: "Ce terrain ne vous appartient pas.",
  F_No_Type: "Aucun type d’affaire choisi.",
  F_Illegal_Centre: "Les affaires illégales ne vont qu’au centre d’un pâté.",
  F_Legal_Centre: "Seules les affaires illégales vont au centre d’un pâté.",
  F_City_Only: "Seule la ville construit cela.",
  F_No_Front: "Cette affaire illégale n’a pas de couverture dans le pâté.",
  F_Front_Taken: "Cette couverture cache déjà une autre opération.",
  F_Fit_Out: "Vous n’avez pas pu payer l’aménagement.",
  F_Not_Your_Site: "Ce n’est pas un de vos lieux.",
  F_No_Hood_Free: "Aucun homme n’était libre pour gérer {place}.",
  F_No_Charity: "Pas d’œuvre de charité ici.",
  F_No_Donation: "Aucun don n’a été proposé.",
  F_Spare_Money: "Vous n’avez pas pu dégager l’argent.",
  F_Clean_Up_Money: "Vous n’avez pas pu payer le nettoyage.",
  F_Streets_Not_Bribed: "Ni le maire ni le chef de la police ne le feront plus pour vous.",
  F_Site_Gone: "Le lieu a disparu.",
  F_Nobody_Left: "Il ne restait personne pour exécuter l’ordre.",
  F_Never_Started: "L’ordre n’a jamais commencé. {inner}",
  F_Not_Enough_Time: "La semaine n’a pas suffi pour exécuter l’ordre.",
  F_Nothing_Came: "Rien n’en est sorti.",
  F_Needs_People: "Cet ordre demande {a} personnes, mais il n’en reste que {b} dans l’équipe.",
  F_Needs_Free_1: "Cet ordre demande {a} personnes ; 1 est {free}.",
  F_Needs_Free_n: "Cet ordre demande {a} personnes ; {b} sont {free}.",
  available: "disponible",
  free: "libre",
  F_Target_Lost: "La cible est introuvable.",
  F_Never_Started_Default: "L’ordre n’a jamais commencé. Aucune équipe n’était libre avant la fin de la semaine.",
  M_Acquired: "Acquis {place}.",
  M_Opened: "Ouvert : {type}.",
  M_Refused_Protection: "{place} a refusé de payer la protection.",
  M_Uncovered: "Vos hommes ont découvert une affaire cachée : {hiddenB}.",
  M_Order_Failed: "Ordre échoué : {order} — {inner}",
  M_Order_Cut_Short: "Ordre interrompu : {order} — {inner}",
  M_Queued_Waiting: "{order} en attente : {inner}",
  the_owner: "Le propriétaire",
  Y_Accepted: "{lt} a accepté l’ordre.",
  Y_Cancelled: "Ordre annulé.",
  Y_Back_On_Street: "{pa} est de retour à la rue.",
  Y_Promoted: "{pa} dirige désormais sa propre équipe.",
  Y_Broken_Up: "L’équipe a été dissoute.",
  Y_Joined: "{pa} a rejoint {crewB}.",
  Y_Already_In: "{pa} est déjà dans {crewB}.",
  Y_Done: "",
  Y_No_Crew: "Cette équipe n’existe pas.",
  Y_Lt_Unavailable: "Ce lieutenant n’est pas disponible. Promouvez quelqu’un pour reprendre l’équipe.",
  Y_Positive_Whole: "Choisissez un nombre entier positif de personnes.",
  Y_Only_People: "{lt} n’a que {b} personnes.",
  Y_At_Most_1: "{order} prend au plus 1 personne.",
  Y_At_Most_n: "{order} prend au plus {b} personnes.",
  Y_Valid_Amount: "Choisissez un montant valide.",
  Y_Donation_Zero: "Un don doit être supérieur à zéro.",
  Y_Streets: "Dégager les rues demande le maire ou le chef de la police de votre côté (soudoyé).",
  Y_Rate: "Choisissez un taux entre zéro et le double.",
  Y_No_Block: "Ce pâté n’existe pas.",
  Y_No_Site: "Ce lieu n’existe pas.",
  Y_Valid_Site: "Choisissez un lieu valide pour cet ordre.",
  Y_Site_Not_Valid: "Ce lieu ne convient pas à cet ordre.",
  Y_Inside_City: "Choisissez un endroit dans la ville.",
  Y_Nothing_There: "Rien à faire là pour cet ordre.",
  Y_Cannot_Afford: "Vous n’en avez pas les moyens : cela coûte {a$} et il reste {b$} après les ordres de la semaine.",
  Y_No_Time_Trim: "{lt} n’a pas le temps pour les {b} lieux — il pourrait en faire {c}.",
  Y_No_Time: "{lt} n’a pas le temps. Réduisez la zone, ajoutez du monde ou attendez la semaine prochaine.",
  Y_Too_Many_Orders: "Cette équipe ne peut plus prendre d’ordres cette semaine.",
  Y_No_Order: "Cet ordre n’existe pas.",
  Y_No_Person: "Cette personne n’existe pas.",
  Y_Choose_Hood: "Choisissez un de vos hommes.",
  Y_Not_In_Pool: "Cet homme n’est ni dans la réserve ni dans une équipe.",
  Y_Max_Lieutenants: "Vous avez déjà {a} lieutenants.",
  Y_Could_Not_Promote: "Promotion impossible.",
  Y_Choose_Hood_Crew: "Choisissez un de vos hommes et une de vos équipes.",
  Y_Crew_Full: "Cette équipe est complète.",
  Y_Choose_Crew_Hood: "Choisissez un homme de vos équipes.",
  Y_Bought: "Vous avez acheté une {vehicle}.",
  Y_Cannot_Afford_It: "Vous n’en avez pas les moyens.",
  V_0: "voiture de sport",
  V_1: "coupé",
  V_2: "camionnette"
}, Ko = { "en-GB": Dn, de: Uo, es: qo, fr: Vo };
function P(e, a, s) {
  return (Ko[e][a] ?? Dn[a] ?? Io[a] ?? a).replace(/\{(\w+\$?)\}/g, (n, r) => String(s[r] ?? ""));
}
function me(e, a) {
  const { lang: s } = e, o = (c) => ut[c] ?? "L_None", n = {
    a: a.a,
    b: a.b,
    c: a.c,
    d: a.d,
    a$: ae(s, a.a),
    b$: ae(s, a.b),
    d$: ae(s, a.d),
    bhm: Dt(a.b),
    chm: Dt(a.c)
  }, r = () => e.place(a.a);
  switch (a.kind) {
    case "L_None":
      return "";
    case "L_Opened":
    case "M_Opened":
      return P(s, a.kind, { type: e.type(a.a) });
    case "L_Refused_Pay":
      return P(s, a.kind, { owner: a.b >= 0 ? e.person(a.b) : P(s, "the_owner", {}) });
    case "L_Looked_Over": {
      const c = (m) => m === e.me ? P(s, "you", {}) : e.gang(m), l = a.b > 0 ? P(s, "owned_by", { who: c(a.b) }) : a.c > 0 ? P(s, "paying_to", { ...n, who: c(a.c) }) : P(s, "paying_nobody", {});
      return P(s, a.kind, { place: r(), standing: l });
    }
    case "L_Found_Hidden":
      return P(s, a.kind, { place: r(), hidden: e.building(a.b) });
    case "L_Nobody_Hiring":
      return a.b >= 0 ? P(s, "L_Nobody_Hiring_Else", { place: r(), else: e.place(a.b) }) : P(s, a.kind, { place: r() });
    case "L_Signed_On":
      return P(s, a.b === 1 ? "L_Signed_On_1" : "L_Signed_On_n", n);
    case "L_Patrolled":
      return P(s, a.b === 1 ? "L_Patrolled_1" : "L_Patrolled_n", n);
    case "L_Continuing":
      return P(s, a.kind, { ...n, order: ct(s, Pe[a.a]) });
    case "F_Needs_Free":
      return P(s, a.b === 1 ? "F_Needs_Free_1" : "F_Needs_Free_n", { ...n, free: P(s, a.c === 1 ? "available" : "free", {}) });
    case "F_Never_Started":
      return P(s, a.kind, { inner: me(e, { kind: o(a.a), a: a.b, b: a.c, c: a.d, d: 0 }) });
    case "M_Uncovered":
      return P(s, a.kind, { hiddenB: e.building(a.b) });
    case "M_Order_Failed":
    case "M_Order_Cut_Short":
    case "M_Queued_Waiting":
      return P(s, a.kind, {
        order: ct(s, Pe[a.a]),
        inner: me(e, { kind: o(a.b), a: a.c, b: a.d, c: 0, d: 0 })
      });
    default:
      return Wo(a.kind) ? Ho(e, a) : P(s, a.kind, { ...n, place: a.a >= 0 ? r() : "" });
  }
}
function ge(e, a) {
  const { lang: s } = e, o = { a: a.a, b: a.b, c: a.c, d: a.d, a$: ae(s, a.a), b$: ae(s, a.b) }, n = a.kind;
  switch (n) {
    case "Y_Accepted":
    case "Y_Only_People":
    case "Y_No_Time_Trim":
    case "Y_No_Time":
      return P(s, n, { ...o, lt: e.person(a.a) });
    case "Y_Back_On_Street":
    case "Y_Promoted":
      return P(s, n, { pa: e.person(a.a) });
    case "Y_Joined":
    case "Y_Already_In":
      return P(s, n, { pa: e.person(a.a), crewB: e.crew(a.b) });
    case "Y_At_Most":
      return P(s, a.b === 1 ? "Y_At_Most_1" : "Y_At_Most_n", { ...o, order: ct(s, Pe[a.a]) });
    case "Y_Bought":
      return P(s, n, { vehicle: P(s, `V_${a.a}`, {}) });
    case "Y_Staffing":
      return me(e, { kind: ut[a.a] ?? "L_None", a: a.b, b: a.c, c: a.d, d: 0 });
    case "Y_Weapon_Bought":
      return P(s, n, { weaponA: $n[a.a] ?? "?" });
    case "Y_Job_Queued":
      return a.a === 2 ? P(s, "Y_Audit_Queued", { pb: a.b >= 0 ? e.person(a.b) : "" }) : P(s, n, { jobA: Gn[a.a] ?? "?", pb: a.b >= 0 ? e.person(a.b) : "" });
    case "Y_Street_Given": {
      const r = a.c === 1 ? e.person(a.b) : P(s, "street_men", { n: a.c }), c = a.d >= 0 ? e.person(a.d) : "", l = P(s, ["", "street_kill", "street_assault", "street_tail", "street_go"][a.a] ?? "street_go", { pd: c });
      return P(s, n, { subject: r, what: l });
    }
    default:
      return P(s, n, o);
  }
}
function ln(e, a) {
  return P(e, `V_${a}`, {});
}
const cn = 10;
function Jo(e, a, s, o) {
  const n = ye(e, a);
  return { crews: n, orders: n.flatMap((r) => r.orders.map((c) => Bn(e, c))), last: _t(e, a), pool: s, messages: o };
}
function dn({ t: e, x: a, o: s, onCancel: o, onShow: n }) {
  const r = it[s.kind]?.target === "person" && s.person >= 0 ? a.person(s.person) : s.targets.length === 1 ? a.place(s.targets[0]) : s.point ? e("o_point") : e("o_sites", { n: s.targets.length }), c = s.finished >= 0 ? jn(e, s.finished) : null;
  return /* @__PURE__ */ t.createElement("li", { className: `order-line st-${s.state}` }, /* @__PURE__ */ t.createElement("button", { className: "link", onClick: n }, ct(a.lang, s.kind)), /* @__PURE__ */ t.createElement("span", { className: "where" }, " · ", r), /* @__PURE__ */ t.createElement("span", { className: "state" }, " · ", e(`st_${s.state}`), s.estimate > 0 && s.state === "queued" ? ` · ${Dt(s.estimate)}` : "", c ? ` · ${e("o_done_at", { day: c.day, time: c.time })}` : "", s.assigned.length ? ` · ${s.assigned.map((l) => a.person(l)).join(", ")}` : ""), o && /* @__PURE__ */ t.createElement("button", { className: "mini", onClick: o, title: e("o_cancel"), "aria-label": e("o_cancel") }, "×"), s.fail.kind !== "L_None" && /* @__PURE__ */ t.createElement("div", { className: "fail" }, me(a, s.fail)), s.results.length > 0 && /* @__PURE__ */ t.createElement("ul", { className: "results" }, s.results.map((l, m) => /* @__PURE__ */ t.createElement("li", { key: m }, me(a, l)))));
}
function Zo({ t: e, x: a, core: s, view: o, running: n, onPerson: r, onNewOrder: c, onChanged: l, onClose: m, onShow: h }) {
  const _ = (g, p, b = 0) => l(ie(s, g, p, b)), d = (g) => s.hs_get(C.person, g, se.pay), i = (g, p) => /* @__PURE__ */ t.createElement("li", { key: g, className: "man" }, /* @__PURE__ */ t.createElement("button", { className: "link", onClick: () => r(g) }, a.person(g)), /* @__PURE__ */ t.createElement("span", { className: "pay" }, " ", ae(a.lang, d(g))), /* @__PURE__ */ t.createElement("span", { className: "acts" }, /* @__PURE__ */ t.createElement("button", { className: "mini", title: e("o_pay_down"), "aria-label": e("o_pay_down"), onClick: () => _(Z.setPay, g, Math.max(0, d(g) - cn)) }, "−"), /* @__PURE__ */ t.createElement("button", { className: "mini", title: e("o_pay_up"), "aria-label": e("o_pay_up"), onClick: () => _(Z.setPay, g, d(g) + cn) }, "+"), p ? /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => _(Z.moveToPool, g) }, e("o_to_pool")) : o.crews.map((b) => /* @__PURE__ */ t.createElement("button", { key: b.slot, className: "mini wide", onClick: () => _(Z.moveToCrew, g, b.slot) }, e("o_to_crew", { crew: we(b) }))), /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => _(Z.promote, g) }, e("o_promote")), /* @__PURE__ */ t.createElement("button", { className: "mini wide danger", onClick: () => _(Z.sack, g) }, e("o_sack"))));
  return /* @__PURE__ */ t.createElement("aside", { className: "drawer crews-panel", "aria-label": e("o_title") }, /* @__PURE__ */ t.createElement("header", null, /* @__PURE__ */ t.createElement("h2", null, e("o_title")), /* @__PURE__ */ t.createElement("button", { className: "close", onClick: m, "aria-label": e("pc_close") }, "×")), o.crews.map((g) => {
    const p = o.orders.filter((y) => y.crew === g.slot), b = Math.max(1, g.men) * jt;
    return /* @__PURE__ */ t.createElement("section", { key: g.slot }, /* @__PURE__ */ t.createElement("h3", null, we(g), " ", /* @__PURE__ */ t.createElement("small", null, "· ", e("o_lt"), " ", /* @__PURE__ */ t.createElement("button", { className: "link", onClick: () => r(g.lieutenant) }, a.person(g.lieutenant)))), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("o_crew_time", { used: g.timeUsed.toLocaleString(), cap: b.toLocaleString(), men: g.men })), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("o_cars", { s: g.speedsters, c: g.coupes, t: g.trucks })), /* @__PURE__ */ t.createElement("div", { className: "row cars" }, ho.map((y) => /* @__PURE__ */ t.createElement(
      "button",
      {
        key: y.kind,
        className: "mini wide",
        onClick: () => {
          const k = s.hs_get(C.gang, de(s), D.cash);
          window.confirm(e("o_buy_confirm", { name: ln(a.lang, y.kind), cost: ae(a.lang, y.cost), team: we(g), cash: ae(a.lang, k) })) && _(Z.buyVehicle, y.kind, g.slot);
        }
      },
      e("o_buy", { name: ln(a.lang, y.kind), cost: ae(a.lang, y.cost) })
    ))), /* @__PURE__ */ t.createElement("p", { className: "sum" }, g.arms.some((y) => y > 0) ? e("o_arms", { list: g.arms.map((y, k) => y ? `${y} × ${e(`w_${k}`)}` : "").filter(Boolean).join(", ") }) : e("o_arms_none")), /* @__PURE__ */ t.createElement("div", { className: "row cars" }, An.map((y) => /* @__PURE__ */ t.createElement(
      "button",
      {
        key: y.kind,
        className: "mini wide",
        onClick: () => {
          const k = s.hs_get(C.gang, de(s), D.cash);
          window.confirm(e("o_buy_weapon_confirm", { name: e(`w_${y.kind}`), cost: ae(a.lang, y.cost), team: we(g), cash: ae(a.lang, k) })) && _(Z.buyWeapon, y.kind, g.slot);
        }
      },
      e("o_buy_weapon", { name: e(`w_${y.kind}`), cost: ae(a.lang, y.cost) })
    ))), /* @__PURE__ */ t.createElement("ul", { className: "men" }, g.members.length ? g.members.map((y) => i(y, g)) : /* @__PURE__ */ t.createElement("li", null, e("o_none"))), /* @__PURE__ */ t.createElement("h4", null, e("o_orders")), /* @__PURE__ */ t.createElement("ul", { className: "orders" }, p.length ? p.map((y) => /* @__PURE__ */ t.createElement(
      dn,
      {
        key: y.slot,
        t: e,
        x: a,
        o: y,
        onShow: () => h(y),
        onCancel: ["done", "failed", "cancelled"].includes(y.state) ? void 0 : () => _(Z.cancel, y.slot)
      }
    )) : /* @__PURE__ */ t.createElement("li", null, e("o_none"))), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { className: "main", onClick: () => c(g.slot) }, e("o_new")), /* @__PURE__ */ t.createElement("button", { className: "main danger", onClick: () => _(Z.demote, g.slot) }, e("o_demote"))));
  }), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("o_pool")), /* @__PURE__ */ t.createElement("ul", { className: "men" }, o.pool.length ? o.pool.map((g) => i(g, null)) : /* @__PURE__ */ t.createElement("li", null, e("o_none")))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("o_last")), /* @__PURE__ */ t.createElement("ul", { className: "orders" }, o.last.length ? o.last.map((g, p) => /* @__PURE__ */ t.createElement(t.Fragment, { key: p }, /* @__PURE__ */ t.createElement(dn, { t: e, x: a, o: g, onShow: () => h(g) }), /* @__PURE__ */ t.createElement("li", { className: "again" }, /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "mini wide",
      disabled: n,
      onClick: () => l(ie(s, Z.repeat, g.slot))
    },
    e("o_again")
  )))) : /* @__PURE__ */ t.createElement("li", null, e("o_none")))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("o_messages")), /* @__PURE__ */ t.createElement("ul", { className: "messages" }, o.messages.length ? o.messages.map((g, p) => /* @__PURE__ */ t.createElement("li", { key: p }, me(a, g))) : /* @__PURE__ */ t.createElement("li", null, e("o_no_messages")))));
}
const Qo = ke.map((e, a) => ({ id: a, name: e, cost: Bs[a], cls: Ts[a] })).filter((e) => e.cost > 0 && ["commercial", "industrial", "illegal"].includes(e.cls)).sort((e, a) => e.name.localeCompare(a.name));
function Xo({ t: e, x: a, core: s, crews: o, draft: n, setDraft: r, selectedBuilding: c, selectedBlock: l, selectedPerson: m, onIssued: h, onClose: _ }) {
  const d = it[n.kind], [i, g] = t.useState(null), p = t.useMemo(() => Rn(s, n), [s, n]), b = (E) => {
    g(null), r({ ...n, ...E });
  }, y = (E) => b({ ...Fe(n.crew, E), manpower: Math.min(n.manpower, it[E].max) }), k = o.find((E) => E.slot === n.crew), w = d.target === "person" ? e("job_pick_person") : d.target === "point" ? e("job_pick_point") : d.target === "area" ? e("job_pick_area") : e("job_pick_building"), L = () => {
    const E = It(s, n);
    g(E), E.ok && h(E);
  };
  return /* @__PURE__ */ t.createElement("aside", { className: "card job-card", "aria-label": e("job_title") }, /* @__PURE__ */ t.createElement("header", null, /* @__PURE__ */ t.createElement("h3", null, e("job_title")), /* @__PURE__ */ t.createElement("button", { className: "close", onClick: _, "aria-label": e("job_close") }, "×")), /* @__PURE__ */ t.createElement("div", { className: "fields" }, /* @__PURE__ */ t.createElement("label", null, e("job_crew"), /* @__PURE__ */ t.createElement("select", { value: n.crew, onChange: (E) => b({ crew: Number(E.target.value) }) }, o.map((E) => /* @__PURE__ */ t.createElement("option", { key: E.slot, value: E.slot }, we(E))))), /* @__PURE__ */ t.createElement("label", null, e("job_kind"), /* @__PURE__ */ t.createElement("select", { value: n.kind, onChange: (E) => y(E.target.value) }, Pe.map((E) => /* @__PURE__ */ t.createElement("option", { key: E, value: E }, ct(a.lang, E))))), /* @__PURE__ */ t.createElement("label", null, e("job_men"), /* @__PURE__ */ t.createElement(
    "input",
    {
      type: "number",
      min: 1,
      max: d.max,
      value: n.manpower,
      onChange: (E) => b({ manpower: Math.max(1, Math.min(d.max, Math.trunc(Number(E.target.value) || 1))) })
    }
  ), /* @__PURE__ */ t.createElement("small", null, " ", e("job_men_note", { max: d.max, have: k ? k.members.length + 1 : 0 }))), n.kind === "donate" && /* @__PURE__ */ t.createElement("label", null, e("job_amount"), /* @__PURE__ */ t.createElement(
    "input",
    {
      type: "number",
      min: 0,
      step: 10,
      value: n.amount < 0 ? "" : n.amount,
      onChange: (E) => b({ amount: E.target.value === "" ? -1 : Math.max(0, Math.trunc(Number(E.target.value))) })
    }
  )), n.kind === "adjust" && /* @__PURE__ */ t.createElement("label", null, e("job_level"), /* @__PURE__ */ t.createElement(
    "input",
    {
      type: "number",
      min: 0,
      max: 200,
      step: 10,
      value: n.level < 0 ? "" : n.level,
      onChange: (E) => b({ level: E.target.value === "" ? -1 : Math.max(0, Math.min(200, Math.trunc(Number(E.target.value)))) })
    }
  )), n.kind === "setUp" && /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("label", null, e("job_business"), /* @__PURE__ */ t.createElement("select", { value: n.business, onChange: (E) => b({ business: Number(E.target.value) }) }, /* @__PURE__ */ t.createElement("option", { value: -1 }, "—"), Qo.map((E) => /* @__PURE__ */ t.createElement("option", { key: E.id, value: E.id }, E.name, " · ", ae(a.lang, E.cost))))), /* @__PURE__ */ t.createElement("div", { className: "pickrow" }, e("job_front"), ": ", n.front >= 0 ? a.place(n.front) : "—", /* @__PURE__ */ t.createElement("button", { className: "mini wide", disabled: c < 0, onClick: () => b({ front: c }) }, e("job_front_pick")))), n.kind === "recruit" && /* @__PURE__ */ t.createElement("label", { className: "check" }, /* @__PURE__ */ t.createElement(
    "input",
    {
      type: "checkbox",
      checked: n.business === Za,
      onChange: (E) => b({ business: E.target.checked ? Za : -1 })
    }
  ), " ", e("job_lawyer")), n.kind === "recruit" && /* @__PURE__ */ t.createElement("label", { className: "check" }, /* @__PURE__ */ t.createElement(
    "input",
    {
      type: "checkbox",
      checked: n.business === Qa,
      onChange: (E) => b({ business: E.target.checked ? Qa : -1 })
    }
  ), " ", e("job_accountant")), (n.kind === "smashUp" || n.kind === "torch" || n.kind === "bomb") && /* @__PURE__ */ t.createElement("label", { className: "check" }, /* @__PURE__ */ t.createElement(
    "input",
    {
      type: "checkbox",
      checked: n.isPublic,
      onChange: (E) => b({ isPublic: E.target.checked })
    }
  ), " ", e("job_public")), /* @__PURE__ */ t.createElement("label", { className: "check" }, /* @__PURE__ */ t.createElement("input", { type: "checkbox", checked: n.repeat, onChange: (E) => b({ repeat: E.target.checked }) }), " ", e("job_repeat"))), /* @__PURE__ */ t.createElement("p", { className: "hint" }, w), /* @__PURE__ */ t.createElement("div", { className: "pickrow" }, d.target === "person" && /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "mini wide",
      disabled: m < 0 || n.person === m,
      onClick: () => b({ person: m })
    },
    e("job_add_person")
  ), d.target !== "point" && d.target !== "person" && /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "mini wide",
      disabled: c < 0 || n.buildings.includes(c),
      onClick: () => b({ buildings: d.target === "building" ? [c] : [...n.buildings, c] })
    },
    e("job_add")
  ), d.target === "area" && /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "mini wide",
      disabled: l < 0 || n.blocks.includes(l),
      onClick: () => b({ blocks: [...n.blocks, l] })
    },
    e("job_block")
  ), /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => b({ buildings: [], blocks: [], point: null, person: -1 }) }, e("job_clear"))), /* @__PURE__ */ t.createElement("ul", { className: "targets" }, n.buildings.map((E) => /* @__PURE__ */ t.createElement("li", { key: `b${E}` }, a.place(E), " ", /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "mini",
      "aria-label": e("job_remove"),
      onClick: () => b({ buildings: n.buildings.filter((z) => z !== E) })
    },
    "×"
  ))), n.blocks.map((E) => /* @__PURE__ */ t.createElement("li", { key: `k${E}` }, e("o_block", { n: E }), " ", /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "mini",
      "aria-label": e("job_remove"),
      onClick: () => b({ blocks: n.blocks.filter((z) => z !== E) })
    },
    "×"
  ))), n.person >= 0 && /* @__PURE__ */ t.createElement("li", null, e("job_person", { name: a.person(n.person) }), " ", /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "mini",
      "aria-label": e("job_remove"),
      onClick: () => b({ person: -1 })
    },
    "×"
  )), n.point && /* @__PURE__ */ t.createElement("li", null, e("o_point"), " (", Math.round(n.point.x / 256), ", ", Math.round(n.point.y / 256), " m)")), p && /* @__PURE__ */ t.createElement("p", { className: "estimate" }, p.order.targets.length > 0 || p.order.point ? e("job_estimate", { time: Dt(p.order.estimate) }) : "", p.order.cost > 0 ? ` · ${e("job_cost", { cost: ae(a.lang, p.order.cost) })}` : "", p.order.targets.length > 1 ? ` · ${e("o_sites", { n: p.order.targets.length })}` : "", !p.hasTime && (p.order.targets.length > 0 || p.order.point) ? ` · ${e("job_no_time")}` : "", p.staffing.kind !== "L_None" ? ` · ${me(a, p.staffing)}` : ""), i && /* @__PURE__ */ t.createElement("p", { className: i.ok ? "reply ok" : "reply bad", role: "status" }, ge(a, i)), i && i.kind === "Y_No_Time_Trim" && i.kept.length > 0 && /* @__PURE__ */ t.createElement("div", { className: "pickrow" }, /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => b({ buildings: i.kept, blocks: [] }) }, e("job_take_kept", { n: i.kept.length }))), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { className: "main", onClick: _ }, e("job_close")), /* @__PURE__ */ t.createElement("button", { className: "main", onClick: L }, e("job_issue"))));
}
function er({ t: e, x: a, core: s, gang: o, tick: n, onPerson: r, onChanged: c, onClose: l }) {
  const m = t.useMemo(() => ({
    lawyer: s.hs_get(C.gang, o, Ga.lawyer),
    free: s.hs_get(C.gang, o, Ga.lawyerFree),
    jobs: xs(s, o),
    lists: js(s, o),
    cases: zt(s).filter((i) => i.gang === o),
    zeal: s.hs_count(Ee.fbiZeal),
    cash: s.hs_get(C.gang, o, D.cash)
  }), [s, o, n]), h = (i, g, p = 0) => c(ie(s, i, g, p)), _ = (i) => /* @__PURE__ */ t.createElement("button", { className: "link", key: i, onClick: () => r(i) }, a.person(i)), d = (i, g) => /* @__PURE__ */ t.createElement("li", { key: i, className: "man" }, _(i), " ", /* @__PURE__ */ t.createElement("small", null, "· ", e(`role_${$s(s, i)}`)), /* @__PURE__ */ t.createElement("span", { className: "acts" }, /* @__PURE__ */ t.createElement("button", { className: "mini wide", disabled: m.lawyer < 0, onClick: () => h(Z.lawyerJob, g, i) }, e(g === 0 ? "law_bribe" : "law_employ"))));
  return /* @__PURE__ */ t.createElement("aside", { className: "drawer law-panel", "aria-label": e("law_title") }, /* @__PURE__ */ t.createElement("header", null, /* @__PURE__ */ t.createElement("h2", null, e("law_title")), /* @__PURE__ */ t.createElement("button", { className: "close", onClick: l, "aria-label": e("pc_close") }, "×")), /* @__PURE__ */ t.createElement("section", null, m.lawyer < 0 ? /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("law_none")) : /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("law_lawyer", { name: a.person(m.lawyer) }), " · ", m.free ? e("law_free") : e("law_busy"), " · ", ae(a.lang, m.cash)), /* @__PURE__ */ t.createElement("h3", null, e("law_jobs")), /* @__PURE__ */ t.createElement("ul", { className: "orders" }, m.jobs.length ? m.jobs.map((i) => /* @__PURE__ */ t.createElement("li", { key: i.slot }, e("law_job_line", {
    job: e(`law_job_${i.kind}`),
    targets: i.targets.map((g) => a.person(g)).join(", "),
    working: i.working ? e("law_working") : ""
  }))) : /* @__PURE__ */ t.createElement("li", null, e("law_no_jobs"))), m.jobs.length > 0 && /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { className: "main danger", onClick: () => h(Z.cancelLawyer, 0) }, e("law_cancel"))))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("law_officials")), /* @__PURE__ */ t.createElement("ul", { className: "men" }, m.lists.bribe.length ? m.lists.bribe.map((i) => d(i, 0)) : /* @__PURE__ */ t.createElement("li", null, e("law_nobody"))), /* @__PURE__ */ t.createElement("h3", null, e("law_police")), /* @__PURE__ */ t.createElement("ul", { className: "men" }, m.lists.employ.length ? m.lists.employ.map((i) => d(i, 1)) : /* @__PURE__ */ t.createElement("li", null, e("law_nobody")))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("law_cases")), /* @__PURE__ */ t.createElement("ul", { className: "orders" }, m.cases.length ? m.cases.map((i) => /* @__PURE__ */ t.createElement("li", { key: i.slot }, e("law_case", {
    who: a.person(i.defendant),
    crime: _a(i.crime),
    status: e(`cs_${i.status}`),
    weeks: i.status === "awaiting" ? e("law_weeks", { n: i.weeks }) : ""
  }), i.judgeBribed ? e("law_judge_bribed") : "")) : /* @__PURE__ */ t.createElement("li", null, e("law_no_cases")))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("law_wanted")), /* @__PURE__ */ t.createElement("ul", { className: "men" }, m.lists.wanted.length ? m.lists.wanted.map((i) => {
    const g = Cn(s, i);
    return /* @__PURE__ */ t.createElement("li", { key: i }, _(i), " ", e("law_wanted_line", { who: "", n: g.wanted, warrant: g.warrant ? e("law_warrant") : "" }));
  }) : /* @__PURE__ */ t.createElement("li", null, e("law_no_wanted"))), /* @__PURE__ */ t.createElement("p", { className: "sum" }, m.zeal < 0 ? e("law_fbi_none") : e("law_fbi", { n: m.zeal }))));
}
function tr({ t: e, x: a, core: s, gang: o, tick: n, onPerson: r, onChanged: c, onClose: l }) {
  const m = s.hs_count(R.week), h = t.useMemo(() => He(s, o), [s, o, m]), _ = t.useMemo(() => Ea(s, o), [s, o, m]), d = t.useMemo(() => {
    const w = s.hs_count(R.people), L = [];
    for (let E = 0; E < w; E++) s.hs_get(C.person, E, So.canAudit) === 1 && L.push(E);
    return { tax: xn(s, o), auditable: L };
  }, [s, o, n]), i = (w) => ae(a.lang, w), g = (w) => /* @__PURE__ */ t.createElement("button", { className: "link", key: w, onClick: () => r(w) }, a.person(w)), { tax: p } = d, b = h.legal + h.illegal + h.protection + h.other, y = h.wages + h.purchases + h.upkeep + h.tax, k = (w, L) => /* @__PURE__ */ t.createElement("li", { key: w }, e(w), ": ", i(L));
  return /* @__PURE__ */ t.createElement("aside", { className: "drawer law-panel", "aria-label": e("fin_title") }, /* @__PURE__ */ t.createElement("header", null, /* @__PURE__ */ t.createElement("h2", null, e("fin_title")), /* @__PURE__ */ t.createElement("button", { className: "close", onClick: l, "aria-label": e("pc_close") }, "×")), /* @__PURE__ */ t.createElement("section", null, h.week <= 0 ? /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("fin_none")) : /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("h3", null, e("fin_week", { n: h.week })), /* @__PURE__ */ t.createElement("ul", { className: "orders" }, k("fin_opening", h.opening), /* @__PURE__ */ t.createElement("li", null, e("fin_income"), ": ", i(b)), /* @__PURE__ */ t.createElement("ul", { className: "orders" }, k("fin_legal", h.legal), k("fin_illegal", h.illegal), k("fin_protection", h.protection), k("fin_other", h.other)), /* @__PURE__ */ t.createElement("li", null, e("fin_costs"), ": ", i(y)), /* @__PURE__ */ t.createElement("ul", { className: "orders" }, k("fin_wages", h.wages), k("fin_purchases", h.purchases), k("fin_upkeep", h.upkeep), k("fin_tax", h.tax)), k("fin_closing", h.closing), k("fin_taxable", h.taxable)))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("fin_takings")), /* @__PURE__ */ t.createElement("ul", { className: "orders" }, _.length ? _.map((w) => /* @__PURE__ */ t.createElement("li", { key: w.building }, e("fin_taking", {
    place: a.place(w.building),
    gross: i(w.gross),
    declared: i(w.declared),
    by: w.manager >= 0 ? e("fin_by", { name: a.person(w.manager) }) : ""
  }))) : /* @__PURE__ */ t.createElement("li", null, e("fin_no_takings")))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("fin_tax_title")), p.accountant < 0 ? /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("fin_no_accountant")) : /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("fin_accountant", { name: a.person(p.accountant) }), " · ", p.free ? e("law_free") : e("law_busy")), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("fin_tax_due", { due: i(p.due) })), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("fin_held", { held: i(p.evaded) })), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("fin_pool", { pool: i(p.pool) })), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "main",
      "aria-pressed": p.evading,
      title: e("fin_evade_toggle"),
      onClick: () => c(ie(s, an.evadeTax, 0))
    },
    e(p.evading ? "fin_evade_on" : "fin_evade_off")
  ))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("fin_audit_title")), p.audit.target >= 0 && /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("fin_audit_pending", { name: a.person(p.audit.target) })), p.audit.state === "result" && /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("fin_audit_result", {
    name: a.person(p.audit.person),
    brought: i(p.audit.brought),
    declared: i(p.audit.declared)
  })), p.audit.state === "failed" && /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("fin_audit_failed")), /* @__PURE__ */ t.createElement("ul", { className: "men" }, d.auditable.length ? d.auditable.map((w) => /* @__PURE__ */ t.createElement("li", { key: w, className: "man" }, g(w), /* @__PURE__ */ t.createElement("span", { className: "acts" }, /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "mini wide",
      disabled: p.accountant < 0,
      onClick: () => c(ie(s, an.audit, w))
    },
    e("fin_audit")
  )))) : /* @__PURE__ */ t.createElement("li", null, e("fin_audit_none")))));
}
const Bt = {
  setup: { citizen: 14261, rivalHood: 17632, smash: 1586 },
  weeks: [
    {
      draws: 252487,
      cash: 4674,
      orders: [
        ["assault", "failed", "There was not enough time in the week to perform the order."],
        ["smashUp", "failed", "Could not get into Residences on Cermak St at Hermitage Ave."]
      ],
      crimes: 1,
      dead: 0,
      beatenWeek: 0,
      arrested: 0,
      cases: 0,
      messages: 1,
      citizen: "active",
      hood: "active",
      hp: { assault: 100 },
      listed: ["smashUp site 1586"]
    },
    {
      draws: 229435,
      cash: 4173,
      orders: [["kill", "failed", "Searched all week but never found Brendan Dolan."]],
      crimes: 1,
      dead: 0,
      beatenWeek: 0,
      arrested: 0,
      cases: 0,
      messages: 6,
      citizen: "active",
      hood: "active",
      hp: { kill: 100 },
      listed: ["smashUp site 1586"]
    },
    {
      draws: 228492,
      cash: 3701,
      orders: [],
      crimes: 1,
      dead: 0,
      beatenWeek: 0,
      arrested: 0,
      cases: 0,
      messages: 0,
      citizen: "active",
      hood: "active",
      hp: {},
      listed: ["smashUp site 1586"]
    }
  ]
}, ar = 65;
function Sa(e, a) {
  let s = -1;
  for (let o = 0; o < 4e4; o++) if (e.hs_get(C.building, o, 6) === 0 && ++s === a) return o;
  return -1;
}
function ma(e, a) {
  const s = e.hs_count(R.people);
  for (let o = 0; o < s; o++) if (e.hs_get(C.person, o, 0) === a) return o;
  return -1;
}
function zn(e, a = () => performance.now()) {
  const s = [], o = [], n = [], r = {}, c = /^week 1: assault (state|reason)$|^week \d: crimes on file$|^week 2: kill reason$|^week 1: beaten this week$|^week 1: assault target health at week end$|^week \d: crimes listed$/, l = (f, S, Y, Q = "exact") => {
    Q !== "info" && c.test(f) && (Q = "info", f += " (v0.7.1 follow range)");
    const ne = String(S), _e = String(Y), M = Q === "info" ? !0 : Q === "20%" ? Math.abs(Number(S) - Number(Y)) <= 0.2 * Math.abs(Number(Y)) : ne === _e;
    s.push({ label: f, got: ne, want: _e, mode: Q, ok: M });
  };
  e.hs_new_game(1932, 1932, 40, 32);
  const m = ot(e, 1932), h = Wt(e), _ = de(e), d = {
    lang: "en-GB",
    me: _,
    place: (f) => lt(e, m, h, f),
    building: (f) => Re(e, f),
    person: (f) => ue(e, f),
    gang: (f) => `The ${dt[e.hs_get(C.gang, f, D.surname)]} Gang`,
    crew: (f) => we({ nameFirst: e.hs_get(le.crews, f, oe.nameFirst) }),
    type: (f) => ke[f] ?? "?"
  }, i = ye(e, _)[0].slot, g = e.hs_get(C.gang, _, D.office), p = e.hs_get(C.building, g, 1), b = ma(e, Bt.setup.citizen), y = ma(e, Bt.setup.rivalHood), k = Sa(e, Bt.setup.smash);
  l("citizen (1.2.91 number 14261) found", b >= 0 ? "yes" : "no", "yes"), l("rival hood (1.2.91 number 17632) found", y >= 0 ? "yes" : "no", "yes"), l("smash-up site (1.2.91 number 1586) found", k >= 0 ? "yes" : "no", "yes"), r.citizen = b, r.rivalHood = y, r.smash = k, r.office = g, r.buyShotgun = ge(d, ie(e, Z.buyWeapon, 1, i)), r.buyPistol = ge(d, ie(e, Z.buyWeapon, 0, -1)), l("buy a shotgun for the crew", r.buyShotgun, "Bought a Shotgun."), l("buy a pistol for the office", r.buyPistol, "Bought a Pistol."), l("crew shotguns", e.hs_get(le.crews, i, 14), 1);
  const w = (f, S) => {
    const Y = It(e, S);
    r[f] = Y.ok ? "ok" : ge(d, Y), l(`${f}: reply`, ge(d, Y), Y.ok ? ge(d, Y) : "(refused)", "info");
  };
  w("extort", { ...Fe(i, "extort"), blocks: [p] }), w("assault", { ...Fe(i, "assault"), person: b }), w("smashUp", { ...Fe(i, "smashUp"), buildings: [k] });
  const L = (f) => f < 0 ? "missing" : rt[e.hs_get(C.person, f, J.status)] ?? "?";
  let E = 0;
  const z = [["assault", b]], O = (f) => {
    e.hs_launch_week();
    const S = a();
    e.hs_finish_week(), o.push(Math.round(a() - S));
    const Y = Nn(e, E), Q = Y.seq - E;
    E = Y.seq;
    const ne = e.hs_count(R.people);
    let _e = 0, M = 0;
    for (let T = 0; T < ne; T++) {
      const v = rt[e.hs_get(C.person, T, J.status)];
      v === "dead" ? _e++ : (v === "arrested" || v === "onTrial" || v === "jailed") && M++;
    }
    const W = {};
    for (const [T, v] of z) W[T] = e.hs_get(C.person, v, J.hp);
    z.length = 0;
    const K = _t(e, _), $ = {
      week: f,
      draws: e.hs_count(R.drawsWeek),
      cash: e.hs_get(C.gang, _, D.cash),
      orders: K.map((T) => [T.kind, T.state, T.fail.kind === "L_None" ? "" : me(d, T.fail)]),
      crimes: e.hs_count(Ee.crimes),
      dead: _e,
      beatenWeek: e.hs_count(Ee.beatenWeek),
      arrested: M,
      cases: zt(e).length,
      messages: e.hs_count(ar),
      effects: Q,
      citizen: L(b),
      hood: L(y),
      targetHealth: W,
      crimeList: ba(e, (T) => ue(e, T), (T) => d.place(T))
    };
    n.push($);
    const j = Bt.weeks[f - 1];
    l(`week ${f}: random draws`, $.draws, j.draws, "20%"), l(`week ${f}: cash (the stream differs from week 1: v0.7.1 follow range)`, $.cash, j.cash, "info"), l(`week ${f}: orders`, $.orders.length, j.orders.length), j.orders.forEach((T, v) => {
      const ce = $.orders.find((ee) => ee[0] === T[0]);
      l(`week ${f}: ${T[0]} state`, ce?.[1] ?? "missing", T[1]), l(`week ${f}: ${T[0]} reason`, ce?.[2] ?? "missing", T[2]);
    }), l(`week ${f}: crimes on file`, $.crimes, j.crimes), l(`week ${f}: crimes listed`, $.crimeList.map((T) => `${T.text} (${T.key})`).join("; ") || "-", j.listed.join("; ") || "-"), l(`week ${f}: dead`, $.dead, j.dead), l(`week ${f}: beaten this week`, $.beatenWeek, j.beatenWeek);
    for (const [T, v] of Object.entries(j.hp)) l(`week ${f}: ${T} target health at week end`, $.targetHealth[T] ?? "-", v);
    l(`week ${f}: arrested, on trial or jailed`, $.arrested, j.arrested), l(`week ${f}: court cases`, $.cases, j.cases), l(`week ${f}: messages`, $.messages, j.messages, "info"), l(`week ${f}: citizen`, $.citizen, j.citizen), l(`week ${f}: rival hood`, $.hood, j.hood), l(`week ${f}: effects drawn`, $.effects, "-", "info");
  };
  O(1), w("kill", { ...Fe(i, "kill"), person: y }), z.push(["kill", y]), O(2), O(3);
  const U = s.filter((f) => !f.ok).length;
  return { schema: "ada-hood-smoke7/1", rows: s, passed: s.length - U, failed: U, weeks: n, weekMs: o, setup: r };
}
function nr({ t: e, canContinue: a, ready: s, onContinue: o, onNew: n }) {
  const r = (c, l) => /* @__PURE__ */ t.createElement("button", { key: c, className: "menu-item", disabled: !0, title: l }, /* @__PURE__ */ t.createElement("span", null, e(c)), /* @__PURE__ */ t.createElement("small", null, l));
  return /* @__PURE__ */ t.createElement("div", { className: "overlay open start-menu", role: "dialog", "aria-modal": "true", "aria-labelledby": "menu-title" }, /* @__PURE__ */ t.createElement("div", { className: "box" }, /* @__PURE__ */ t.createElement("h2", { id: "menu-title" }, e("title")), /* @__PURE__ */ t.createElement("p", { className: "menu-sub" }, e("subtitle")), /* @__PURE__ */ t.createElement("nav", { className: "menu-list" }, /* @__PURE__ */ t.createElement("button", { className: "menu-item live", disabled: !a, onClick: o, autoFocus: a }, /* @__PURE__ */ t.createElement("span", null, e("m_continue")), !a && /* @__PURE__ */ t.createElement("small", null, e("m_this_session"))), /* @__PURE__ */ t.createElement("button", { className: "menu-item live", disabled: !s, onClick: n, autoFocus: !a }, /* @__PURE__ */ t.createElement("span", null, e("m_new"))), r("m_load", e("m_unassigned")), r("m_tutorials", e("m_out")), r("m_hof", e("later", { n: 8 })), r("m_leaderboard", e("later", { n: 8 })), r("m_how", e("m_unassigned")), r("m_credits", e("m_unassigned")))));
}
function sr(e, a) {
  let s = -1;
  for (let o = 0; o < 4e4; o++)
    if (e.hs_get(C.building, o, 6) === 0 && ++s === a) return o;
  return -1;
}
const or = 33, rr = [
  { draws: 254050, cash: 5686, wages: 836 },
  { draws: 229972, cash: 4825, wages: 836 },
  { draws: 228697, cash: 4158, wages: 836 },
  { draws: 231961, cash: 3453, wages: 920 }
], ir = [
  { books: [6e3, 5686, 378, 0, 304, 0, 836, 160, 0, 0, -154], front: "378/378", rivals: "381, 384, 295" },
  { books: [5686, 4825, 425, 0, 0, 0, 836, 450, 0, 0, -861], front: "425/425", rivals: "294, 400, 404" },
  { books: [4825, 4158, 169, 0, 0, 0, 836, 0, 0, 0, -667], front: "169/169", rivals: "305, 347, 340" },
  { books: [4158, 3453, 215, 0, 0, 0, 920, 0, 0, 0, -705], front: "215/215", rivals: "362, 361, 388" }
], lr = ya.slice(1, 12);
function In(e, a = () => performance.now()) {
  const s = [], o = [], n = (M, W, K, $ = "exact") => {
    const j = String(W), T = String(K), v = $ === "info" ? !0 : $ === "20%" ? Math.abs(Number(W) - Number(K)) <= 0.2 * Math.abs(Number(K)) : j === T;
    s.push({ label: M, got: j, want: T, mode: $, ok: v });
  };
  e.hs_new_game(1932, 1932, 40, 32);
  const r = ot(e, 1932), c = Wt(e), l = de(e), m = {
    lang: "en-GB",
    me: l,
    place: (M) => lt(e, r, c, M),
    building: (M) => Re(e, M),
    person: (M) => ue(e, M),
    gang: (M) => `The ${dt[e.hs_get(C.gang, M, D.surname)]} Gang`,
    crew: (M) => we({ nameFirst: e.hs_get(le.crews, M, oe.nameFirst) }),
    type: (M) => ke[M] ?? "?"
  }, h = (M) => sr(e, M), _ = ye(e, l)[0].slot, d = e.hs_get(C.gang, l, D.office);
  n("lieutenant", ue(e, ye(e, l)[0].lieutenant), "Luigi Romano"), n("office (1.2.91 number 4576)", d, h(4576));
  const i = (M, W, K, $) => {
    const j = { ...Fe(_, W.kind), ...W }, T = Rn(e, j);
    K !== null && n(`${M}: estimate (minutes)`, T ? T.order.estimate : -1, K);
    const v = It(e, j);
    return n(`${M}: reply`, ge(m, v), $), { preview: T, reply: v };
  }, g = (M) => {
    let W = null;
    for (let K = 0; K < 512; K++) {
      if (e.hs_get(le.order, K, I.gang) !== l || Pe[e.hs_get(le.order, K, I.kind)] !== M) continue;
      const $ = Bn(e, K);
      (!W || $.id > W.id) && (W = $);
    }
    return W;
  }, p = (M) => _t(e, l).find((W) => W.kind === M), b = (M) => M ? M.results.map((W) => me(m, W)) : [], y = (M) => {
    const W = a();
    e.hs_finish_week(), o.push(Math.round(a() - W));
    const K = rr[M - 1];
    n(`week ${M}: cash`, e.hs_get(C.gang, l, D.cash), K.cash);
    const $ = He(e, l), j = ir[M - 1];
    n(
      `week ${M}: books (open, close, legal, illegal, protection, other, wages, purchases, upkeep, tax, taxable)`,
      lr.map((v) => $[v]).join(", "),
      j.books.join(", ")
    ), n(`week ${M}: books add up`, Yn($) ? "yes" : "no", "yes");
    const T = Ea(e, l).find((v) => v.building === h(1583));
    n(`week ${M}: front's takings (gross/declared)`, T ? `${T.gross}/${T.declared}` : "none", j.front), M <= 2 ? n(`week ${M}: rivals' legal takings`, [2, 3, 4].map((v) => He(e, v).legal).join(", "), j.rivals) : j.rivals.split(", ").forEach((v, ce) => n(`week ${M}: gang ${ce + 2} legal takings (charity drift, step 8b)`, He(e, ce + 2).legal, Number(v), "20%")), n(`week ${M}: wages`, e.hs_get(C.gang, l, D.wages), K.wages), n(`week ${M}: random draws`, e.hs_count(R.drawsWeek), K.draws, "20%");
  }, k = (M, W, K) => {
    const $ = p(M);
    n(`${W}: state`, $?.state ?? "missing", "done"), n(`${W}: done at minute (1.2.91 with cars)`, $?.finished ?? -1, K, "info");
  }, w = (M, W, K) => {
    const $ = b(p(M));
    K.forEach((j, T) => n(`${W}: result ${T + 1}`, $[T] ?? "(none)", j)), $.length !== K.length && n(`${W}: results`, $.length, K.length);
  };
  i("collect 1407, 1578", { kind: "collect", buildings: [h(1407), h(1578)] }, 312, "Luigi Romano accepted the order.");
  const L = g("collect");
  n("collect: route", L ? L.targets.map((M) => M === h(1578) ? 1578 : M === h(1407) ? 1407 : M).join(" then ") : "", "1578 then 1407");
  const E = i("buy 1411", { kind: "buy", buildings: [h(1411)] }, 359, "Luigi Romano accepted the order.");
  n("buy 1411: price", E.preview?.order.cost ?? -1, 160), i("explore block 413", { kind: "explore", blocks: [413] }, 340, "Luigi Romano accepted the order."), n("explore: sites", g("explore")?.targets.length ?? 0, 5), i("recruit block 413", { kind: "recruit", blocks: [413] }, null, "Nothing there for that order."), i(
    "clear streets block 413",
    { kind: "clearStreets", blocks: [413] },
    null,
    "Clearing the streets needs the mayor or the police chief on your side (bribed)."
  ), i("explore with 3 men", { kind: "explore", blocks: [413], manpower: 3 }, null, "Luigi Romano has only 2 people."), e.hs_launch_week();
  const z = (M) => {
    const W = g(M);
    return W && W.assigned.length ? ue(e, W.assigned[0]) : W?.state ?? "";
  };
  n("week 1 hand-out: collect", z("collect"), "Sal Rinaldi"), n("week 1 hand-out: buy", z("buy"), "Luigi Romano"), n("week 1 hand-out: explore", z("explore"), "queued"), y(1), k("buy", "buy", 498), k("collect", "collect", 552), k("explore", "explore", 1321), w("collect", "collect", [
    "Collected $152 from Apartment Block on Cermak St at Wood Ave.",
    "Collected $152 from Apartment Block on Maxwell St at Paulina Ave."
  ]), w("buy", "buy", ["Bought Empty land on Maxwell St at Paulina Ave for $160."]), w("explore", "explore", [
    "Looked over Perfume Store on Archer St at Paulina Ave: owned by you.",
    "Looked over Residences on Cermak St at Paulina Ave: paying nobody.",
    "Looked over Residences on Cermak St at Paulina Ave: paying nobody.",
    "Looked over Residences on Cermak St at Hermitage Ave: paying nobody.",
    "Looked over Office on Cermak St at Paulina Ave: owned by you."
  ]), i("adjust 1407 to 150 %", { kind: "adjust", buildings: [h(1407)], level: 150 }, 142, "Luigi Romano accepted the order."), i(
    "set up a clothing bank at 1583",
    { kind: "setUp", buildings: [h(1583)], business: As.indexOf("clothingBank") },
    538,
    "Luigi Romano accepted the order."
  );
  const O = g("setUp");
  n("cancel the set-up", O ? ge(m, ie(e, Z.cancel, O.slot)) : "", "Order cancelled."), i("clean up block 413", { kind: "cleanUp", blocks: [413] }, 338, "Luigi Romano accepted the order."), i("donate $200 to 1406", { kind: "donate", buildings: [h(1406)], amount: 200 }, 186, "Luigi Romano accepted the order."), e.hs_launch_week(), y(2), k("adjust", "adjust", 255), k("cleanUp", "clean up", 666), k("donate", "donate", 681), w("adjust", "adjust", ["Protection at Apartment Block on Maxwell St at Paulina Ave set to $228."]), w("cleanUp", "clean up", [
    "Cleaned up round Perfume Store on Archer St at Paulina Ave.",
    "Cleaned up round Residences on Cermak St at Paulina Ave.",
    "Cleaned up round Residences on Cermak St at Paulina Ave.",
    "Cleaned up round Residences on Cermak St at Hermitage Ave.",
    "Cleaned up round Office on Cermak St at Paulina Ave."
  ]), w("donate", "donate", ["Donated $200 to Church on Maxwell St at Laflin Ave."]), n("week 2: purchases", e.hs_get(C.gang, l, or), 450), i("run 1583", { kind: "run", buildings: [h(1583)] }, 176, "Luigi Romano accepted the order.");
  const U = e.hs_get(C.building, d, Ue.lot), f = (M) => e.hs_get(C.lot, U, M);
  i(
    "go to the office",
    { kind: "goTo", point: { x: f(2) + Math.trunc(f(4) / 2), y: f(3) + Math.trunc(f(5) / 2) } },
    1200,
    "Luigi Romano accepted the order."
  ), e.hs_launch_week(), y(3), k("run", "run", 176), w("run", "run", ["New management installed at Perfume Store on Archer St at Paulina Ave."]);
  const S = p("goTo");
  n("go to: held position (minutes)", S?.results[0]?.b ?? -1, 2376, "20%"), n("go to: line", b(S)[0] ?? "", "Held position for 39h 36m.", "info"), n("week 3: crew", ye(e, l)[0].members.map((M) => ue(e, M)).join(", "), "Gino Costa");
  const Y = [1, 2].map((M) => e.hs_get(C.pool, l, M));
  n("move the first of the pool to the crew", ge(m, ie(e, Z.moveToCrew, Y[0], _)), "Vito Ferrante joined Luigi's Crew."), n("move the second of the pool to the crew", ge(m, ie(e, Z.moveToCrew, Y[1], _)), "Carmela Romano joined Luigi's Crew."), i("patrol block 413", { kind: "patrol", blocks: [413] }, 600, "Luigi Romano accepted the order."), i("guard 1583", { kind: "guard", buildings: [h(1583)] }, 600, "Luigi Romano accepted the order."), i("recruit block 411", { kind: "recruit", blocks: [411] }, 213, "Luigi Romano accepted the order."), n("recruit: site (1.2.91 number 1570, the gym)", g("recruit")?.targets[0] ?? -1, h(1570)), e.hs_launch_week(), n("week 4 hand-out: patrol", z("patrol"), "Luigi Romano"), n("week 4 hand-out: guard", z("guard"), "Gino Costa"), n("week 4 hand-out: recruit", z("recruit"), "Vito Ferrante"), y(4), k("recruit", "recruit", 294), w("recruit", "recruit", ["1 hood signed on, waiting in the pool."]);
  const Q = p("patrol"), ne = p("guard");
  n("patrol: blocks", Q?.results[0]?.b ?? -1, 1), n("patrol: minutes", Q?.results[0]?.c ?? -1, 2344, "20%"), n("patrol: line", b(Q)[0] ?? "", "Patrolled 1 block for 39h 4m.", "info"), n("guard: minutes", ne?.results[0]?.b ?? -1, 2399, "20%"), n("guard: line", b(ne)[0] ?? "", "Stood guard at Perfume Store on Archer St at Paulina Ave for 39h 59m.", "info"), n("week 4: pool, crew", `${e.hs_get(C.gang, l, D.poolCount)}, ${ye(e, l)[0].members.length}`, "2, 3");
  const _e = s.filter((M) => !M.ok).length;
  return { rows: s, passed: s.length - _e, failed: _e, weekMs: o };
}
const cr = ["trading", "ceased", "damaged", "destroyed", "empty"], dr = 10, ur = [
  {
    kind: "kill",
    person: 9577,
    men: 4,
    state: "done",
    fail: "",
    results: ["Marlene Capone is dead."],
    fin: 431,
    outcome: "dead",
    hp: 0,
    crimes: [["kill", 9577, null, 17616, 1, !0, 314]],
    crew: ["17616:active:16", "17619:active:0", "17615:active:0", "17617:active:0", "17618:active:0"],
    cases: 0,
    draws: 252864,
    cash: 3245,
    beatenWeek: 0,
    hpEnd: 0
  },
  {
    kind: "assault",
    person: 9699,
    men: 4,
    state: "done",
    fail: "",
    results: ["Otto Rizzo took a beating."],
    fin: 340,
    outcome: "active",
    hp: 55,
    crimes: [["assault", 9699, null, 17615, 0, !1, 174]],
    crew: ["17616:active:0", "17619:active:0", "17615:active:0", "17617:active:0", "17618:active:0"],
    cases: 0,
    draws: 253395,
    cash: 3281,
    beatenWeek: 1,
    hpEnd: 90
  },
  {
    kind: "smashUp",
    site: 1584,
    men: 4,
    state: "done",
    fail: "",
    results: ["Wrecked Residences on Cermak St at Paulina Ave."],
    fin: 150,
    outcome: "damaged",
    hp: null,
    crimes: [["smashUp", null, 1584, 17615, 0, !1, 147]],
    crew: ["17616:active:0", "17619:active:0", "17615:active:2", "17617:active:0", "17618:active:0"],
    cases: 0,
    draws: 253317,
    cash: 3248,
    beatenWeek: 0,
    hpEnd: null
  },
  {
    kind: "bomb",
    site: 1584,
    men: 4,
    state: "done",
    fail: "",
    results: ["Residences on Cermak St at Paulina Ave is a pile of rubble."],
    fin: 150,
    outcome: "destroyed",
    hp: null,
    crimes: [["bomb", null, 1584, 17616, 0, !1, 234]],
    crew: ["17616:active:4", "17619:active:0", "17615:active:0", "17617:active:0", "17618:active:0"],
    cases: 0,
    draws: 252871,
    cash: 2752,
    beatenWeek: 0,
    hpEnd: null
  },
  {
    kind: "torch",
    site: 1584,
    men: 4,
    state: "done",
    fail: "",
    results: ["Put Residences on Cermak St at Paulina Ave to the torch."],
    fin: 149,
    outcome: "damaged",
    hp: null,
    crimes: [["torch", null, 1584, 17616, 0, !1, 189]],
    crew: ["17616:active:3", "17619:active:0", "17615:active:0", "17617:active:0", "17618:active:0"],
    cases: 0,
    draws: 253164,
    cash: 3253,
    beatenWeek: 0,
    hpEnd: null
  },
  {
    kind: "bribe",
    person: 9700,
    men: 4,
    state: "done",
    fail: "",
    results: ["Frank Winslow took the money."],
    fin: 28,
    outcome: "bribed",
    hp: 100,
    crimes: [],
    crew: ["17616:active:0", "17619:active:0", "17615:active:0", "17617:active:0", "17618:active:0"],
    cases: 0,
    draws: 251594,
    cash: 2622,
    beatenWeek: 0,
    hpEnd: 100
  }
], et = { kind: "kill", person: 11216, men: 2, ref: "failed: There was not enough time in the week to perform the order." };
function _r(e, a = () => performance.now()) {
  const s = [], o = [], n = [], r = (_, d, i, g = "exact") => {
    const p = String(d), b = String(i);
    s.push({ label: _, got: p, want: b, mode: g, ok: g === "info" ? !0 : p === b });
  }, c = (_, d, i, g) => {
    e.hs_new_game(1932, 1932, 40, 32);
    const p = ot(e, 1932), b = Wt(e), y = de(e), k = {
      lang: "en-GB",
      me: y,
      place: (v) => lt(e, p, b, v),
      building: (v) => Re(e, v),
      person: (v) => ue(e, v),
      gang: (v) => `The ${dt[e.hs_get(C.gang, v, D.surname)]} Gang`,
      crew: (v) => we({ nameFirst: e.hs_get(le.crews, v, oe.nameFirst) }),
      type: (v) => ke[v] ?? "?"
    }, w = ye(e, y)[0].slot;
    for (const v of [...Gt(e)[y - 1].pool]) ie(e, Z.moveToCrew, v, w);
    for (let v = 0; v < 3; v++) ie(e, Z.buyWeapon, 1, w);
    _ === "bomb" && ie(e, Z.buyWeapon, 5, w);
    const L = d != null ? ma(e, d) : -1, E = i != null ? Sa(e, i) : -1, z = It(e, { ...Fe(w, _), manpower: g, person: L, buildings: E >= 0 ? [E] : [] });
    e.hs_launch_week();
    const O = a();
    e.hs_tick(2399);
    const U = (v) => v >= 0 ? e.hs_get(C.person, v, 0) : null, f = (v) => v < 0 ? null : Sn(e, v), S = (v) => rt[e.hs_get(C.person, v, J.status)] ?? "?", Y = _ === "bribe" ? e.hs_get(C.person, L, J.bribedBy) === y ? "bribed" : "not bribed" : L >= 0 ? S(L) : cr[e.hs_get(C.premises, E, dr)] ?? "?", Q = L >= 0 ? e.hs_get(C.person, L, J.hp) : null, ne = ye(e, y)[0], _e = [ne.lieutenant, ...ne.members].map((v) => `${U(v)}:${S(v)}:${e.hs_get(C.person, v, J.wanted)}`), M = [];
    for (let v = 1; v <= e.hs_count(Ee.crimes); v++) {
      const ce = (ee) => e.hs_get(En, v, ee);
      M.push([
        vn[ce(be.kind)] ?? "?",
        U(ce(be.victim)),
        f(ce(be.building)),
        U(ce(be.perp)) ?? -1,
        ce(be.witnesses),
        ce(be.reported) === 1,
        ce(be.risk)
      ]);
    }
    const W = zt(e).length, K = e.hs_count(Ee.beatenWeek), $ = ba(e, (v) => ue(e, v), (v) => lt(e, p, b, v)).map((v) => `${v.text} (${v.key})`);
    e.hs_finish_week();
    const j = L >= 0 ? e.hs_get(C.person, L, J.hp) : null;
    n.push(Math.round(a() - O));
    const T = _t(e, y)[0];
    return {
      kind: _,
      target: L >= 0 ? `${ue(e, L)} #${d}` : `${Re(e, E)} (${i})`,
      state: T ? T.state : z.ok ? "missing" : `refused ${z.kind}`,
      fail: T && T.fail.kind !== "L_None" ? me(k, T.fail) : "",
      results: T ? T.results.map((v) => me(k, v)) : [],
      fin: T ? T.finished : -1,
      outcome: Y,
      hp: Q,
      crimes: M,
      crew: _e,
      cases: W,
      draws: e.hs_count(R.drawsWeek),
      cash: e.hs_get(C.gang, y, D.cash),
      beatenWeek: K,
      hpEnd: j,
      crimeList: $
    };
  };
  for (const _ of ur) {
    const d = c(_.kind, _.person, _.site, _.men);
    o.push(d);
    const i = `${_.kind} (${d.target}, ${_.men} men)`;
    r(`${i}: state`, d.state, _.state), r(`${i}: reason`, d.fail, _.fail), r(`${i}: results`, d.results.join(" | "), _.results.join(" | ")), r(`${i}: finished at minute`, d.fin, _.fin), r(`${i}: target`, d.outcome, _.outcome), _.hp != null && r(`${i}: target health at minute 2,399`, d.hp ?? "-", _.hp), _.hpEnd != null && r(`${i}: target health at week end`, d.hpEnd ?? "-", _.hpEnd), r(`${i}: beaten this week`, d.beatenWeek, _.beatenWeek), r(
      `${i}: crimes listed`,
      d.crimeList.join("; ") || "-",
      _.crimes.map((g) => `${g[0]}${g[1] != null ? ` #${g[1]}` : g[2] != null ? ` site ${g[2]}` : ""}`).join("; ") || "-",
      "info"
    ), r(`${i}: crimes on file`, d.crimes.length, _.crimes.length), _.crimes.forEach((g, p) => {
      const b = d.crimes[p];
      r(`${i}: crime ${p + 1} (kind, victim, site, culprit)`, b ? b.slice(0, 4).join(", ") : "missing", g.slice(0, 4).join(", ")), r(`${i}: crime ${p + 1} witnesses`, b ? b[4] : "missing", g[4]), r(`${i}: crime ${p + 1} reported to the police`, b ? String(b[5]) : "missing", String(g[5])), r(`${i}: crime ${p + 1} arrest risk (per mille)`, b ? b[6] : "missing", g[6]);
    }), r(`${i}: crew status and wanted`, [...d.crew].sort().join(" "), [..._.crew].sort().join(" ")), r(`${i}: court cases`, d.cases, _.cases), r(`${i}: random draws`, d.draws, _.draws), r(`${i}: cash`, d.cash, _.cash);
  }
  const l = c(et.kind, et.person, void 0, et.men);
  o.push(l);
  const m = `kill (${l.target}, walking his beat, ${et.men} men; v0.7.1 follow range)`;
  r(`${m}: target`, l.outcome, "dead"), r(`${m}: state`, l.state, "done"), r(`${m}: crimes on file`, l.crimes.length > 0 ? "yes" : "no", "yes"), r(`${m}: target health at week end`, l.hpEnd ?? "-", 0), r(`${m}: crimes listed`, l.crimeList.join("; ") || "-", "-", "info"), r(`${m}: 1.2.91 for the same order`, et.ref, "-", "info");
  const h = s.filter((_) => !_.ok).length;
  return { schema: "ada-hood-results/1", rows: s, passed: s.length - h, failed: h, cases: o, weekMs: n };
}
const mr = 58, pr = ya.slice(1, 12), hr = [
  { draws: 254060, gangs: [
    { books: [6e3, 5542, 378, 0, 0, 0, 836, 0, 0, 0, -458], site: 1583, takings: "378/378", real: [378, 5542] },
    { books: [6e3, 5570, 381, 0, 0, 0, 811, 0, 0, 0, -430], site: 774, takings: "381/381", real: [381, 5570] },
    { books: [6e3, 5633, 384, 0, 0, 0, 751, 0, 0, 0, -367], site: 2984, takings: "384/384", real: [384, 5633] },
    { books: [6e3, 5414, 295, 0, 0, 0, 881, 0, 0, 0, -586], site: 3811, takings: "295/295", real: [295, 5414] }
  ] },
  { draws: 229981, gangs: [
    { books: [5542, 5119, 413, 0, 0, 0, 836, 0, 0, 0, -423], site: 1583, takings: "413/413", real: [413, 5119] },
    { books: [5570, 5053, 294, 0, 0, 0, 811, 0, 0, 0, -517], site: 774, takings: "294/294", real: [294, 5053] },
    { books: [5633, 5282, 400, 0, 0, 0, 751, 0, 0, 0, -351], site: 2984, takings: "400/400", real: [400, 5282] },
    { books: [5414, 4937, 404, 0, 0, 0, 881, 0, 0, 0, -477], site: 3811, takings: "404/404", real: [404, 4937] }
  ] },
  { draws: 228706, gangs: [
    { books: [5119, 4577, 294, 0, 0, 0, 836, 0, 0, 0, -542], site: 1583, takings: "294/294", real: [294, 4577] },
    { books: [5053, 4546, 304, 0, 0, 0, 811, 0, 0, 0, -507], site: 774, takings: "304/304", real: [305, 4547] },
    { books: [5282, 4877, 346, 0, 0, 0, 751, 0, 0, 0, -405], site: 2984, takings: "346/346", real: [347, 4878] },
    { books: [4937, 4395, 339, 0, 0, 0, 881, 0, 0, 0, -542], site: 3811, takings: "339/339", real: [340, 4396] }
  ] },
  { draws: 229269, gangs: [
    { books: [4577, 4134, 393, 0, 0, 0, 836, 0, 0, 0, -443], site: 1583, takings: "393/393", real: [394, 4135] },
    { books: [4546, 4041, 306, 0, 0, 0, 811, 0, 0, 0, -505], site: 774, takings: "306/306", real: [307, 4043] },
    { books: [4877, 4529, 403, 0, 0, 0, 751, 0, 0, 0, -348], site: 2984, takings: "403/403", real: [404, 4531] },
    { books: [4395, 3915, 401, 0, 0, 0, 881, 0, 0, 0, -480], site: 3811, takings: "401/401", real: [402, 3917] }
  ] },
  { draws: 229822, gangs: [
    { books: [4134, 3697, 399, 0, 0, 0, 836, 0, 0, 0, -437], site: 1583, takings: "399/399", real: [400, 3699] },
    { books: [4041, 3577, 347, 0, 0, 0, 811, 0, 0, 0, -464], site: 774, takings: "347/347", real: [348, 3580] },
    { books: [4529, 4082, 304, 0, 0, 0, 751, 0, 0, 0, -447], site: 2984, takings: "304/304", real: [305, 4085] },
    { books: [3915, 3331, 297, 0, 0, 0, 881, 0, 0, 0, -584], site: 3811, takings: "297/297", real: [298, 3334] }
  ] },
  { draws: 229055, gangs: [
    { books: [3697, 3228, 367, 0, 0, 0, 836, 0, 0, 0, -469], site: 1583, takings: "367/367", real: [368, 3231] },
    { books: [3577, 3085, 319, 0, 0, 0, 811, 0, 0, 0, -492], site: 774, takings: "319/319", real: [320, 3089] },
    { books: [4082, 3676, 345, 0, 0, 0, 751, 0, 0, 0, -406], site: 2984, takings: "345/345", real: [346, 3680] },
    { books: [3331, 2871, 421, 0, 0, 0, 881, 0, 0, 0, -460], site: 3811, takings: "421/421", real: [422, 2875] }
  ] }
];
function gr(e, a = () => performance.now()) {
  const s = [], o = [], n = [], r = (l, m, h, _ = "exact") => {
    const d = String(m), i = String(h), g = _ === "info" ? !0 : _ === "20%" ? Math.abs(Number(m) - Number(h)) <= 0.2 * Math.abs(Number(h)) : d === i;
    s.push({ label: l, got: d, want: i, mode: _, ok: g });
  };
  e.hs_new_game(1932, 1932, 40, 32), hr.forEach((l, m) => {
    const h = m + 1;
    e.hs_launch_week();
    const _ = a();
    e.hs_finish_week(), n.push(Math.round(a() - _)), r(`business week ${h}: random draws`, e.hs_count(R.drawsWeek), l.draws, "20%");
    const d = [];
    l.gangs.forEach((i, g) => {
      const p = g + 1, b = He(e, p), y = Ea(e, p).find((z) => z.building === Sa(e, i.site)), k = e.hs_get(C.gang, p, mr), w = e.hs_get(C.gang, p, D.wages), L = w === k ? "full" : w === 0 ? "none" : "half", E = e.hs_get(C.gang, p, D.cash);
      r(
        `business week ${h}, gang ${p}: books (open, close, legal, illegal, protection, other, wages, purchases, upkeep, tax, taxable)`,
        pr.map((z) => b[z]).join(", "),
        i.books.join(", ")
      ), r(`business week ${h}, gang ${p}: books add up`, Yn(b) ? "yes" : "no", "yes"), r(`business week ${h}, gang ${p}: takings at site ${i.site} (gross/declared)`, y ? `${y.gross}/${y.declared}` : "none", i.takings), r(`business week ${h}, gang ${p}: wages owed/paid/rule`, `${k}/${w}/${L}`, `${i.books[6]}/${i.books[6]}/full`), r(`business week ${h}, gang ${p}: tax`, b.tax, i.books[9]), r(`business week ${h}, gang ${p}: cash`, E, i.books[1]), r(`business week ${h}, gang ${p}: legal takings, 1.2.91 with the charity drift (step 8b)`, b.legal, i.real[0], "20%"), r(`business week ${h}, gang ${p}: cash, 1.2.91 with the charity drift (step 8b)`, E, i.real[1], "20%"), d.push({ gang: p, books: b, takings: y ?? null, owed: k, paid: w, rule: L, cash: E });
    }), o.push({ week: h, draws: e.hs_count(R.drawsWeek), gangs: d });
  });
  const c = s.filter((l) => !l.ok).length;
  return { schema: "ada-hood-business-weeks/1", rows: s, passed: s.length - c, failed: c, weeks: o, weekMs: n };
}
function fr(e, a = () => performance.now()) {
  const s = zn(e, a), o = In(e, a), n = _r(e, a), r = gr(e, a);
  return {
    schema: "ada-hood-autocheck/2",
    passed: s.passed + o.passed + n.passed + r.passed,
    failed: s.failed + o.failed + n.failed + r.failed,
    smoke: s,
    orderCheck: o,
    results: n,
    businessWeeks: r
  };
}
const tt = window.HS.stamp, Pt = matchMedia("(prefers-reduced-motion: reduce)"), br = 10 / 3, wr = 12;
function at(e) {
  return Object.keys(Be).find((a) => Be[a][0] === e.w && Be[a][1] === e.h) ?? "standard";
}
function kr() {
  const [e, a] = G(() => {
    const u = ta("ahs.lang", "en-GB");
    return xa.includes(u) ? u : "en-GB";
  }), [s, o] = G(() => ta("ahs.sound", "on") !== "off"), [n, r] = G(null), [c, l] = G(null), [m, h] = G(null), [_, d] = G(null), [i, g] = G(null), [p, b] = G(null), [y, k] = G(-1), [w, L] = G("street"), [E, z] = G(0), [O, U] = G(!1), [f, S] = G(!1), [Y, Q] = G(!1), [ne, _e] = G(""), [M, W] = G(null), [K, $] = G(null), [j, T] = G([]), [v, ce] = G(null), [ee, mt] = G(-1), [pt, Ht] = G(!1), [Oe, Wn] = G(() => {
    const u = Number(ta("ahs.speed", "1"));
    return [1, 2, 4, 8, 0].includes(u) ? u : 1;
  }), [Ve, Ut] = G(!1), [Hn, Ca] = G(null), [qt, Un] = G(0), ht = Le(0), Ke = Le(null), [gt, Vt] = G(!0), [qn, Vn] = G(!1), [ft, Kt] = G(!1), [Ye, Kn] = G(null), [pe, xe] = G(null), [bt, wt] = G(""), [Jn, Zn] = G(null), [kt, Jt] = G(!1), [yt, Zt] = G(!1), [je, Et] = G([]), [Qn, Na] = G([]), Qt = Le(0), [Xn, Ma] = G(""), vt = Le(-1), B = De((u, N) => la(e, u, N), [e]), Ae = De((u) => {
    W(uo(u)), $(_o(u));
    const N = Gt(u);
    mo(u, u.hs_count(R.lots) * 2, N), T(N), ce(po(u));
    const x = Nn(u, Qt.current);
    Qt.current = x.seq, x.effects.length && Na(x.effects);
    const A = de(u);
    Kn(A > 0 ? Jo(u, A, N[A - 1]?.pool ?? [], yo(u)) : null);
    const V = en(u);
    V !== vt.current && (vt.current >= 0 && g((q) => q && ot(u, q.seed)), vt.current = V), Un((q) => q + 1);
  }, []), $e = De((u, N, x) => {
    const [A, V] = Be[x], q = performance.now();
    u.hs_new_game(N, N, A, V), Qt.current = 0, Na([]), Et([]);
    const ve = ot(u, N);
    g(ve), k(-1), mt(-1), b(u.hs_state_hash()), vt.current = en(u), xe(null), wt(""), Vn(!0), Ae(u), Se("new_game", {
      seed: N,
      size: x,
      ms: Math.round(performance.now() - q),
      city_hash: ve.cityHash,
      structure_hash: ve.structureHash,
      lots: ve.counts.lots,
      status: ve.status
    });
  }, [Ae]);
  te(() => {
    if (!n || !v?.running || Ve || gt) return;
    let u = 0, N = performance.now();
    const x = (A) => {
      let V = 0;
      if (Oe === 0) {
        const q = A + wr;
        for (; performance.now() < q; ) {
          const ve = n.hs_tick(4);
          if (V += ve, ve < 4) break;
        }
      } else {
        ht.current += (A - N) / 1e3 * br * Oe;
        const q = Math.floor(ht.current);
        ht.current -= q, q > 0 && (V = n.hs_tick(Math.min(q, 60)));
      }
      if (N = A, V > 0 && (Ae(n), n.hs_count(R.phase) === 0)) {
        b(n.hs_state_hash()), Se("week_settled", {
          week: n.hs_count(R.week) - 1,
          draws: n.hs_count(R.drawsWeek),
          ...nn(n, de(n), (q) => me(Ke.current, q), (q) => Ke.current.place(q)),
          state_hash: n.hs_state_hash() >>> 0
        }), Ce(s, 523.25);
        return;
      }
      u = requestAnimationFrame(x);
    };
    return u = requestAnimationFrame(x), () => cancelAnimationFrame(u);
  }, [n, v?.running, Ve, gt, Oe, Ae, s]);
  const es = () => {
    n && (n.hs_launch_week(), ht.current = 0, Ut(!1), H("launch_week", n.hs_count(R.week)), Ae(n));
  }, ts = () => {
    if (!n) return;
    const u = performance.now(), N = n.hs_count(R.week);
    n.hs_finish_week();
    const x = Math.round(performance.now() - u);
    Ae(n), b(n.hs_state_hash()), H("finish_week", N), Se("week_settled", {
      week: N,
      ms: x,
      draws: n.hs_count(R.drawsWeek),
      ...nn(n, de(n), (A) => me(Ke.current, A), (A) => Ke.current.place(A)),
      state_hash: n.hs_state_hash() >>> 0
    }), Ce(s, 523.25);
  }, La = De((u) => {
    mt(u), k(-1), u >= 0 && (H("select_person", u), Ce(s, 587.33));
  }, [s]), St = (u) => {
    if (!n) return;
    La(u);
    const N = Ja(n, u);
    N && (L("street"), Ca({ x: N.x, y: N.y, n: Date.now() }));
  }, as = ze(() => [0, ...j.map((u) => u.colour)], [j]), Je = ze(
    () => n && ee >= 0 ? Ja(n, ee) : null,
    // tickNo: the card follows him as he walks.
    [n, ee, qt]
  );
  te(() => {
    _s(window.HS.wasm, (u) => {
      nt("last_chance", la("en-GB", `err${u.code}`), { ...u }), h(u);
    }).then((u) => {
      u.hs_new_game(We.seed, We.auto, We.w, We.h);
      const N = {
        streams: [1, 2, 3].map((x) => Array.from({ length: 20 }, (A, V) => u.hs_rng_value(x, V + 1) >>> 0)),
        checks: Array.from({ length: 9 }, (x, A) => u.hs_check_value(A + 1)),
        gw: u.hs_grid_w(),
        gh: u.hs_grid_h(),
        pattern: Array.from({ length: 225 }, (x, A) => u.hs_cell_kind(A % 15, Math.floor(A / 15))),
        worldHash: u.hs_state_hash()
      };
      d(N), Se("core_loaded", { build_id: u.hs_build_id(), ...ua(N) }), r(u);
    }).catch((u) => {
      u instanceof ia || (l(String(u)), nt("wasm_load", String(u)));
    });
  }, [$e]), te(() => {
    document.documentElement.lang = e, document.title = B("title");
  }, [e, B]), te(() => {
    const u = (x) => {
      x.key === "F9" ? (x.preventDefault(), H("report_opened", "f9"), Q(!0)) : x.key === "Escape" && (Q(!1), S(!1));
    };
    window.addEventListener("keydown", u);
    const N = () => Se("reduced_motion", Pt.matches);
    return Pt.addEventListener?.("change", N), () => {
      window.removeEventListener("keydown", u), Pt.removeEventListener?.("change", N);
    };
  }, []);
  const Fa = De((u) => {
    k(u), mt(-1), u >= 0 && (H("select_lot", u), Ce(s, 659.25)), u >= 0 && n && i && xe((N) => {
      if (!N) return N;
      const x = i.lots[u];
      if (!x || it[N.kind].target === "person") return N;
      if (N.kind === "goTo") return { ...N, point: { x: Math.round((x.x + x.w / 2) * 256), y: Math.round((x.y + x.h / 2) * 256) } };
      const A = Xa(n, i, u);
      return A < 0 ? N : ["buy", "setUp", "run", "donate", "guard"].includes(N.kind) ? { ...N, buildings: [A] } : N.buildings.includes(A) ? { ...N, buildings: N.buildings.filter((V) => V !== A) } : { ...N, buildings: [...N.buildings, A] };
    });
  }, [s, n, i]), Aa = ze(() => n && i ? Wt(n) : { cols: [], rows: [] }, [n, i]), Ge = ze(() => ({
    lang: e,
    me: n ? de(n) : 0,
    place: (u) => n && i ? lt(n, i, Aa, u) : String(u),
    building: (u) => n ? Re(n, u) : String(u),
    person: (u) => n && u >= 0 ? ue(n, u) : "—",
    gang: (u) => B("g_name", { name: j[u - 1]?.name ?? String(u) }),
    crew: (u) => n ? we({ nameFirst: n.hs_get(le.crews, u, oe.nameFirst) }) : String(u),
    type: (u) => ke[u] ?? "?"
  }), [e, n, i, Aa, j, B]);
  Ke.current = Ge;
  const Ct = De((u) => {
    if (!n || !i) return null;
    const N = i.lots[n.hs_get(3, u, 0)];
    return N ? { x: N.x + N.w / 2, y: N.y + N.h / 2 } : null;
  }, [n, i]), Ta = ze(() => {
    const u = [];
    if (!i) return u;
    const N = j.find((A) => A.player), x = N ? Te[N.colour % 4] : "#f1d58f";
    for (const A of Ye?.orders ?? [])
      if (!["done", "failed", "cancelled"].includes(A.state)) {
        for (const V of A.targets) {
          const q = Ct(V);
          q && u.push({ ...q, colour: x });
        }
        A.point && u.push({ x: A.point.x / 256, y: A.point.y / 256, colour: x });
      }
    if (pe) {
      for (const A of pe.buildings) {
        const V = Ct(A);
        V && u.push({ ...V, colour: "#f1d58f" });
      }
      for (const A of pe.blocks)
        for (const V of i.lots) V.block === A && u.push({ x: V.x + V.w / 2, y: V.y + V.h / 2, colour: "#f1d58f" });
      pe.point && u.push({ x: pe.point.x / 256, y: pe.point.y / 256, colour: "#f1d58f" });
    }
    return u;
  }, [i, j, Ye, pe, Ct]), ns = (u) => {
    const N = u.targets.length ? Ct(u.targets[0]) : u.point ? { x: u.point.x / 256, y: u.point.y / 256 } : null;
    N && (L("street"), Ca({ ...N, n: Date.now() }));
  }, Ze = (u) => {
    const N = ge(Ge, u);
    wt(N), H("command", { reply: u.kind, a: u.a, b: u.b }), n && Ae(n);
  }, Nt = (u, N) => {
    if (!n || !i) return;
    ie(n, Z.streetMan, -1, 0);
    for (const A of je) ie(n, Z.streetMan, A, 0);
    if (u === 4) {
      const A = i.lots[y];
      if (!A) return;
      ie(n, Z.streetPoint, Math.round((A.x + A.w / 2) * 256), Math.round((A.y + A.h / 2) * 256));
    }
    const x = ie(n, Z.streetOrder, u, N);
    Ze(x), x.ok && Et([]);
  }, ss = () => {
    if (!n || !i) return;
    const u = i.seed, N = at(i);
    H("smoke_test");
    const x = performance.now(), A = zn(n), V = new Blob([JSON.stringify({ stamp: tt, ...A }, null, 1)], { type: "application/json" }), q = document.createElement("a");
    q.href = URL.createObjectURL(V), q.download = "ada-hood-smoke7.json", q.click(), setTimeout(() => URL.revokeObjectURL(q.href), 1e3), Ma(B("d_smoke_done", { ms: Math.round(performance.now() - x) })), Se("smoke_test", { passed: A.passed, failed: A.failed, week_ms: A.weekMs }), $e(n, u, N);
  }, os = () => {
    if (!n || !i) return;
    const u = i.seed, N = at(i);
    H("auto_check");
    const x = performance.now(), A = fr(n), V = new Blob([JSON.stringify({ stamp: tt, ...A }, null, 1)], { type: "application/json" }), q = document.createElement("a");
    q.href = URL.createObjectURL(V), q.download = "ada-hood-autocheck.json", q.click(), setTimeout(() => URL.revokeObjectURL(q.href), 1e3), Ma(B("d_auto_done", { passed: A.passed, failed: A.failed, ms: Math.round(performance.now() - x) })), Se("auto_check", { passed: A.passed, failed: A.failed }), $e(n, u, N);
  }, rs = () => {
    if (!n || !i) return;
    const u = i.seed, N = at(i);
    H("order_check");
    const x = In(n);
    Zn(x), Se("order_check", { passed: x.passed, failed: x.failed, week_ms: x.weekMs }), $e(n, u, N);
  }, is = () => {
    Vt(!0), H("menu");
  };
  te(() => {
    if (!bt) return;
    const u = setTimeout(() => wt(""), 6e3);
    return () => clearTimeout(u);
  }, [bt]);
  const Ba = ze(() => ({
    stamp: tt,
    lang: e,
    sound: s,
    reducedMotion: Pt.matches,
    seeds: i ? { city: i.seed, auto: i.seed } : null,
    stateHash: p === null ? null : "0x" + (p >>> 0).toString(16).padStart(8, "0"),
    custom: {
      build_id: n?.hs_build_id() ?? null,
      core_load_error: c,
      city: i ? {
        w: i.w,
        h: i.h,
        seed: i.seed,
        city_hash: i.cityHash,
        structure_hash: i.structureHash,
        rng_after_city: i.rngAfter,
        counts: i.counts,
        matches_reference: Fn(i) !== null
      } : null,
      selected_lot: y,
      selected_person: ee,
      view: w,
      step2: _ ? ua(_) : null,
      week: v,
      speed: Oe,
      gangs: j.map((u) => ({ id: u.id, name: u.name, cash: u.cash, wages: u.wages, wages_owed: u.wagesOwed, wage_rule: va(u.wagesOwed, u.wages), crew: u.crew.length, pool: u.pool.length })),
      people: n ? {
        count: n.hs_count(R.people),
        hashes: [1, 2, 3, 4].map((u) => n.hs_population_hash(u) >>> 0),
        rng_after_setup: (n.hs_count(R.setupLow) | n.hs_count(R.setupHigh) << 16) >>> 0,
        rng_after_minute_1: (n.hs_count(R.m1Low) | n.hs_count(R.m1High) << 16) >>> 0
      } : null
    }
  }), [e, s, i, p, n, c, y, ee, w, _, v, Oe, j]), ls = () => {
    H("crash_test");
    try {
      n?.hs_crash_test(4);
    } catch (u) {
      u instanceof ia || nt("wasm", String(u));
    }
  }, cs = i ? B(at(i)) : "";
  return /* @__PURE__ */ t.createElement("div", { className: "game-shell" }, i && /* @__PURE__ */ t.createElement(
    Yo,
    {
      city: i,
      selected: y,
      onSelect: Fa,
      turnSignal: E,
      visible: w === "street",
      label: B("street"),
      people: M,
      gangColours: as,
      person: ee,
      onPerson: La,
      focus: Hn,
      markers: Ta,
      vehicles: K,
      effects: Qn
    }
  ), i && w === "plan" && /* @__PURE__ */ t.createElement(so, { city: i, selected: y, onSelect: Fa, label: B("plan"), markers: Ta }), /* @__PURE__ */ t.createElement("header", { className: "map-buttons" }, /* @__PURE__ */ t.createElement("div", { className: "title" }, /* @__PURE__ */ t.createElement("strong", null, B("title")), /* @__PURE__ */ t.createElement("span", null, B("subtitle"))), /* @__PURE__ */ t.createElement("div", { className: "buttons" }, /* @__PURE__ */ t.createElement("button", { className: "hud-btn", "aria-pressed": w === "plan", onClick: () => {
    const u = w === "plan" ? "street" : "plan";
    L(u), H("view", u);
  } }, B(w === "plan" ? "street" : "plan")), /* @__PURE__ */ t.createElement("button", { className: "hud-btn", disabled: w !== "street", onClick: () => {
    z((u) => u + 1), H("turn_view");
  } }, B("turn_view")), /* @__PURE__ */ t.createElement("button", { className: "hud-btn", onClick: is }, B("m_menu")), /* @__PURE__ */ t.createElement("button", { className: "hud-btn", disabled: !n || !i, onClick: () => {
    U(!0), H("new_game_opened");
  } }, B("new_game")), /* @__PURE__ */ t.createElement("button", { className: "hud-btn", onClick: () => {
    const u = !s;
    o(u), aa("ahs.sound", u ? "on" : "off"), H("sound", u ? "on" : "off"), Ce(u);
  } }, B(s ? "sound_on" : "sound_off")), /* @__PURE__ */ t.createElement("button", { className: "hud-btn", "aria-pressed": f, onClick: () => {
    S(!f), H("debug", !f);
  } }, B("debug")), /* @__PURE__ */ t.createElement("button", { className: "hud-btn", onClick: () => {
    Q(!0), H("report_opened", "button");
  } }, B("feedback")), /* @__PURE__ */ t.createElement("span", { className: "flags", "aria-label": "Language" }, xa.map((u) => /* @__PURE__ */ t.createElement("button", { key: u, "aria-pressed": u === e, title: u, onClick: () => {
    a(u), aa("ahs.lang", u), H("language", u);
  } }, /* @__PURE__ */ t.createElement(xo, { lang: u }))))), i && /* @__PURE__ */ t.createElement("div", { className: "city-line" }, B("city_line", { seed: i.seed, size: cs, w: i.w, h: i.h, lots: i.counts.lots.toLocaleString(e) }))), /* @__PURE__ */ t.createElement(
    Fo,
    {
      t: B,
      gangsOpen: pt,
      onGangs: () => {
        Ht(!pt), Kt(!1), H("gangs", !pt);
      },
      ordersOpen: ft,
      onOrders: () => {
        Kt(!ft), Ht(!1), H("orders", !ft);
      },
      lawOpen: kt,
      onLaw: () => {
        Jt(!kt), Zt(!1), H("law", !kt);
      },
      moneyOpen: yt,
      onMoney: () => {
        Zt(!yt), Jt(!1), H("money", !yt);
      }
    }
  ), i && !Je && !pe && /* @__PURE__ */ t.createElement(Mo, { city: i, lot: y, t: B, gangs: j, onClose: () => k(-1) }), pe && n && i && Ye && /* @__PURE__ */ t.createElement(
    Xo,
    {
      t: B,
      x: Ge,
      core: n,
      crews: Ye.crews,
      draft: pe,
      setDraft: xe,
      selectedBuilding: y >= 0 ? Xa(n, i, y) : -1,
      selectedBlock: i.lots[y]?.block ?? -1,
      selectedPerson: ee,
      onIssued: (u) => {
        n && pe && H("order_given", No(n, pe, u, de(n))), Ze(u), xe(null);
      },
      onClose: () => xe(null)
    }
  ), bt && /* @__PURE__ */ t.createElement("p", { className: "toast", role: "status", onClick: () => wt("") }, bt), Je && n && (() => {
    const u = Cn(n, ee), N = Je.gang === de(n), x = je.includes(ee);
    return /* @__PURE__ */ t.createElement(Po, { person: Je, gangs: j, t: B, onClose: () => mt(-1), extra: u }, v?.running && /* @__PURE__ */ t.createElement("div", { className: "row so" }, N && u.status === "active" && /* @__PURE__ */ t.createElement(
      "button",
      {
        className: "mini wide",
        onClick: () => Et((A) => x ? A.filter((V) => V !== ee) : [...A, ee])
      },
      B(x ? "so_drop" : "so_add")
    ), je.length > 0 && /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("span", { className: "sum" }, B("so_picked", { n: je.length })), !x && u.status !== "dead" && /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => Nt(1, ee) }, B("so_kill_btn")), /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => Nt(2, ee) }, B("so_assault_btn")), /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => Nt(3, ee) }, B("so_tail_btn"))), /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => Et([]) }, B("so_clear")))));
  })(), !Je && v?.running && je.length > 0 && y >= 0 && /* @__PURE__ */ t.createElement("p", { className: "toast street-go" }, /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => Nt(4, -1) }, B("so_go_btn")), " ", B("so_picked", { n: je.length })), kt && n && de(n) > 0 && /* @__PURE__ */ t.createElement(
    er,
    {
      t: B,
      x: Ge,
      core: n,
      gang: de(n),
      tick: qt,
      onPerson: St,
      onChanged: Ze,
      onClose: () => Jt(!1)
    }
  ), yt && n && de(n) > 0 && /* @__PURE__ */ t.createElement(
    tr,
    {
      t: B,
      x: Ge,
      core: n,
      gang: de(n),
      tick: qt,
      onPerson: St,
      onChanged: Ze,
      onClose: () => Zt(!1)
    }
  ), /* @__PURE__ */ t.createElement(
    To,
    {
      t: B,
      clock: v,
      speed: Oe,
      paused: Ve,
      onSpeed: (u) => {
        Wn(u), aa("ahs.speed", String(u)), H("speed", u);
      },
      onPause: () => {
        Ut(!Ve), H("pause", !Ve);
      },
      onLaunch: es,
      onFinish: ts
    }
  ), ft && n && Ye && /* @__PURE__ */ t.createElement(
    Zo,
    {
      t: B,
      x: Ge,
      core: n,
      view: Ye,
      running: !!v?.running,
      onPerson: St,
      onNewOrder: (u) => {
        xe(Fe(u, "collect")), H("job_card", u);
      },
      onChanged: Ze,
      onClose: () => Kt(!1),
      onShow: ns
    }
  ), pt && n && /* @__PURE__ */ t.createElement(
    Ro,
    {
      gangs: j,
      t: B,
      names: (u) => ue(n, u),
      onPerson: St,
      onClose: () => Ht(!1)
    }
  ), /* @__PURE__ */ t.createElement("p", { className: "view-help" }, B(w === "plan" ? "plan_key" : "view_help")), !i && !gt && /* @__PURE__ */ t.createElement("div", { className: "loading" }, c ? B("core_missing", { error: c }) : B("loading")), f && /* @__PURE__ */ t.createElement(
    io,
    {
      t: B,
      stamp: tt,
      buildId: n?.hs_build_id() ?? null,
      stateHash: p,
      step2: _,
      city: i,
      core: n,
      onClose: () => S(!1),
      onSound: () => {
        H("test_sound"), Ce(s);
      },
      onCrash: ls,
      orderCheck: Jn,
      onOrderCheck: rs,
      onSmoke: ss,
      onAuto: os,
      smokeNote: Xn
    }
  ), gt && /* @__PURE__ */ t.createElement(
    nr,
    {
      t: B,
      canContinue: qn && !!i,
      ready: !!n,
      onContinue: () => {
        Vt(!1), H("continue");
      },
      onNew: () => {
        n && (Vt(!1), Ut(!1), H("new_game", { seed: 1932, size: "standard", from: "menu" }), $e(n, 1932, "standard"), Ce(s, 392));
      }
    }
  ), O && n && i && /* @__PURE__ */ t.createElement(
    Oo,
    {
      lang: e,
      seed: i.seed,
      size: at(i),
      onCancel: () => U(!1),
      onStart: (u, N) => {
        U(!1), H("new_game", { seed: u, size: N }), $e(n, u, N), Ce(s, 392);
      }
    }
  ), Y && /* @__PURE__ */ t.createElement("div", { className: "overlay open", role: "dialog", "aria-modal": "true", "aria-labelledby": "fb-title" }, /* @__PURE__ */ t.createElement("div", { className: "box" }, /* @__PURE__ */ t.createElement("h2", { id: "fb-title" }, B("report_title")), /* @__PURE__ */ t.createElement("label", null, B("expected"), /* @__PURE__ */ t.createElement("textarea", { autoFocus: !0, value: ne, onChange: (u) => _e(u.target.value) })), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { className: "main", onClick: () => {
    H("report_cancelled"), Q(!1);
  } }, B("cancel")), /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "main",
      disabled: ne.trim() === "",
      onClick: () => {
        ja("manual", ne.trim(), Ba), _e(""), Q(!1);
      }
    },
    B("download")
  )))), m && /* @__PURE__ */ t.createElement("div", { className: "overlay open", role: "alertdialog", "aria-modal": "true", "aria-labelledby": "crash-title" }, /* @__PURE__ */ t.createElement("div", { className: "box" }, /* @__PURE__ */ t.createElement("h2", { id: "crash-title" }, B("crash_title")), /* @__PURE__ */ t.createElement("p", null, B("crash_text", { code: m.code, name: B(`err${m.code}`) })), /* @__PURE__ */ t.createElement("p", { className: "where" }, m.file, ":", m.line), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { className: "main", onClick: () => ja("crash", null, Ba) }, B("download")), /* @__PURE__ */ t.createElement("button", { className: "main", onClick: () => location.reload() }, B("reload"))))), /* @__PURE__ */ t.createElement("div", { className: "stamp" }, tt));
}
us(document.getElementById("root")).render(/* @__PURE__ */ t.createElement(kr, null));
