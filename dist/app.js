import * as N from "./vendor/three.module.min.js?v=v0.7.2%20b20261130-1357%20ad4d592";
const a = window.React, { createElement: Qs, Fragment: Xs, useCallback: Ge, useEffect: te, useMemo: ze, useReducer: er, useRef: Me, useState: z } = a, Zn = window.ReactDOM, { createRoot: Qn } = Zn, O = {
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
}, M = { block: 1, lot: 2, building: 3, person: 5, gang: 6, crew: 7, pool: 8, premises: 9 }, ne = {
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
}, $ = {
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
}, Xn = { protectGang: 3 }, Ie = { lot: 0, type: 2 }, Ut = { cars: 4, fleet: 5, trams: 6 }, qt = 480, Rt = 2400, Ca = { name: 12, plan: 19 }, Na = 12, Ma = 10;
class Xt extends Error {
}
async function eo(e, t) {
  let o = null;
  const s = () => {
    if (!o) return "";
    let c = "";
    const l = o.hs_error_file_length();
    for (let m = 1; m <= l; m++) c += String.fromCharCode(o.hs_error_file_char(m));
    return c;
  }, n = Uint8Array.from(atob(e), (c) => c.charCodeAt(0)), { instance: r } = await WebAssembly.instantiate(n, {
    env: {
      hs_host_error(c, l) {
        const m = { code: c, file: s(), line: l };
        throw t(m), new Xt(`Ada core stopped: ${m.file}:${l}`);
      }
    }
  });
  return o = r.exports, o;
}
const X = (e) => e >>> 0, La = (e) => "0x" + X(e).toString(16).padStart(8, "0"), re = 54, vt = 14, St = 3, De = 256, Xa = ["downtown", "commercial", "industrial", "residential", "civic"], to = ["urban", "park", "civic", "plaza", "avenue", "water"], en = ["empty", "residential", "tenement", "commercial", "industrial", "municipal", "charity", "illegal"], ao = ["north", "east", "south", "west"], no = 192;
function at(e, t) {
  const o = (_) => new Int32Array(e.memory.buffer, e.hs_draw_ptr(_), e.hs_draw_len(_)), s = o(1), n = o(2), r = [];
  for (let _ = 0; _ * Na < s.length; _++) {
    const u = _ * Na;
    r.push({
      id: _,
      gx: s[u],
      gy: s[u + 1],
      district: s[u + 2],
      use: s[u + 3],
      spanX: s[u + 4],
      spanY: s[u + 5],
      merged: s[u + 6],
      landValue: s[u + 7],
      squalor: s[u + 8],
      content: s[u + 9],
      rail: s[u + 10] === 1,
      landmark: s[u + 11],
      name: e.hs_get(M.block, _, Ca.name),
      plan: e.hs_get(M.block, _, Ca.plan)
    });
  }
  const c = [];
  for (let _ = 0; _ * Ma < n.length; _++) {
    const u = _ * Ma;
    c.push({
      id: _,
      block: n[u],
      index: n[u + 1],
      x: n[u + 2] / De,
      y: n[u + 3] / De,
      w: n[u + 4] / De,
      h: n[u + 5] / De,
      face: n[u + 6],
      type: n[u + 7],
      cls: n[u + 8],
      storeys: n[u + 9]
    });
  }
  const l = [];
  for (let _ = 1; _ <= 4; _++) {
    const u = e.hs_get(M.gang, _, $.office), i = u >= 0 ? c[e.hs_get(M.building, u, Ie.lot)] : void 0;
    if (!i) continue;
    const p = i.x + i.w / 2, g = i.y + i.h / 2;
    l.push({
      gang: _,
      colour: e.hs_get(M.gang, _, $.colour),
      block: i.block,
      lot: i.id,
      fx: Math.floor(p / (re / 5)),
      fy: Math.floor(g / (re / 5))
    });
  }
  const m = e.hs_count(O.blocksX), k = e.hs_count(O.blocksY);
  return {
    seed: t,
    w: m,
    h: k,
    standard: m === 40 && k === 32,
    blocks: r,
    lots: c,
    hq: l,
    cityHash: X(e.hs_city_hash()),
    structureHash: X(e.hs_structure_hash()),
    rngAfter: X(e.hs_count(O.rngLow) | e.hs_count(O.rngHigh) << 16),
    retries: e.hs_count(O.retries),
    status: e.hs_count(O.status),
    counts: {
      blocks: e.hs_count(O.blocks),
      merged: e.hs_count(O.merged),
      lots: e.hs_count(O.lots),
      // As generated, before the gangs turned fronts and offices (item 4).
      buildings: e.hs_count(O.buildings),
      typesUsed: e.hs_count(O.builtTypes),
      classes: en.map((_, u) => e.hs_count(O.builtClassBase + u)),
      districts: Xa.map((_, u) => e.hs_count(O.districtBase + u)),
      uses: to.map((_, u) => e.hs_count(O.useBase + u))
    }
  };
}
function tn(e) {
  return {
    x: e.gx * re + vt / 2 + St,
    y: e.gy * re + vt / 2 + St,
    w: e.spanX * re - vt - 2 * St,
    h: e.spanY * re - vt - 2 * St
  };
}
function oo(e, t, o) {
  const s = Math.floor(t / re), n = Math.floor(o / re);
  if (s < 0 || n < 0 || s >= e.w || n >= e.h) return -1;
  let r = e.blocks[n * e.w + s];
  r.merged >= 0 && (r = e.blocks[r.merged]);
  for (const c of e.lots)
    if (c.block === r.id && t >= c.x && t <= c.x + c.w && o >= c.y && o <= c.y + c.h) return c.id;
  return -1;
}
const Fa = ["en-GB", "de", "es", "fr"], an = {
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
}, nn = {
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
}, so = {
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
}, ro = {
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
}, lo = {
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
}, io = { "en-GB": { ...an, ...nn }, de: so, es: ro, fr: lo }, co = { ...an, ...nn };
function ea(e, t, o = {}) {
  return (io[e][t] ?? co[t] ?? t).replace(/\{(\w+)\}/g, (s, n) => String(o[n] ?? ""));
}
const uo = performance.now(), ra = 500, la = () => Math.round(performance.now() - uo), At = [], Tt = [], Bt = [];
let on = 0, sn = 0;
function H(e, t) {
  At.length >= ra && (At.shift(), on++), At.push({ t_ms: la(), action: e, ...t === void 0 ? {} : { detail: t } });
}
function ve(e, t) {
  Tt.length >= ra && (Tt.shift(), sn++), Tt.push({ t_ms: la(), event: e, ...t === void 0 ? {} : { detail: t } });
}
function et(e, t, o = {}) {
  Bt.length >= ra && Bt.shift(), Bt.push({ t_ms: la(), kind: e, message: t, ...o });
}
window.addEventListener("error", (e) => et("javascript", String(e.message), { file: e.filename, line: e.lineno }));
window.addEventListener("unhandledrejection", (e) => et("javascript", String(e.reason)));
function Aa(e, t, o) {
  const s = {
    schema: "poncelet-report",
    schema_version: 1,
    kind: e,
    stamp: o.stamp,
    created: (/* @__PURE__ */ new Date()).toISOString(),
    seeds: o.seeds,
    test_key: null,
    expected: t,
    state_hash: o.stateHash,
    action_log: At,
    actions_dropped: on,
    events: Tt,
    events_dropped: sn,
    errors: Bt,
    environment: {
      user_agent: navigator.userAgent,
      browser_language: navigator.language,
      page_language: o.lang,
      viewport: [innerWidth, innerHeight],
      device_pixel_ratio: devicePixelRatio,
      reduced_motion: o.reducedMotion,
      sound: o.sound ? "on" : "off",
      url: location.href
    },
    custom: o.custom
  }, n = document.createElement("a");
  n.href = URL.createObjectURL(new Blob([JSON.stringify(s, null, 2)], { type: "application/json" })), n.download = `hood-report-${o.stamp.split(" ")[1] ?? "dev"}-${Date.now()}.json`, document.body.appendChild(n), n.click(), n.remove(), setTimeout(() => URL.revokeObjectURL(n.href), 1e3), H("report_downloaded", e);
}
let Ke = null;
function Se(e, t = 523.25) {
  if (!e) return;
  Ke ??= new AudioContext();
  const o = Ke.createOscillator(), s = Ke.createGain(), n = Ke.currentTime;
  o.type = "sine", o.frequency.value = t, s.gain.setValueAtTime(0, n), s.gain.linearRampToValueAtTime(0.05, n + 0.02), s.gain.exponentialRampToValueAtTime(1e-4, n + 0.3), o.connect(s).connect(Ke.destination), o.start(n), o.stop(n + 0.35);
}
function Vt(e, t) {
  try {
    return localStorage.getItem(e) ?? t;
  } catch {
    return t;
  }
}
function Kt(e, t) {
  try {
    localStorage.setItem(e, t);
  } catch {
  }
}
const _o = 0.55, mo = 11, Ta = 1.5, Je = 900, po = 240, ia = Math.SQRT2 * Math.tan(Math.PI / 6), Pt = Math.hypot(1, ia, 1), rn = ia / Pt;
function ca(e) {
  return po / e;
}
function ho(e) {
  const t = e ? -1 : 1;
  return [t / Pt, ia / Pt, t / Pt];
}
function go(e) {
  return Math.min(mo, Math.max(_o, e));
}
function bo(e, t, o, s) {
  const n = ca(e.zoom), r = n * t, c = n * Math.SQRT1_2 / (2 * rn) + r * Math.SQRT1_2 / 2, l = (m, k) => k - c < c ? k / 2 : Math.min(k - c, Math.max(c, m));
  return { ...e, x: l(e.x, o), z: l(e.z, s) };
}
function fo(e, t, o, s) {
  const n = ca(e.zoom) / s, r = e.turned ? -1 : 1, c = -t * n, l = o * n / rn;
  return {
    ...e,
    x: e.x + (c * r - l * r) * Math.SQRT1_2,
    z: e.z + (-c * r - l * r) * Math.SQRT1_2
  };
}
const we = ["Bakers", "Butchers", "Grocers", "Convenience Store", "Shoe Store", "Tailors", "Book Store", "Printers", "Pawnbrokers", "Jewellers", "Furrier", "Drug Store", "Plumbers", "Cafe", "Milk Bar", "Breakfast Bar", "Restaurant", "Pool Hall", "Gymnasium", "Health Center", "Massage Parlor", "Dance Studio", "Barbers", "Laundry", "Hardware Store", "Auto Shop", "Finance Company", "Accountancy Firm", "Law Offices", "Hotel", "Hotel (Large)", "Department Store", "Bank", "Main Bank", "Newspaper Offices", "Radio Station", "Warehouse", "Foundry", "Mill", "Cannery", "Garage Depot", "Trade Union", "Docks", "Railroad Terminal", "Tenement Block", "Apartment Block", "Residences", "City Hall", "Courthouse", "Police Headquarters", "Hospital", "School", "Library", "Labour Exchange", "Fire House", "F.B.I. Headquarters", "Museum", "Public Baths", "US Post", "Power Plant", "Water Plant", "Residences", "Church", "Orphanage", "Soup Kitchen", "Clothing Bank", "Office", "Speakeasy", "Moonshine Still", "Casino", "Card Games", "Dice Game", "Gambling Den", "Prizefight Ring", "Grifters", "Insider Trading", "Loan Shark", "Counterfeit Press", "Numbers Racket", "Rented Rooms", "Teamsters", "Acupuncture Clinic", "Antiques Dealer", "Art Gallery", "Auction Rooms", "Auto Dealers", "Bailiffs", "Beauty Parlor", "Blacksmiths", "Bridal Parlor", "Cab Company", "Cake Store", "Candy Store", "Carpet Store", "Catering Suppliers", "Cheese Store", "China Store", "Chiropodists", "Clothiers", "Coffin Makers", "Cosmetics Store", "Delicatessen", "Orthodontists", "Detective Agency", "Diamond Merchant", "Doctors", "Dressmakers", "Electrical Suppliers", "Electricians", "Costume Store", "Fishmongers", "Florists", "Fortune Tellers", "French Polishers", "Fruit and Veg. Store", "Funeral Directors", "Furniture Store", "Gardening Suppliers", "Gas Station/Mechanic", "Gift Store", "Gold Merchants", "Golf Store", "Gramophone Store", "Glassware", "Haberdashery", "Hair Salon", "Wig Makers", "Ice Store", "Ice Cream Parlor", "Ladieswear", "Lingerie Store", "Local Store", "Locksmiths", "Lumber Merchant", "Milliners", "Movie Theater", "Music Store", "News Agency", "Nursery Store", "Optometrist", "Perfume Store", "Pest Controllers", "Pet Store", "Photographers", "Piano Store", "Real Estate", "Record Store", "Removals Company", "Saddlers", "Shoe Repairs", "Sign Writers", "Soda Fountain", "Sports Equipment", "Stamp and Coin Dealers", "Stationers", "Tattoo Parlor", "Telegraph Office", "Theater", "Tobacconists", "Toy Store", "Upholsterers", "Watchmakers", "Window Cleaners", "Abattoir", "Builders", "Cement Factory", "Ceramics", "Chandler", "Leather Curers", "Engineers", "Excavators", "Fabricators", "Factory", "Food Processors", "Freight Forwarding", "Furriers", "Glaziers", "Ice House", "Ironmongers", "Joiners", "Junk Yard", "Lumber Yard", "Milk Yard", "Packaging Plant", "Paper Mill", "Sheet Workers", "Steel Mill", "Stone Masons", "Tanners", "Textiles", "Weavers", "Wheelwrights", "Empty land"], wo = ["bakers", "butchers", "grocers", "convenienceStore", "shoeStore", "tailors", "bookStore", "printers", "pawnbroker", "jewellers", "furrier", "drugStore", "plumbers", "cafe", "milkBar", "breakfastBar", "restaurant", "poolHall", "gym", "healthCenter", "massageParlor", "danceStudio", "barbers", "laundry", "hardwareStore", "autoShop", "financeCompany", "accountancy", "lawFirm", "hotelSmall", "hotelLarge", "departmentStore", "bankSmall", "bankLarge", "newspaper", "radioStation", "warehouse", "foundry", "mill", "cannery", "garageDepot", "tradeUnion", "docks", "railroad", "tenementPoor", "tenementMid", "tenementRich", "cityHall", "courthouse", "policeHQ", "hospital", "school", "library", "labourExchange", "firehouse", "fbiHQ", "museum", "publicBaths", "usPost", "powerPlant", "waterPlant", "residence", "church", "orphanage", "soupKitchen", "clothingBank", "office", "speakeasy", "moonshineStill", "casino", "cardGames", "diceGame", "gamblingDen", "prizeFight", "grifters", "insiderTrading", "loanShark", "counterfeitPress", "numbersRacket", "rentedRooms", "teamsters", "acupunctureClinic", "antiquesDealer", "artGallery", "auctionRooms", "autoDealers", "bailiffs", "beautyParlor", "blacksmiths", "bridalParlor", "cabCompany", "cakeStore", "candyStore", "carpetStore", "cateringSuppliers", "cheeseStore", "chinaStore", "chiropodists", "clothiers", "coffinMakers", "cosmeticsStore", "delicatessen", "orthodontists", "detectiveAgency", "diamondMerchant", "doctors", "dressmakers", "electricalSuppliers", "electricians", "costumeStore", "fishmongers", "florists", "fortuneTellers", "frenchPolishers", "fruitAndVegStore", "funeralDirectors", "furnitureStore", "gardeningSuppliers", "gasStationMechanic", "giftStore", "goldMerchants", "golfStore", "gramophoneStore", "glassware", "haberdashery", "hairSalon", "wigMakers", "iceStore", "iceCreamParlor", "ladieswear", "lingerieStore", "localStore", "locksmiths", "lumberMerchant", "milliners", "movieTheater", "musicStore", "newsAgency", "nurseryStore", "optometrist", "perfumeStore", "pestControllers", "petStore", "photographers", "pianoStore", "realEstate", "recordStore", "removalsCompany", "saddlers", "shoeRepairs", "signWriters", "sodaFountain", "sportsEquipment", "stampAndCoinDealers", "stationers", "tattooParlor", "telegraphOffice", "theater", "tobacconists", "toyStore", "upholsterers", "watchmakers", "windowCleaners", "abattoir", "builders", "cementFactory", "ceramics", "chandler", "leatherCurers", "engineers", "excavators", "fabricators", "factory", "foodProcessors", "freightForwarding", "furriers", "glaziers", "iceHouse", "ironmongers", "joiners", "junkYard", "lumberYard", "milkYard", "packagingPlant", "paperMill", "sheetWorkers", "steelMill", "stoneMasons", "tanners", "textiles", "weavers", "wheelwrights", "emptyLand"], ko = ["commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "tenement", "tenement", "tenement", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "residential", "charity", "charity", "charity", "charity", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "empty"], yo = [5200, 5600, 6e3, 14200, 6800, 7200, 6600, 8200, 7e3, 12500, 12e3, 7400, 5800, 6200, 5800, 5600, 16800, 7600, 4500, 9e3, 8400, 3800, 4800, 5400, 6600, 9200, 5900, 11e3, 12e3, 13e3, 26e3, 34e3, 22e3, 46e3, 44e3, 44e3, 9e3, 16e3, 14e3, 23800, 11e3, 12e3, 41200, 3e4, 4200, 7e3, 12e3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3e3, 2e3, 6e3, 8e3, 4500, 18e3, 4e3, 3600, 6500, 7e3, 4200, 12e3, 7500, 9500, 5e3, 11e3, 8500, 5800, 8100, 8100, 13900, 10400, 4100, 7e3, 4400, 7e3, 10400, 5800, 4400, 10400, 5800, 5500, 8100, 8100, 5500, 5800, 7e3, 5800, 8100, 5500, 11600, 8100, 8100, 5800, 5500, 4100, 5800, 4400, 4600, 5500, 5800, 5800, 11600, 5800, 4400, 7e3, 8100, 4600, 5800, 2900, 5800, 5800, 4600, 4400, 5800, 8100, 7e3, 13900, 5500, 5800, 5800, 11600, 4400, 5500, 5800, 8100, 7e3, 4400, 4100, 5800, 5500, 8100, 5500, 10400, 4100, 4100, 5500, 5800, 5800, 4100, 4400, 2900, 5500, 9300, 4100, 4100, 5500, 10400, 4100, 5800, 16200, 16200, 16200, 31900, 16200, 20900, 16200, 31900, 16200, 20900, 16200, 31900, 16200, 2300, 16200, 16200, 2300, 5800, 16200, 16200, 20900, 20900, 31900, 16200, 16200, 20900, 16200, 16200, 0], Eo = ["Volstead Green", "Hinge Oak", "Lantern Park", "Cinder Gardens"], vo = ["St. Michael’s", "St. Mary’s", "St. Joseph’s", "St. Patrick’s"], Ct = ["Wabash", "Clark", "Dearborn", "State", "Halsted", "Ashland", "Racine", "Morgan", "Sangamon", "Peoria", "Carpenter", "Laflin", "Wood", "Paulina", "Hermitage", "Wolcott", "Damen", "Leavitt", "Oakley", "Claremont"], Nt = ["Madison", "Monroe", "Adams", "Jackson", "Van Buren", "Harrison", "Polk", "Taylor", "Roosevelt", "Maxwell", "Cermak", "Archer", "Pershing", "Garfield", "Lawrence", "Belmont", "Fullerton", "Diversey", "Addison", "Irving"], lt = ["Alphonse", "Vito", "Salvatore", "Frank", "Johnny", "Tommy", "Angelo", "Rocco", "Carmine", "Dominic", "Enzo", "Gino", "Luigi", "Marco", "Nico", "Paulie", "Sal", "Tony", "Vinnie", "Bugsy", "Dutch", "Lefty", "Moe", "Jake", "Abe", "Sam", "Meyer", "Solly", "Hymie", "Sean", "Declan", "Patrick", "Liam", "Eamon", "Rory", "Mickey", "Fergus", "Brendan", "Walter", "Harold", "Clarence", "Chester", "Herbert", "Raymond", "Ernest", "Floyd", "Otto", "Klaus", "Heinrich", "Wilhelm", "Stefan", "Anton", "Ludwig", "Amos", "Cyrus", "Silas", "Homer", "Virgil", "Emmett", "Wilbur", "Elmer", "Orville", "Rosa", "Concetta", "Maria", "Angelina", "Lucia", "Carmela", "Gina", "Nina", "Sofia", "Bridget", "Maureen", "Nora", "Colleen", "Kathleen", "Siobhan", "Aileen", "Ruth", "Esther", "Sadie", "Belle", "Pearl", "Mabel", "Hazel", "Edna", "Vera", "Opal", "Dorothy", "Gladys", "Mildred", "Beatrice", "Constance", "Harriet", "Florence", "Greta", "Ilse", "Anneliese", "Hilde", "Marlene", "Lillian", "Wilma", "Norma", "Thelma", "Bessie", "Myrtle", "Ada", "Capone", "Moretti", "Bellini", "Ricci", "Costa", "Rinaldi", "Marino", "Gallo", "Fontana", "Genovese", "Lombardi", "Barbieri", "Vitale", "Ferrante", "Bruno", "Greco", "Rizzo", "OConnell", "Doyle", "Kelly", "Sullivan", "Murphy", "Flanagan", "Gallagher", "Quinn", "Byrne", "Donnelly", "Fitzgerald", "Rourke", "Maguire", "Brennan", "Rosenberg", "Goldstein", "Weiss", "Kaplan", "Lansky", "Bernstein", "Shapiro", "Roth", "Schmidt", "Braun", "Wagner", "Keller", "Hoffman", "Zimmer", "Krause", "Bauer", "Kowalski", "Nowak", "Wozniak", "Zielinski", "Jankowski", "Whitaker", "Ashford", "Carmichael", "Blackwood", "Hollis", "Vance", "Sterling", "Marsh", "Doyle", "Crane", "Hargrove", "Pemberton", "Locke", "Radcliffe", "Winslow", "Petrov", "Sokolov", "Ivanov", "Volkov", "Papadakis", "Stavros", "Kostas", "Scarface", "The Enforcer", "Bugs", "Baby Face", "Pretty Boy", "Lucky", "The Waiter", "Machine Gun", "The Chin", "Three Fingers", "The Cigar", "Ice Pick", "Knuckles", "The Weasel", "Fats", "Slim", "The Ghost", "Nails", "Trigger", "Whitey", "Doc", "The Butcher", "Sleepy", "Cricket", "Half-Moon", "Tick-Tock", "Silk", "Curly", "Moretti", "OConnell", "Rosenberg", "Vanetti", "Delgado", "Kowalski", "Bellini", "Doyle", "Marchetti", "Sullivan", "Weiss", "Corvino", "Clarence", "Amos", "Floyd", "Ellis", "Jesse", "Otis", "Rufus", "Willie", "Booker", "Luther", "Calvin", "Odell", "Pearl", "Bessie", "Hazel", "Mattie", "Viola", "Ida", "Lula", "Minnie", "Washington", "Jefferson", "Coleman", "Freeman", "Banks", "Tillman", "Haywood", "Hollins", "Mosley", "Gaines", "Pruitt", "Dawson", "Walter", "Clarence", "Chester", "Harold", "Herbert", "Leonard", "Raymond", "Everett", "Howard", "Lloyd", "Russell", "Wesley", "Dorothy", "Mildred", "Edna", "Gladys", "Irene", "Myrtle", "Agnes", "Vera", "Whitaker", "Carmichael", "Pemberton", "Ashford", "Blakely", "Hollis", "Prescott", "Thornton", "Granger", "Whitfield", "Kendall", "Hartley", "Henry", "Walter", "Eddie", "Tommy", "Albert", "Johnny", "Frank", "Sam", "George", "Harry", "Mae", "Lillian", "Rose", "Ruby", "Grace", "Alice", "Lee", "Wong", "Chin", "Chan", "Fong", "Lum", "Yee", "Quan", "Moy", "Louie", "Otto", "Heinrich", "Ludwig", "Fritz", "Hans", "Karl", "Werner", "Max", "Franz", "Wilhelm", "Emil", "Gustav", "Greta", "Hilde", "Ilse", "Frieda", "Marta", "Klara", "Liesl", "Erna", "Schmidt", "Keller", "Bauer", "Wagner", "Weber", "Hoffmann", "Kruger", "Fischer", "Becker", "Schulz", "Vogel", "Braun", "Nikos", "Kostas", "Yannis", "Dimitri", "Spiros", "Christos", "Vasilis", "Andreas", "Petros", "Stelios", "Eleni", "Sophia", "Katerina", "Despina", "Irini", "Anastasia", "Papadakis", "Stavros", "Kostas", "Pappas", "Karras", "Demos", "Galanis", "Vlahos", "Manos", "Lykos", "Declan", "Brendan", "Mickey", "Fergus", "Seamus", "Liam", "Cormac", "Dermot", "Owen", "Paddy", "Kieran", "Ronan", "Bridget", "Maureen", "Nora", "Siobhan", "Kathleen", "Peggy", "Eileen", "Molly", "Doyle", "Flanagan", "Maguire", "OConnell", "Sullivan", "Callahan", "Brennan", "Keane", "Murphy", "Quinlan", "Dolan", "Hennessy", "Salvatore", "Rocco", "Carmine", "Vito", "Angelo", "Enzo", "Luigi", "Marco", "Paolo", "Domenico", "Sal", "Nunzio", "Tony", "Frankie", "Gino", "Aldo", "Concetta", "Rosa", "Carmela", "Lucia", "Gina", "Teresa", "Filomena", "Angela", "Moretti", "Rinaldi", "Ferrante", "Vanetti", "Corvino", "Bellini", "Marchetti", "Ricci", "Costa", "Lombardi", "Esposito", "Greco", "Russo", "Romano", "Santoro", "Meyer", "Abe", "Solly", "Moe", "Izzy", "Benny", "Hymie", "Sam", "Lou", "Morris", "Irving", "Nat", "Esther", "Sadie", "Ruth", "Miriam", "Rivka", "Bella", "Fanny", "Goldie", "Rosenberg", "Kaplan", "Shapiro", "Weiss", "Goldberg", "Levine", "Feldman", "Siegel", "Abrams", "Horowitz", "Adler", "Bernstein", "Miguel", "Rafael", "Ernesto", "Jose", "Luis", "Ramon", "Alfonso", "Joaquin", "Arturo", "Ignacio", "Guadalupe", "Rosa", "Elena", "Consuelo", "Dolores", "Lupita", "Carmen", "Juana", "Delgado", "Ramirez", "Castillo", "Morales", "Herrera", "Navarro", "Fuentes", "Ortega", "Salazar", "Mendoza", "Stefan", "Anton", "Kazimierz", "Jan", "Tadeusz", "Wojciech", "Jozef", "Marek", "Leon", "Bronislaw", "Wanda", "Halina", "Jadwiga", "Zofia", "Irena", "Stasia", "Kowalski", "Nowak", "Zielinski", "Wisniewski", "Lewandowski", "Kaminski", "Mazur", "Sobczak", "Pawlak", "Dudek"], ln = ["boss", "lieutenant", "hood", "accountant", "lawyer", "citizen", "owner", "police", "firefighter", "policeChief", "fbi", "fbiHead", "judge", "da", "mayor", "reporter", "clergy", "snitch"], cn = ["intelligence", "organization", "business", "firearms", "fists", "knives", "arson", "explosives", "intimidation", "driving", "stealth"], ye = { effectSeq: 115, fbiZeal: 116, crimes: 117, beatenWeek: 118 }, dn = 19, be = { kind: 4, building: 5, victim: 6, perp: 3, witnesses: 7, reported: 8, risk: 10 }, un = [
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
function _n(e, t) {
  let o = 0;
  for (let s = 0; s < t; s++) e.hs_get(M.building, s, 6) === 0 && o++;
  return o;
}
function da(e, t, o) {
  const s = [];
  for (let n = 1; n <= e.hs_count(ye.crimes); n++) {
    const r = (i) => e.hs_get(dn, n, i), c = un[r(be.kind)] ?? "?", l = r(be.victim), m = r(be.building), k = l >= 0 ? t(l) : null, _ = m >= 0 ? o(m) : null, u = `${c}${l >= 0 ? ` #${e.hs_get(M.person, l, 0)}` : m >= 0 ? ` site ${_n(e, m)}` : ""}`;
    s.push({ kind: c, victim: k, site: _, key: u, text: `${c}: ${k ?? _ ?? "-"}` });
  }
  return s;
}
const ua = { case: 16, job: 17, effect: 18 }, J = {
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
}, Ba = { lawyer: 56, lawyerFree: 57 }, nt = ["active", "arrested", "onTrial", "jailed", "kidnapped", "beaten", "dead"], So = ["awaiting", "onTrial", "dismissed", "acquitted", "convicted"], Co = ["shot", "hit", "death", "fire", "explosion", "throw", "blow"], Pa = 256;
function mn(e, t) {
  const o = (s) => e.hs_get(M.person, t, s);
  return {
    status: nt[o(J.status)] ?? "active",
    weapon: o(J.weapon),
    hp: o(J.hp),
    wanted: o(J.wanted),
    bribedBy: o(J.bribedBy),
    employedBy: o(J.employedBy),
    jailWeeks: o(J.jailWeeks),
    street: o(J.street),
    retainer: o(J.retainer),
    warrant: o(J.warrant) === 1,
    capturedBy: o(J.capturedBy)
  };
}
function jt(e) {
  const t = [];
  for (let o = 1; o <= 128; o++) {
    const s = (n) => e.hs_get(ua.case, o, n);
    s(0) === 1 && t.push({
      slot: o,
      id: s(1),
      defendant: s(2),
      gang: s(3),
      crime: s(4),
      weeks: s(9),
      status: So[s(10)] ?? "awaiting",
      judge: s(5),
      judgeBribed: s(11) === 1,
      strength: s(12),
      witnesses: Array.from({ length: s(7) }, (n, r) => s(21 + r))
    });
  }
  return t;
}
function No(e, t) {
  const o = [];
  for (let s = 1; s <= 16; s++) {
    const n = (r) => e.hs_get(ua.job, s, r);
    n(0) !== 1 || n(1) !== t || o.push({
      slot: s,
      kind: n(2),
      person: n(3),
      targets: Array.from({ length: n(4) }, (r, c) => n(11 + c)),
      cursor: n(5),
      working: n(6) === 1
    });
  }
  return o;
}
function Mo(e, t) {
  const o = e.hs_count(O.people), s = { bribe: [], employ: [], wanted: [] };
  for (let n = 0; n < o; n++) {
    const r = (c) => e.hs_get(M.person, n, c);
    r(J.canBribe) === 1 && s.bribe.push(n), r(J.canEmploy) === 1 && s.employ.push(n), r(J.gang) === t && (r(J.wanted) > 0 || r(J.warrant) === 1) && r(J.status) !== 6 && s.wanted.push(n);
  }
  return s;
}
const Lo = (e, t) => ln[e.hs_get(M.person, t, J.role)] ?? "";
function pn(e, t) {
  const o = e.hs_count(ye.effectSeq), s = Math.max(t, o - Pa), n = [];
  for (let r = s; r < o; r++) {
    const c = (l) => e.hs_get(ua.effect, r % Pa, l);
    n.push({ kind: Co[c(0)] ?? "shot", minute: c(1), from: c(2), to: c(3), x: c(4) / 256, y: c(5) / 256, a: c(6) });
  }
  return { effects: n, seq: o };
}
function Fo(e, t) {
  if (t) return "civilian";
  const o = e * 17 + 3;
  return o % 9 !== 0 ? "civilian" : o % 45 === 0 ? "paddy" : "police";
}
const Ot = ["#5d5240", "#c49a6c", "#9b5a48", "#5f8fa8", "#7c7a74", "#e0d9c6", "#a08cc0", "#7a3b3b"], Ra = ["#8a8478", "#4f6e3a", "#9b9688", "#a99f8a", "#47474a", "#2e4f66"], Ae = ["#c0392b", "#2e8b57", "#2f5fb3", "#d9822b"], Ao = "#3a3937", Oa = 2830392, Ya = 4.2, Ce = 0.3, ja = 0.8, Ne = re / 5, Jt = 1.8, xa = 0.9, Ga = [4.4, 1.9, 1.5], To = [6.5, 2.3, 2.6], Bo = [11, 2.4, 3.2], Po = [[4, 1.8, 1.3], [4.4, 1.9, 1.5], [6.5, 2.3, 2.6]], za = ["#2b2b2b", "#5a2a27", "#2f3e57", "#44513a", "#6b6155", "#8a7f6a", "#3d3d45", "#7a6040"], Ro = "#5b4a35", Oo = "#9b5143", Yo = [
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
], jo = "#121a2c", xo = "#1d1d1d", Da = {
  shot: ["#ffe08a", 0.6, 500],
  hit: ["#d13b2e", 0.9, 900],
  death: ["#7a1010", 1.4, 2500],
  fire: ["#ff7a1a", 9, 6e3],
  explosion: ["#fff1b0", 14, 2500],
  throw: ["#c9c2b4", 0.8, 900],
  blow: ["#f4f0e6", 0.6, 500]
};
class Go {
  renderer;
  scene = new N.Scene();
  camera = new N.OrthographicCamera(-1, 1, 1, -1, 1, 4e3);
  city = null;
  group = new N.Group();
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
  raycaster = new N.Raycaster();
  view = { x: 0, z: 0, zoom: Ta, turned: !1 };
  frame = 0;
  flashes = new N.Group();
  constructor(t) {
    this.renderer = new N.WebGLRenderer({ canvas: t, antialias: !0 }), this.renderer.setPixelRatio(Math.min(2, devicePixelRatio)), this.scene.background = new N.Color(Oa), this.scene.fog = new N.Fog(Oa, Je + 300, Je + 2600), this.scene.add(new N.HemisphereLight(15262420, 3814184, 1.6));
    const o = new N.DirectionalLight(16773852, 1.8);
    o.position.set(-300, 600, -150), this.scene.add(o), this.scene.add(this.group), this.outline = new N.LineSegments(
      new N.EdgesGeometry(new N.BoxGeometry(1, 1, 1)),
      new N.LineBasicMaterial({ color: 16769674 })
    ), this.outline.visible = !1, this.scene.add(this.outline), this.ring = new N.Mesh(new N.RingGeometry(1.4, 2.2, 24), new N.MeshBasicMaterial({ color: 16769674, side: N.DoubleSide })), this.ring.rotation.x = -Math.PI / 2, this.ring.visible = !1, this.scene.add(this.ring);
  }
  setCity(t) {
    const o = !!this.city && this.city.seed === t.seed && this.city.w === t.w && this.city.h === t.h;
    this.city = t;
    for (const u of [...this.group.children])
      this.group.remove(u), u instanceof N.Mesh && (u.geometry.dispose(), u.material.dispose());
    const s = t.w * re, n = t.h * re, r = new N.Mesh(
      new N.PlaneGeometry(s + 400, n + 400),
      new N.MeshLambertMaterial({ color: Ao })
    );
    r.rotation.x = -Math.PI / 2, r.position.set(s / 2, 0, n / 2), this.group.add(r);
    const c = t.blocks.filter((u) => u.merged < 0), l = new N.InstancedMesh(new N.BoxGeometry(1, 1, 1), new N.MeshLambertMaterial(), c.length), m = new N.Matrix4(), k = new N.Color();
    c.forEach((u, i) => {
      const p = tn(u), b = u.use === 4 || u.use === 5 ? 0.05 : Ce;
      m.makeScale(p.w, b, p.h).setPosition(p.x + p.w / 2, b / 2, p.y + p.h / 2), l.setMatrixAt(i, m), l.setColorAt(i, k.set(Ra[u.use] ?? Ra[0]));
    }), this.group.add(l), this.lotOfInstance = t.lots.map((u) => u.id);
    const _ = new N.InstancedMesh(new N.BoxGeometry(1, 1, 1), new N.MeshLambertMaterial(), t.lots.length);
    t.lots.forEach((u, i) => {
      const g = u.cls === 0 ? 0.25 : Math.max(1, u.storeys) * Ya, b = Math.max(0.5, u.w - 2 * ja), f = Math.max(0.5, u.h - 2 * ja);
      m.makeScale(b, g, f).setPosition(u.x + u.w / 2, Ce + g / 2, u.y + u.h / 2), _.setMatrixAt(i, m), _.setColorAt(i, k.set(Ot[u.cls] ?? Ot[0]));
    }), this.buildings = _, this.group.add(_);
    for (const u of t.hq) {
      const i = new N.MeshLambertMaterial({ color: Ae[u.colour % 4] }), p = new N.Mesh(new N.CylinderGeometry(0.6, 0.6, 40, 8), i);
      p.position.set(u.fx * Ne + Ne / 2, 20, u.fy * Ne + Ne / 2), this.group.add(p);
      const g = new N.Mesh(new N.BoxGeometry(12, 7, 0.4), i.clone());
      g.position.set(u.fx * Ne + Ne / 2 + 6.5, 36, u.fy * Ne + Ne / 2), this.group.add(g);
    }
    this.walkers = null, this.cars = this.fleet = this.trams = null, this.ring.visible = !1, this.outline.visible = !1, o || (this.view = { x: s / 2, z: n / 2, zoom: Ta, turned: !1 }), this.update();
  }
  /** Item 5: pins over order sites (metres; the job card's in gold, given orders in the gang's colour). */
  setMarkers(t) {
    if (this.markers && (this.scene.remove(this.markers), this.markers.geometry.dispose(), this.markers.material.dispose(), this.markers = null), t.length) {
      const o = new N.InstancedMesh(new N.ConeGeometry(2.2, 7, 10).rotateX(Math.PI), new N.MeshBasicMaterial(), t.length), s = new N.Matrix4(), n = new N.Color();
      t.forEach((r, c) => {
        s.makeTranslation(r.x, 34, r.y), o.setMatrixAt(c, s), o.setColorAt(c, n.set(r.colour));
      }), this.markers = o, this.scene.add(o);
    }
    this.render();
  }
  /** The people layer (x, y, role, gang, indoors per person): figures for
   * everyone not indoors. gangColours maps gang number to colour index. */
  setPeople(t, o, s) {
    const n = t.length / 5;
    if (!this.walkers || this.walkers.instanceMatrix.count < n) {
      this.walkers && (this.group.remove(this.walkers), this.walkers.geometry.dispose(), this.walkers.material.dispose());
      const m = new N.CylinderGeometry(xa / 2, xa / 2, Jt, 6);
      m.translate(0, Jt / 2 + Ce, 0), this.walkers = new N.InstancedMesh(m, new N.MeshLambertMaterial(), Math.max(n, 1)), this.walkers.frustumCulled = !1, this.group.add(this.walkers);
    }
    this.gangColour = o;
    const r = new N.Matrix4(), c = new N.Color();
    let l = 0;
    this.personOfInstance.length = 0;
    for (let m = 0; m < n; m++) {
      const k = m * 5, _ = t[k + 4];
      if (_ !== 0 && _ !== 4) continue;
      r.makeTranslation(t[k] / 256, 0, t[k + 1] / 256), _ === 4 && r.scale(new N.Vector3(1.6, 0.2, 1.6)), this.walkers.setMatrixAt(l, r);
      const u = t[k + 3];
      this.walkers.setColorAt(l++, c.set(u > 0 ? Ae[(this.gangColour[u] ?? 0) % 4] : Yo[t[k + 2]] ?? "#ffffff")), this.personOfInstance.push(m), m === s && this.ring.position.set(t[k] / 256, Ce + 0.05, t[k + 1] / 256);
    }
    return this.ring.visible = s >= 0 && s < n && (t[s * 5 + 4] === 0 || t[s * 5 + 4] === 4), this.walkers.count = l, this.walkers.instanceMatrix.needsUpdate = !0, this.walkers.instanceColor && (this.walkers.instanceColor.needsUpdate = !0), this.walkers.computeBoundingSphere(), this.render(), l;
  }
  /** Item 6: one instanced box layer, grown as needed. */
  boxes(t, o) {
    if (t && t.instanceMatrix.count >= o) return t;
    t && (this.group.remove(t), t.geometry.dispose(), t.material.dispose());
    const s = new N.BoxGeometry(1, 1, 1);
    s.translate(0, 0.5, 0);
    const n = new N.InstancedMesh(s, new N.MeshLambertMaterial(), Math.max(o, 1) + 16);
    return n.frustumCulled = !1, this.group.add(n), n;
  }
  /** Item 6: the city's cars (x, y, heading, truck, colour, halted), the gang
   * cars (x, y, kind, gang, crew, riders, heading) and the trams (x, y,
   * direction x, y, on the map, line), positions in 1/256 m. */
  setVehicles(t, o, s, n) {
    const r = new N.Matrix4(), c = new N.Quaternion(), l = new N.Vector3(), m = new N.Vector3(), k = new N.Vector3(0, 1, 0), _ = new N.Color(), u = (w, y, A, E, W, R, U) => {
      c.setFromAxisAngle(k, W), l.set(R[0], R[2], R[1]), m.set(A, Ce, E), w.setMatrixAt(y, r.compose(m, c, l)), w.setColorAt(y, _.set(U));
    }, i = (w) => -w * Math.PI / 2, p = t.length / 6;
    this.cars = this.boxes(this.cars, p);
    for (let w = 0; w < p; w++) {
      const y = w * 6, A = t[y + 3] === 1, E = Fo(w, A);
      u(
        this.cars,
        w,
        t[y] / 256,
        t[y + 1] / 256,
        i(t[y + 2]),
        A ? To : Ga,
        A ? Ro : E === "police" ? jo : E === "paddy" ? xo : za[t[y + 4] % za.length]
      );
    }
    this.cars.count = p;
    const g = o.length / 7;
    this.fleet = this.boxes(this.fleet, g);
    for (let w = 0; w < g; w++) {
      const y = w * 7, A = o[y + 6];
      u(
        this.fleet,
        w,
        o[y] / 256,
        o[y + 1] / 256,
        i(A < 0 ? 0 : A),
        Po[o[y + 2]] ?? Ga,
        Ae[(n[o[y + 3]] ?? 0) % 4]
      );
    }
    this.fleet.count = g;
    const b = s.length / 6;
    this.trams = this.boxes(this.trams, b);
    let f = 0;
    for (let w = 0; w < b; w++) {
      const y = w * 6;
      s[y + 4] === 1 && u(this.trams, f++, s[y] / 256, s[y + 1] / 256, -Math.atan2(s[y + 3], s[y + 2]), Bo, Oo);
    }
    this.trams.count = f;
    for (const w of [this.cars, this.fleet, this.trams])
      w.instanceMatrix.needsUpdate = !0, w.instanceColor && (w.instanceColor.needsUpdate = !0);
    this.render();
  }
  /** Item 7: a short flash for each new effect (shots, blows, deaths, fires, blasts, throws). */
  addEffects(t) {
    this.flashes.parent || this.group.add(this.flashes);
    for (const o of t.slice(-48)) {
      const [s, n, r] = Da[o.kind] ?? Da.shot, c = new N.Mesh(
        new N.SphereGeometry(n, 10, 8),
        new N.MeshBasicMaterial({ color: s, transparent: !0, opacity: 0.75 })
      );
      c.position.set(o.x, Ce + 1.2 + n * 0.3, o.y), this.flashes.add(c), setTimeout(() => {
        this.flashes.remove(c), c.geometry.dispose(), c.material.dispose(), this.render();
      }, r);
    }
    this.render();
  }
  select(t) {
    const o = this.city?.lots[t];
    if (!o) {
      this.outline.visible = !1, this.render();
      return;
    }
    const s = o.cls === 0 ? 0.6 : Math.max(1, o.storeys) * Ya + 0.4;
    this.outline.scale.set(o.w, s, o.h), this.outline.position.set(o.x + o.w / 2, Ce + s / 2, o.y + o.h / 2), this.outline.visible = !0, this.render();
  }
  size() {
    const t = this.renderer.domElement;
    return { w: t.clientWidth || 1, h: t.clientHeight || 1 };
  }
  /** Applies the view: clamps it, places the camera, renders. */
  update() {
    if (!this.city) return;
    const { w: t, h: o } = this.size();
    this.renderer.setSize(t, o, !1), this.view = bo({ ...this.view, zoom: go(this.view.zoom) }, t / o, this.city.w * re, this.city.h * re);
    const s = ca(this.view.zoom), n = s * (t / o);
    Object.assign(this.camera, { left: -n / 2, right: n / 2, top: s / 2, bottom: -s / 2 }), this.camera.updateProjectionMatrix();
    const [r, c, l] = ho(this.view.turned);
    this.camera.position.set(this.view.x + r * Je, c * Je, this.view.z + l * Je), this.camera.lookAt(this.view.x, 0, this.view.z), this.render();
  }
  render() {
    cancelAnimationFrame(this.frame), this.frame = requestAnimationFrame(() => this.renderer.render(this.scene, this.camera));
  }
  drag(t, o) {
    this.view = fo(this.view, t, o, this.size().h), this.update();
  }
  zoomBy(t) {
    this.view = { ...this.view, zoom: this.view.zoom * t }, this.update();
  }
  turn() {
    this.view = { ...this.view, turned: !this.view.turned }, this.update();
  }
  lookAt(t, o) {
    this.view = { ...this.view, x: t, z: o }, this.update();
  }
  /** What is under a canvas point: a person (nearest figure within a few
   * pixels) or else a lot; -1 for nothing. */
  pick(t, o) {
    if (!this.buildings) return { person: -1, lot: -1 };
    const s = this.renderer.domElement.getBoundingClientRect(), n = new N.Vector2((t - s.left) / s.width * 2 - 1, -((o - s.top) / s.height) * 2 + 1);
    if (this.walkers && this.walkers.count > 0) {
      const c = new N.Matrix4(), l = new N.Vector3();
      let m = -1, k = 64;
      for (let _ = 0; _ < this.walkers.count; _++) {
        this.walkers.getMatrixAt(_, c), l.setFromMatrixPosition(c).setY(Ce + Jt / 2).project(this.camera);
        const u = (l.x - n.x) * s.width / 2, i = (l.y - n.y) * s.height / 2, p = u * u + i * i;
        p < k && (k = p, m = _);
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
const zo = ["#d8c59a", "#cdbf9f", "#a9a49a", "#c8b9a0", "#bfc3c7"], Do = "#7d9a5d", $o = "#5f86a3", Io = "#8f8a80", Wo = "#d6ccb4", Ho = "#e9dfc6", Uo = "#b9ad93";
function qo({ city: e, selected: t, onSelect: o, label: s, markers: n }) {
  const r = Me(null), c = Me({ scale: 1, ox: 0, oy: 0 });
  te(() => {
    const m = r.current;
    if (!m) return;
    const k = () => {
      const u = Math.min(2, devicePixelRatio), i = m.clientWidth, p = m.clientHeight;
      m.width = Math.round(i * u), m.height = Math.round(p * u);
      const g = m.getContext("2d");
      if (!g) return;
      const b = e.w * re, f = e.h * re, w = 24, y = Math.min((i - 2 * w) / b, (p - 2 * w) / f), A = (i - b * y) / 2, E = (p - f * y) / 2;
      c.current = { scale: y, ox: A, oy: E }, g.setTransform(u * y, 0, 0, u * y, u * A, u * E), g.fillStyle = Ho, g.fillRect(-w / y, -w / y, b + 2 * w / y, f + 2 * w / y), g.fillStyle = Uo, g.fillRect(0, 0, b, f);
      for (const R of e.blocks) {
        if (R.merged >= 0) continue;
        const U = tn(R);
        g.fillStyle = R.use === 1 ? Do : R.use === 5 ? $o : R.use === 4 ? Io : R.use === 3 ? Wo : zo[R.district], g.fillRect(U.x - 2, U.y - 2, U.w + 4, U.h + 4);
      }
      for (const R of e.lots)
        g.fillStyle = Ot[R.cls] ?? Ot[0], g.globalAlpha = R.cls === 0 ? 0.35 : 0.9, g.fillRect(R.x + 0.6, R.y + 0.6, Math.max(0.5, R.w - 1.2), Math.max(0.5, R.h - 1.2));
      g.globalAlpha = 1;
      const W = e.lots[t];
      W && (g.strokeStyle = "#1b1208", g.lineWidth = 2.5 / y, g.strokeRect(W.x - 1, W.y - 1, W.w + 2, W.h + 2));
      for (const R of n)
        g.fillStyle = R.colour, g.strokeStyle = "#1b1208", g.lineWidth = 1 / y, g.beginPath(), g.arc(R.x, R.y, 6 / y, 0, Math.PI * 2), g.fill(), g.stroke();
      for (const R of e.hq) {
        const U = (R.fx + 0.5) * (re / 5), h = (R.fy + 0.5) * (re / 5), v = 9 / y;
        g.fillStyle = "#1b1208", g.fillRect(U - 0.6 / y, h - 2.2 * v, 1.2 / y, 2.2 * v), g.fillStyle = Ae[R.colour % 4], g.beginPath(), g.moveTo(U, h - 2.2 * v), g.lineTo(U + 1.6 * v, h - 1.7 * v), g.lineTo(U, h - 1.2 * v), g.fill();
      }
    };
    k();
    const _ = new ResizeObserver(k);
    return _.observe(m), () => _.disconnect();
  }, [e, t, n]);
  const l = (m) => {
    const k = m.currentTarget.getBoundingClientRect(), _ = c.current;
    o(oo(e, (m.clientX - k.left - _.ox) / _.scale, (m.clientY - k.top - _.oy) / _.scale));
  };
  return /* @__PURE__ */ a.createElement("canvas", { className: "city-plan", ref: r, onClick: l, "aria-label": s });
}
const ta = [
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
], hn = [48, 31, 59, 54, 80, 33, 22, 63, 76, 45, 72, 89, 91, 73, 21, 13, 95, 51, 49, 97], gn = [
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
], aa = [13824, 2764, 1280, 362, 46341, 65536, 128, 5, 38500], Vo = [
  { w: 36, h: 28, seed: 1932, rng: 787968811, city: 130389902, structure: 2172434479, blocks: 1008, merged: 140, lots: 8769, buildings: 8769, types: 164, hq: [] },
  { w: 40, h: 32, seed: 1932, rng: 1183664769, city: 162525796, structure: 3010893233, blocks: 1280, merged: 22, lots: 4580, buildings: 4580, types: 170, hq: [[13, 10], [31, 4], [7, 20], [36, 25]] },
  { w: 44, h: 35, seed: 1932, rng: 214220379, city: 1231309806, structure: 2436981367, blocks: 1540, merged: 209, lots: 13488, buildings: 13488, types: 166, hq: [] },
  { w: 40, h: 32, seed: 187, rng: 1183663024, city: 2335500783, structure: 2753879728, blocks: 1280, merged: 20, lots: 4733, buildings: 4733, types: 170, hq: [[11, 9], [29, 4], [9, 17], [25, 23]] }
], Ko = [
  { w: 40, h: 32, seed: 1932, people: 8479, rngSetup: 532198006, rngMinute1: 3184470837, hashes: [762905189, 59061474, 867735307, 2325457386] },
  { w: 44, h: 35, seed: 1932, people: 20879, rngSetup: 3696518514, rngMinute1: 2775660613, hashes: [4085821087, 1945027344, 3513816520, 825993883] }
], $e = { seed: 1932, auto: 1932, w: 44, h: 35 };
function na(e) {
  const t = [ta, hn, gn];
  return {
    random: e.streams.reduce((o, s, n) => o + s.filter((r, c) => r === t[n][c]).length, 0),
    checks: e.checks.filter((o, s) => o === aa[s]).length
  };
}
function bn(e) {
  return Vo.find((t) => t.w === e.w && t.h === e.h && t.seed === e.seed) ?? null;
}
const Mt = ({ v: e, expect: t }) => /* @__PURE__ */ a.createElement("td", { className: e === t ? "ok" : "bad" }, e);
function Jo({ t: e, stamp: t, buildId: o, stateHash: s, step2: n, city: r, core: c, onClose: l, onSound: m, onCrash: k, orderCheck: _, onOrderCheck: u, onSmoke: i, onAuto: p, smokeNote: g }) {
  const b = r ? Ko.find((h) => h.w === r.w && h.h === r.h && h.seed === r.seed) ?? null : null, f = (h, v) => c ? X(c.hs_count(h) | c.hs_count(v) << 16) : 0, w = c && r ? [
    [e("d_people"), c.hs_count(O.people), b?.people ?? null],
    [e("d_rng"), f(O.setupLow, O.setupHigh), b?.rngSetup ?? null],
    ...["people", "positions", "opinions", "names"].map((h, v) => [`${h} hash`, X(c.hs_population_hash(v + 1)), b?.hashes[v] ?? null]),
    // Shown once week 1 has run its first minute (0 before).
    [e("d_minute1"), f(O.m1Low, O.m1High), b?.rngMinute1 ?? null]
  ] : [], y = w.filter(([, h, v]) => v !== null && X(h) === X(v)).length, A = r ? bn(r) : null, E = r ? [
    [e("d_rng"), r.rngAfter, A?.rng ?? null],
    [e("d_city"), r.cityHash, A?.city ?? null],
    [e("d_structure"), r.structureHash, A?.structure ?? null],
    ["blocks", r.counts.blocks, A?.blocks ?? null],
    ["merged", r.counts.merged, A?.merged ?? null],
    ["lots", r.counts.lots, A?.lots ?? null],
    ["buildings", r.counts.buildings, A?.buildings ?? null],
    ["types", r.counts.typesUsed, A?.types ?? null],
    ...A?.hq.length ? A.hq.map((h, v) => {
      const Y = r.hq[v] ? r.blocks[r.hq[v].block] : null;
      return [`HQ ${v + 1} (gx·100 + gy)`, Y ? Y.gx * 100 + Y.gy : -1, h[0] * 100 + h[1]];
    }) : []
  ] : [], W = E.filter(([, h, v]) => v !== null && X(h) === X(v)).length, R = n ? na(n) : null, U = [ta, hn, gn];
  return /* @__PURE__ */ a.createElement("aside", { className: "drawer", "aria-label": e("d_title") }, /* @__PURE__ */ a.createElement("header", null, /* @__PURE__ */ a.createElement("h2", null, e("d_title")), /* @__PURE__ */ a.createElement("button", { className: "close", onClick: l, "aria-label": e("d_close") }, "×")), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("d_step5")), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("d_order_note")), /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { className: "main", disabled: !c || !r, onClick: u }, e("d_order_check")), /* @__PURE__ */ a.createElement("button", { className: "main", disabled: !c || !r, onClick: p }, e("d_auto"))), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("d_auto_note")), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("d_smoke_note")), /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { className: "main", disabled: !c || !r, onClick: i }, e("d_smoke"))), g && /* @__PURE__ */ a.createElement("p", { className: "sum" }, g), _ && /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("d_order_sum", { n: _.passed, m: _.rows.length, ms: _.weekMs.join(", ") })), /* @__PURE__ */ a.createElement("div", { className: "scroll" }, /* @__PURE__ */ a.createElement("table", { className: "checks" }, /* @__PURE__ */ a.createElement("thead", null, /* @__PURE__ */ a.createElement("tr", null, /* @__PURE__ */ a.createElement("th", null, e("col_check")), /* @__PURE__ */ a.createElement("th", null, e("col_ada")), /* @__PURE__ */ a.createElement("th", null, "1.2.91"), /* @__PURE__ */ a.createElement("th", null))), /* @__PURE__ */ a.createElement("tbody", null, _.rows.map((h, v) => /* @__PURE__ */ a.createElement("tr", { key: v }, /* @__PURE__ */ a.createElement("th", null, h.label), /* @__PURE__ */ a.createElement("td", { className: h.mode === "info" ? "" : h.ok ? "ok" : "bad" }, h.got), /* @__PURE__ */ a.createElement("td", null, h.want), /* @__PURE__ */ a.createElement("td", null, h.mode === "20%" ? "±20 %" : h.mode === "info" ? "info" : "=")))))))), c && r && /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("d_step4")), /* @__PURE__ */ a.createElement("p", { className: "sum" }, b ? e("d_match", { n: y, m: w.length }) : e("d_no_ref")), /* @__PURE__ */ a.createElement("table", null, /* @__PURE__ */ a.createElement("tbody", null, w.map(([h, v, Y]) => /* @__PURE__ */ a.createElement("tr", { key: h }, /* @__PURE__ */ a.createElement("th", null, h), Y === null ? /* @__PURE__ */ a.createElement("td", null, X(v)) : /* @__PURE__ */ a.createElement(Mt, { v: X(v), expect: X(Y) }), /* @__PURE__ */ a.createElement("td", null, Y === null ? "" : X(Y))))))), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("d_step3")), r && /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("d_counts", {
    b: r.counts.blocks,
    m: r.counts.merged,
    l: r.counts.lots,
    n: r.counts.buildings,
    t: r.counts.typesUsed,
    r: r.retries
  })), /* @__PURE__ */ a.createElement("p", { className: "sum" }, A ? e("d_match", { n: W, m: E.length }) : e("d_no_ref")), /* @__PURE__ */ a.createElement("table", null, /* @__PURE__ */ a.createElement("tbody", null, E.map(([h, v, Y]) => /* @__PURE__ */ a.createElement("tr", { key: h }, /* @__PURE__ */ a.createElement("th", null, h), Y === null ? /* @__PURE__ */ a.createElement("td", null, X(v)) : /* @__PURE__ */ a.createElement(Mt, { v: X(v), expect: X(Y) }), /* @__PURE__ */ a.createElement("td", null, Y === null ? "" : X(Y))))))), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("d_step1")), /* @__PURE__ */ a.createElement("table", null, /* @__PURE__ */ a.createElement("tbody", null, /* @__PURE__ */ a.createElement("tr", null, /* @__PURE__ */ a.createElement("th", null, e("d_stamp")), /* @__PURE__ */ a.createElement("td", null, t)), /* @__PURE__ */ a.createElement("tr", null, /* @__PURE__ */ a.createElement("th", null, e("d_build_id")), /* @__PURE__ */ a.createElement("td", null, o ?? "…")), /* @__PURE__ */ a.createElement("tr", null, /* @__PURE__ */ a.createElement("th", null, e("d_state")), /* @__PURE__ */ a.createElement("td", null, s === null ? "…" : `${La(s)} (${X(s)})`)))), /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { className: "main", onClick: m }, e("test_sound")), /* @__PURE__ */ a.createElement("button", { className: "main danger", onClick: k }, e("crash_test")))), n && R && /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("d_step2")), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("random_sum", { n: R.random, m: 60 })), /* @__PURE__ */ a.createElement("div", { className: "scroll" }, /* @__PURE__ */ a.createElement("table", null, /* @__PURE__ */ a.createElement("thead", null, /* @__PURE__ */ a.createElement("tr", null, /* @__PURE__ */ a.createElement("th", null, e("col_i")), /* @__PURE__ */ a.createElement("th", null, e("col_main")), /* @__PURE__ */ a.createElement("th", null, e("col_ref")), /* @__PURE__ */ a.createElement("th", null, e("col_int")), /* @__PURE__ */ a.createElement("th", null, e("col_ref")), /* @__PURE__ */ a.createElement("th", null, e("col_plan")), /* @__PURE__ */ a.createElement("th", null, e("col_ref")))), /* @__PURE__ */ a.createElement("tbody", null, ta.map((h, v) => /* @__PURE__ */ a.createElement("tr", { key: v }, /* @__PURE__ */ a.createElement("td", null, v + 1), [0, 1, 2].map((Y) => /* @__PURE__ */ a.createElement(a.Fragment, { key: Y }, /* @__PURE__ */ a.createElement(Mt, { v: n.streams[Y][v], expect: U[Y][v] }), /* @__PURE__ */ a.createElement("td", null, U[Y][v])))))))), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("numbers_sum", { n: R.checks, m: n.checks.length })), /* @__PURE__ */ a.createElement("table", null, /* @__PURE__ */ a.createElement("thead", null, /* @__PURE__ */ a.createElement("tr", null, /* @__PURE__ */ a.createElement("th", null, e("col_check")), /* @__PURE__ */ a.createElement("th", null, e("col_ada")), /* @__PURE__ */ a.createElement("th", null, e("col_exp")))), /* @__PURE__ */ a.createElement("tbody", null, n.checks.map((h, v) => /* @__PURE__ */ a.createElement("tr", { key: v }, /* @__PURE__ */ a.createElement("th", null, e(`c${v + 1}`)), /* @__PURE__ */ a.createElement(Mt, { v: h, expect: aa[v] }), /* @__PURE__ */ a.createElement("td", null, aa[v]))))), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("grid_sum", { w: n.gw, h: n.gh, n: n.gw * n.gh })), /* @__PURE__ */ a.createElement("div", { className: "grid-sample", "aria-hidden": "true" }, n.pattern.map((h, v) => /* @__PURE__ */ a.createElement("i", { key: v, className: h === 1 ? "b" : h === 0 ? "s" : "x" }))), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("grid_legend")), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("world_sum", {
    seed: $e.seed,
    auto: $e.auto,
    w: n.gw,
    h: n.gh,
    hash: `${La(n.worldHash)} (${X(n.worldHash)})`
  }))));
}
const Zo = ["alliance", "peace", "ceasefire", "aggression", "war"], Qo = 255;
function Xo(e) {
  return new Int32Array(e.memory.buffer, e.hs_draw_ptr(3), e.hs_draw_len(3)).slice();
}
function es(e) {
  const t = (o) => new Int32Array(e.memory.buffer, e.hs_draw_ptr(o), e.hs_draw_len(o)).slice();
  return { cars: t(Ut.cars), fleet: t(Ut.fleet), trams: t(Ut.trams) };
}
function ie(e, t) {
  const o = e.hs_get(M.person, t, ne.nameLength);
  let s = "";
  for (let n = 1; n <= o; n++) s += String.fromCharCode(e.hs_name_char(t, n));
  return s;
}
function $a(e, t) {
  if (t < 0 || t >= e.hs_count(O.people)) return null;
  const o = (s) => e.hs_get(M.person, t, s);
  return {
    index: t,
    id: o(ne.id),
    name: ie(e, t),
    role: ln[o(ne.role)],
    gang: o(ne.gang),
    female: o(ne.female) === 1,
    skills: cn.map((s, n) => o(ne.skill + n)),
    pay: o(ne.pay),
    demand: o(ne.demand),
    loyalty: o(ne.loyalty) / Qo,
    building: o(ne.building),
    x: o(ne.x) / De,
    y: o(ne.y) / De,
    walking: o(ne.walking) === 1,
    hostility: o(ne.hostility),
    fear: o(ne.fear),
    opinion: [1, 2, 3, 4].map((s) => o(ne.opinion + s))
  };
}
function _a(e) {
  const t = [];
  for (let o = 1; o <= 4; o++) {
    const s = (m) => e.hs_get(M.gang, o, m), n = s($.office), r = s($.front), c = [], l = [];
    for (let m = 1; m <= s($.crewCount); m++) c.push(e.hs_get(M.crew, o, m));
    for (let m = 1; m <= s($.poolCount); m++) l.push(e.hs_get(M.pool, o, m));
    t.push({
      id: o,
      colour: s($.colour),
      name: lt[s($.surname)] ?? "?",
      player: s($.player) === 1,
      profile: s($.profile),
      boss: s($.boss),
      cash: s($.cash),
      office: n,
      officeLot: n >= 0 ? e.hs_get(M.building, n, Ie.lot) : -1,
      front: r,
      frontType: r >= 0 ? e.hs_get(M.building, r, Ie.type) : -1,
      manager: s($.manager),
      lieutenant: s($.lieutenant),
      crew: c,
      pool: l,
      pistols: s($.pistols),
      coupes: s($.coupes),
      crewPistols: s($.crewPistols),
      crewCoupes: s($.crewCoupes),
      wages: s($.wages),
      wagesOwed: s(58),
      eliminated: s($.eliminated) === 1,
      offered: [1, 2, 3, 4].map((m) => Zo[s($.offered + m)] ?? "peace"),
      protectedCount: 0,
      arms: [0, 1, 2, 3, 4, 5].map((m) => s(50 + m))
      // item 7: F_G_Arms + Weapon_Kind'Pos
      // v0.7.1: wagesOwed is F_G_Wages_Owed (58, proposed).
    });
  }
  return t;
}
function ts(e, t, o) {
  for (let s = 0; s < t; s++) {
    const n = e.hs_get(M.premises, s, Xn.protectGang);
    n >= 1 && n <= 4 && o[n - 1].protectedCount++;
  }
}
function as(e) {
  return {
    week: e.hs_count(O.week),
    minute: e.hs_count(O.minute),
    running: e.hs_count(O.phase) === 1,
    gameOver: e.hs_count(O.gameOver) === 1,
    walking: e.hs_count(O.walking)
  };
}
const We = { last: 64, messages: 65, cityVersion: 66, playerGang: 68, avenueCol: 100, avenueRow: 104 }, le = { crews: 10, gangCrews: 11, order: 12, last: 13, message: 14, preview: 15 }, oe = {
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
}, D = {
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
}, ge = { building: 1, block: 2, point: 3, amount: 4, level: 5, business: 6, front: 7, repeat: 8, person: 9, isPublic: 10 }, Z = {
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
}, fn = [
  { kind: 0, key: "pistol", cost: 100 },
  { kind: 1, key: "shotgun", cost: 750 },
  { kind: 2, key: "rifle", cost: 750 },
  { kind: 3, key: "tommy", cost: 2e3 },
  { kind: 4, key: "twinPistols", cost: 3e3 },
  { kind: 5, key: "explosives", cost: 500 }
], ns = [{ kind: 0, cost: 5e3, seats: 2 }, { kind: 1, cost: 3e3, seats: 4 }, { kind: 2, cost: 3e3, seats: 10 }], Ia = 4, os = 13, ss = 3, rs = 13, Be = [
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
], ot = {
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
}, ls = ["queued", "travelling", "waiting", "executing", "done", "failed", "cancelled"], it = [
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
  "G_New_Lieutenant"
], wn = [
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
  "Y_Buy_Explosives"
], is = wn.indexOf("Y_Done"), tt = (e, t) => ({
  kind: it[e(t)] ?? "L_None",
  a: e(t + 1),
  b: e(t + 2),
  c: e(t + 3),
  d: e(t + 4)
}), ue = (e) => e.hs_count(We.playerGang);
function ke(e, t) {
  const o = [], s = e.hs_get(le.gangCrews, t, 0);
  for (let n = 1; n <= s; n++) {
    const r = e.hs_get(le.gangCrews, t, n);
    if (r < 0) continue;
    const c = (k) => e.hs_get(le.crews, r, k), l = c(oe.count), m = c(oe.orderCount);
    o.push({
      slot: r,
      id: c(oe.id),
      lieutenant: c(oe.lieutenant),
      nameFirst: c(oe.nameFirst),
      members: Array.from({ length: l }, (k, _) => c(oe.member + _ + 1)),
      orders: Array.from({ length: m }, (k, _) => c(oe.order + _ + 1)),
      timeUsed: c(oe.timeUsed),
      men: c(oe.men),
      pistols: c(oe.pistols),
      coupes: c(oe.coupes),
      speedsters: c(oe.speedsters),
      trucks: c(oe.trucks),
      arms: fn.map((k) => c(os + k.kind))
    });
  }
  return o;
}
function fe(e) {
  return `${lt[e.nameFirst] ?? "?"}'s Crew`;
}
function ma(e, t, o) {
  const s = (r) => e.hs_get(t, o, r), n = (r, c) => Array.from({ length: c }, (l, m) => s(r + m));
  return {
    slot: o,
    id: s(D.id),
    crew: s(D.crew),
    kind: Be[s(D.kind)],
    state: ls[s(D.state)],
    manpower: s(D.manpower),
    repeat: s(D.repeat) === 1,
    amount: s(D.amount),
    level: s(D.level),
    business: s(D.business),
    front: s(D.front),
    point: s(D.hasPoint) === 1 ? { x: s(D.px), y: s(D.py) } : null,
    targets: n(D.target, s(D.targets)),
    blocks: n(D.block, s(D.blocks)),
    assigned: n(D.person, s(D.assigned)),
    completed: s(D.completed),
    estimate: s(D.estimate),
    worked: s(D.worked),
    started: s(D.started),
    finished: s(D.finished),
    cost: s(D.cost),
    person: s(D.personTarget),
    fail: tt(s, D.fail),
    waiting: tt(s, D.waiting),
    results: Array.from({ length: s(D.results) }, (r, c) => tt(s, D.result + 5 * c))
  };
}
const kn = (e, t) => ma(e, le.order, t);
function ct(e, t) {
  const o = [];
  for (let s = 0; s < e.hs_count(We.last); s++)
    e.hs_get(le.last, s, D.gang) === t && o.push(ma(e, le.last, s));
  return o;
}
function cs(e) {
  return Array.from({ length: e.hs_count(We.messages) }, (t, o) => tt((s) => e.hs_get(le.message, o + 1, s), 0));
}
const Le = (e, t) => ({
  crew: e,
  kind: t,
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
function yn(e, t) {
  e.hs_order_begin(t.crew, Be.indexOf(t.kind), t.manpower);
  for (const o of t.buildings) e.hs_order_add(ge.building, o, 0);
  for (const o of t.blocks) e.hs_order_add(ge.block, o, 0);
  t.point && e.hs_order_add(ge.point, t.point.x, t.point.y), t.amount !== -1 && e.hs_order_add(ge.amount, t.amount, 0), t.level !== -1 && e.hs_order_add(ge.level, t.level, 0), t.business !== -1 && e.hs_order_add(ge.business, t.business, 0), t.front !== -1 && e.hs_order_add(ge.front, t.front, 0), t.repeat && e.hs_order_add(ge.repeat, 1, 0), t.person >= 0 && e.hs_order_add(ge.person, t.person, 0), t.isPublic && e.hs_order_add(ge.isPublic, 1, 0);
}
function En(e, t) {
  if (yn(e, t), e.hs_order_preview() !== 1) return null;
  const o = (s) => e.hs_get(le.preview, 0, s);
  return { order: ma(e, le.preview, 0), hasTime: o(D.hasTime) === 1, staffing: tt(o, D.staffing) };
}
function vn(e, t) {
  const o = e.hs_reply(5);
  return {
    kind: wn[t] ?? "Y_None",
    ok: t >= 1 && t <= is,
    a: e.hs_reply(1),
    b: e.hs_reply(2),
    c: e.hs_reply(3),
    d: e.hs_reply(4),
    kept: Array.from({ length: o }, (s, n) => e.hs_reply(10 + n)),
    slot: e.hs_reply(6)
  };
}
function xt(e, t) {
  return yn(e, t), vn(e, e.hs_order_issue());
}
function ce(e, t, o, s = 0) {
  return vn(e, e.hs_command(t, o, s));
}
function Gt(e) {
  const t = (o) => [0, 1, 2, 3].map((s) => e.hs_count(o + s)).filter((s) => s >= 0);
  return { cols: t(We.avenueCol), rows: t(We.avenueRow) };
}
function Zt(e, t) {
  const o = e.cols.includes(t - 1) ? t - 1 : t;
  return `${Ct[(o % Ct.length + Ct.length) % Ct.length]} Ave`;
}
function Qt(e, t) {
  const o = e.rows.includes(t - 1) ? t - 1 : t;
  return `${Nt[(o % Nt.length + Nt.length) % Nt.length]} St`;
}
function Pe(e, t) {
  return t < 0 ? "nowhere" : e.hs_get(M.building, t, ss) === 0 ? "Empty land" : we[e.hs_get(M.building, t, Ie.type)] ?? "unknown";
}
function st(e, t, o, s) {
  const n = Pe(e, s), r = t.lots[e.hs_get(M.building, s, Ie.lot)], c = r ? t.blocks[r.block] : void 0;
  if (!r || !c) return n;
  if (!t.standard && (c.use === 2 || e.hs_get(M.block, c.id, rs) >= 0)) {
    const i = ["north", "east", "south", "west"][r.face], p = c.gx + (i === "east" ? c.spanX : 0), g = c.gy + (i === "south" ? c.spanY : 0);
    return `${n} on ${i === "east" || i === "west" ? Zt(o, p) : Qt(o, g)}`;
  }
  const m = r.index % 3, k = Math.floor(r.index / 3), _ = m === 2 ? c.gx + 1 : c.gx, u = k === 2 ? c.gy + 1 : c.gy;
  return k === 1 && m !== 1 ? `${n} on ${Zt(o, _)} at ${Qt(o, u)}` : `${n} on ${Qt(o, u)} at ${Zt(o, _)}`;
}
function Wa(e, t, o) {
  return o >= 0 && o < t.lots.length ? e.hs_get(M.lot, o, 7) : -1;
}
const Ha = (e) => e.hs_count(We.cityVersion);
function pa(e, t) {
  return t >= e ? "full" : t === 0 ? "none" : "half";
}
function ds(e, t, o, s) {
  const n = ke(e, s).find((c) => c.slot === t.crew), r = ot[t.kind].target === "person" && t.person >= 0;
  return {
    type: t.kind,
    ok: o.ok,
    crew: n ? fe(n) : t.crew,
    men: t.manpower,
    targets: r ? [{ name: ie(e, t.person), index: t.person, ref_number: e.hs_get(M.person, t.person, 0) }] : t.buildings.map((c) => ({ name: Pe(e, c), index: c, ref_number: c })),
    minute: e.hs_count(O.minute),
    week: e.hs_count(O.week)
  };
}
function Ua(e, t, o, s) {
  const n = e.hs_count(O.people);
  let r = 0, c = 0;
  for (let l = 0; l < n; l++) {
    const m = nt[e.hs_get(M.person, l, J.status)];
    m === "dead" ? r++ : (m === "arrested" || m === "onTrial" || m === "jailed") && c++;
  }
  return {
    // v0.7.2: an assault or kill target's health after the week's end.
    orders: ct(e, t).map((l) => ({
      type: l.kind,
      state: l.state,
      reason: l.fail.kind === "L_None" ? "" : o(l.fail),
      finished: l.finished,
      ...(l.kind === "assault" || l.kind === "kill") && l.person >= 0 ? { target: ie(e, l.person), target_health: e.hs_get(M.person, l.person, J.hp) } : {}
    })),
    crimes: e.hs_count(ye.crimes),
    crime_list: da(e, (l) => ie(e, l), s).map((l) => l.text),
    dead: r,
    beaten_this_week: e.hs_count(ye.beatenWeek),
    arrested: c,
    cases: jt(e).length,
    wages: _a(e).map((l) => ({
      gang: l.id,
      owed: l.wagesOwed,
      paid: l.wages,
      rule: pa(l.wagesOwed, l.wages),
      cash: e.hs_get(M.gang, l.id, $.cash)
    }))
  };
}
function us({ city: e, lot: t, t: o, onClose: s, gangs: n }) {
  const r = e.lots[t];
  if (!r) return /* @__PURE__ */ a.createElement("aside", { className: "card building-card idle" }, /* @__PURE__ */ a.createElement("p", null, o("card_none")));
  const c = e.blocks[r.block], l = e.hq.find((u) => u.lot === r.id), k = (r.type === we.indexOf("Church") && c.name >= 0 ? vo[c.name] : null) ?? we[r.type] ?? we[no], _ = (u, i) => /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, o(u)), /* @__PURE__ */ a.createElement("dd", null, i));
  return /* @__PURE__ */ a.createElement("aside", { className: "card building-card", "aria-live": "polite" }, /* @__PURE__ */ a.createElement("header", null, /* @__PURE__ */ a.createElement("span", { className: "swatch", "data-cls": r.cls }), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("h3", null, k), /* @__PURE__ */ a.createElement("div", { className: "sub" }, o(`cls_${en[r.cls]}`), " · ", o(`dist_${Xa[c.district]}`))), /* @__PURE__ */ a.createElement("button", { className: "close", onClick: s, "aria-label": o("card_close") }, "×")), /* @__PURE__ */ a.createElement("dl", null, _("card_value", c.landValue), _("card_squalor", c.squalor), _("card_block", `${c.gx}, ${c.gy}${c.spanX * c.spanY > 1 ? ` (${c.spanX} × ${c.spanY})` : ""}`), _("card_plot", r.index), _("card_storeys", r.storeys), _("card_faces", o(`face_${ao[r.face]}`))), l && /* @__PURE__ */ a.createElement("p", { className: "note" }, o("card_hq", { name: n[l.gang - 1]?.name ?? l.gang })), c.use === 1 && c.name >= 0 && /* @__PURE__ */ a.createElement("p", { className: "note" }, Eo[c.name]));
}
const _s = [
  ["p_money", 8],
  ["p_rivals", 9],
  ["p_reports", 10],
  ["p_auto", 11]
];
function ms({ t: e, gangsOpen: t, onGangs: o, ordersOpen: s, onOrders: n, lawOpen: r, onLaw: c }) {
  return /* @__PURE__ */ a.createElement("nav", { className: "journal", "aria-label": "Journal" }, /* @__PURE__ */ a.createElement("button", { className: "live", "aria-pressed": t, onClick: o }, /* @__PURE__ */ a.createElement("span", null, e("p_gangs"))), /* @__PURE__ */ a.createElement("button", { className: "live", "aria-pressed": s, onClick: n }, /* @__PURE__ */ a.createElement("span", null, e("p_orders"))), /* @__PURE__ */ a.createElement("button", { className: "live", "aria-pressed": r, onClick: c }, /* @__PURE__ */ a.createElement("span", null, e("p_police"))), _s.map(([l, m]) => /* @__PURE__ */ a.createElement("button", { key: l, disabled: !0, title: e("later_title", { n: m }) }, /* @__PURE__ */ a.createElement("span", null, e(l)), /* @__PURE__ */ a.createElement("small", null, e("later", { n: m })))));
}
const ps = [1, 2, 4, 8, 0];
function Sn(e, t) {
  const o = Math.min(t, Rt - 1), s = Math.floor(o / qt), n = t >= Rt ? qt : o % qt, r = 8 + Math.floor(n / 60), c = n % 60;
  return { day: e(`day${s}`), time: `${r}:${String(c).padStart(2, "0")}` };
}
function hs({ t: e, clock: t, speed: o, onSpeed: s, onLaunch: n, onFinish: r, paused: c, onPause: l }) {
  if (!t) return null;
  const { day: m, time: k } = Sn(e, t.minute), _ = Math.floor(t.minute * 100 / Rt);
  return /* @__PURE__ */ a.createElement("div", { className: "card week-clock", "aria-live": "off" }, /* @__PURE__ */ a.createElement("div", { className: "clock-line" }, /* @__PURE__ */ a.createElement("strong", null, e("clock_line", { w: t.week, day: t.running ? m : e("planning"), time: t.running ? k : "" })), /* @__PURE__ */ a.createElement("small", null, e("walking_now", { n: t.walking.toLocaleString() }))), /* @__PURE__ */ a.createElement(
    "div",
    {
      className: "week-bar",
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": _,
      "aria-label": e("week_bar", { w: t.week, pct: _ }),
      title: e("week_bar", { w: t.week, pct: _ })
    },
    [0, 1, 2, 3, 4].map((u) => /* @__PURE__ */ a.createElement("i", { key: u })),
    /* @__PURE__ */ a.createElement("b", { style: { width: `${_}%` } })
  ), t.gameOver ? /* @__PURE__ */ a.createElement("p", { className: "note" }, e("game_over")) : /* @__PURE__ */ a.createElement("div", { className: "clock-buttons" }, t.running ? /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement("button", { className: "main", "aria-pressed": c, onClick: l }, e("pause")), /* @__PURE__ */ a.createElement("button", { className: "main", onClick: r }, e("finish"))) : /* @__PURE__ */ a.createElement("button", { className: "main", onClick: n }, e("launch")), /* @__PURE__ */ a.createElement("span", { className: "speeds", "aria-label": e("speed") }, ps.map((u) => /* @__PURE__ */ a.createElement("button", { key: u, "aria-pressed": o === u, onClick: () => s(u) }, u === 0 ? e("speed_max") : `${u}×`)))));
}
const gs = (e) => "★".repeat(Math.floor(e / 2)) + (e % 2 ? "½" : "");
function bs({ person: e, gangs: t, t: o, onClose: s, extra: n, children: r }) {
  const c = e.gang > 0 ? t[e.gang - 1] : null, l = (k, _) => /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, o(k)), /* @__PURE__ */ a.createElement("dd", null, _)), m = e.walking ? o("pc_walking") : e.building >= 0 ? o("pc_inside") : o("pc_standing");
  return /* @__PURE__ */ a.createElement("aside", { className: "card building-card person-card", "aria-live": "polite" }, /* @__PURE__ */ a.createElement("header", null, /* @__PURE__ */ a.createElement("span", { className: "swatch", style: { background: c ? Ae[c.colour % 4] : "#b9ab8f", borderRadius: "50%" } }), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("h3", null, e.name), /* @__PURE__ */ a.createElement("div", { className: "sub" }, o(`role_${e.role}`), " · #", e.id)), /* @__PURE__ */ a.createElement("button", { className: "close", onClick: s, "aria-label": o("pc_close") }, "×")), /* @__PURE__ */ a.createElement("dl", null, l("pc_gang", c ? o("g_name", { name: c.name }) : o("pc_none")), l("pc_where", m), c && e.role !== "boss" && l("pc_pay", `$${e.pay}`), c && e.role !== "boss" && l("pc_demand", `$${e.demand}`), c && l("pc_loyalty", `${e.loyalty.toFixed(2)} %`), c && l("pc_attitude", `${e.hostility} / ${e.fear}`), n && l("pc_status", o(`ps_${n.status}`)), n && n.status !== "dead" && l("pc_health", `${n.hp}`), n && c && l("pc_weapon", n.weapon >= 0 ? o(`w_${n.weapon}`) : o("pc_unarmed")), n && (n.wanted > 0 || n.warrant) && l("pc_wanted", `${n.wanted}${n.warrant ? " · FBI" : ""}`), n && n.status === "jailed" && l("pc_jail", o("pc_jail_weeks", { n: n.jailWeeks })), n && n.bribedBy > 0 && l("pc_bribed", o("g_name", { name: t[n.bribedBy - 1]?.name ?? n.bribedBy })), n && n.employedBy > 0 && l("pc_employed", o("g_name", { name: t[n.employedBy - 1]?.name ?? n.employedBy })), n && n.street > 0 && l("pc_street", o(`so_${["none", "kill", "assault", "tail", "goTo"][n.street]}`))), r, /* @__PURE__ */ a.createElement("h4", null, o("pc_skills")), /* @__PURE__ */ a.createElement("dl", { className: "skills" }, cn.map((k, _) => /* @__PURE__ */ a.createElement("div", { key: k }, /* @__PURE__ */ a.createElement("dt", null, o(`sk_${k}`)), /* @__PURE__ */ a.createElement("dd", null, gs(e.skills[_]))))));
}
function fs({ gangs: e, t, names: o, onPerson: s, onClose: n }) {
  const r = (l) => l >= 0 ? /* @__PURE__ */ a.createElement("button", { className: "link", key: l, onClick: () => s(l) }, o(l)) : /* @__PURE__ */ a.createElement("span", { key: "none" }, "—"), c = e.findIndex((l) => l.player);
  return /* @__PURE__ */ a.createElement("aside", { className: "drawer gang-panel", "aria-label": t("g_title") }, /* @__PURE__ */ a.createElement("header", null, /* @__PURE__ */ a.createElement("h2", null, t("g_title")), /* @__PURE__ */ a.createElement("button", { className: "close", onClick: n, "aria-label": t("pc_close") }, "×")), e.map((l) => /* @__PURE__ */ a.createElement("section", { key: l.id }, /* @__PURE__ */ a.createElement("h3", null, /* @__PURE__ */ a.createElement("span", { className: "swatch", style: { background: Ae[l.colour % 4] } }), " ", t("g_name", { name: l.name }), /* @__PURE__ */ a.createElement("small", null, " · ", l.player ? t("g_player") : t("g_rival", { p: l.profile }), l.eliminated ? ` · ${t("g_out")}` : "")), /* @__PURE__ */ a.createElement("dl", null, /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, t("g_boss")), /* @__PURE__ */ a.createElement("dd", null, r(l.boss))), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, t("g_lt")), /* @__PURE__ */ a.createElement("dd", null, r(l.lieutenant))), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, t("g_crew")), /* @__PURE__ */ a.createElement("dd", null, l.crew.length ? l.crew.map(r) : "—")), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, t("g_pool")), /* @__PURE__ */ a.createElement("dd", null, l.pool.length ? l.pool.map(r) : "—")), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, t("g_manager")), /* @__PURE__ */ a.createElement("dd", null, r(l.manager))), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, t("g_front")), /* @__PURE__ */ a.createElement("dd", null, we[l.frontType] ?? "—")), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, t("g_cash")), /* @__PURE__ */ a.createElement("dd", null, "$", l.cash.toLocaleString())), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, t("g_wages")), /* @__PURE__ */ a.createElement("dd", null, t("g_wages_line", { owed: l.wagesOwed.toLocaleString(), paid: l.wages.toLocaleString(), rule: t(`wr_${pa(l.wagesOwed, l.wages)}`) })))), /* @__PURE__ */ a.createElement("p", { className: "sum" }, t("g_kit", { p: l.pistols, c: l.coupes, cp: l.crewPistols, cc: l.crewCoupes })), l.arms && /* @__PURE__ */ a.createElement("p", { className: "sum" }, t("g_arms", { list: l.arms.map((m, k) => m ? `${m} × ${t(`w_${k}`)}` : "").filter(Boolean).join(", ") || "—" })), /* @__PURE__ */ a.createElement("p", { className: "sum" }, t("g_protects", { n: l.protectedCount })), !l.player && c >= 0 && /* @__PURE__ */ a.createElement("p", { className: "sum" }, t("g_offers", { s: t(`st_${l.offered[c]}`) })))));
}
const Te = { small: [36, 28], standard: [40, 32], large: [44, 35] };
function ws({ lang: e, seed: t, size: o, onStart: s, onCancel: n }) {
  const r = (i, p) => ea(e, i, p), [c, l] = a.useState(String(t)), [m, k] = a.useState(o), _ = /^\d{1,10}$/.test(c.trim()) ? Number(c.trim()) : NaN, u = Number.isInteger(_) && _ <= 4294967295;
  return /* @__PURE__ */ a.createElement(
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
    /* @__PURE__ */ a.createElement("form", { className: "box", onSubmit: (i) => {
      i.preventDefault(), u && s(_, m);
    } }, /* @__PURE__ */ a.createElement("h2", { id: "ng-title" }, r("ng_title")), /* @__PURE__ */ a.createElement("label", null, r("ng_seed"), /* @__PURE__ */ a.createElement("input", { autoFocus: !0, inputMode: "numeric", value: c, onChange: (i) => l(i.target.value), "aria-invalid": !u })), !u && /* @__PURE__ */ a.createElement("p", { className: "warn" }, r("seed_bad")), /* @__PURE__ */ a.createElement("fieldset", null, /* @__PURE__ */ a.createElement("legend", null, r("ng_size")), Object.keys(Te).map((i) => /* @__PURE__ */ a.createElement("label", { key: i, className: "choice" }, /* @__PURE__ */ a.createElement("input", { type: "radio", name: "size", checked: m === i, onChange: () => k(i) }), r(i), " ", /* @__PURE__ */ a.createElement("small", null, r("size_note", { w: Te[i][0], h: Te[i][1] }))))), /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { type: "button", className: "main", onClick: n }, r("cancel")), /* @__PURE__ */ a.createElement("button", { type: "submit", className: "main", disabled: !u }, r("ng_start"))))
  );
}
function ks({ city: e, selected: t, onSelect: o, turnSignal: s, visible: n, label: r, people: c, gangColours: l, person: m, onPerson: k, focus: _, markers: u, vehicles: i, effects: p }) {
  const g = Me(null), b = Me(null);
  return te(() => {
    if (!g.current) return;
    const f = new Go(g.current);
    b.current = f;
    const w = new ResizeObserver(() => f.update());
    return w.observe(g.current), () => {
      w.disconnect(), f.dispose(), b.current = null;
    };
  }, []), te(() => {
    b.current?.setCity(e);
  }, [e]), te(() => {
    b.current?.select(t);
  }, [t, e]), te(() => {
    s && b.current?.turn();
  }, [s]), te(() => {
    c && b.current?.setPeople(c, l, m);
  }, [c, l, m, e]), te(() => {
    i && b.current?.setVehicles(i.cars, i.fleet, i.trams, l);
  }, [i, l, e]), te(() => {
    _ && b.current?.lookAt(_.x, _.y);
  }, [_]), te(() => {
    b.current?.setMarkers(u);
  }, [u, e]), te(() => {
    p?.length && b.current?.addEffects(p);
  }, [p]), te(() => {
    n && b.current?.update();
  }, [n]), te(() => {
    const f = g.current;
    if (!f) return;
    const w = /* @__PURE__ */ new Map();
    let y = 0, A = 0;
    const E = (h) => {
      if (f.setPointerCapture(h.pointerId), w.set(h.pointerId, { x: h.clientX, y: h.clientY }), y = 0, w.size === 2) {
        const [v, Y] = [...w.values()];
        A = Math.hypot(v.x - Y.x, v.y - Y.y);
      }
    }, W = (h) => {
      const v = w.get(h.pointerId);
      if (!(!v || !b.current) && (w.size === 1 && (b.current.drag(h.clientX - v.x, h.clientY - v.y), y += Math.abs(h.clientX - v.x) + Math.abs(h.clientY - v.y)), w.set(h.pointerId, { x: h.clientX, y: h.clientY }), w.size === 2)) {
        const [Y, Q] = [...w.values()], ae = Math.hypot(Y.x - Q.x, Y.y - Q.y);
        A > 0 && b.current.zoomBy(ae / A), A = ae, y = 99;
      }
    }, R = (h) => {
      if (w.size === 1 && y < 4 && b.current) {
        const v = b.current.pick(h.clientX, h.clientY);
        v.person >= 0 ? k(v.person) : o(v.lot);
      }
      w.delete(h.pointerId), w.size < 2 && (A = 0);
    }, U = (h) => {
      h.preventDefault(), b.current?.zoomBy(Math.exp(-h.deltaY * 15e-4));
    };
    return f.addEventListener("pointerdown", E), f.addEventListener("pointermove", W), f.addEventListener("pointerup", R), f.addEventListener("pointercancel", R), f.addEventListener("wheel", U, { passive: !1 }), () => {
      f.removeEventListener("pointerdown", E), f.removeEventListener("pointermove", W), f.removeEventListener("pointerup", R), f.removeEventListener("pointercancel", R), f.removeEventListener("wheel", U);
    };
  }, [o, k]), te(() => {
    const f = (w) => {
      if (!n || !b.current || w.target instanceof HTMLElement && w.target.closest("input, textarea")) return;
      const y = 60, A = { ArrowLeft: [y, 0], ArrowRight: [-y, 0], ArrowUp: [0, y], ArrowDown: [0, -y] };
      A[w.key] ? (w.preventDefault(), b.current.drag(...A[w.key])) : w.key === "+" || w.key === "=" ? b.current.zoomBy(1.25) : w.key === "-" && b.current.zoomBy(0.8);
    };
    return window.addEventListener("keydown", f), () => window.removeEventListener("keydown", f);
  }, [n]), /* @__PURE__ */ a.createElement("canvas", { className: "street-view", ref: g, "aria-label": r, style: { visibility: n ? "visible" : "hidden" } });
}
function ys({ lang: e }) {
  switch (e) {
    case "de":
      return /* @__PURE__ */ a.createElement("svg", { viewBox: "0 0 5 3", "aria-hidden": "true" }, /* @__PURE__ */ a.createElement("path", { fill: "#000", d: "M0 0h5v1H0z" }), /* @__PURE__ */ a.createElement("path", { fill: "#D00", d: "M0 1h5v1H0z" }), /* @__PURE__ */ a.createElement("path", { fill: "#FFCE00", d: "M0 2h5v1H0z" }));
    case "es":
      return /* @__PURE__ */ a.createElement("svg", { viewBox: "0 0 4 3", "aria-hidden": "true" }, /* @__PURE__ */ a.createElement("path", { fill: "#AA151B", d: "M0 0h4v3H0z" }), /* @__PURE__ */ a.createElement("path", { fill: "#F1BF00", d: "M0 .75h4v1.5H0z" }));
    case "fr":
      return /* @__PURE__ */ a.createElement("svg", { viewBox: "0 0 3 2", "aria-hidden": "true" }, /* @__PURE__ */ a.createElement("path", { fill: "#002395", d: "M0 0h1v2H0z" }), /* @__PURE__ */ a.createElement("path", { fill: "#fff", d: "M1 0h1v2H1z" }), /* @__PURE__ */ a.createElement("path", { fill: "#ED2939", d: "M2 0h1v2H2z" }));
    default:
      return /* @__PURE__ */ a.createElement("svg", { viewBox: "0 0 60 30", "aria-hidden": "true" }, /* @__PURE__ */ a.createElement("clipPath", { id: "gb-a" }, /* @__PURE__ */ a.createElement("path", { d: "M0,0v30h60V0z" })), /* @__PURE__ */ a.createElement("clipPath", { id: "gb-b" }, /* @__PURE__ */ a.createElement("path", { d: "M30,15h30v15zv15H0zH0V0zV0h30z" })), /* @__PURE__ */ a.createElement("g", { clipPath: "url(#gb-a)" }, /* @__PURE__ */ a.createElement("path", { d: "M0,0v30h60V0z", fill: "#012169" }), /* @__PURE__ */ a.createElement("path", { d: "M0,0L60,30M60,0L0,30", stroke: "#fff", strokeWidth: "6" }), /* @__PURE__ */ a.createElement("path", { d: "M0,0L60,30M60,0L0,30", clipPath: "url(#gb-b)", stroke: "#C8102E", strokeWidth: "4" }), /* @__PURE__ */ a.createElement("path", { d: "M30,0v30M0,15h60", stroke: "#fff", strokeWidth: "10" }), /* @__PURE__ */ a.createElement("path", { d: "M30,0v30M0,15h60", stroke: "#C8102E", strokeWidth: "6" })));
  }
}
const Es = { "en-GB": "en-US", de: "de-DE", es: "es-ES", fr: "fr-FR" }, se = (e, t) => "$" + t.toLocaleString(Es[e]);
function Yt(e) {
  const t = Math.round(e), o = Math.abs(t), s = Math.floor(o / 60), n = o % 60, r = t < 0 ? "−" : "";
  return s ? `${r}${s}h ${n}m` : `${r}${n}m`;
}
const vs = {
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
}, qa = {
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
}, rt = (e, t) => qa[e][t] ?? qa["en-GB"][t] ?? vs[t] ?? t, Ss = [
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
], Cs = [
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
], oa = (e) => Ss[e] ?? "?", Cn = ["Pistol", "Shotgun", "Rifle", "Tommy Gun", "Twin Pistols", "Explosives"], Nn = ["bribe officials", "employ police"], Va = ["the police", "the FBI"], Ns = ["standing", "kneeling", "down"], Ms = {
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
  Y_Buy_Explosives: "Buy explosives first: none in the office or the crew."
}, Ka = it.indexOf("L_Took_Money"), Ls = (e) => Ka >= 0 && it.indexOf(e) >= Ka;
function Fs(e, t) {
  const { lang: o } = e, s = (l) => l >= 0 ? e.person(l) : "?", n = (l) => l >= 0 ? e.place(l) : "?", r = (l) => l === e.me ? P(o, "you", {}) : l > 0 ? e.gang(l) : "?", c = {
    a: t.a,
    b: t.b,
    c: t.c,
    d: t.d,
    a$: se(o, t.a),
    b$: se(o, t.b),
    pa: s(t.a),
    pb: s(t.b),
    pc: s(t.c),
    placeA: n(t.a),
    placeB: n(t.b),
    ga: r(t.a),
    gb: r(t.b),
    gc: r(t.c),
    crimeB: oa(t.b),
    crimeC: oa(t.c),
    weaponA: Cn[t.a] ?? "?",
    jobA: Nn[t.a] ?? "?",
    byA: Va[t.a] ?? Va[0],
    deathB: Cs[t.b] ?? "?",
    posture: Ns[t.c] ?? ""
  };
  switch (t.kind) {
    case "M_Fbi_Came":
      return P(o, `M_Fbi_Came_${t.b === 1 ? 1 : 0}`, c);
    case "M_Missed":
      return P(o, `M_Missed_${t.c === 1 ? 1 : 0}`, c);
    case "G_Fbi_Came":
      return P(o, `G_Fbi_Came_${t.c === 1 ? 1 : 0}`, c);
    case "M_Fbi_Raided_Office":
      return P(o, t.kind, { ...c, bossB: t.b ? P(o, "boss_taken", {}) : "" });
    case "G_Fbi_Raid_Office":
      return P(o, t.kind, { ...c, bossC: t.c ? P(o, "boss_taken", {}) : "" });
    case "M_Spotted":
      return P(o, t.kind, {
        ...c,
        byPb: t.b >= 0 ? P(o, "by_who", { who: s(t.b) }) : "",
        atC: t.c >= 0 ? P(o, "at_place", { where: n(t.c) }) : ""
      });
    case "G_Died":
      return P(o, t.kind, { ...c, ofC: t.c > 0 ? P(o, "of_gang", { gang: r(t.c) }) : "" });
    default:
      return P(o, t.kind, c);
  }
}
const Mn = {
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
}, As = {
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
}, Ts = {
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
}, Bs = {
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
}, Ps = { "en-GB": Mn, de: As, es: Ts, fr: Bs };
function P(e, t, o) {
  return (Ps[e][t] ?? Mn[t] ?? Ms[t] ?? t).replace(/\{(\w+\$?)\}/g, (n, r) => String(o[r] ?? ""));
}
function _e(e, t) {
  const { lang: o } = e, s = (c) => it[c] ?? "L_None", n = {
    a: t.a,
    b: t.b,
    c: t.c,
    d: t.d,
    a$: se(o, t.a),
    b$: se(o, t.b),
    d$: se(o, t.d),
    bhm: Yt(t.b),
    chm: Yt(t.c)
  }, r = () => e.place(t.a);
  switch (t.kind) {
    case "L_None":
      return "";
    case "L_Opened":
    case "M_Opened":
      return P(o, t.kind, { type: e.type(t.a) });
    case "L_Refused_Pay":
      return P(o, t.kind, { owner: t.b >= 0 ? e.person(t.b) : P(o, "the_owner", {}) });
    case "L_Looked_Over": {
      const c = (m) => m === e.me ? P(o, "you", {}) : e.gang(m), l = t.b > 0 ? P(o, "owned_by", { who: c(t.b) }) : t.c > 0 ? P(o, "paying_to", { ...n, who: c(t.c) }) : P(o, "paying_nobody", {});
      return P(o, t.kind, { place: r(), standing: l });
    }
    case "L_Found_Hidden":
      return P(o, t.kind, { place: r(), hidden: e.building(t.b) });
    case "L_Nobody_Hiring":
      return t.b >= 0 ? P(o, "L_Nobody_Hiring_Else", { place: r(), else: e.place(t.b) }) : P(o, t.kind, { place: r() });
    case "L_Signed_On":
      return P(o, t.b === 1 ? "L_Signed_On_1" : "L_Signed_On_n", n);
    case "L_Patrolled":
      return P(o, t.b === 1 ? "L_Patrolled_1" : "L_Patrolled_n", n);
    case "L_Continuing":
      return P(o, t.kind, { ...n, order: rt(o, Be[t.a]) });
    case "F_Needs_Free":
      return P(o, t.b === 1 ? "F_Needs_Free_1" : "F_Needs_Free_n", { ...n, free: P(o, t.c === 1 ? "available" : "free", {}) });
    case "F_Never_Started":
      return P(o, t.kind, { inner: _e(e, { kind: s(t.a), a: t.b, b: t.c, c: t.d, d: 0 }) });
    case "M_Uncovered":
      return P(o, t.kind, { hiddenB: e.building(t.b) });
    case "M_Order_Failed":
    case "M_Order_Cut_Short":
    case "M_Queued_Waiting":
      return P(o, t.kind, {
        order: rt(o, Be[t.a]),
        inner: _e(e, { kind: s(t.b), a: t.c, b: t.d, c: 0, d: 0 })
      });
    default:
      return Ls(t.kind) ? Fs(e, t) : P(o, t.kind, { ...n, place: t.a >= 0 ? r() : "" });
  }
}
function he(e, t) {
  const { lang: o } = e, s = { a: t.a, b: t.b, c: t.c, d: t.d, a$: se(o, t.a), b$: se(o, t.b) }, n = t.kind;
  switch (n) {
    case "Y_Accepted":
    case "Y_Only_People":
    case "Y_No_Time_Trim":
    case "Y_No_Time":
      return P(o, n, { ...s, lt: e.person(t.a) });
    case "Y_Back_On_Street":
    case "Y_Promoted":
      return P(o, n, { pa: e.person(t.a) });
    case "Y_Joined":
    case "Y_Already_In":
      return P(o, n, { pa: e.person(t.a), crewB: e.crew(t.b) });
    case "Y_At_Most":
      return P(o, t.b === 1 ? "Y_At_Most_1" : "Y_At_Most_n", { ...s, order: rt(o, Be[t.a]) });
    case "Y_Bought":
      return P(o, n, { vehicle: P(o, `V_${t.a}`, {}) });
    case "Y_Staffing":
      return _e(e, { kind: it[t.a] ?? "L_None", a: t.b, b: t.c, c: t.d, d: 0 });
    case "Y_Weapon_Bought":
      return P(o, n, { weaponA: Cn[t.a] ?? "?" });
    case "Y_Job_Queued":
      return P(o, n, { jobA: Nn[t.a] ?? "?", pb: t.b >= 0 ? e.person(t.b) : "" });
    case "Y_Street_Given": {
      const r = t.c === 1 ? e.person(t.b) : P(o, "street_men", { n: t.c }), c = t.d >= 0 ? e.person(t.d) : "", l = P(o, ["", "street_kill", "street_assault", "street_tail", "street_go"][t.a] ?? "street_go", { pd: c });
      return P(o, n, { subject: r, what: l });
    }
    default:
      return P(o, n, s);
  }
}
function Ja(e, t) {
  return P(e, `V_${t}`, {});
}
const Za = 10;
function Rs(e, t, o, s) {
  const n = ke(e, t);
  return { crews: n, orders: n.flatMap((r) => r.orders.map((c) => kn(e, c))), last: ct(e, t), pool: o, messages: s };
}
function Qa({ t: e, x: t, o, onCancel: s, onShow: n }) {
  const r = ot[o.kind]?.target === "person" && o.person >= 0 ? t.person(o.person) : o.targets.length === 1 ? t.place(o.targets[0]) : o.point ? e("o_point") : e("o_sites", { n: o.targets.length }), c = o.finished >= 0 ? Sn(e, o.finished) : null;
  return /* @__PURE__ */ a.createElement("li", { className: `order-line st-${o.state}` }, /* @__PURE__ */ a.createElement("button", { className: "link", onClick: n }, rt(t.lang, o.kind)), /* @__PURE__ */ a.createElement("span", { className: "where" }, " · ", r), /* @__PURE__ */ a.createElement("span", { className: "state" }, " · ", e(`st_${o.state}`), o.estimate > 0 && o.state === "queued" ? ` · ${Yt(o.estimate)}` : "", c ? ` · ${e("o_done_at", { day: c.day, time: c.time })}` : "", o.assigned.length ? ` · ${o.assigned.map((l) => t.person(l)).join(", ")}` : ""), s && /* @__PURE__ */ a.createElement("button", { className: "mini", onClick: s, title: e("o_cancel"), "aria-label": e("o_cancel") }, "×"), o.fail.kind !== "L_None" && /* @__PURE__ */ a.createElement("div", { className: "fail" }, _e(t, o.fail)), o.results.length > 0 && /* @__PURE__ */ a.createElement("ul", { className: "results" }, o.results.map((l, m) => /* @__PURE__ */ a.createElement("li", { key: m }, _e(t, l)))));
}
function Os({ t: e, x: t, core: o, view: s, running: n, onPerson: r, onNewOrder: c, onChanged: l, onClose: m, onShow: k }) {
  const _ = (p, g, b = 0) => l(ce(o, p, g, b)), u = (p) => o.hs_get(M.person, p, ne.pay), i = (p, g) => /* @__PURE__ */ a.createElement("li", { key: p, className: "man" }, /* @__PURE__ */ a.createElement("button", { className: "link", onClick: () => r(p) }, t.person(p)), /* @__PURE__ */ a.createElement("span", { className: "pay" }, " ", se(t.lang, u(p))), /* @__PURE__ */ a.createElement("span", { className: "acts" }, /* @__PURE__ */ a.createElement("button", { className: "mini", title: e("o_pay_down"), "aria-label": e("o_pay_down"), onClick: () => _(Z.setPay, p, Math.max(0, u(p) - Za)) }, "−"), /* @__PURE__ */ a.createElement("button", { className: "mini", title: e("o_pay_up"), "aria-label": e("o_pay_up"), onClick: () => _(Z.setPay, p, u(p) + Za) }, "+"), g ? /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => _(Z.moveToPool, p) }, e("o_to_pool")) : s.crews.map((b) => /* @__PURE__ */ a.createElement("button", { key: b.slot, className: "mini wide", onClick: () => _(Z.moveToCrew, p, b.slot) }, e("o_to_crew", { crew: fe(b) }))), /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => _(Z.promote, p) }, e("o_promote")), /* @__PURE__ */ a.createElement("button", { className: "mini wide danger", onClick: () => _(Z.sack, p) }, e("o_sack"))));
  return /* @__PURE__ */ a.createElement("aside", { className: "drawer crews-panel", "aria-label": e("o_title") }, /* @__PURE__ */ a.createElement("header", null, /* @__PURE__ */ a.createElement("h2", null, e("o_title")), /* @__PURE__ */ a.createElement("button", { className: "close", onClick: m, "aria-label": e("pc_close") }, "×")), s.crews.map((p) => {
    const g = s.orders.filter((f) => f.crew === p.slot), b = Math.max(1, p.men) * Rt;
    return /* @__PURE__ */ a.createElement("section", { key: p.slot }, /* @__PURE__ */ a.createElement("h3", null, fe(p), " ", /* @__PURE__ */ a.createElement("small", null, "· ", e("o_lt"), " ", /* @__PURE__ */ a.createElement("button", { className: "link", onClick: () => r(p.lieutenant) }, t.person(p.lieutenant)))), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("o_crew_time", { used: p.timeUsed.toLocaleString(), cap: b.toLocaleString(), men: p.men })), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("o_cars", { s: p.speedsters, c: p.coupes, t: p.trucks })), /* @__PURE__ */ a.createElement("div", { className: "row cars" }, ns.map((f) => /* @__PURE__ */ a.createElement(
      "button",
      {
        key: f.kind,
        className: "mini wide",
        onClick: () => {
          const w = o.hs_get(M.gang, ue(o), $.cash);
          window.confirm(e("o_buy_confirm", { name: Ja(t.lang, f.kind), cost: se(t.lang, f.cost), team: fe(p), cash: se(t.lang, w) })) && _(Z.buyVehicle, f.kind, p.slot);
        }
      },
      e("o_buy", { name: Ja(t.lang, f.kind), cost: se(t.lang, f.cost) })
    ))), /* @__PURE__ */ a.createElement("p", { className: "sum" }, p.arms.some((f) => f > 0) ? e("o_arms", { list: p.arms.map((f, w) => f ? `${f} × ${e(`w_${w}`)}` : "").filter(Boolean).join(", ") }) : e("o_arms_none")), /* @__PURE__ */ a.createElement("div", { className: "row cars" }, fn.map((f) => /* @__PURE__ */ a.createElement(
      "button",
      {
        key: f.kind,
        className: "mini wide",
        onClick: () => {
          const w = o.hs_get(M.gang, ue(o), $.cash);
          window.confirm(e("o_buy_weapon_confirm", { name: e(`w_${f.kind}`), cost: se(t.lang, f.cost), team: fe(p), cash: se(t.lang, w) })) && _(Z.buyWeapon, f.kind, p.slot);
        }
      },
      e("o_buy_weapon", { name: e(`w_${f.kind}`), cost: se(t.lang, f.cost) })
    ))), /* @__PURE__ */ a.createElement("ul", { className: "men" }, p.members.length ? p.members.map((f) => i(f, p)) : /* @__PURE__ */ a.createElement("li", null, e("o_none"))), /* @__PURE__ */ a.createElement("h4", null, e("o_orders")), /* @__PURE__ */ a.createElement("ul", { className: "orders" }, g.length ? g.map((f) => /* @__PURE__ */ a.createElement(
      Qa,
      {
        key: f.slot,
        t: e,
        x: t,
        o: f,
        onShow: () => k(f),
        onCancel: ["done", "failed", "cancelled"].includes(f.state) ? void 0 : () => _(Z.cancel, f.slot)
      }
    )) : /* @__PURE__ */ a.createElement("li", null, e("o_none"))), /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { className: "main", onClick: () => c(p.slot) }, e("o_new")), /* @__PURE__ */ a.createElement("button", { className: "main danger", onClick: () => _(Z.demote, p.slot) }, e("o_demote"))));
  }), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("o_pool")), /* @__PURE__ */ a.createElement("ul", { className: "men" }, s.pool.length ? s.pool.map((p) => i(p, null)) : /* @__PURE__ */ a.createElement("li", null, e("o_none")))), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("o_last")), /* @__PURE__ */ a.createElement("ul", { className: "orders" }, s.last.length ? s.last.map((p, g) => /* @__PURE__ */ a.createElement(a.Fragment, { key: g }, /* @__PURE__ */ a.createElement(Qa, { t: e, x: t, o: p, onShow: () => k(p) }), /* @__PURE__ */ a.createElement("li", { className: "again" }, /* @__PURE__ */ a.createElement(
    "button",
    {
      className: "mini wide",
      disabled: n,
      onClick: () => l(ce(o, Z.repeat, p.slot))
    },
    e("o_again")
  )))) : /* @__PURE__ */ a.createElement("li", null, e("o_none")))), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("o_messages")), /* @__PURE__ */ a.createElement("ul", { className: "messages" }, s.messages.length ? s.messages.map((p, g) => /* @__PURE__ */ a.createElement("li", { key: g }, _e(t, p))) : /* @__PURE__ */ a.createElement("li", null, e("o_no_messages")))));
}
const Ys = we.map((e, t) => ({ id: t, name: e, cost: yo[t], cls: ko[t] })).filter((e) => e.cost > 0 && ["commercial", "industrial", "illegal"].includes(e.cls)).sort((e, t) => e.name.localeCompare(t.name));
function js({ t: e, x: t, core: o, crews: s, draft: n, setDraft: r, selectedBuilding: c, selectedBlock: l, selectedPerson: m, onIssued: k, onClose: _ }) {
  const u = ot[n.kind], [i, p] = a.useState(null), g = a.useMemo(() => En(o, n), [o, n]), b = (E) => {
    p(null), r({ ...n, ...E });
  }, f = (E) => b({ ...Le(n.crew, E), manpower: Math.min(n.manpower, ot[E].max) }), w = s.find((E) => E.slot === n.crew), y = u.target === "person" ? e("job_pick_person") : u.target === "point" ? e("job_pick_point") : u.target === "area" ? e("job_pick_area") : e("job_pick_building"), A = () => {
    const E = xt(o, n);
    p(E), E.ok && k(E);
  };
  return /* @__PURE__ */ a.createElement("aside", { className: "card job-card", "aria-label": e("job_title") }, /* @__PURE__ */ a.createElement("header", null, /* @__PURE__ */ a.createElement("h3", null, e("job_title")), /* @__PURE__ */ a.createElement("button", { className: "close", onClick: _, "aria-label": e("job_close") }, "×")), /* @__PURE__ */ a.createElement("div", { className: "fields" }, /* @__PURE__ */ a.createElement("label", null, e("job_crew"), /* @__PURE__ */ a.createElement("select", { value: n.crew, onChange: (E) => b({ crew: Number(E.target.value) }) }, s.map((E) => /* @__PURE__ */ a.createElement("option", { key: E.slot, value: E.slot }, fe(E))))), /* @__PURE__ */ a.createElement("label", null, e("job_kind"), /* @__PURE__ */ a.createElement("select", { value: n.kind, onChange: (E) => f(E.target.value) }, Be.map((E) => /* @__PURE__ */ a.createElement("option", { key: E, value: E }, rt(t.lang, E))))), /* @__PURE__ */ a.createElement("label", null, e("job_men"), /* @__PURE__ */ a.createElement(
    "input",
    {
      type: "number",
      min: 1,
      max: u.max,
      value: n.manpower,
      onChange: (E) => b({ manpower: Math.max(1, Math.min(u.max, Math.trunc(Number(E.target.value) || 1))) })
    }
  ), /* @__PURE__ */ a.createElement("small", null, " ", e("job_men_note", { max: u.max, have: w ? w.members.length + 1 : 0 }))), n.kind === "donate" && /* @__PURE__ */ a.createElement("label", null, e("job_amount"), /* @__PURE__ */ a.createElement(
    "input",
    {
      type: "number",
      min: 0,
      step: 10,
      value: n.amount < 0 ? "" : n.amount,
      onChange: (E) => b({ amount: E.target.value === "" ? -1 : Math.max(0, Math.trunc(Number(E.target.value))) })
    }
  )), n.kind === "adjust" && /* @__PURE__ */ a.createElement("label", null, e("job_level"), /* @__PURE__ */ a.createElement(
    "input",
    {
      type: "number",
      min: 0,
      max: 200,
      step: 10,
      value: n.level < 0 ? "" : n.level,
      onChange: (E) => b({ level: E.target.value === "" ? -1 : Math.max(0, Math.min(200, Math.trunc(Number(E.target.value)))) })
    }
  )), n.kind === "setUp" && /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement("label", null, e("job_business"), /* @__PURE__ */ a.createElement("select", { value: n.business, onChange: (E) => b({ business: Number(E.target.value) }) }, /* @__PURE__ */ a.createElement("option", { value: -1 }, "—"), Ys.map((E) => /* @__PURE__ */ a.createElement("option", { key: E.id, value: E.id }, E.name, " · ", se(t.lang, E.cost))))), /* @__PURE__ */ a.createElement("div", { className: "pickrow" }, e("job_front"), ": ", n.front >= 0 ? t.place(n.front) : "—", /* @__PURE__ */ a.createElement("button", { className: "mini wide", disabled: c < 0, onClick: () => b({ front: c }) }, e("job_front_pick")))), n.kind === "recruit" && /* @__PURE__ */ a.createElement("label", { className: "check" }, /* @__PURE__ */ a.createElement(
    "input",
    {
      type: "checkbox",
      checked: n.business === Ia,
      onChange: (E) => b({ business: E.target.checked ? Ia : -1 })
    }
  ), " ", e("job_lawyer")), (n.kind === "smashUp" || n.kind === "torch" || n.kind === "bomb") && /* @__PURE__ */ a.createElement("label", { className: "check" }, /* @__PURE__ */ a.createElement(
    "input",
    {
      type: "checkbox",
      checked: n.isPublic,
      onChange: (E) => b({ isPublic: E.target.checked })
    }
  ), " ", e("job_public")), /* @__PURE__ */ a.createElement("label", { className: "check" }, /* @__PURE__ */ a.createElement("input", { type: "checkbox", checked: n.repeat, onChange: (E) => b({ repeat: E.target.checked }) }), " ", e("job_repeat"))), /* @__PURE__ */ a.createElement("p", { className: "hint" }, y), /* @__PURE__ */ a.createElement("div", { className: "pickrow" }, u.target === "person" && /* @__PURE__ */ a.createElement(
    "button",
    {
      className: "mini wide",
      disabled: m < 0 || n.person === m,
      onClick: () => b({ person: m })
    },
    e("job_add_person")
  ), u.target !== "point" && u.target !== "person" && /* @__PURE__ */ a.createElement(
    "button",
    {
      className: "mini wide",
      disabled: c < 0 || n.buildings.includes(c),
      onClick: () => b({ buildings: u.target === "building" ? [c] : [...n.buildings, c] })
    },
    e("job_add")
  ), u.target === "area" && /* @__PURE__ */ a.createElement(
    "button",
    {
      className: "mini wide",
      disabled: l < 0 || n.blocks.includes(l),
      onClick: () => b({ blocks: [...n.blocks, l] })
    },
    e("job_block")
  ), /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => b({ buildings: [], blocks: [], point: null, person: -1 }) }, e("job_clear"))), /* @__PURE__ */ a.createElement("ul", { className: "targets" }, n.buildings.map((E) => /* @__PURE__ */ a.createElement("li", { key: `b${E}` }, t.place(E), " ", /* @__PURE__ */ a.createElement(
    "button",
    {
      className: "mini",
      "aria-label": e("job_remove"),
      onClick: () => b({ buildings: n.buildings.filter((W) => W !== E) })
    },
    "×"
  ))), n.blocks.map((E) => /* @__PURE__ */ a.createElement("li", { key: `k${E}` }, e("o_block", { n: E }), " ", /* @__PURE__ */ a.createElement(
    "button",
    {
      className: "mini",
      "aria-label": e("job_remove"),
      onClick: () => b({ blocks: n.blocks.filter((W) => W !== E) })
    },
    "×"
  ))), n.person >= 0 && /* @__PURE__ */ a.createElement("li", null, e("job_person", { name: t.person(n.person) }), " ", /* @__PURE__ */ a.createElement(
    "button",
    {
      className: "mini",
      "aria-label": e("job_remove"),
      onClick: () => b({ person: -1 })
    },
    "×"
  )), n.point && /* @__PURE__ */ a.createElement("li", null, e("o_point"), " (", Math.round(n.point.x / 256), ", ", Math.round(n.point.y / 256), " m)")), g && /* @__PURE__ */ a.createElement("p", { className: "estimate" }, g.order.targets.length > 0 || g.order.point ? e("job_estimate", { time: Yt(g.order.estimate) }) : "", g.order.cost > 0 ? ` · ${e("job_cost", { cost: se(t.lang, g.order.cost) })}` : "", g.order.targets.length > 1 ? ` · ${e("o_sites", { n: g.order.targets.length })}` : "", !g.hasTime && (g.order.targets.length > 0 || g.order.point) ? ` · ${e("job_no_time")}` : "", g.staffing.kind !== "L_None" ? ` · ${_e(t, g.staffing)}` : ""), i && /* @__PURE__ */ a.createElement("p", { className: i.ok ? "reply ok" : "reply bad", role: "status" }, he(t, i)), i && i.kind === "Y_No_Time_Trim" && i.kept.length > 0 && /* @__PURE__ */ a.createElement("div", { className: "pickrow" }, /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => b({ buildings: i.kept, blocks: [] }) }, e("job_take_kept", { n: i.kept.length }))), /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { className: "main", onClick: _ }, e("job_close")), /* @__PURE__ */ a.createElement("button", { className: "main", onClick: A }, e("job_issue"))));
}
function xs({ t: e, x: t, core: o, gang: s, tick: n, onPerson: r, onChanged: c, onClose: l }) {
  const m = a.useMemo(() => ({
    lawyer: o.hs_get(M.gang, s, Ba.lawyer),
    free: o.hs_get(M.gang, s, Ba.lawyerFree),
    jobs: No(o, s),
    lists: Mo(o, s),
    cases: jt(o).filter((i) => i.gang === s),
    zeal: o.hs_count(ye.fbiZeal),
    cash: o.hs_get(M.gang, s, $.cash)
  }), [o, s, n]), k = (i, p, g = 0) => c(ce(o, i, p, g)), _ = (i) => /* @__PURE__ */ a.createElement("button", { className: "link", key: i, onClick: () => r(i) }, t.person(i)), u = (i, p) => /* @__PURE__ */ a.createElement("li", { key: i, className: "man" }, _(i), " ", /* @__PURE__ */ a.createElement("small", null, "· ", e(`role_${Lo(o, i)}`)), /* @__PURE__ */ a.createElement("span", { className: "acts" }, /* @__PURE__ */ a.createElement("button", { className: "mini wide", disabled: m.lawyer < 0, onClick: () => k(Z.lawyerJob, p, i) }, e(p === 0 ? "law_bribe" : "law_employ"))));
  return /* @__PURE__ */ a.createElement("aside", { className: "drawer law-panel", "aria-label": e("law_title") }, /* @__PURE__ */ a.createElement("header", null, /* @__PURE__ */ a.createElement("h2", null, e("law_title")), /* @__PURE__ */ a.createElement("button", { className: "close", onClick: l, "aria-label": e("pc_close") }, "×")), /* @__PURE__ */ a.createElement("section", null, m.lawyer < 0 ? /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("law_none")) : /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("law_lawyer", { name: t.person(m.lawyer) }), " · ", m.free ? e("law_free") : e("law_busy"), " · ", se(t.lang, m.cash)), /* @__PURE__ */ a.createElement("h3", null, e("law_jobs")), /* @__PURE__ */ a.createElement("ul", { className: "orders" }, m.jobs.length ? m.jobs.map((i) => /* @__PURE__ */ a.createElement("li", { key: i.slot }, e("law_job_line", {
    job: e(`law_job_${i.kind}`),
    targets: i.targets.map((p) => t.person(p)).join(", "),
    working: i.working ? e("law_working") : ""
  }))) : /* @__PURE__ */ a.createElement("li", null, e("law_no_jobs"))), m.jobs.length > 0 && /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { className: "main danger", onClick: () => k(Z.cancelLawyer, 0) }, e("law_cancel"))))), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("law_officials")), /* @__PURE__ */ a.createElement("ul", { className: "men" }, m.lists.bribe.length ? m.lists.bribe.map((i) => u(i, 0)) : /* @__PURE__ */ a.createElement("li", null, e("law_nobody"))), /* @__PURE__ */ a.createElement("h3", null, e("law_police")), /* @__PURE__ */ a.createElement("ul", { className: "men" }, m.lists.employ.length ? m.lists.employ.map((i) => u(i, 1)) : /* @__PURE__ */ a.createElement("li", null, e("law_nobody")))), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("law_cases")), /* @__PURE__ */ a.createElement("ul", { className: "orders" }, m.cases.length ? m.cases.map((i) => /* @__PURE__ */ a.createElement("li", { key: i.slot }, e("law_case", {
    who: t.person(i.defendant),
    crime: oa(i.crime),
    status: e(`cs_${i.status}`),
    weeks: i.status === "awaiting" ? e("law_weeks", { n: i.weeks }) : ""
  }), i.judgeBribed ? e("law_judge_bribed") : "")) : /* @__PURE__ */ a.createElement("li", null, e("law_no_cases")))), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("law_wanted")), /* @__PURE__ */ a.createElement("ul", { className: "men" }, m.lists.wanted.length ? m.lists.wanted.map((i) => {
    const p = mn(o, i);
    return /* @__PURE__ */ a.createElement("li", { key: i }, _(i), " ", e("law_wanted_line", { who: "", n: p.wanted, warrant: p.warrant ? e("law_warrant") : "" }));
  }) : /* @__PURE__ */ a.createElement("li", null, e("law_no_wanted"))), /* @__PURE__ */ a.createElement("p", { className: "sum" }, m.zeal < 0 ? e("law_fbi_none") : e("law_fbi", { n: m.zeal }))));
}
const Lt = {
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
}, Gs = 65;
function Ln(e, t) {
  let o = -1;
  for (let s = 0; s < 4e4; s++) if (e.hs_get(M.building, s, 6) === 0 && ++o === t) return s;
  return -1;
}
function sa(e, t) {
  const o = e.hs_count(O.people);
  for (let s = 0; s < o; s++) if (e.hs_get(M.person, s, 0) === t) return s;
  return -1;
}
function Fn(e, t = () => performance.now()) {
  const o = [], s = [], n = [], r = {}, c = /^week 1: assault (state|reason)$|^week \d: crimes on file$|^week 2: kill reason$|^week 1: beaten this week$|^week 1: assault target health at week end$|^week \d: crimes listed$/, l = (h, v, Y, Q = "exact") => {
    Q !== "info" && c.test(h) && (Q = "info", h += " (v0.7.1 follow range)");
    const ae = String(v), de = String(Y), F = Q === "info" ? !0 : Q === "20%" ? Math.abs(Number(v) - Number(Y)) <= 0.2 * Math.abs(Number(Y)) : ae === de;
    o.push({ label: h, got: ae, want: de, mode: Q, ok: F });
  };
  e.hs_new_game(1932, 1932, 40, 32);
  const m = at(e, 1932), k = Gt(e), _ = ue(e), u = {
    lang: "en-GB",
    me: _,
    place: (h) => st(e, m, k, h),
    building: (h) => Pe(e, h),
    person: (h) => ie(e, h),
    gang: (h) => `The ${lt[e.hs_get(M.gang, h, $.surname)]} Gang`,
    crew: (h) => fe({ nameFirst: e.hs_get(le.crews, h, oe.nameFirst) }),
    type: (h) => we[h] ?? "?"
  }, i = ke(e, _)[0].slot, p = e.hs_get(M.gang, _, $.office), g = e.hs_get(M.building, p, 1), b = sa(e, Lt.setup.citizen), f = sa(e, Lt.setup.rivalHood), w = Ln(e, Lt.setup.smash);
  l("citizen (1.2.91 number 14261) found", b >= 0 ? "yes" : "no", "yes"), l("rival hood (1.2.91 number 17632) found", f >= 0 ? "yes" : "no", "yes"), l("smash-up site (1.2.91 number 1586) found", w >= 0 ? "yes" : "no", "yes"), r.citizen = b, r.rivalHood = f, r.smash = w, r.office = p, r.buyShotgun = he(u, ce(e, Z.buyWeapon, 1, i)), r.buyPistol = he(u, ce(e, Z.buyWeapon, 0, -1)), l("buy a shotgun for the crew", r.buyShotgun, "Bought a Shotgun."), l("buy a pistol for the office", r.buyPistol, "Bought a Pistol."), l("crew shotguns", e.hs_get(le.crews, i, 14), 1);
  const y = (h, v) => {
    const Y = xt(e, v);
    r[h] = Y.ok ? "ok" : he(u, Y), l(`${h}: reply`, he(u, Y), Y.ok ? he(u, Y) : "(refused)", "info");
  };
  y("extort", { ...Le(i, "extort"), blocks: [g] }), y("assault", { ...Le(i, "assault"), person: b }), y("smashUp", { ...Le(i, "smashUp"), buildings: [w] });
  const A = (h) => h < 0 ? "missing" : nt[e.hs_get(M.person, h, J.status)] ?? "?";
  let E = 0;
  const W = [["assault", b]], R = (h) => {
    e.hs_launch_week();
    const v = t();
    e.hs_finish_week(), s.push(Math.round(t() - v));
    const Y = pn(e, E), Q = Y.seq - E;
    E = Y.seq;
    const ae = e.hs_count(O.people);
    let de = 0, F = 0;
    for (let B = 0; B < ae; B++) {
      const C = nt[e.hs_get(M.person, B, J.status)];
      C === "dead" ? de++ : (C === "arrested" || C === "onTrial" || C === "jailed") && F++;
    }
    const I = {};
    for (const [B, C] of W) I[B] = e.hs_get(M.person, C, J.hp);
    W.length = 0;
    const K = ct(e, _), x = {
      week: h,
      draws: e.hs_count(O.drawsWeek),
      cash: e.hs_get(M.gang, _, $.cash),
      orders: K.map((B) => [B.kind, B.state, B.fail.kind === "L_None" ? "" : _e(u, B.fail)]),
      crimes: e.hs_count(ye.crimes),
      dead: de,
      beatenWeek: e.hs_count(ye.beatenWeek),
      arrested: F,
      cases: jt(e).length,
      messages: e.hs_count(Gs),
      effects: Q,
      citizen: A(b),
      hood: A(f),
      targetHealth: I,
      crimeList: da(e, (B) => ie(e, B), (B) => u.place(B))
    };
    n.push(x);
    const G = Lt.weeks[h - 1];
    l(`week ${h}: random draws`, x.draws, G.draws, "20%"), l(`week ${h}: cash (1.2.91 books business income, item 8)`, x.cash, G.cash, "info"), l(`week ${h}: orders`, x.orders.length, G.orders.length), G.orders.forEach((B, C) => {
      const me = x.orders.find((ee) => ee[0] === B[0]);
      l(`week ${h}: ${B[0]} state`, me?.[1] ?? "missing", B[1]), l(`week ${h}: ${B[0]} reason`, me?.[2] ?? "missing", B[2]);
    }), l(`week ${h}: crimes on file`, x.crimes, G.crimes), l(`week ${h}: crimes listed`, x.crimeList.map((B) => `${B.text} (${B.key})`).join("; ") || "-", G.listed.join("; ") || "-"), l(`week ${h}: dead`, x.dead, G.dead), l(`week ${h}: beaten this week`, x.beatenWeek, G.beatenWeek);
    for (const [B, C] of Object.entries(G.hp)) l(`week ${h}: ${B} target health at week end`, x.targetHealth[B] ?? "-", C);
    l(`week ${h}: arrested, on trial or jailed`, x.arrested, G.arrested), l(`week ${h}: court cases`, x.cases, G.cases), l(`week ${h}: messages`, x.messages, G.messages, "info"), l(`week ${h}: citizen`, x.citizen, G.citizen), l(`week ${h}: rival hood`, x.hood, G.hood), l(`week ${h}: effects drawn`, x.effects, "-", "info");
  };
  R(1), y("kill", { ...Le(i, "kill"), person: f }), W.push(["kill", f]), R(2), R(3);
  const U = o.filter((h) => !h.ok).length;
  return { schema: "ada-hood-smoke7/1", rows: o, passed: o.length - U, failed: U, weeks: n, weekMs: s, setup: r };
}
function zs({ t: e, canContinue: t, ready: o, onContinue: s, onNew: n }) {
  const r = (c, l) => /* @__PURE__ */ a.createElement("button", { key: c, className: "menu-item", disabled: !0, title: l }, /* @__PURE__ */ a.createElement("span", null, e(c)), /* @__PURE__ */ a.createElement("small", null, l));
  return /* @__PURE__ */ a.createElement("div", { className: "overlay open start-menu", role: "dialog", "aria-modal": "true", "aria-labelledby": "menu-title" }, /* @__PURE__ */ a.createElement("div", { className: "box" }, /* @__PURE__ */ a.createElement("h2", { id: "menu-title" }, e("title")), /* @__PURE__ */ a.createElement("p", { className: "menu-sub" }, e("subtitle")), /* @__PURE__ */ a.createElement("nav", { className: "menu-list" }, /* @__PURE__ */ a.createElement("button", { className: "menu-item live", disabled: !t, onClick: s, autoFocus: t }, /* @__PURE__ */ a.createElement("span", null, e("m_continue")), !t && /* @__PURE__ */ a.createElement("small", null, e("m_this_session"))), /* @__PURE__ */ a.createElement("button", { className: "menu-item live", disabled: !o, onClick: n, autoFocus: !t }, /* @__PURE__ */ a.createElement("span", null, e("m_new"))), r("m_load", e("m_unassigned")), r("m_tutorials", e("m_out")), r("m_hof", e("later", { n: 8 })), r("m_leaderboard", e("later", { n: 8 })), r("m_how", e("m_unassigned")), r("m_credits", e("m_unassigned")))));
}
function Ds(e, t) {
  let o = -1;
  for (let s = 0; s < 4e4; s++)
    if (e.hs_get(M.building, s, 6) === 0 && ++o === t) return s;
  return -1;
}
const $s = 33, Is = [
  { draws: 254050, cash: 5308, wages: 836 },
  { draws: 229972, cash: 4022, wages: 836 },
  { draws: 228697, cash: 3186, wages: 836 },
  { draws: 231961, cash: 2266, wages: 920 }
];
function An(e, t = () => performance.now()) {
  const o = [], s = [], n = (F, I, K, x = "exact") => {
    const G = String(I), B = String(K), C = x === "info" ? !0 : x === "20%" ? Math.abs(Number(I) - Number(K)) <= 0.2 * Math.abs(Number(K)) : G === B;
    o.push({ label: F, got: G, want: B, mode: x, ok: C });
  };
  e.hs_new_game(1932, 1932, 40, 32);
  const r = at(e, 1932), c = Gt(e), l = ue(e), m = {
    lang: "en-GB",
    me: l,
    place: (F) => st(e, r, c, F),
    building: (F) => Pe(e, F),
    person: (F) => ie(e, F),
    gang: (F) => `The ${lt[e.hs_get(M.gang, F, $.surname)]} Gang`,
    crew: (F) => fe({ nameFirst: e.hs_get(le.crews, F, oe.nameFirst) }),
    type: (F) => we[F] ?? "?"
  }, k = (F) => Ds(e, F), _ = ke(e, l)[0].slot, u = e.hs_get(M.gang, l, $.office);
  n("lieutenant", ie(e, ke(e, l)[0].lieutenant), "Luigi Romano"), n("office (1.2.91 number 4576)", u, k(4576));
  const i = (F, I, K, x) => {
    const G = { ...Le(_, I.kind), ...I }, B = En(e, G);
    K !== null && n(`${F}: estimate (minutes)`, B ? B.order.estimate : -1, K);
    const C = xt(e, G);
    return n(`${F}: reply`, he(m, C), x), { preview: B, reply: C };
  }, p = (F) => {
    let I = null;
    for (let K = 0; K < 512; K++) {
      if (e.hs_get(le.order, K, D.gang) !== l || Be[e.hs_get(le.order, K, D.kind)] !== F) continue;
      const x = kn(e, K);
      (!I || x.id > I.id) && (I = x);
    }
    return I;
  }, g = (F) => ct(e, l).find((I) => I.kind === F), b = (F) => F ? F.results.map((I) => _e(m, I)) : [], f = (F) => {
    const I = t();
    e.hs_finish_week(), s.push(Math.round(t() - I));
    const K = Is[F - 1];
    n(`week ${F}: cash (1.2.91 less business income, item 8)`, e.hs_get(M.gang, l, $.cash), K.cash), n(`week ${F}: wages`, e.hs_get(M.gang, l, $.wages), K.wages), n(`week ${F}: random draws`, e.hs_count(O.drawsWeek), K.draws, "20%");
  }, w = (F, I, K) => {
    const x = g(F);
    n(`${I}: state`, x?.state ?? "missing", "done"), n(`${I}: done at minute (1.2.91 with cars)`, x?.finished ?? -1, K, "info");
  }, y = (F, I, K) => {
    const x = b(g(F));
    K.forEach((G, B) => n(`${I}: result ${B + 1}`, x[B] ?? "(none)", G)), x.length !== K.length && n(`${I}: results`, x.length, K.length);
  };
  i("collect 1407, 1578", { kind: "collect", buildings: [k(1407), k(1578)] }, 312, "Luigi Romano accepted the order.");
  const A = p("collect");
  n("collect: route", A ? A.targets.map((F) => F === k(1578) ? 1578 : F === k(1407) ? 1407 : F).join(" then ") : "", "1578 then 1407");
  const E = i("buy 1411", { kind: "buy", buildings: [k(1411)] }, 359, "Luigi Romano accepted the order.");
  n("buy 1411: price", E.preview?.order.cost ?? -1, 160), i("explore block 413", { kind: "explore", blocks: [413] }, 340, "Luigi Romano accepted the order."), n("explore: sites", p("explore")?.targets.length ?? 0, 5), i("recruit block 413", { kind: "recruit", blocks: [413] }, null, "Nothing there for that order."), i(
    "clear streets block 413",
    { kind: "clearStreets", blocks: [413] },
    null,
    "Clearing the streets needs the mayor or the police chief on your side (bribed)."
  ), i("explore with 3 men", { kind: "explore", blocks: [413], manpower: 3 }, null, "Luigi Romano has only 2 people."), e.hs_launch_week();
  const W = (F) => {
    const I = p(F);
    return I && I.assigned.length ? ie(e, I.assigned[0]) : I?.state ?? "";
  };
  n("week 1 hand-out: collect", W("collect"), "Sal Rinaldi"), n("week 1 hand-out: buy", W("buy"), "Luigi Romano"), n("week 1 hand-out: explore", W("explore"), "queued"), f(1), w("buy", "buy", 498), w("collect", "collect", 552), w("explore", "explore", 1321), y("collect", "collect", [
    "Collected $152 from Apartment Block on Cermak St at Wood Ave.",
    "Collected $152 from Apartment Block on Maxwell St at Paulina Ave."
  ]), y("buy", "buy", ["Bought Empty land on Maxwell St at Paulina Ave for $160."]), y("explore", "explore", [
    "Looked over Perfume Store on Archer St at Paulina Ave: owned by you.",
    "Looked over Residences on Cermak St at Paulina Ave: paying nobody.",
    "Looked over Residences on Cermak St at Paulina Ave: paying nobody.",
    "Looked over Residences on Cermak St at Hermitage Ave: paying nobody.",
    "Looked over Office on Cermak St at Paulina Ave: owned by you."
  ]), i("adjust 1407 to 150 %", { kind: "adjust", buildings: [k(1407)], level: 150 }, 142, "Luigi Romano accepted the order."), i(
    "set up a clothing bank at 1583",
    { kind: "setUp", buildings: [k(1583)], business: wo.indexOf("clothingBank") },
    538,
    "Luigi Romano accepted the order."
  );
  const R = p("setUp");
  n("cancel the set-up", R ? he(m, ce(e, Z.cancel, R.slot)) : "", "Order cancelled."), i("clean up block 413", { kind: "cleanUp", blocks: [413] }, 338, "Luigi Romano accepted the order."), i("donate $200 to 1406", { kind: "donate", buildings: [k(1406)], amount: 200 }, 186, "Luigi Romano accepted the order."), e.hs_launch_week(), f(2), w("adjust", "adjust", 255), w("cleanUp", "clean up", 666), w("donate", "donate", 681), y("adjust", "adjust", ["Protection at Apartment Block on Maxwell St at Paulina Ave set to $228."]), y("cleanUp", "clean up", [
    "Cleaned up round Perfume Store on Archer St at Paulina Ave.",
    "Cleaned up round Residences on Cermak St at Paulina Ave.",
    "Cleaned up round Residences on Cermak St at Paulina Ave.",
    "Cleaned up round Residences on Cermak St at Hermitage Ave.",
    "Cleaned up round Office on Cermak St at Paulina Ave."
  ]), y("donate", "donate", ["Donated $200 to Church on Maxwell St at Laflin Ave."]), n("week 2: purchases", e.hs_get(M.gang, l, $s), 450), i("run 1583", { kind: "run", buildings: [k(1583)] }, 176, "Luigi Romano accepted the order.");
  const U = e.hs_get(M.building, u, Ie.lot), h = (F) => e.hs_get(M.lot, U, F);
  i(
    "go to the office",
    { kind: "goTo", point: { x: h(2) + Math.trunc(h(4) / 2), y: h(3) + Math.trunc(h(5) / 2) } },
    1200,
    "Luigi Romano accepted the order."
  ), e.hs_launch_week(), f(3), w("run", "run", 176), y("run", "run", ["New management installed at Perfume Store on Archer St at Paulina Ave."]);
  const v = g("goTo");
  n("go to: held position (minutes)", v?.results[0]?.b ?? -1, 2376, "20%"), n("go to: line", b(v)[0] ?? "", "Held position for 39h 36m.", "info"), n("week 3: crew", ke(e, l)[0].members.map((F) => ie(e, F)).join(", "), "Gino Costa");
  const Y = [1, 2].map((F) => e.hs_get(M.pool, l, F));
  n("move the first of the pool to the crew", he(m, ce(e, Z.moveToCrew, Y[0], _)), "Vito Ferrante joined Luigi's Crew."), n("move the second of the pool to the crew", he(m, ce(e, Z.moveToCrew, Y[1], _)), "Carmela Romano joined Luigi's Crew."), i("patrol block 413", { kind: "patrol", blocks: [413] }, 600, "Luigi Romano accepted the order."), i("guard 1583", { kind: "guard", buildings: [k(1583)] }, 600, "Luigi Romano accepted the order."), i("recruit block 411", { kind: "recruit", blocks: [411] }, 213, "Luigi Romano accepted the order."), n("recruit: site (1.2.91 number 1570, the gym)", p("recruit")?.targets[0] ?? -1, k(1570)), e.hs_launch_week(), n("week 4 hand-out: patrol", W("patrol"), "Luigi Romano"), n("week 4 hand-out: guard", W("guard"), "Gino Costa"), n("week 4 hand-out: recruit", W("recruit"), "Vito Ferrante"), f(4), w("recruit", "recruit", 294), y("recruit", "recruit", ["1 hood signed on, waiting in the pool."]);
  const Q = g("patrol"), ae = g("guard");
  n("patrol: blocks", Q?.results[0]?.b ?? -1, 1), n("patrol: minutes", Q?.results[0]?.c ?? -1, 2344, "20%"), n("patrol: line", b(Q)[0] ?? "", "Patrolled 1 block for 39h 4m.", "info"), n("guard: minutes", ae?.results[0]?.b ?? -1, 2399, "20%"), n("guard: line", b(ae)[0] ?? "", "Stood guard at Perfume Store on Archer St at Paulina Ave for 39h 59m.", "info"), n("week 4: pool, crew", `${e.hs_get(M.gang, l, $.poolCount)}, ${ke(e, l)[0].members.length}`, "2, 3");
  const de = o.filter((F) => !F.ok).length;
  return { rows: o, passed: o.length - de, failed: de, weekMs: s };
}
const Ws = ["trading", "ceased", "damaged", "destroyed", "empty"], Hs = 10, Us = [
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
], Ze = { kind: "kill", person: 11216, men: 2, ref: "failed: There was not enough time in the week to perform the order." };
function qs(e, t = () => performance.now()) {
  const o = [], s = [], n = [], r = (_, u, i, p = "exact") => {
    const g = String(u), b = String(i);
    o.push({ label: _, got: g, want: b, mode: p, ok: p === "info" ? !0 : g === b });
  }, c = (_, u, i, p) => {
    e.hs_new_game(1932, 1932, 40, 32);
    const g = at(e, 1932), b = Gt(e), f = ue(e), w = {
      lang: "en-GB",
      me: f,
      place: (C) => st(e, g, b, C),
      building: (C) => Pe(e, C),
      person: (C) => ie(e, C),
      gang: (C) => `The ${lt[e.hs_get(M.gang, C, $.surname)]} Gang`,
      crew: (C) => fe({ nameFirst: e.hs_get(le.crews, C, oe.nameFirst) }),
      type: (C) => we[C] ?? "?"
    }, y = ke(e, f)[0].slot;
    for (const C of [..._a(e)[f - 1].pool]) ce(e, Z.moveToCrew, C, y);
    for (let C = 0; C < 3; C++) ce(e, Z.buyWeapon, 1, y);
    _ === "bomb" && ce(e, Z.buyWeapon, 5, y);
    const A = u != null ? sa(e, u) : -1, E = i != null ? Ln(e, i) : -1, W = xt(e, { ...Le(y, _), manpower: p, person: A, buildings: E >= 0 ? [E] : [] });
    e.hs_launch_week();
    const R = t();
    e.hs_tick(2399);
    const U = (C) => C >= 0 ? e.hs_get(M.person, C, 0) : null, h = (C) => C < 0 ? null : _n(e, C), v = (C) => nt[e.hs_get(M.person, C, J.status)] ?? "?", Y = _ === "bribe" ? e.hs_get(M.person, A, J.bribedBy) === f ? "bribed" : "not bribed" : A >= 0 ? v(A) : Ws[e.hs_get(M.premises, E, Hs)] ?? "?", Q = A >= 0 ? e.hs_get(M.person, A, J.hp) : null, ae = ke(e, f)[0], de = [ae.lieutenant, ...ae.members].map((C) => `${U(C)}:${v(C)}:${e.hs_get(M.person, C, J.wanted)}`), F = [];
    for (let C = 1; C <= e.hs_count(ye.crimes); C++) {
      const me = (ee) => e.hs_get(dn, C, ee);
      F.push([
        un[me(be.kind)] ?? "?",
        U(me(be.victim)),
        h(me(be.building)),
        U(me(be.perp)) ?? -1,
        me(be.witnesses),
        me(be.reported) === 1,
        me(be.risk)
      ]);
    }
    const I = jt(e).length, K = e.hs_count(ye.beatenWeek), x = da(e, (C) => ie(e, C), (C) => st(e, g, b, C)).map((C) => `${C.text} (${C.key})`);
    e.hs_finish_week();
    const G = A >= 0 ? e.hs_get(M.person, A, J.hp) : null;
    n.push(Math.round(t() - R));
    const B = ct(e, f)[0];
    return {
      kind: _,
      target: A >= 0 ? `${ie(e, A)} #${u}` : `${Pe(e, E)} (${i})`,
      state: B ? B.state : W.ok ? "missing" : `refused ${W.kind}`,
      fail: B && B.fail.kind !== "L_None" ? _e(w, B.fail) : "",
      results: B ? B.results.map((C) => _e(w, C)) : [],
      fin: B ? B.finished : -1,
      outcome: Y,
      hp: Q,
      crimes: F,
      crew: de,
      cases: I,
      draws: e.hs_count(O.drawsWeek),
      cash: e.hs_get(M.gang, f, $.cash),
      beatenWeek: K,
      hpEnd: G,
      crimeList: x
    };
  };
  for (const _ of Us) {
    const u = c(_.kind, _.person, _.site, _.men);
    s.push(u);
    const i = `${_.kind} (${u.target}, ${_.men} men)`;
    r(`${i}: state`, u.state, _.state), r(`${i}: reason`, u.fail, _.fail), r(`${i}: results`, u.results.join(" | "), _.results.join(" | ")), r(`${i}: finished at minute`, u.fin, _.fin), r(`${i}: target`, u.outcome, _.outcome), _.hp != null && r(`${i}: target health at minute 2,399`, u.hp ?? "-", _.hp), _.hpEnd != null && r(`${i}: target health at week end`, u.hpEnd ?? "-", _.hpEnd), r(`${i}: beaten this week`, u.beatenWeek, _.beatenWeek), r(
      `${i}: crimes listed`,
      u.crimeList.join("; ") || "-",
      _.crimes.map((p) => `${p[0]}${p[1] != null ? ` #${p[1]}` : p[2] != null ? ` site ${p[2]}` : ""}`).join("; ") || "-",
      "info"
    ), r(`${i}: crimes on file`, u.crimes.length, _.crimes.length), _.crimes.forEach((p, g) => {
      const b = u.crimes[g];
      r(`${i}: crime ${g + 1} (kind, victim, site, culprit)`, b ? b.slice(0, 4).join(", ") : "missing", p.slice(0, 4).join(", ")), r(`${i}: crime ${g + 1} witnesses`, b ? b[4] : "missing", p[4]), r(`${i}: crime ${g + 1} reported to the police`, b ? String(b[5]) : "missing", String(p[5])), r(`${i}: crime ${g + 1} arrest risk (per mille)`, b ? b[6] : "missing", p[6]);
    }), r(`${i}: crew status and wanted`, [...u.crew].sort().join(" "), [..._.crew].sort().join(" ")), r(`${i}: court cases`, u.cases, _.cases), r(`${i}: random draws`, u.draws, _.draws), r(`${i}: cash (1.2.91 books business income, item 8)`, u.cash, _.cash, "info");
  }
  const l = c(Ze.kind, Ze.person, void 0, Ze.men);
  s.push(l);
  const m = `kill (${l.target}, walking his beat, ${Ze.men} men; v0.7.1 follow range)`;
  r(`${m}: target`, l.outcome, "dead"), r(`${m}: state`, l.state, "done"), r(`${m}: crimes on file`, l.crimes.length > 0 ? "yes" : "no", "yes"), r(`${m}: target health at week end`, l.hpEnd ?? "-", 0), r(`${m}: crimes listed`, l.crimeList.join("; ") || "-", "-", "info"), r(`${m}: 1.2.91 for the same order`, Ze.ref, "-", "info");
  const k = o.filter((_) => !_.ok).length;
  return { schema: "ada-hood-results/1", rows: o, passed: o.length - k, failed: k, cases: s, weekMs: n };
}
function Vs(e, t = () => performance.now()) {
  const o = Fn(e, t), s = An(e, t), n = qs(e, t);
  return {
    schema: "ada-hood-autocheck/1",
    passed: o.passed + s.passed + n.passed,
    failed: o.failed + s.failed + n.failed,
    smoke: o,
    orderCheck: s,
    results: n
  };
}
const Qe = window.HS.stamp, Ft = matchMedia("(prefers-reduced-motion: reduce)"), Ks = 10 / 3, Js = 12;
function Xe(e) {
  return Object.keys(Te).find((t) => Te[t][0] === e.w && Te[t][1] === e.h) ?? "standard";
}
function Zs() {
  const [e, t] = z(() => {
    const d = Vt("ahs.lang", "en-GB");
    return Fa.includes(d) ? d : "en-GB";
  }), [o, s] = z(() => Vt("ahs.sound", "on") !== "off"), [n, r] = z(null), [c, l] = z(null), [m, k] = z(null), [_, u] = z(null), [i, p] = z(null), [g, b] = z(null), [f, w] = z(-1), [y, A] = z("street"), [E, W] = z(0), [R, U] = z(!1), [h, v] = z(!1), [Y, Q] = z(!1), [ae, de] = z(""), [F, I] = z(null), [K, x] = z(null), [G, B] = z([]), [C, me] = z(null), [ee, dt] = z(-1), [ut, zt] = z(!1), [Re, Tn] = z(() => {
    const d = Number(Vt("ahs.speed", "1"));
    return [1, 2, 4, 8, 0].includes(d) ? d : 1;
  }), [He, Dt] = z(!1), [Bn, ha] = z(null), [ga, Pn] = z(0), _t = Me(0), Ue = Me(null), [mt, $t] = z(!0), [Rn, On] = z(!1), [pt, It] = z(!1), [Oe, Yn] = z(null), [pe, Ye] = z(null), [ht, gt] = z(""), [jn, xn] = z(null), [bt, ba] = z(!1), [je, ft] = z([]), [Gn, fa] = z([]), Wt = Me(0), [zn, wa] = z(""), wt = Me(-1), T = Ge((d, S) => ea(e, d, S), [e]), Fe = Ge((d) => {
    I(Xo(d)), x(es(d));
    const S = _a(d);
    ts(d, d.hs_count(O.lots) * 2, S), B(S), me(as(d));
    const j = pn(d, Wt.current);
    Wt.current = j.seq, j.effects.length && fa(j.effects);
    const L = ue(d);
    Yn(L > 0 ? Rs(d, L, S[L - 1]?.pool ?? [], cs(d)) : null);
    const V = Ha(d);
    V !== wt.current && (wt.current >= 0 && p((q) => q && at(d, q.seed)), wt.current = V), Pn((q) => q + 1);
  }, []), xe = Ge((d, S, j) => {
    const [L, V] = Te[j], q = performance.now();
    d.hs_new_game(S, S, L, V), Wt.current = 0, fa([]), ft([]);
    const Ee = at(d, S);
    p(Ee), w(-1), dt(-1), b(d.hs_state_hash()), wt.current = Ha(d), Ye(null), gt(""), On(!0), Fe(d), ve("new_game", {
      seed: S,
      size: j,
      ms: Math.round(performance.now() - q),
      city_hash: Ee.cityHash,
      structure_hash: Ee.structureHash,
      lots: Ee.counts.lots,
      status: Ee.status
    });
  }, [Fe]);
  te(() => {
    if (!n || !C?.running || He || mt) return;
    let d = 0, S = performance.now();
    const j = (L) => {
      let V = 0;
      if (Re === 0) {
        const q = L + Js;
        for (; performance.now() < q; ) {
          const Ee = n.hs_tick(4);
          if (V += Ee, Ee < 4) break;
        }
      } else {
        _t.current += (L - S) / 1e3 * Ks * Re;
        const q = Math.floor(_t.current);
        _t.current -= q, q > 0 && (V = n.hs_tick(Math.min(q, 60)));
      }
      if (S = L, V > 0 && (Fe(n), n.hs_count(O.phase) === 0)) {
        b(n.hs_state_hash()), ve("week_settled", {
          week: n.hs_count(O.week) - 1,
          draws: n.hs_count(O.drawsWeek),
          ...Ua(n, ue(n), (q) => _e(Ue.current, q), (q) => Ue.current.place(q)),
          state_hash: n.hs_state_hash() >>> 0
        }), Se(o, 523.25);
        return;
      }
      d = requestAnimationFrame(j);
    };
    return d = requestAnimationFrame(j), () => cancelAnimationFrame(d);
  }, [n, C?.running, He, mt, Re, Fe, o]);
  const Dn = () => {
    n && (n.hs_launch_week(), _t.current = 0, Dt(!1), H("launch_week", n.hs_count(O.week)), Fe(n));
  }, $n = () => {
    if (!n) return;
    const d = performance.now(), S = n.hs_count(O.week);
    n.hs_finish_week();
    const j = Math.round(performance.now() - d);
    Fe(n), b(n.hs_state_hash()), H("finish_week", S), ve("week_settled", {
      week: S,
      ms: j,
      draws: n.hs_count(O.drawsWeek),
      ...Ua(n, ue(n), (L) => _e(Ue.current, L), (L) => Ue.current.place(L)),
      state_hash: n.hs_state_hash() >>> 0
    }), Se(o, 523.25);
  }, ka = Ge((d) => {
    dt(d), w(-1), d >= 0 && (H("select_person", d), Se(o, 587.33));
  }, [o]), Ht = (d) => {
    if (!n) return;
    ka(d);
    const S = $a(n, d);
    S && (A("street"), ha({ x: S.x, y: S.y, n: Date.now() }));
  }, In = ze(() => [0, ...G.map((d) => d.colour)], [G]), qe = ze(
    () => n && ee >= 0 ? $a(n, ee) : null,
    // tickNo: the card follows him as he walks.
    [n, ee, ga]
  );
  te(() => {
    eo(window.HS.wasm, (d) => {
      et("last_chance", ea("en-GB", `err${d.code}`), { ...d }), k(d);
    }).then((d) => {
      d.hs_new_game($e.seed, $e.auto, $e.w, $e.h);
      const S = {
        streams: [1, 2, 3].map((j) => Array.from({ length: 20 }, (L, V) => d.hs_rng_value(j, V + 1) >>> 0)),
        checks: Array.from({ length: 9 }, (j, L) => d.hs_check_value(L + 1)),
        gw: d.hs_grid_w(),
        gh: d.hs_grid_h(),
        pattern: Array.from({ length: 225 }, (j, L) => d.hs_cell_kind(L % 15, Math.floor(L / 15))),
        worldHash: d.hs_state_hash()
      };
      u(S), ve("core_loaded", { build_id: d.hs_build_id(), ...na(S) }), r(d);
    }).catch((d) => {
      d instanceof Xt || (l(String(d)), et("wasm_load", String(d)));
    });
  }, [xe]), te(() => {
    document.documentElement.lang = e, document.title = T("title");
  }, [e, T]), te(() => {
    const d = (j) => {
      j.key === "F9" ? (j.preventDefault(), H("report_opened", "f9"), Q(!0)) : j.key === "Escape" && (Q(!1), v(!1));
    };
    window.addEventListener("keydown", d);
    const S = () => ve("reduced_motion", Ft.matches);
    return Ft.addEventListener?.("change", S), () => {
      window.removeEventListener("keydown", d), Ft.removeEventListener?.("change", S);
    };
  }, []);
  const ya = Ge((d) => {
    w(d), dt(-1), d >= 0 && (H("select_lot", d), Se(o, 659.25)), d >= 0 && n && i && Ye((S) => {
      if (!S) return S;
      const j = i.lots[d];
      if (!j || ot[S.kind].target === "person") return S;
      if (S.kind === "goTo") return { ...S, point: { x: Math.round((j.x + j.w / 2) * 256), y: Math.round((j.y + j.h / 2) * 256) } };
      const L = Wa(n, i, d);
      return L < 0 ? S : ["buy", "setUp", "run", "donate", "guard"].includes(S.kind) ? { ...S, buildings: [L] } : S.buildings.includes(L) ? { ...S, buildings: S.buildings.filter((V) => V !== L) } : { ...S, buildings: [...S.buildings, L] };
    });
  }, [o, n, i]), Ea = ze(() => n && i ? Gt(n) : { cols: [], rows: [] }, [n, i]), Ve = ze(() => ({
    lang: e,
    me: n ? ue(n) : 0,
    place: (d) => n && i ? st(n, i, Ea, d) : String(d),
    building: (d) => n ? Pe(n, d) : String(d),
    person: (d) => n && d >= 0 ? ie(n, d) : "—",
    gang: (d) => T("g_name", { name: G[d - 1]?.name ?? String(d) }),
    crew: (d) => n ? fe({ nameFirst: n.hs_get(le.crews, d, oe.nameFirst) }) : String(d),
    type: (d) => we[d] ?? "?"
  }), [e, n, i, Ea, G, T]);
  Ue.current = Ve;
  const kt = Ge((d) => {
    if (!n || !i) return null;
    const S = i.lots[n.hs_get(3, d, 0)];
    return S ? { x: S.x + S.w / 2, y: S.y + S.h / 2 } : null;
  }, [n, i]), va = ze(() => {
    const d = [];
    if (!i) return d;
    const S = G.find((L) => L.player), j = S ? Ae[S.colour % 4] : "#f1d58f";
    for (const L of Oe?.orders ?? [])
      if (!["done", "failed", "cancelled"].includes(L.state)) {
        for (const V of L.targets) {
          const q = kt(V);
          q && d.push({ ...q, colour: j });
        }
        L.point && d.push({ x: L.point.x / 256, y: L.point.y / 256, colour: j });
      }
    if (pe) {
      for (const L of pe.buildings) {
        const V = kt(L);
        V && d.push({ ...V, colour: "#f1d58f" });
      }
      for (const L of pe.blocks)
        for (const V of i.lots) V.block === L && d.push({ x: V.x + V.w / 2, y: V.y + V.h / 2, colour: "#f1d58f" });
      pe.point && d.push({ x: pe.point.x / 256, y: pe.point.y / 256, colour: "#f1d58f" });
    }
    return d;
  }, [i, G, Oe, pe, kt]), Wn = (d) => {
    const S = d.targets.length ? kt(d.targets[0]) : d.point ? { x: d.point.x / 256, y: d.point.y / 256 } : null;
    S && (A("street"), ha({ ...S, n: Date.now() }));
  }, yt = (d) => {
    const S = he(Ve, d);
    gt(S), H("command", { reply: d.kind, a: d.a, b: d.b }), n && Fe(n);
  }, Et = (d, S) => {
    if (!n || !i) return;
    ce(n, Z.streetMan, -1, 0);
    for (const L of je) ce(n, Z.streetMan, L, 0);
    if (d === 4) {
      const L = i.lots[f];
      if (!L) return;
      ce(n, Z.streetPoint, Math.round((L.x + L.w / 2) * 256), Math.round((L.y + L.h / 2) * 256));
    }
    const j = ce(n, Z.streetOrder, d, S);
    yt(j), j.ok && ft([]);
  }, Hn = () => {
    if (!n || !i) return;
    const d = i.seed, S = Xe(i);
    H("smoke_test");
    const j = performance.now(), L = Fn(n), V = new Blob([JSON.stringify({ stamp: Qe, ...L }, null, 1)], { type: "application/json" }), q = document.createElement("a");
    q.href = URL.createObjectURL(V), q.download = "ada-hood-smoke7.json", q.click(), setTimeout(() => URL.revokeObjectURL(q.href), 1e3), wa(T("d_smoke_done", { ms: Math.round(performance.now() - j) })), ve("smoke_test", { passed: L.passed, failed: L.failed, week_ms: L.weekMs }), xe(n, d, S);
  }, Un = () => {
    if (!n || !i) return;
    const d = i.seed, S = Xe(i);
    H("auto_check");
    const j = performance.now(), L = Vs(n), V = new Blob([JSON.stringify({ stamp: Qe, ...L }, null, 1)], { type: "application/json" }), q = document.createElement("a");
    q.href = URL.createObjectURL(V), q.download = "ada-hood-autocheck.json", q.click(), setTimeout(() => URL.revokeObjectURL(q.href), 1e3), wa(T("d_auto_done", { passed: L.passed, failed: L.failed, ms: Math.round(performance.now() - j) })), ve("auto_check", { passed: L.passed, failed: L.failed }), xe(n, d, S);
  }, qn = () => {
    if (!n || !i) return;
    const d = i.seed, S = Xe(i);
    H("order_check");
    const j = An(n);
    xn(j), ve("order_check", { passed: j.passed, failed: j.failed, week_ms: j.weekMs }), xe(n, d, S);
  }, Vn = () => {
    $t(!0), H("menu");
  };
  te(() => {
    if (!ht) return;
    const d = setTimeout(() => gt(""), 6e3);
    return () => clearTimeout(d);
  }, [ht]);
  const Sa = ze(() => ({
    stamp: Qe,
    lang: e,
    sound: o,
    reducedMotion: Ft.matches,
    seeds: i ? { city: i.seed, auto: i.seed } : null,
    stateHash: g === null ? null : "0x" + (g >>> 0).toString(16).padStart(8, "0"),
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
        matches_reference: bn(i) !== null
      } : null,
      selected_lot: f,
      selected_person: ee,
      view: y,
      step2: _ ? na(_) : null,
      week: C,
      speed: Re,
      gangs: G.map((d) => ({ id: d.id, name: d.name, cash: d.cash, wages: d.wages, wages_owed: d.wagesOwed, wage_rule: pa(d.wagesOwed, d.wages), crew: d.crew.length, pool: d.pool.length })),
      people: n ? {
        count: n.hs_count(O.people),
        hashes: [1, 2, 3, 4].map((d) => n.hs_population_hash(d) >>> 0),
        rng_after_setup: (n.hs_count(O.setupLow) | n.hs_count(O.setupHigh) << 16) >>> 0,
        rng_after_minute_1: (n.hs_count(O.m1Low) | n.hs_count(O.m1High) << 16) >>> 0
      } : null
    }
  }), [e, o, i, g, n, c, f, ee, y, _, C, Re, G]), Kn = () => {
    H("crash_test");
    try {
      n?.hs_crash_test(4);
    } catch (d) {
      d instanceof Xt || et("wasm", String(d));
    }
  }, Jn = i ? T(Xe(i)) : "";
  return /* @__PURE__ */ a.createElement("div", { className: "game-shell" }, i && /* @__PURE__ */ a.createElement(
    ks,
    {
      city: i,
      selected: f,
      onSelect: ya,
      turnSignal: E,
      visible: y === "street",
      label: T("street"),
      people: F,
      gangColours: In,
      person: ee,
      onPerson: ka,
      focus: Bn,
      markers: va,
      vehicles: K,
      effects: Gn
    }
  ), i && y === "plan" && /* @__PURE__ */ a.createElement(qo, { city: i, selected: f, onSelect: ya, label: T("plan"), markers: va }), /* @__PURE__ */ a.createElement("header", { className: "map-buttons" }, /* @__PURE__ */ a.createElement("div", { className: "title" }, /* @__PURE__ */ a.createElement("strong", null, T("title")), /* @__PURE__ */ a.createElement("span", null, T("subtitle"))), /* @__PURE__ */ a.createElement("div", { className: "buttons" }, /* @__PURE__ */ a.createElement("button", { className: "hud-btn", "aria-pressed": y === "plan", onClick: () => {
    const d = y === "plan" ? "street" : "plan";
    A(d), H("view", d);
  } }, T(y === "plan" ? "street" : "plan")), /* @__PURE__ */ a.createElement("button", { className: "hud-btn", disabled: y !== "street", onClick: () => {
    W((d) => d + 1), H("turn_view");
  } }, T("turn_view")), /* @__PURE__ */ a.createElement("button", { className: "hud-btn", onClick: Vn }, T("m_menu")), /* @__PURE__ */ a.createElement("button", { className: "hud-btn", disabled: !n || !i, onClick: () => {
    U(!0), H("new_game_opened");
  } }, T("new_game")), /* @__PURE__ */ a.createElement("button", { className: "hud-btn", onClick: () => {
    const d = !o;
    s(d), Kt("ahs.sound", d ? "on" : "off"), H("sound", d ? "on" : "off"), Se(d);
  } }, T(o ? "sound_on" : "sound_off")), /* @__PURE__ */ a.createElement("button", { className: "hud-btn", "aria-pressed": h, onClick: () => {
    v(!h), H("debug", !h);
  } }, T("debug")), /* @__PURE__ */ a.createElement("button", { className: "hud-btn", onClick: () => {
    Q(!0), H("report_opened", "button");
  } }, T("feedback")), /* @__PURE__ */ a.createElement("span", { className: "flags", "aria-label": "Language" }, Fa.map((d) => /* @__PURE__ */ a.createElement("button", { key: d, "aria-pressed": d === e, title: d, onClick: () => {
    t(d), Kt("ahs.lang", d), H("language", d);
  } }, /* @__PURE__ */ a.createElement(ys, { lang: d }))))), i && /* @__PURE__ */ a.createElement("div", { className: "city-line" }, T("city_line", { seed: i.seed, size: Jn, w: i.w, h: i.h, lots: i.counts.lots.toLocaleString(e) }))), /* @__PURE__ */ a.createElement(
    ms,
    {
      t: T,
      gangsOpen: ut,
      onGangs: () => {
        zt(!ut), It(!1), H("gangs", !ut);
      },
      ordersOpen: pt,
      onOrders: () => {
        It(!pt), zt(!1), H("orders", !pt);
      },
      lawOpen: bt,
      onLaw: () => {
        ba(!bt), H("law", !bt);
      }
    }
  ), i && !qe && !pe && /* @__PURE__ */ a.createElement(us, { city: i, lot: f, t: T, gangs: G, onClose: () => w(-1) }), pe && n && i && Oe && /* @__PURE__ */ a.createElement(
    js,
    {
      t: T,
      x: Ve,
      core: n,
      crews: Oe.crews,
      draft: pe,
      setDraft: Ye,
      selectedBuilding: f >= 0 ? Wa(n, i, f) : -1,
      selectedBlock: i.lots[f]?.block ?? -1,
      selectedPerson: ee,
      onIssued: (d) => {
        n && pe && H("order_given", ds(n, pe, d, ue(n))), yt(d), Ye(null);
      },
      onClose: () => Ye(null)
    }
  ), ht && /* @__PURE__ */ a.createElement("p", { className: "toast", role: "status", onClick: () => gt("") }, ht), qe && n && (() => {
    const d = mn(n, ee), S = qe.gang === ue(n), j = je.includes(ee);
    return /* @__PURE__ */ a.createElement(bs, { person: qe, gangs: G, t: T, onClose: () => dt(-1), extra: d }, C?.running && /* @__PURE__ */ a.createElement("div", { className: "row so" }, S && d.status === "active" && /* @__PURE__ */ a.createElement(
      "button",
      {
        className: "mini wide",
        onClick: () => ft((L) => j ? L.filter((V) => V !== ee) : [...L, ee])
      },
      T(j ? "so_drop" : "so_add")
    ), je.length > 0 && /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement("span", { className: "sum" }, T("so_picked", { n: je.length })), !j && d.status !== "dead" && /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => Et(1, ee) }, T("so_kill_btn")), /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => Et(2, ee) }, T("so_assault_btn")), /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => Et(3, ee) }, T("so_tail_btn"))), /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => ft([]) }, T("so_clear")))));
  })(), !qe && C?.running && je.length > 0 && f >= 0 && /* @__PURE__ */ a.createElement("p", { className: "toast street-go" }, /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => Et(4, -1) }, T("so_go_btn")), " ", T("so_picked", { n: je.length })), bt && n && ue(n) > 0 && /* @__PURE__ */ a.createElement(
    xs,
    {
      t: T,
      x: Ve,
      core: n,
      gang: ue(n),
      tick: ga,
      onPerson: Ht,
      onChanged: yt,
      onClose: () => ba(!1)
    }
  ), /* @__PURE__ */ a.createElement(
    hs,
    {
      t: T,
      clock: C,
      speed: Re,
      paused: He,
      onSpeed: (d) => {
        Tn(d), Kt("ahs.speed", String(d)), H("speed", d);
      },
      onPause: () => {
        Dt(!He), H("pause", !He);
      },
      onLaunch: Dn,
      onFinish: $n
    }
  ), pt && n && Oe && /* @__PURE__ */ a.createElement(
    Os,
    {
      t: T,
      x: Ve,
      core: n,
      view: Oe,
      running: !!C?.running,
      onPerson: Ht,
      onNewOrder: (d) => {
        Ye(Le(d, "collect")), H("job_card", d);
      },
      onChanged: yt,
      onClose: () => It(!1),
      onShow: Wn
    }
  ), ut && n && /* @__PURE__ */ a.createElement(
    fs,
    {
      gangs: G,
      t: T,
      names: (d) => ie(n, d),
      onPerson: Ht,
      onClose: () => zt(!1)
    }
  ), /* @__PURE__ */ a.createElement("p", { className: "view-help" }, T(y === "plan" ? "plan_key" : "view_help")), !i && !mt && /* @__PURE__ */ a.createElement("div", { className: "loading" }, c ? T("core_missing", { error: c }) : T("loading")), h && /* @__PURE__ */ a.createElement(
    Jo,
    {
      t: T,
      stamp: Qe,
      buildId: n?.hs_build_id() ?? null,
      stateHash: g,
      step2: _,
      city: i,
      core: n,
      onClose: () => v(!1),
      onSound: () => {
        H("test_sound"), Se(o);
      },
      onCrash: Kn,
      orderCheck: jn,
      onOrderCheck: qn,
      onSmoke: Hn,
      onAuto: Un,
      smokeNote: zn
    }
  ), mt && /* @__PURE__ */ a.createElement(
    zs,
    {
      t: T,
      canContinue: Rn && !!i,
      ready: !!n,
      onContinue: () => {
        $t(!1), H("continue");
      },
      onNew: () => {
        n && ($t(!1), Dt(!1), H("new_game", { seed: 1932, size: "standard", from: "menu" }), xe(n, 1932, "standard"), Se(o, 392));
      }
    }
  ), R && n && i && /* @__PURE__ */ a.createElement(
    ws,
    {
      lang: e,
      seed: i.seed,
      size: Xe(i),
      onCancel: () => U(!1),
      onStart: (d, S) => {
        U(!1), H("new_game", { seed: d, size: S }), xe(n, d, S), Se(o, 392);
      }
    }
  ), Y && /* @__PURE__ */ a.createElement("div", { className: "overlay open", role: "dialog", "aria-modal": "true", "aria-labelledby": "fb-title" }, /* @__PURE__ */ a.createElement("div", { className: "box" }, /* @__PURE__ */ a.createElement("h2", { id: "fb-title" }, T("report_title")), /* @__PURE__ */ a.createElement("label", null, T("expected"), /* @__PURE__ */ a.createElement("textarea", { autoFocus: !0, value: ae, onChange: (d) => de(d.target.value) })), /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { className: "main", onClick: () => {
    H("report_cancelled"), Q(!1);
  } }, T("cancel")), /* @__PURE__ */ a.createElement(
    "button",
    {
      className: "main",
      disabled: ae.trim() === "",
      onClick: () => {
        Aa("manual", ae.trim(), Sa), de(""), Q(!1);
      }
    },
    T("download")
  )))), m && /* @__PURE__ */ a.createElement("div", { className: "overlay open", role: "alertdialog", "aria-modal": "true", "aria-labelledby": "crash-title" }, /* @__PURE__ */ a.createElement("div", { className: "box" }, /* @__PURE__ */ a.createElement("h2", { id: "crash-title" }, T("crash_title")), /* @__PURE__ */ a.createElement("p", null, T("crash_text", { code: m.code, name: T(`err${m.code}`) })), /* @__PURE__ */ a.createElement("p", { className: "where" }, m.file, ":", m.line), /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { className: "main", onClick: () => Aa("crash", null, Sa) }, T("download")), /* @__PURE__ */ a.createElement("button", { className: "main", onClick: () => location.reload() }, T("reload"))))), /* @__PURE__ */ a.createElement("div", { className: "stamp" }, Qe));
}
Qn(document.getElementById("root")).render(/* @__PURE__ */ a.createElement(Zs, null));
