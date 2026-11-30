import * as M from "./vendor/three.module.min.js?v=v0.7.1%20b20261130-1336%203e11620";
const a = window.React, { createElement: Js, Fragment: Zs, useCallback: je, useEffect: ee, useMemo: xe, useReducer: Qs, useRef: Se, useState: z } = a, Un = window.ReactDOM, { createRoot: Vn } = Un, O = {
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
}, F = { block: 1, lot: 2, building: 3, person: 5, gang: 6, crew: 7, pool: 8, premises: 9 }, te = {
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
}, Kn = { protectGang: 3 }, De = { lot: 0, type: 2 }, qt = { cars: 4, fleet: 5, trams: 6 }, Ut = 480, Tt = 2400, Sa = { name: 12, plan: 19 }, Ca = 12, Na = 10;
class Xt extends Error {
}
async function Jn(e, t) {
  let o = null;
  const s = () => {
    if (!o) return "";
    let l = "";
    const c = o.hs_error_file_length();
    for (let m = 1; m <= c; m++) l += String.fromCharCode(o.hs_error_file_char(m));
    return l;
  }, n = Uint8Array.from(atob(e), (l) => l.charCodeAt(0)), { instance: r } = await WebAssembly.instantiate(n, {
    env: {
      hs_host_error(l, c) {
        const m = { code: l, file: s(), line: c };
        throw t(m), new Xt(`Ada core stopped: ${m.file}:${c}`);
      }
    }
  });
  return o = r.exports, o;
}
const Z = (e) => e >>> 0, Ma = (e) => "0x" + Z(e).toString(16).padStart(8, "0"), oe = 54, kt = 14, yt = 3, Ge = 256, Qa = ["downtown", "commercial", "industrial", "residential", "civic"], Zn = ["urban", "park", "civic", "plaza", "avenue", "water"], Xa = ["empty", "residential", "tenement", "commercial", "industrial", "municipal", "charity", "illegal"], Qn = ["north", "east", "south", "west"], Xn = 192;
function Xe(e, t) {
  const o = (_) => new Int32Array(e.memory.buffer, e.hs_draw_ptr(_), e.hs_draw_len(_)), s = o(1), n = o(2), r = [];
  for (let _ = 0; _ * Ca < s.length; _++) {
    const u = _ * Ca;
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
      name: e.hs_get(F.block, _, Sa.name),
      plan: e.hs_get(F.block, _, Sa.plan)
    });
  }
  const l = [];
  for (let _ = 0; _ * Na < n.length; _++) {
    const u = _ * Na;
    l.push({
      id: _,
      block: n[u],
      index: n[u + 1],
      x: n[u + 2] / Ge,
      y: n[u + 3] / Ge,
      w: n[u + 4] / Ge,
      h: n[u + 5] / Ge,
      face: n[u + 6],
      type: n[u + 7],
      cls: n[u + 8],
      storeys: n[u + 9]
    });
  }
  const c = [];
  for (let _ = 1; _ <= 4; _++) {
    const u = e.hs_get(F.gang, _, $.office), i = u >= 0 ? l[e.hs_get(F.building, u, De.lot)] : void 0;
    if (!i) continue;
    const p = i.x + i.w / 2, h = i.y + i.h / 2;
    c.push({
      gang: _,
      colour: e.hs_get(F.gang, _, $.colour),
      block: i.block,
      lot: i.id,
      fx: Math.floor(p / (oe / 5)),
      fy: Math.floor(h / (oe / 5))
    });
  }
  const m = e.hs_count(O.blocksX), w = e.hs_count(O.blocksY);
  return {
    seed: t,
    w: m,
    h: w,
    standard: m === 40 && w === 32,
    blocks: r,
    lots: l,
    hq: c,
    cityHash: Z(e.hs_city_hash()),
    structureHash: Z(e.hs_structure_hash()),
    rngAfter: Z(e.hs_count(O.rngLow) | e.hs_count(O.rngHigh) << 16),
    retries: e.hs_count(O.retries),
    status: e.hs_count(O.status),
    counts: {
      blocks: e.hs_count(O.blocks),
      merged: e.hs_count(O.merged),
      lots: e.hs_count(O.lots),
      // As generated, before the gangs turned fronts and offices (item 4).
      buildings: e.hs_count(O.buildings),
      typesUsed: e.hs_count(O.builtTypes),
      classes: Xa.map((_, u) => e.hs_count(O.builtClassBase + u)),
      districts: Qa.map((_, u) => e.hs_count(O.districtBase + u)),
      uses: Zn.map((_, u) => e.hs_count(O.useBase + u))
    }
  };
}
function en(e) {
  return {
    x: e.gx * oe + kt / 2 + yt,
    y: e.gy * oe + kt / 2 + yt,
    w: e.spanX * oe - kt - 2 * yt,
    h: e.spanY * oe - kt - 2 * yt
  };
}
function eo(e, t, o) {
  const s = Math.floor(t / oe), n = Math.floor(o / oe);
  if (s < 0 || n < 0 || s >= e.w || n >= e.h) return -1;
  let r = e.blocks[n * e.w + s];
  r.merged >= 0 && (r = e.blocks[r.merged]);
  for (const l of e.lots)
    if (l.block === r.id && t >= l.x && t <= l.x + l.w && o >= l.y && o <= l.y + l.h) return l.id;
  return -1;
}
const La = ["en-GB", "de", "es", "fr"], tn = {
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
}, an = {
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
}, to = {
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
}, ao = {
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
}, no = {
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
}, oo = { "en-GB": { ...tn, ...an }, de: to, es: ao, fr: no }, so = { ...tn, ...an };
function ea(e, t, o = {}) {
  return (oo[e][t] ?? so[t] ?? t).replace(/\{(\w+)\}/g, (s, n) => String(o[n] ?? ""));
}
const ro = performance.now(), ra = 500, la = () => Math.round(performance.now() - ro), Mt = [], Lt = [], Ft = [];
let nn = 0, on = 0;
function W(e, t) {
  Mt.length >= ra && (Mt.shift(), nn++), Mt.push({ t_ms: la(), action: e, ...t === void 0 ? {} : { detail: t } });
}
function ke(e, t) {
  Lt.length >= ra && (Lt.shift(), on++), Lt.push({ t_ms: la(), event: e, ...t === void 0 ? {} : { detail: t } });
}
function Ze(e, t, o = {}) {
  Ft.length >= ra && Ft.shift(), Ft.push({ t_ms: la(), kind: e, message: t, ...o });
}
window.addEventListener("error", (e) => Ze("javascript", String(e.message), { file: e.filename, line: e.lineno }));
window.addEventListener("unhandledrejection", (e) => Ze("javascript", String(e.reason)));
function Fa(e, t, o) {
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
    action_log: Mt,
    actions_dropped: nn,
    events: Lt,
    events_dropped: on,
    errors: Ft,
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
  n.href = URL.createObjectURL(new Blob([JSON.stringify(s, null, 2)], { type: "application/json" })), n.download = `hood-report-${o.stamp.split(" ")[1] ?? "dev"}-${Date.now()}.json`, document.body.appendChild(n), n.click(), n.remove(), setTimeout(() => URL.revokeObjectURL(n.href), 1e3), W("report_downloaded", e);
}
let qe = null;
function ye(e, t = 523.25) {
  if (!e) return;
  qe ??= new AudioContext();
  const o = qe.createOscillator(), s = qe.createGain(), n = qe.currentTime;
  o.type = "sine", o.frequency.value = t, s.gain.setValueAtTime(0, n), s.gain.linearRampToValueAtTime(0.05, n + 0.02), s.gain.exponentialRampToValueAtTime(1e-4, n + 0.3), o.connect(s).connect(qe.destination), o.start(n), o.stop(n + 0.35);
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
const lo = 0.55, io = 11, Aa = 1.5, Ue = 900, co = 240, ia = Math.SQRT2 * Math.tan(Math.PI / 6), At = Math.hypot(1, ia, 1), sn = ia / At;
function ca(e) {
  return co / e;
}
function uo(e) {
  const t = e ? -1 : 1;
  return [t / At, ia / At, t / At];
}
function _o(e) {
  return Math.min(io, Math.max(lo, e));
}
function mo(e, t, o, s) {
  const n = ca(e.zoom), r = n * t, l = n * Math.SQRT1_2 / (2 * sn) + r * Math.SQRT1_2 / 2, c = (m, w) => w - l < l ? w / 2 : Math.min(w - l, Math.max(l, m));
  return { ...e, x: c(e.x, o), z: c(e.z, s) };
}
function po(e, t, o, s) {
  const n = ca(e.zoom) / s, r = e.turned ? -1 : 1, l = -t * n, c = o * n / sn;
  return {
    ...e,
    x: e.x + (l * r - c * r) * Math.SQRT1_2,
    z: e.z + (-l * r - c * r) * Math.SQRT1_2
  };
}
const be = ["Bakers", "Butchers", "Grocers", "Convenience Store", "Shoe Store", "Tailors", "Book Store", "Printers", "Pawnbrokers", "Jewellers", "Furrier", "Drug Store", "Plumbers", "Cafe", "Milk Bar", "Breakfast Bar", "Restaurant", "Pool Hall", "Gymnasium", "Health Center", "Massage Parlor", "Dance Studio", "Barbers", "Laundry", "Hardware Store", "Auto Shop", "Finance Company", "Accountancy Firm", "Law Offices", "Hotel", "Hotel (Large)", "Department Store", "Bank", "Main Bank", "Newspaper Offices", "Radio Station", "Warehouse", "Foundry", "Mill", "Cannery", "Garage Depot", "Trade Union", "Docks", "Railroad Terminal", "Tenement Block", "Apartment Block", "Residences", "City Hall", "Courthouse", "Police Headquarters", "Hospital", "School", "Library", "Labour Exchange", "Fire House", "F.B.I. Headquarters", "Museum", "Public Baths", "US Post", "Power Plant", "Water Plant", "Residences", "Church", "Orphanage", "Soup Kitchen", "Clothing Bank", "Office", "Speakeasy", "Moonshine Still", "Casino", "Card Games", "Dice Game", "Gambling Den", "Prizefight Ring", "Grifters", "Insider Trading", "Loan Shark", "Counterfeit Press", "Numbers Racket", "Rented Rooms", "Teamsters", "Acupuncture Clinic", "Antiques Dealer", "Art Gallery", "Auction Rooms", "Auto Dealers", "Bailiffs", "Beauty Parlor", "Blacksmiths", "Bridal Parlor", "Cab Company", "Cake Store", "Candy Store", "Carpet Store", "Catering Suppliers", "Cheese Store", "China Store", "Chiropodists", "Clothiers", "Coffin Makers", "Cosmetics Store", "Delicatessen", "Orthodontists", "Detective Agency", "Diamond Merchant", "Doctors", "Dressmakers", "Electrical Suppliers", "Electricians", "Costume Store", "Fishmongers", "Florists", "Fortune Tellers", "French Polishers", "Fruit and Veg. Store", "Funeral Directors", "Furniture Store", "Gardening Suppliers", "Gas Station/Mechanic", "Gift Store", "Gold Merchants", "Golf Store", "Gramophone Store", "Glassware", "Haberdashery", "Hair Salon", "Wig Makers", "Ice Store", "Ice Cream Parlor", "Ladieswear", "Lingerie Store", "Local Store", "Locksmiths", "Lumber Merchant", "Milliners", "Movie Theater", "Music Store", "News Agency", "Nursery Store", "Optometrist", "Perfume Store", "Pest Controllers", "Pet Store", "Photographers", "Piano Store", "Real Estate", "Record Store", "Removals Company", "Saddlers", "Shoe Repairs", "Sign Writers", "Soda Fountain", "Sports Equipment", "Stamp and Coin Dealers", "Stationers", "Tattoo Parlor", "Telegraph Office", "Theater", "Tobacconists", "Toy Store", "Upholsterers", "Watchmakers", "Window Cleaners", "Abattoir", "Builders", "Cement Factory", "Ceramics", "Chandler", "Leather Curers", "Engineers", "Excavators", "Fabricators", "Factory", "Food Processors", "Freight Forwarding", "Furriers", "Glaziers", "Ice House", "Ironmongers", "Joiners", "Junk Yard", "Lumber Yard", "Milk Yard", "Packaging Plant", "Paper Mill", "Sheet Workers", "Steel Mill", "Stone Masons", "Tanners", "Textiles", "Weavers", "Wheelwrights", "Empty land"], ho = ["bakers", "butchers", "grocers", "convenienceStore", "shoeStore", "tailors", "bookStore", "printers", "pawnbroker", "jewellers", "furrier", "drugStore", "plumbers", "cafe", "milkBar", "breakfastBar", "restaurant", "poolHall", "gym", "healthCenter", "massageParlor", "danceStudio", "barbers", "laundry", "hardwareStore", "autoShop", "financeCompany", "accountancy", "lawFirm", "hotelSmall", "hotelLarge", "departmentStore", "bankSmall", "bankLarge", "newspaper", "radioStation", "warehouse", "foundry", "mill", "cannery", "garageDepot", "tradeUnion", "docks", "railroad", "tenementPoor", "tenementMid", "tenementRich", "cityHall", "courthouse", "policeHQ", "hospital", "school", "library", "labourExchange", "firehouse", "fbiHQ", "museum", "publicBaths", "usPost", "powerPlant", "waterPlant", "residence", "church", "orphanage", "soupKitchen", "clothingBank", "office", "speakeasy", "moonshineStill", "casino", "cardGames", "diceGame", "gamblingDen", "prizeFight", "grifters", "insiderTrading", "loanShark", "counterfeitPress", "numbersRacket", "rentedRooms", "teamsters", "acupunctureClinic", "antiquesDealer", "artGallery", "auctionRooms", "autoDealers", "bailiffs", "beautyParlor", "blacksmiths", "bridalParlor", "cabCompany", "cakeStore", "candyStore", "carpetStore", "cateringSuppliers", "cheeseStore", "chinaStore", "chiropodists", "clothiers", "coffinMakers", "cosmeticsStore", "delicatessen", "orthodontists", "detectiveAgency", "diamondMerchant", "doctors", "dressmakers", "electricalSuppliers", "electricians", "costumeStore", "fishmongers", "florists", "fortuneTellers", "frenchPolishers", "fruitAndVegStore", "funeralDirectors", "furnitureStore", "gardeningSuppliers", "gasStationMechanic", "giftStore", "goldMerchants", "golfStore", "gramophoneStore", "glassware", "haberdashery", "hairSalon", "wigMakers", "iceStore", "iceCreamParlor", "ladieswear", "lingerieStore", "localStore", "locksmiths", "lumberMerchant", "milliners", "movieTheater", "musicStore", "newsAgency", "nurseryStore", "optometrist", "perfumeStore", "pestControllers", "petStore", "photographers", "pianoStore", "realEstate", "recordStore", "removalsCompany", "saddlers", "shoeRepairs", "signWriters", "sodaFountain", "sportsEquipment", "stampAndCoinDealers", "stationers", "tattooParlor", "telegraphOffice", "theater", "tobacconists", "toyStore", "upholsterers", "watchmakers", "windowCleaners", "abattoir", "builders", "cementFactory", "ceramics", "chandler", "leatherCurers", "engineers", "excavators", "fabricators", "factory", "foodProcessors", "freightForwarding", "furriers", "glaziers", "iceHouse", "ironmongers", "joiners", "junkYard", "lumberYard", "milkYard", "packagingPlant", "paperMill", "sheetWorkers", "steelMill", "stoneMasons", "tanners", "textiles", "weavers", "wheelwrights", "emptyLand"], go = ["commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "tenement", "tenement", "tenement", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "residential", "charity", "charity", "charity", "charity", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "empty"], bo = [5200, 5600, 6e3, 14200, 6800, 7200, 6600, 8200, 7e3, 12500, 12e3, 7400, 5800, 6200, 5800, 5600, 16800, 7600, 4500, 9e3, 8400, 3800, 4800, 5400, 6600, 9200, 5900, 11e3, 12e3, 13e3, 26e3, 34e3, 22e3, 46e3, 44e3, 44e3, 9e3, 16e3, 14e3, 23800, 11e3, 12e3, 41200, 3e4, 4200, 7e3, 12e3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3e3, 2e3, 6e3, 8e3, 4500, 18e3, 4e3, 3600, 6500, 7e3, 4200, 12e3, 7500, 9500, 5e3, 11e3, 8500, 5800, 8100, 8100, 13900, 10400, 4100, 7e3, 4400, 7e3, 10400, 5800, 4400, 10400, 5800, 5500, 8100, 8100, 5500, 5800, 7e3, 5800, 8100, 5500, 11600, 8100, 8100, 5800, 5500, 4100, 5800, 4400, 4600, 5500, 5800, 5800, 11600, 5800, 4400, 7e3, 8100, 4600, 5800, 2900, 5800, 5800, 4600, 4400, 5800, 8100, 7e3, 13900, 5500, 5800, 5800, 11600, 4400, 5500, 5800, 8100, 7e3, 4400, 4100, 5800, 5500, 8100, 5500, 10400, 4100, 4100, 5500, 5800, 5800, 4100, 4400, 2900, 5500, 9300, 4100, 4100, 5500, 10400, 4100, 5800, 16200, 16200, 16200, 31900, 16200, 20900, 16200, 31900, 16200, 20900, 16200, 31900, 16200, 2300, 16200, 16200, 2300, 5800, 16200, 16200, 20900, 20900, 31900, 16200, 16200, 20900, 16200, 16200, 0], fo = ["Volstead Green", "Hinge Oak", "Lantern Park", "Cinder Gardens"], wo = ["St. Michael’s", "St. Mary’s", "St. Joseph’s", "St. Patrick’s"], Et = ["Wabash", "Clark", "Dearborn", "State", "Halsted", "Ashland", "Racine", "Morgan", "Sangamon", "Peoria", "Carpenter", "Laflin", "Wood", "Paulina", "Hermitage", "Wolcott", "Damen", "Leavitt", "Oakley", "Claremont"], vt = ["Madison", "Monroe", "Adams", "Jackson", "Van Buren", "Harrison", "Polk", "Taylor", "Roosevelt", "Maxwell", "Cermak", "Archer", "Pershing", "Garfield", "Lawrence", "Belmont", "Fullerton", "Diversey", "Addison", "Irving"], nt = ["Alphonse", "Vito", "Salvatore", "Frank", "Johnny", "Tommy", "Angelo", "Rocco", "Carmine", "Dominic", "Enzo", "Gino", "Luigi", "Marco", "Nico", "Paulie", "Sal", "Tony", "Vinnie", "Bugsy", "Dutch", "Lefty", "Moe", "Jake", "Abe", "Sam", "Meyer", "Solly", "Hymie", "Sean", "Declan", "Patrick", "Liam", "Eamon", "Rory", "Mickey", "Fergus", "Brendan", "Walter", "Harold", "Clarence", "Chester", "Herbert", "Raymond", "Ernest", "Floyd", "Otto", "Klaus", "Heinrich", "Wilhelm", "Stefan", "Anton", "Ludwig", "Amos", "Cyrus", "Silas", "Homer", "Virgil", "Emmett", "Wilbur", "Elmer", "Orville", "Rosa", "Concetta", "Maria", "Angelina", "Lucia", "Carmela", "Gina", "Nina", "Sofia", "Bridget", "Maureen", "Nora", "Colleen", "Kathleen", "Siobhan", "Aileen", "Ruth", "Esther", "Sadie", "Belle", "Pearl", "Mabel", "Hazel", "Edna", "Vera", "Opal", "Dorothy", "Gladys", "Mildred", "Beatrice", "Constance", "Harriet", "Florence", "Greta", "Ilse", "Anneliese", "Hilde", "Marlene", "Lillian", "Wilma", "Norma", "Thelma", "Bessie", "Myrtle", "Ada", "Capone", "Moretti", "Bellini", "Ricci", "Costa", "Rinaldi", "Marino", "Gallo", "Fontana", "Genovese", "Lombardi", "Barbieri", "Vitale", "Ferrante", "Bruno", "Greco", "Rizzo", "OConnell", "Doyle", "Kelly", "Sullivan", "Murphy", "Flanagan", "Gallagher", "Quinn", "Byrne", "Donnelly", "Fitzgerald", "Rourke", "Maguire", "Brennan", "Rosenberg", "Goldstein", "Weiss", "Kaplan", "Lansky", "Bernstein", "Shapiro", "Roth", "Schmidt", "Braun", "Wagner", "Keller", "Hoffman", "Zimmer", "Krause", "Bauer", "Kowalski", "Nowak", "Wozniak", "Zielinski", "Jankowski", "Whitaker", "Ashford", "Carmichael", "Blackwood", "Hollis", "Vance", "Sterling", "Marsh", "Doyle", "Crane", "Hargrove", "Pemberton", "Locke", "Radcliffe", "Winslow", "Petrov", "Sokolov", "Ivanov", "Volkov", "Papadakis", "Stavros", "Kostas", "Scarface", "The Enforcer", "Bugs", "Baby Face", "Pretty Boy", "Lucky", "The Waiter", "Machine Gun", "The Chin", "Three Fingers", "The Cigar", "Ice Pick", "Knuckles", "The Weasel", "Fats", "Slim", "The Ghost", "Nails", "Trigger", "Whitey", "Doc", "The Butcher", "Sleepy", "Cricket", "Half-Moon", "Tick-Tock", "Silk", "Curly", "Moretti", "OConnell", "Rosenberg", "Vanetti", "Delgado", "Kowalski", "Bellini", "Doyle", "Marchetti", "Sullivan", "Weiss", "Corvino", "Clarence", "Amos", "Floyd", "Ellis", "Jesse", "Otis", "Rufus", "Willie", "Booker", "Luther", "Calvin", "Odell", "Pearl", "Bessie", "Hazel", "Mattie", "Viola", "Ida", "Lula", "Minnie", "Washington", "Jefferson", "Coleman", "Freeman", "Banks", "Tillman", "Haywood", "Hollins", "Mosley", "Gaines", "Pruitt", "Dawson", "Walter", "Clarence", "Chester", "Harold", "Herbert", "Leonard", "Raymond", "Everett", "Howard", "Lloyd", "Russell", "Wesley", "Dorothy", "Mildred", "Edna", "Gladys", "Irene", "Myrtle", "Agnes", "Vera", "Whitaker", "Carmichael", "Pemberton", "Ashford", "Blakely", "Hollis", "Prescott", "Thornton", "Granger", "Whitfield", "Kendall", "Hartley", "Henry", "Walter", "Eddie", "Tommy", "Albert", "Johnny", "Frank", "Sam", "George", "Harry", "Mae", "Lillian", "Rose", "Ruby", "Grace", "Alice", "Lee", "Wong", "Chin", "Chan", "Fong", "Lum", "Yee", "Quan", "Moy", "Louie", "Otto", "Heinrich", "Ludwig", "Fritz", "Hans", "Karl", "Werner", "Max", "Franz", "Wilhelm", "Emil", "Gustav", "Greta", "Hilde", "Ilse", "Frieda", "Marta", "Klara", "Liesl", "Erna", "Schmidt", "Keller", "Bauer", "Wagner", "Weber", "Hoffmann", "Kruger", "Fischer", "Becker", "Schulz", "Vogel", "Braun", "Nikos", "Kostas", "Yannis", "Dimitri", "Spiros", "Christos", "Vasilis", "Andreas", "Petros", "Stelios", "Eleni", "Sophia", "Katerina", "Despina", "Irini", "Anastasia", "Papadakis", "Stavros", "Kostas", "Pappas", "Karras", "Demos", "Galanis", "Vlahos", "Manos", "Lykos", "Declan", "Brendan", "Mickey", "Fergus", "Seamus", "Liam", "Cormac", "Dermot", "Owen", "Paddy", "Kieran", "Ronan", "Bridget", "Maureen", "Nora", "Siobhan", "Kathleen", "Peggy", "Eileen", "Molly", "Doyle", "Flanagan", "Maguire", "OConnell", "Sullivan", "Callahan", "Brennan", "Keane", "Murphy", "Quinlan", "Dolan", "Hennessy", "Salvatore", "Rocco", "Carmine", "Vito", "Angelo", "Enzo", "Luigi", "Marco", "Paolo", "Domenico", "Sal", "Nunzio", "Tony", "Frankie", "Gino", "Aldo", "Concetta", "Rosa", "Carmela", "Lucia", "Gina", "Teresa", "Filomena", "Angela", "Moretti", "Rinaldi", "Ferrante", "Vanetti", "Corvino", "Bellini", "Marchetti", "Ricci", "Costa", "Lombardi", "Esposito", "Greco", "Russo", "Romano", "Santoro", "Meyer", "Abe", "Solly", "Moe", "Izzy", "Benny", "Hymie", "Sam", "Lou", "Morris", "Irving", "Nat", "Esther", "Sadie", "Ruth", "Miriam", "Rivka", "Bella", "Fanny", "Goldie", "Rosenberg", "Kaplan", "Shapiro", "Weiss", "Goldberg", "Levine", "Feldman", "Siegel", "Abrams", "Horowitz", "Adler", "Bernstein", "Miguel", "Rafael", "Ernesto", "Jose", "Luis", "Ramon", "Alfonso", "Joaquin", "Arturo", "Ignacio", "Guadalupe", "Rosa", "Elena", "Consuelo", "Dolores", "Lupita", "Carmen", "Juana", "Delgado", "Ramirez", "Castillo", "Morales", "Herrera", "Navarro", "Fuentes", "Ortega", "Salazar", "Mendoza", "Stefan", "Anton", "Kazimierz", "Jan", "Tadeusz", "Wojciech", "Jozef", "Marek", "Leon", "Bronislaw", "Wanda", "Halina", "Jadwiga", "Zofia", "Irena", "Stasia", "Kowalski", "Nowak", "Zielinski", "Wisniewski", "Lewandowski", "Kaminski", "Mazur", "Sobczak", "Pawlak", "Dudek"], rn = ["boss", "lieutenant", "hood", "accountant", "lawyer", "citizen", "owner", "police", "firefighter", "policeChief", "fbi", "fbiHead", "judge", "da", "mayor", "reporter", "clergy", "snitch"], ln = ["intelligence", "organization", "business", "firearms", "fists", "knives", "arson", "explosives", "intimidation", "driving", "stealth"], ot = { effectSeq: 115, fbiZeal: 116, crimes: 117 }, da = { case: 16, job: 17, effect: 18 }, V = {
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
}, Ta = { lawyer: 56, lawyerFree: 57 }, et = ["active", "arrested", "onTrial", "jailed", "kidnapped", "beaten", "dead"], ko = ["awaiting", "onTrial", "dismissed", "acquitted", "convicted"], yo = ["shot", "hit", "death", "fire", "explosion", "throw", "blow"], Ba = 256;
function cn(e, t) {
  const o = (s) => e.hs_get(F.person, t, s);
  return {
    status: et[o(V.status)] ?? "active",
    weapon: o(V.weapon),
    hp: o(V.hp),
    wanted: o(V.wanted),
    bribedBy: o(V.bribedBy),
    employedBy: o(V.employedBy),
    jailWeeks: o(V.jailWeeks),
    street: o(V.street),
    retainer: o(V.retainer),
    warrant: o(V.warrant) === 1,
    capturedBy: o(V.capturedBy)
  };
}
function Rt(e) {
  const t = [];
  for (let o = 1; o <= 128; o++) {
    const s = (n) => e.hs_get(da.case, o, n);
    s(0) === 1 && t.push({
      slot: o,
      id: s(1),
      defendant: s(2),
      gang: s(3),
      crime: s(4),
      weeks: s(9),
      status: ko[s(10)] ?? "awaiting",
      judge: s(5),
      judgeBribed: s(11) === 1,
      strength: s(12),
      witnesses: Array.from({ length: s(7) }, (n, r) => s(21 + r))
    });
  }
  return t;
}
function Eo(e, t) {
  const o = [];
  for (let s = 1; s <= 16; s++) {
    const n = (r) => e.hs_get(da.job, s, r);
    n(0) !== 1 || n(1) !== t || o.push({
      slot: s,
      kind: n(2),
      person: n(3),
      targets: Array.from({ length: n(4) }, (r, l) => n(11 + l)),
      cursor: n(5),
      working: n(6) === 1
    });
  }
  return o;
}
function vo(e, t) {
  const o = e.hs_count(O.people), s = { bribe: [], employ: [], wanted: [] };
  for (let n = 0; n < o; n++) {
    const r = (l) => e.hs_get(F.person, n, l);
    r(V.canBribe) === 1 && s.bribe.push(n), r(V.canEmploy) === 1 && s.employ.push(n), r(V.gang) === t && (r(V.wanted) > 0 || r(V.warrant) === 1) && r(V.status) !== 6 && s.wanted.push(n);
  }
  return s;
}
const So = (e, t) => rn[e.hs_get(F.person, t, V.role)] ?? "";
function dn(e, t) {
  const o = e.hs_count(ot.effectSeq), s = Math.max(t, o - Ba), n = [];
  for (let r = s; r < o; r++) {
    const l = (c) => e.hs_get(da.effect, r % Ba, c);
    n.push({ kind: yo[l(0)] ?? "shot", minute: l(1), from: l(2), to: l(3), x: l(4) / 256, y: l(5) / 256, a: l(6) });
  }
  return { effects: n, seq: o };
}
function Co(e, t) {
  if (t) return "civilian";
  const o = e * 17 + 3;
  return o % 9 !== 0 ? "civilian" : o % 45 === 0 ? "paddy" : "police";
}
const Bt = ["#5d5240", "#c49a6c", "#9b5a48", "#5f8fa8", "#7c7a74", "#e0d9c6", "#a08cc0", "#7a3b3b"], Pa = ["#8a8478", "#4f6e3a", "#9b9688", "#a99f8a", "#47474a", "#2e4f66"], Le = ["#c0392b", "#2e8b57", "#2f5fb3", "#d9822b"], No = "#3a3937", Ra = 2830392, Oa = 4.2, Ee = 0.3, Ya = 0.8, ve = oe / 5, Jt = 1.8, ja = 0.9, xa = [4.4, 1.9, 1.5], Mo = [6.5, 2.3, 2.6], Lo = [11, 2.4, 3.2], Fo = [[4, 1.8, 1.3], [4.4, 1.9, 1.5], [6.5, 2.3, 2.6]], Ga = ["#2b2b2b", "#5a2a27", "#2f3e57", "#44513a", "#6b6155", "#8a7f6a", "#3d3d45", "#7a6040"], Ao = "#5b4a35", To = "#9b5143", Bo = [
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
], Po = "#121a2c", Ro = "#1d1d1d", za = {
  shot: ["#ffe08a", 0.6, 500],
  hit: ["#d13b2e", 0.9, 900],
  death: ["#7a1010", 1.4, 2500],
  fire: ["#ff7a1a", 9, 6e3],
  explosion: ["#fff1b0", 14, 2500],
  throw: ["#c9c2b4", 0.8, 900],
  blow: ["#f4f0e6", 0.6, 500]
};
class Oo {
  renderer;
  scene = new M.Scene();
  camera = new M.OrthographicCamera(-1, 1, 1, -1, 1, 4e3);
  city = null;
  group = new M.Group();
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
  raycaster = new M.Raycaster();
  view = { x: 0, z: 0, zoom: Aa, turned: !1 };
  frame = 0;
  flashes = new M.Group();
  constructor(t) {
    this.renderer = new M.WebGLRenderer({ canvas: t, antialias: !0 }), this.renderer.setPixelRatio(Math.min(2, devicePixelRatio)), this.scene.background = new M.Color(Ra), this.scene.fog = new M.Fog(Ra, Ue + 300, Ue + 2600), this.scene.add(new M.HemisphereLight(15262420, 3814184, 1.6));
    const o = new M.DirectionalLight(16773852, 1.8);
    o.position.set(-300, 600, -150), this.scene.add(o), this.scene.add(this.group), this.outline = new M.LineSegments(
      new M.EdgesGeometry(new M.BoxGeometry(1, 1, 1)),
      new M.LineBasicMaterial({ color: 16769674 })
    ), this.outline.visible = !1, this.scene.add(this.outline), this.ring = new M.Mesh(new M.RingGeometry(1.4, 2.2, 24), new M.MeshBasicMaterial({ color: 16769674, side: M.DoubleSide })), this.ring.rotation.x = -Math.PI / 2, this.ring.visible = !1, this.scene.add(this.ring);
  }
  setCity(t) {
    const o = !!this.city && this.city.seed === t.seed && this.city.w === t.w && this.city.h === t.h;
    this.city = t;
    for (const u of [...this.group.children])
      this.group.remove(u), u instanceof M.Mesh && (u.geometry.dispose(), u.material.dispose());
    const s = t.w * oe, n = t.h * oe, r = new M.Mesh(
      new M.PlaneGeometry(s + 400, n + 400),
      new M.MeshLambertMaterial({ color: No })
    );
    r.rotation.x = -Math.PI / 2, r.position.set(s / 2, 0, n / 2), this.group.add(r);
    const l = t.blocks.filter((u) => u.merged < 0), c = new M.InstancedMesh(new M.BoxGeometry(1, 1, 1), new M.MeshLambertMaterial(), l.length), m = new M.Matrix4(), w = new M.Color();
    l.forEach((u, i) => {
      const p = en(u), g = u.use === 4 || u.use === 5 ? 0.05 : Ee;
      m.makeScale(p.w, g, p.h).setPosition(p.x + p.w / 2, g / 2, p.y + p.h / 2), c.setMatrixAt(i, m), c.setColorAt(i, w.set(Pa[u.use] ?? Pa[0]));
    }), this.group.add(c), this.lotOfInstance = t.lots.map((u) => u.id);
    const _ = new M.InstancedMesh(new M.BoxGeometry(1, 1, 1), new M.MeshLambertMaterial(), t.lots.length);
    t.lots.forEach((u, i) => {
      const h = u.cls === 0 ? 0.25 : Math.max(1, u.storeys) * Oa, g = Math.max(0.5, u.w - 2 * Ya), b = Math.max(0.5, u.h - 2 * Ya);
      m.makeScale(g, h, b).setPosition(u.x + u.w / 2, Ee + h / 2, u.y + u.h / 2), _.setMatrixAt(i, m), _.setColorAt(i, w.set(Bt[u.cls] ?? Bt[0]));
    }), this.buildings = _, this.group.add(_);
    for (const u of t.hq) {
      const i = new M.MeshLambertMaterial({ color: Le[u.colour % 4] }), p = new M.Mesh(new M.CylinderGeometry(0.6, 0.6, 40, 8), i);
      p.position.set(u.fx * ve + ve / 2, 20, u.fy * ve + ve / 2), this.group.add(p);
      const h = new M.Mesh(new M.BoxGeometry(12, 7, 0.4), i.clone());
      h.position.set(u.fx * ve + ve / 2 + 6.5, 36, u.fy * ve + ve / 2), this.group.add(h);
    }
    this.walkers = null, this.cars = this.fleet = this.trams = null, this.ring.visible = !1, this.outline.visible = !1, o || (this.view = { x: s / 2, z: n / 2, zoom: Aa, turned: !1 }), this.update();
  }
  /** Item 5: pins over order sites (metres; the job card's in gold, given orders in the gang's colour). */
  setMarkers(t) {
    if (this.markers && (this.scene.remove(this.markers), this.markers.geometry.dispose(), this.markers.material.dispose(), this.markers = null), t.length) {
      const o = new M.InstancedMesh(new M.ConeGeometry(2.2, 7, 10).rotateX(Math.PI), new M.MeshBasicMaterial(), t.length), s = new M.Matrix4(), n = new M.Color();
      t.forEach((r, l) => {
        s.makeTranslation(r.x, 34, r.y), o.setMatrixAt(l, s), o.setColorAt(l, n.set(r.colour));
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
      const m = new M.CylinderGeometry(ja / 2, ja / 2, Jt, 6);
      m.translate(0, Jt / 2 + Ee, 0), this.walkers = new M.InstancedMesh(m, new M.MeshLambertMaterial(), Math.max(n, 1)), this.walkers.frustumCulled = !1, this.group.add(this.walkers);
    }
    this.gangColour = o;
    const r = new M.Matrix4(), l = new M.Color();
    let c = 0;
    this.personOfInstance.length = 0;
    for (let m = 0; m < n; m++) {
      const w = m * 5, _ = t[w + 4];
      if (_ !== 0 && _ !== 4) continue;
      r.makeTranslation(t[w] / 256, 0, t[w + 1] / 256), _ === 4 && r.scale(new M.Vector3(1.6, 0.2, 1.6)), this.walkers.setMatrixAt(c, r);
      const u = t[w + 3];
      this.walkers.setColorAt(c++, l.set(u > 0 ? Le[(this.gangColour[u] ?? 0) % 4] : Bo[t[w + 2]] ?? "#ffffff")), this.personOfInstance.push(m), m === s && this.ring.position.set(t[w] / 256, Ee + 0.05, t[w + 1] / 256);
    }
    return this.ring.visible = s >= 0 && s < n && (t[s * 5 + 4] === 0 || t[s * 5 + 4] === 4), this.walkers.count = c, this.walkers.instanceMatrix.needsUpdate = !0, this.walkers.instanceColor && (this.walkers.instanceColor.needsUpdate = !0), this.walkers.computeBoundingSphere(), this.render(), c;
  }
  /** Item 6: one instanced box layer, grown as needed. */
  boxes(t, o) {
    if (t && t.instanceMatrix.count >= o) return t;
    t && (this.group.remove(t), t.geometry.dispose(), t.material.dispose());
    const s = new M.BoxGeometry(1, 1, 1);
    s.translate(0, 0.5, 0);
    const n = new M.InstancedMesh(s, new M.MeshLambertMaterial(), Math.max(o, 1) + 16);
    return n.frustumCulled = !1, this.group.add(n), n;
  }
  /** Item 6: the city's cars (x, y, heading, truck, colour, halted), the gang
   * cars (x, y, kind, gang, crew, riders, heading) and the trams (x, y,
   * direction x, y, on the map, line), positions in 1/256 m. */
  setVehicles(t, o, s, n) {
    const r = new M.Matrix4(), l = new M.Quaternion(), c = new M.Vector3(), m = new M.Vector3(), w = new M.Vector3(0, 1, 0), _ = new M.Color(), u = (f, k, T, y, H, Y, C) => {
      l.setFromAxisAngle(w, H), c.set(Y[0], Y[2], Y[1]), m.set(T, Ee, y), f.setMatrixAt(k, r.compose(m, l, c)), f.setColorAt(k, _.set(C));
    }, i = (f) => -f * Math.PI / 2, p = t.length / 6;
    this.cars = this.boxes(this.cars, p);
    for (let f = 0; f < p; f++) {
      const k = f * 6, T = t[k + 3] === 1, y = Co(f, T);
      u(
        this.cars,
        f,
        t[k] / 256,
        t[k + 1] / 256,
        i(t[k + 2]),
        T ? Mo : xa,
        T ? Ao : y === "police" ? Po : y === "paddy" ? Ro : Ga[t[k + 4] % Ga.length]
      );
    }
    this.cars.count = p;
    const h = o.length / 7;
    this.fleet = this.boxes(this.fleet, h);
    for (let f = 0; f < h; f++) {
      const k = f * 7, T = o[k + 6];
      u(
        this.fleet,
        f,
        o[k] / 256,
        o[k + 1] / 256,
        i(T < 0 ? 0 : T),
        Fo[o[k + 2]] ?? xa,
        Le[(n[o[k + 3]] ?? 0) % 4]
      );
    }
    this.fleet.count = h;
    const g = s.length / 6;
    this.trams = this.boxes(this.trams, g);
    let b = 0;
    for (let f = 0; f < g; f++) {
      const k = f * 6;
      s[k + 4] === 1 && u(this.trams, b++, s[k] / 256, s[k + 1] / 256, -Math.atan2(s[k + 3], s[k + 2]), Lo, To);
    }
    this.trams.count = b;
    for (const f of [this.cars, this.fleet, this.trams])
      f.instanceMatrix.needsUpdate = !0, f.instanceColor && (f.instanceColor.needsUpdate = !0);
    this.render();
  }
  /** Item 7: a short flash for each new effect (shots, blows, deaths, fires, blasts, throws). */
  addEffects(t) {
    this.flashes.parent || this.group.add(this.flashes);
    for (const o of t.slice(-48)) {
      const [s, n, r] = za[o.kind] ?? za.shot, l = new M.Mesh(
        new M.SphereGeometry(n, 10, 8),
        new M.MeshBasicMaterial({ color: s, transparent: !0, opacity: 0.75 })
      );
      l.position.set(o.x, Ee + 1.2 + n * 0.3, o.y), this.flashes.add(l), setTimeout(() => {
        this.flashes.remove(l), l.geometry.dispose(), l.material.dispose(), this.render();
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
    const s = o.cls === 0 ? 0.6 : Math.max(1, o.storeys) * Oa + 0.4;
    this.outline.scale.set(o.w, s, o.h), this.outline.position.set(o.x + o.w / 2, Ee + s / 2, o.y + o.h / 2), this.outline.visible = !0, this.render();
  }
  size() {
    const t = this.renderer.domElement;
    return { w: t.clientWidth || 1, h: t.clientHeight || 1 };
  }
  /** Applies the view: clamps it, places the camera, renders. */
  update() {
    if (!this.city) return;
    const { w: t, h: o } = this.size();
    this.renderer.setSize(t, o, !1), this.view = mo({ ...this.view, zoom: _o(this.view.zoom) }, t / o, this.city.w * oe, this.city.h * oe);
    const s = ca(this.view.zoom), n = s * (t / o);
    Object.assign(this.camera, { left: -n / 2, right: n / 2, top: s / 2, bottom: -s / 2 }), this.camera.updateProjectionMatrix();
    const [r, l, c] = uo(this.view.turned);
    this.camera.position.set(this.view.x + r * Ue, l * Ue, this.view.z + c * Ue), this.camera.lookAt(this.view.x, 0, this.view.z), this.render();
  }
  render() {
    cancelAnimationFrame(this.frame), this.frame = requestAnimationFrame(() => this.renderer.render(this.scene, this.camera));
  }
  drag(t, o) {
    this.view = po(this.view, t, o, this.size().h), this.update();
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
    const s = this.renderer.domElement.getBoundingClientRect(), n = new M.Vector2((t - s.left) / s.width * 2 - 1, -((o - s.top) / s.height) * 2 + 1);
    if (this.walkers && this.walkers.count > 0) {
      const l = new M.Matrix4(), c = new M.Vector3();
      let m = -1, w = 64;
      for (let _ = 0; _ < this.walkers.count; _++) {
        this.walkers.getMatrixAt(_, l), c.setFromMatrixPosition(l).setY(Ee + Jt / 2).project(this.camera);
        const u = (c.x - n.x) * s.width / 2, i = (c.y - n.y) * s.height / 2, p = u * u + i * i;
        p < w && (w = p, m = _);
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
const Yo = ["#d8c59a", "#cdbf9f", "#a9a49a", "#c8b9a0", "#bfc3c7"], jo = "#7d9a5d", xo = "#5f86a3", Go = "#8f8a80", zo = "#d6ccb4", Do = "#e9dfc6", $o = "#b9ad93";
function Io({ city: e, selected: t, onSelect: o, label: s, markers: n }) {
  const r = Se(null), l = Se({ scale: 1, ox: 0, oy: 0 });
  ee(() => {
    const m = r.current;
    if (!m) return;
    const w = () => {
      const u = Math.min(2, devicePixelRatio), i = m.clientWidth, p = m.clientHeight;
      m.width = Math.round(i * u), m.height = Math.round(p * u);
      const h = m.getContext("2d");
      if (!h) return;
      const g = e.w * oe, b = e.h * oe, f = 24, k = Math.min((i - 2 * f) / g, (p - 2 * f) / b), T = (i - g * k) / 2, y = (p - b * k) / 2;
      l.current = { scale: k, ox: T, oy: y }, h.setTransform(u * k, 0, 0, u * k, u * T, u * y), h.fillStyle = Do, h.fillRect(-f / k, -f / k, g + 2 * f / k, b + 2 * f / k), h.fillStyle = $o, h.fillRect(0, 0, g, b);
      for (const Y of e.blocks) {
        if (Y.merged >= 0) continue;
        const C = en(Y);
        h.fillStyle = Y.use === 1 ? jo : Y.use === 5 ? xo : Y.use === 4 ? Go : Y.use === 3 ? zo : Yo[Y.district], h.fillRect(C.x - 2, C.y - 2, C.w + 4, C.h + 4);
      }
      for (const Y of e.lots)
        h.fillStyle = Bt[Y.cls] ?? Bt[0], h.globalAlpha = Y.cls === 0 ? 0.35 : 0.9, h.fillRect(Y.x + 0.6, Y.y + 0.6, Math.max(0.5, Y.w - 1.2), Math.max(0.5, Y.h - 1.2));
      h.globalAlpha = 1;
      const H = e.lots[t];
      H && (h.strokeStyle = "#1b1208", h.lineWidth = 2.5 / k, h.strokeRect(H.x - 1, H.y - 1, H.w + 2, H.h + 2));
      for (const Y of n)
        h.fillStyle = Y.colour, h.strokeStyle = "#1b1208", h.lineWidth = 1 / k, h.beginPath(), h.arc(Y.x, Y.y, 6 / k, 0, Math.PI * 2), h.fill(), h.stroke();
      for (const Y of e.hq) {
        const C = (Y.fx + 0.5) * (oe / 5), E = (Y.fy + 0.5) * (oe / 5), v = 9 / k;
        h.fillStyle = "#1b1208", h.fillRect(C - 0.6 / k, E - 2.2 * v, 1.2 / k, 2.2 * v), h.fillStyle = Le[Y.colour % 4], h.beginPath(), h.moveTo(C, E - 2.2 * v), h.lineTo(C + 1.6 * v, E - 1.7 * v), h.lineTo(C, E - 1.2 * v), h.fill();
      }
    };
    w();
    const _ = new ResizeObserver(w);
    return _.observe(m), () => _.disconnect();
  }, [e, t, n]);
  const c = (m) => {
    const w = m.currentTarget.getBoundingClientRect(), _ = l.current;
    o(eo(e, (m.clientX - w.left - _.ox) / _.scale, (m.clientY - w.top - _.oy) / _.scale));
  };
  return /* @__PURE__ */ a.createElement("canvas", { className: "city-plan", ref: r, onClick: c, "aria-label": s });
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
], un = [48, 31, 59, 54, 80, 33, 22, 63, 76, 45, 72, 89, 91, 73, 21, 13, 95, 51, 49, 97], _n = [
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
], aa = [13824, 2764, 1280, 362, 46341, 65536, 128, 5, 38500], Ho = [
  { w: 36, h: 28, seed: 1932, rng: 787968811, city: 130389902, structure: 2172434479, blocks: 1008, merged: 140, lots: 8769, buildings: 8769, types: 164, hq: [] },
  { w: 40, h: 32, seed: 1932, rng: 1183664769, city: 162525796, structure: 3010893233, blocks: 1280, merged: 22, lots: 4580, buildings: 4580, types: 170, hq: [[13, 10], [31, 4], [7, 20], [36, 25]] },
  { w: 44, h: 35, seed: 1932, rng: 214220379, city: 1231309806, structure: 2436981367, blocks: 1540, merged: 209, lots: 13488, buildings: 13488, types: 166, hq: [] },
  { w: 40, h: 32, seed: 187, rng: 1183663024, city: 2335500783, structure: 2753879728, blocks: 1280, merged: 20, lots: 4733, buildings: 4733, types: 170, hq: [[11, 9], [29, 4], [9, 17], [25, 23]] }
], Wo = [
  { w: 40, h: 32, seed: 1932, people: 8479, rngSetup: 532198006, rngMinute1: 3184470837, hashes: [762905189, 59061474, 867735307, 2325457386] },
  { w: 44, h: 35, seed: 1932, people: 20879, rngSetup: 3696518514, rngMinute1: 2775660613, hashes: [4085821087, 1945027344, 3513816520, 825993883] }
], ze = { seed: 1932, auto: 1932, w: 44, h: 35 };
function na(e) {
  const t = [ta, un, _n];
  return {
    random: e.streams.reduce((o, s, n) => o + s.filter((r, l) => r === t[n][l]).length, 0),
    checks: e.checks.filter((o, s) => o === aa[s]).length
  };
}
function mn(e) {
  return Ho.find((t) => t.w === e.w && t.h === e.h && t.seed === e.seed) ?? null;
}
const St = ({ v: e, expect: t }) => /* @__PURE__ */ a.createElement("td", { className: e === t ? "ok" : "bad" }, e);
function qo({ t: e, stamp: t, buildId: o, stateHash: s, step2: n, city: r, core: l, onClose: c, onSound: m, onCrash: w, orderCheck: _, onOrderCheck: u, onSmoke: i, onAuto: p, smokeNote: h }) {
  const g = r ? Wo.find((E) => E.w === r.w && E.h === r.h && E.seed === r.seed) ?? null : null, b = (E, v) => l ? Z(l.hs_count(E) | l.hs_count(v) << 16) : 0, f = l && r ? [
    [e("d_people"), l.hs_count(O.people), g?.people ?? null],
    [e("d_rng"), b(O.setupLow, O.setupHigh), g?.rngSetup ?? null],
    ...["people", "positions", "opinions", "names"].map((E, v) => [`${E} hash`, Z(l.hs_population_hash(v + 1)), g?.hashes[v] ?? null]),
    // Shown once week 1 has run its first minute (0 before).
    [e("d_minute1"), b(O.m1Low, O.m1High), g?.rngMinute1 ?? null]
  ] : [], k = f.filter(([, E, v]) => v !== null && Z(E) === Z(v)).length, T = r ? mn(r) : null, y = r ? [
    [e("d_rng"), r.rngAfter, T?.rng ?? null],
    [e("d_city"), r.cityHash, T?.city ?? null],
    [e("d_structure"), r.structureHash, T?.structure ?? null],
    ["blocks", r.counts.blocks, T?.blocks ?? null],
    ["merged", r.counts.merged, T?.merged ?? null],
    ["lots", r.counts.lots, T?.lots ?? null],
    ["buildings", r.counts.buildings, T?.buildings ?? null],
    ["types", r.counts.typesUsed, T?.types ?? null],
    ...T?.hq.length ? T.hq.map((E, v) => {
      const G = r.hq[v] ? r.blocks[r.hq[v].block] : null;
      return [`HQ ${v + 1} (gx·100 + gy)`, G ? G.gx * 100 + G.gy : -1, E[0] * 100 + E[1]];
    }) : []
  ] : [], H = y.filter(([, E, v]) => v !== null && Z(E) === Z(v)).length, Y = n ? na(n) : null, C = [ta, un, _n];
  return /* @__PURE__ */ a.createElement("aside", { className: "drawer", "aria-label": e("d_title") }, /* @__PURE__ */ a.createElement("header", null, /* @__PURE__ */ a.createElement("h2", null, e("d_title")), /* @__PURE__ */ a.createElement("button", { className: "close", onClick: c, "aria-label": e("d_close") }, "×")), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("d_step5")), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("d_order_note")), /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { className: "main", disabled: !l || !r, onClick: u }, e("d_order_check")), /* @__PURE__ */ a.createElement("button", { className: "main", disabled: !l || !r, onClick: p }, e("d_auto"))), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("d_auto_note")), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("d_smoke_note")), /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { className: "main", disabled: !l || !r, onClick: i }, e("d_smoke"))), h && /* @__PURE__ */ a.createElement("p", { className: "sum" }, h), _ && /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("d_order_sum", { n: _.passed, m: _.rows.length, ms: _.weekMs.join(", ") })), /* @__PURE__ */ a.createElement("div", { className: "scroll" }, /* @__PURE__ */ a.createElement("table", { className: "checks" }, /* @__PURE__ */ a.createElement("thead", null, /* @__PURE__ */ a.createElement("tr", null, /* @__PURE__ */ a.createElement("th", null, e("col_check")), /* @__PURE__ */ a.createElement("th", null, e("col_ada")), /* @__PURE__ */ a.createElement("th", null, "1.2.91"), /* @__PURE__ */ a.createElement("th", null))), /* @__PURE__ */ a.createElement("tbody", null, _.rows.map((E, v) => /* @__PURE__ */ a.createElement("tr", { key: v }, /* @__PURE__ */ a.createElement("th", null, E.label), /* @__PURE__ */ a.createElement("td", { className: E.mode === "info" ? "" : E.ok ? "ok" : "bad" }, E.got), /* @__PURE__ */ a.createElement("td", null, E.want), /* @__PURE__ */ a.createElement("td", null, E.mode === "20%" ? "±20 %" : E.mode === "info" ? "info" : "=")))))))), l && r && /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("d_step4")), /* @__PURE__ */ a.createElement("p", { className: "sum" }, g ? e("d_match", { n: k, m: f.length }) : e("d_no_ref")), /* @__PURE__ */ a.createElement("table", null, /* @__PURE__ */ a.createElement("tbody", null, f.map(([E, v, G]) => /* @__PURE__ */ a.createElement("tr", { key: E }, /* @__PURE__ */ a.createElement("th", null, E), G === null ? /* @__PURE__ */ a.createElement("td", null, Z(v)) : /* @__PURE__ */ a.createElement(St, { v: Z(v), expect: Z(G) }), /* @__PURE__ */ a.createElement("td", null, G === null ? "" : Z(G))))))), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("d_step3")), r && /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("d_counts", {
    b: r.counts.blocks,
    m: r.counts.merged,
    l: r.counts.lots,
    n: r.counts.buildings,
    t: r.counts.typesUsed,
    r: r.retries
  })), /* @__PURE__ */ a.createElement("p", { className: "sum" }, T ? e("d_match", { n: H, m: y.length }) : e("d_no_ref")), /* @__PURE__ */ a.createElement("table", null, /* @__PURE__ */ a.createElement("tbody", null, y.map(([E, v, G]) => /* @__PURE__ */ a.createElement("tr", { key: E }, /* @__PURE__ */ a.createElement("th", null, E), G === null ? /* @__PURE__ */ a.createElement("td", null, Z(v)) : /* @__PURE__ */ a.createElement(St, { v: Z(v), expect: Z(G) }), /* @__PURE__ */ a.createElement("td", null, G === null ? "" : Z(G))))))), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("d_step1")), /* @__PURE__ */ a.createElement("table", null, /* @__PURE__ */ a.createElement("tbody", null, /* @__PURE__ */ a.createElement("tr", null, /* @__PURE__ */ a.createElement("th", null, e("d_stamp")), /* @__PURE__ */ a.createElement("td", null, t)), /* @__PURE__ */ a.createElement("tr", null, /* @__PURE__ */ a.createElement("th", null, e("d_build_id")), /* @__PURE__ */ a.createElement("td", null, o ?? "…")), /* @__PURE__ */ a.createElement("tr", null, /* @__PURE__ */ a.createElement("th", null, e("d_state")), /* @__PURE__ */ a.createElement("td", null, s === null ? "…" : `${Ma(s)} (${Z(s)})`)))), /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { className: "main", onClick: m }, e("test_sound")), /* @__PURE__ */ a.createElement("button", { className: "main danger", onClick: w }, e("crash_test")))), n && Y && /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("d_step2")), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("random_sum", { n: Y.random, m: 60 })), /* @__PURE__ */ a.createElement("div", { className: "scroll" }, /* @__PURE__ */ a.createElement("table", null, /* @__PURE__ */ a.createElement("thead", null, /* @__PURE__ */ a.createElement("tr", null, /* @__PURE__ */ a.createElement("th", null, e("col_i")), /* @__PURE__ */ a.createElement("th", null, e("col_main")), /* @__PURE__ */ a.createElement("th", null, e("col_ref")), /* @__PURE__ */ a.createElement("th", null, e("col_int")), /* @__PURE__ */ a.createElement("th", null, e("col_ref")), /* @__PURE__ */ a.createElement("th", null, e("col_plan")), /* @__PURE__ */ a.createElement("th", null, e("col_ref")))), /* @__PURE__ */ a.createElement("tbody", null, ta.map((E, v) => /* @__PURE__ */ a.createElement("tr", { key: v }, /* @__PURE__ */ a.createElement("td", null, v + 1), [0, 1, 2].map((G) => /* @__PURE__ */ a.createElement(a.Fragment, { key: G }, /* @__PURE__ */ a.createElement(St, { v: n.streams[G][v], expect: C[G][v] }), /* @__PURE__ */ a.createElement("td", null, C[G][v])))))))), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("numbers_sum", { n: Y.checks, m: n.checks.length })), /* @__PURE__ */ a.createElement("table", null, /* @__PURE__ */ a.createElement("thead", null, /* @__PURE__ */ a.createElement("tr", null, /* @__PURE__ */ a.createElement("th", null, e("col_check")), /* @__PURE__ */ a.createElement("th", null, e("col_ada")), /* @__PURE__ */ a.createElement("th", null, e("col_exp")))), /* @__PURE__ */ a.createElement("tbody", null, n.checks.map((E, v) => /* @__PURE__ */ a.createElement("tr", { key: v }, /* @__PURE__ */ a.createElement("th", null, e(`c${v + 1}`)), /* @__PURE__ */ a.createElement(St, { v: E, expect: aa[v] }), /* @__PURE__ */ a.createElement("td", null, aa[v]))))), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("grid_sum", { w: n.gw, h: n.gh, n: n.gw * n.gh })), /* @__PURE__ */ a.createElement("div", { className: "grid-sample", "aria-hidden": "true" }, n.pattern.map((E, v) => /* @__PURE__ */ a.createElement("i", { key: v, className: E === 1 ? "b" : E === 0 ? "s" : "x" }))), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("grid_legend")), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("world_sum", {
    seed: ze.seed,
    auto: ze.auto,
    w: n.gw,
    h: n.gh,
    hash: `${Ma(n.worldHash)} (${Z(n.worldHash)})`
  }))));
}
const Uo = ["alliance", "peace", "ceasefire", "aggression", "war"], Vo = 255;
function Ko(e) {
  return new Int32Array(e.memory.buffer, e.hs_draw_ptr(3), e.hs_draw_len(3)).slice();
}
function Jo(e) {
  const t = (o) => new Int32Array(e.memory.buffer, e.hs_draw_ptr(o), e.hs_draw_len(o)).slice();
  return { cars: t(qt.cars), fleet: t(qt.fleet), trams: t(qt.trams) };
}
function pe(e, t) {
  const o = e.hs_get(F.person, t, te.nameLength);
  let s = "";
  for (let n = 1; n <= o; n++) s += String.fromCharCode(e.hs_name_char(t, n));
  return s;
}
function Da(e, t) {
  if (t < 0 || t >= e.hs_count(O.people)) return null;
  const o = (s) => e.hs_get(F.person, t, s);
  return {
    index: t,
    id: o(te.id),
    name: pe(e, t),
    role: rn[o(te.role)],
    gang: o(te.gang),
    female: o(te.female) === 1,
    skills: ln.map((s, n) => o(te.skill + n)),
    pay: o(te.pay),
    demand: o(te.demand),
    loyalty: o(te.loyalty) / Vo,
    building: o(te.building),
    x: o(te.x) / Ge,
    y: o(te.y) / Ge,
    walking: o(te.walking) === 1,
    hostility: o(te.hostility),
    fear: o(te.fear),
    opinion: [1, 2, 3, 4].map((s) => o(te.opinion + s))
  };
}
function ua(e) {
  const t = [];
  for (let o = 1; o <= 4; o++) {
    const s = (m) => e.hs_get(F.gang, o, m), n = s($.office), r = s($.front), l = [], c = [];
    for (let m = 1; m <= s($.crewCount); m++) l.push(e.hs_get(F.crew, o, m));
    for (let m = 1; m <= s($.poolCount); m++) c.push(e.hs_get(F.pool, o, m));
    t.push({
      id: o,
      colour: s($.colour),
      name: nt[s($.surname)] ?? "?",
      player: s($.player) === 1,
      profile: s($.profile),
      boss: s($.boss),
      cash: s($.cash),
      office: n,
      officeLot: n >= 0 ? e.hs_get(F.building, n, De.lot) : -1,
      front: r,
      frontType: r >= 0 ? e.hs_get(F.building, r, De.type) : -1,
      manager: s($.manager),
      lieutenant: s($.lieutenant),
      crew: l,
      pool: c,
      pistols: s($.pistols),
      coupes: s($.coupes),
      crewPistols: s($.crewPistols),
      crewCoupes: s($.crewCoupes),
      wages: s($.wages),
      wagesOwed: s(58),
      eliminated: s($.eliminated) === 1,
      offered: [1, 2, 3, 4].map((m) => Uo[s($.offered + m)] ?? "peace"),
      protectedCount: 0,
      arms: [0, 1, 2, 3, 4, 5].map((m) => s(50 + m))
      // item 7: F_G_Arms + Weapon_Kind'Pos
      // v0.7.1: wagesOwed is F_G_Wages_Owed (58, proposed).
    });
  }
  return t;
}
function Zo(e, t, o) {
  for (let s = 0; s < t; s++) {
    const n = e.hs_get(F.premises, s, Kn.protectGang);
    n >= 1 && n <= 4 && o[n - 1].protectedCount++;
  }
}
function Qo(e) {
  return {
    week: e.hs_count(O.week),
    minute: e.hs_count(O.minute),
    running: e.hs_count(O.phase) === 1,
    gameOver: e.hs_count(O.gameOver) === 1,
    walking: e.hs_count(O.walking)
  };
}
const $e = { last: 64, messages: 65, cityVersion: 66, playerGang: 68, avenueCol: 100, avenueRow: 104 }, re = { crews: 10, gangCrews: 11, order: 12, last: 13, message: 14, preview: 15 }, ae = {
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
}, he = { building: 1, block: 2, point: 3, amount: 4, level: 5, business: 6, front: 7, repeat: 8, person: 9, isPublic: 10 }, K = {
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
}, pn = [
  { kind: 0, key: "pistol", cost: 100 },
  { kind: 1, key: "shotgun", cost: 750 },
  { kind: 2, key: "rifle", cost: 750 },
  { kind: 3, key: "tommy", cost: 2e3 },
  { kind: 4, key: "twinPistols", cost: 3e3 },
  { kind: 5, key: "explosives", cost: 500 }
], Xo = [{ kind: 0, cost: 5e3, seats: 2 }, { kind: 1, cost: 3e3, seats: 4 }, { kind: 2, cost: 3e3, seats: 10 }], $a = 4, es = 13, ts = 3, as = 13, Ae = [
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
], tt = {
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
}, ns = ["queued", "travelling", "waiting", "executing", "done", "failed", "cancelled"], st = [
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
], hn = [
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
], os = hn.indexOf("Y_Done"), Qe = (e, t) => ({
  kind: st[e(t)] ?? "L_None",
  a: e(t + 1),
  b: e(t + 2),
  c: e(t + 3),
  d: e(t + 4)
}), ce = (e) => e.hs_count($e.playerGang);
function fe(e, t) {
  const o = [], s = e.hs_get(re.gangCrews, t, 0);
  for (let n = 1; n <= s; n++) {
    const r = e.hs_get(re.gangCrews, t, n);
    if (r < 0) continue;
    const l = (w) => e.hs_get(re.crews, r, w), c = l(ae.count), m = l(ae.orderCount);
    o.push({
      slot: r,
      id: l(ae.id),
      lieutenant: l(ae.lieutenant),
      nameFirst: l(ae.nameFirst),
      members: Array.from({ length: c }, (w, _) => l(ae.member + _ + 1)),
      orders: Array.from({ length: m }, (w, _) => l(ae.order + _ + 1)),
      timeUsed: l(ae.timeUsed),
      men: l(ae.men),
      pistols: l(ae.pistols),
      coupes: l(ae.coupes),
      speedsters: l(ae.speedsters),
      trucks: l(ae.trucks),
      arms: pn.map((w) => l(es + w.kind))
    });
  }
  return o;
}
function ge(e) {
  return `${nt[e.nameFirst] ?? "?"}'s Crew`;
}
function _a(e, t, o) {
  const s = (r) => e.hs_get(t, o, r), n = (r, l) => Array.from({ length: l }, (c, m) => s(r + m));
  return {
    slot: o,
    id: s(D.id),
    crew: s(D.crew),
    kind: Ae[s(D.kind)],
    state: ns[s(D.state)],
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
    fail: Qe(s, D.fail),
    waiting: Qe(s, D.waiting),
    results: Array.from({ length: s(D.results) }, (r, l) => Qe(s, D.result + 5 * l))
  };
}
const gn = (e, t) => _a(e, re.order, t);
function rt(e, t) {
  const o = [];
  for (let s = 0; s < e.hs_count($e.last); s++)
    e.hs_get(re.last, s, D.gang) === t && o.push(_a(e, re.last, s));
  return o;
}
function ss(e) {
  return Array.from({ length: e.hs_count($e.messages) }, (t, o) => Qe((s) => e.hs_get(re.message, o + 1, s), 0));
}
const Ce = (e, t) => ({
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
function bn(e, t) {
  e.hs_order_begin(t.crew, Ae.indexOf(t.kind), t.manpower);
  for (const o of t.buildings) e.hs_order_add(he.building, o, 0);
  for (const o of t.blocks) e.hs_order_add(he.block, o, 0);
  t.point && e.hs_order_add(he.point, t.point.x, t.point.y), t.amount !== -1 && e.hs_order_add(he.amount, t.amount, 0), t.level !== -1 && e.hs_order_add(he.level, t.level, 0), t.business !== -1 && e.hs_order_add(he.business, t.business, 0), t.front !== -1 && e.hs_order_add(he.front, t.front, 0), t.repeat && e.hs_order_add(he.repeat, 1, 0), t.person >= 0 && e.hs_order_add(he.person, t.person, 0), t.isPublic && e.hs_order_add(he.isPublic, 1, 0);
}
function fn(e, t) {
  if (bn(e, t), e.hs_order_preview() !== 1) return null;
  const o = (s) => e.hs_get(re.preview, 0, s);
  return { order: _a(e, re.preview, 0), hasTime: o(D.hasTime) === 1, staffing: Qe(o, D.staffing) };
}
function wn(e, t) {
  const o = e.hs_reply(5);
  return {
    kind: hn[t] ?? "Y_None",
    ok: t >= 1 && t <= os,
    a: e.hs_reply(1),
    b: e.hs_reply(2),
    c: e.hs_reply(3),
    d: e.hs_reply(4),
    kept: Array.from({ length: o }, (s, n) => e.hs_reply(10 + n)),
    slot: e.hs_reply(6)
  };
}
function Ot(e, t) {
  return bn(e, t), wn(e, e.hs_order_issue());
}
function le(e, t, o, s = 0) {
  return wn(e, e.hs_command(t, o, s));
}
function Yt(e) {
  const t = (o) => [0, 1, 2, 3].map((s) => e.hs_count(o + s)).filter((s) => s >= 0);
  return { cols: t($e.avenueCol), rows: t($e.avenueRow) };
}
function Zt(e, t) {
  const o = e.cols.includes(t - 1) ? t - 1 : t;
  return `${Et[(o % Et.length + Et.length) % Et.length]} Ave`;
}
function Qt(e, t) {
  const o = e.rows.includes(t - 1) ? t - 1 : t;
  return `${vt[(o % vt.length + vt.length) % vt.length]} St`;
}
function Te(e, t) {
  return t < 0 ? "nowhere" : e.hs_get(F.building, t, ts) === 0 ? "Empty land" : be[e.hs_get(F.building, t, De.type)] ?? "unknown";
}
function jt(e, t, o, s) {
  const n = Te(e, s), r = t.lots[e.hs_get(F.building, s, De.lot)], l = r ? t.blocks[r.block] : void 0;
  if (!r || !l) return n;
  if (!t.standard && (l.use === 2 || e.hs_get(F.block, l.id, as) >= 0)) {
    const i = ["north", "east", "south", "west"][r.face], p = l.gx + (i === "east" ? l.spanX : 0), h = l.gy + (i === "south" ? l.spanY : 0);
    return `${n} on ${i === "east" || i === "west" ? Zt(o, p) : Qt(o, h)}`;
  }
  const m = r.index % 3, w = Math.floor(r.index / 3), _ = m === 2 ? l.gx + 1 : l.gx, u = w === 2 ? l.gy + 1 : l.gy;
  return w === 1 && m !== 1 ? `${n} on ${Zt(o, _)} at ${Qt(o, u)}` : `${n} on ${Qt(o, u)} at ${Zt(o, _)}`;
}
function Ia(e, t, o) {
  return o >= 0 && o < t.lots.length ? e.hs_get(F.lot, o, 7) : -1;
}
const Ha = (e) => e.hs_count($e.cityVersion);
function ma(e, t) {
  return t >= e ? "full" : t === 0 ? "none" : "half";
}
function rs(e, t, o, s) {
  const n = fe(e, s).find((l) => l.slot === t.crew), r = tt[t.kind].target === "person" && t.person >= 0;
  return {
    type: t.kind,
    ok: o.ok,
    crew: n ? ge(n) : t.crew,
    men: t.manpower,
    targets: r ? [{ name: pe(e, t.person), index: t.person, ref_number: e.hs_get(F.person, t.person, 0) }] : t.buildings.map((l) => ({ name: Te(e, l), index: l, ref_number: l })),
    minute: e.hs_count(O.minute),
    week: e.hs_count(O.week)
  };
}
function Wa(e, t, o) {
  const s = e.hs_count(O.people);
  let n = 0, r = 0, l = 0;
  for (let c = 0; c < s; c++) {
    const m = et[e.hs_get(F.person, c, V.status)];
    m === "dead" ? n++ : m === "beaten" ? r++ : (m === "arrested" || m === "onTrial" || m === "jailed") && l++;
  }
  return {
    orders: rt(e, t).map((c) => ({
      type: c.kind,
      state: c.state,
      reason: c.fail.kind === "L_None" ? "" : o(c.fail),
      finished: c.finished
    })),
    crimes: e.hs_count(ot.crimes),
    dead: n,
    beaten: r,
    arrested: l,
    cases: Rt(e).length,
    wages: ua(e).map((c) => ({
      gang: c.id,
      owed: c.wagesOwed,
      paid: c.wages,
      rule: ma(c.wagesOwed, c.wages),
      cash: e.hs_get(F.gang, c.id, $.cash)
    }))
  };
}
function ls({ city: e, lot: t, t: o, onClose: s, gangs: n }) {
  const r = e.lots[t];
  if (!r) return /* @__PURE__ */ a.createElement("aside", { className: "card building-card idle" }, /* @__PURE__ */ a.createElement("p", null, o("card_none")));
  const l = e.blocks[r.block], c = e.hq.find((u) => u.lot === r.id), w = (r.type === be.indexOf("Church") && l.name >= 0 ? wo[l.name] : null) ?? be[r.type] ?? be[Xn], _ = (u, i) => /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, o(u)), /* @__PURE__ */ a.createElement("dd", null, i));
  return /* @__PURE__ */ a.createElement("aside", { className: "card building-card", "aria-live": "polite" }, /* @__PURE__ */ a.createElement("header", null, /* @__PURE__ */ a.createElement("span", { className: "swatch", "data-cls": r.cls }), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("h3", null, w), /* @__PURE__ */ a.createElement("div", { className: "sub" }, o(`cls_${Xa[r.cls]}`), " · ", o(`dist_${Qa[l.district]}`))), /* @__PURE__ */ a.createElement("button", { className: "close", onClick: s, "aria-label": o("card_close") }, "×")), /* @__PURE__ */ a.createElement("dl", null, _("card_value", l.landValue), _("card_squalor", l.squalor), _("card_block", `${l.gx}, ${l.gy}${l.spanX * l.spanY > 1 ? ` (${l.spanX} × ${l.spanY})` : ""}`), _("card_plot", r.index), _("card_storeys", r.storeys), _("card_faces", o(`face_${Qn[r.face]}`))), c && /* @__PURE__ */ a.createElement("p", { className: "note" }, o("card_hq", { name: n[c.gang - 1]?.name ?? c.gang })), l.use === 1 && l.name >= 0 && /* @__PURE__ */ a.createElement("p", { className: "note" }, fo[l.name]));
}
const is = [
  ["p_money", 8],
  ["p_rivals", 9],
  ["p_reports", 10],
  ["p_auto", 11]
];
function cs({ t: e, gangsOpen: t, onGangs: o, ordersOpen: s, onOrders: n, lawOpen: r, onLaw: l }) {
  return /* @__PURE__ */ a.createElement("nav", { className: "journal", "aria-label": "Journal" }, /* @__PURE__ */ a.createElement("button", { className: "live", "aria-pressed": t, onClick: o }, /* @__PURE__ */ a.createElement("span", null, e("p_gangs"))), /* @__PURE__ */ a.createElement("button", { className: "live", "aria-pressed": s, onClick: n }, /* @__PURE__ */ a.createElement("span", null, e("p_orders"))), /* @__PURE__ */ a.createElement("button", { className: "live", "aria-pressed": r, onClick: l }, /* @__PURE__ */ a.createElement("span", null, e("p_police"))), is.map(([c, m]) => /* @__PURE__ */ a.createElement("button", { key: c, disabled: !0, title: e("later_title", { n: m }) }, /* @__PURE__ */ a.createElement("span", null, e(c)), /* @__PURE__ */ a.createElement("small", null, e("later", { n: m })))));
}
const ds = [1, 2, 4, 8, 0];
function kn(e, t) {
  const o = Math.min(t, Tt - 1), s = Math.floor(o / Ut), n = t >= Tt ? Ut : o % Ut, r = 8 + Math.floor(n / 60), l = n % 60;
  return { day: e(`day${s}`), time: `${r}:${String(l).padStart(2, "0")}` };
}
function us({ t: e, clock: t, speed: o, onSpeed: s, onLaunch: n, onFinish: r, paused: l, onPause: c }) {
  if (!t) return null;
  const { day: m, time: w } = kn(e, t.minute), _ = Math.floor(t.minute * 100 / Tt);
  return /* @__PURE__ */ a.createElement("div", { className: "card week-clock", "aria-live": "off" }, /* @__PURE__ */ a.createElement("div", { className: "clock-line" }, /* @__PURE__ */ a.createElement("strong", null, e("clock_line", { w: t.week, day: t.running ? m : e("planning"), time: t.running ? w : "" })), /* @__PURE__ */ a.createElement("small", null, e("walking_now", { n: t.walking.toLocaleString() }))), /* @__PURE__ */ a.createElement(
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
  ), t.gameOver ? /* @__PURE__ */ a.createElement("p", { className: "note" }, e("game_over")) : /* @__PURE__ */ a.createElement("div", { className: "clock-buttons" }, t.running ? /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement("button", { className: "main", "aria-pressed": l, onClick: c }, e("pause")), /* @__PURE__ */ a.createElement("button", { className: "main", onClick: r }, e("finish"))) : /* @__PURE__ */ a.createElement("button", { className: "main", onClick: n }, e("launch")), /* @__PURE__ */ a.createElement("span", { className: "speeds", "aria-label": e("speed") }, ds.map((u) => /* @__PURE__ */ a.createElement("button", { key: u, "aria-pressed": o === u, onClick: () => s(u) }, u === 0 ? e("speed_max") : `${u}×`)))));
}
const _s = (e) => "★".repeat(Math.floor(e / 2)) + (e % 2 ? "½" : "");
function ms({ person: e, gangs: t, t: o, onClose: s, extra: n, children: r }) {
  const l = e.gang > 0 ? t[e.gang - 1] : null, c = (w, _) => /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, o(w)), /* @__PURE__ */ a.createElement("dd", null, _)), m = e.walking ? o("pc_walking") : e.building >= 0 ? o("pc_inside") : o("pc_standing");
  return /* @__PURE__ */ a.createElement("aside", { className: "card building-card person-card", "aria-live": "polite" }, /* @__PURE__ */ a.createElement("header", null, /* @__PURE__ */ a.createElement("span", { className: "swatch", style: { background: l ? Le[l.colour % 4] : "#b9ab8f", borderRadius: "50%" } }), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("h3", null, e.name), /* @__PURE__ */ a.createElement("div", { className: "sub" }, o(`role_${e.role}`), " · #", e.id)), /* @__PURE__ */ a.createElement("button", { className: "close", onClick: s, "aria-label": o("pc_close") }, "×")), /* @__PURE__ */ a.createElement("dl", null, c("pc_gang", l ? o("g_name", { name: l.name }) : o("pc_none")), c("pc_where", m), l && e.role !== "boss" && c("pc_pay", `$${e.pay}`), l && e.role !== "boss" && c("pc_demand", `$${e.demand}`), l && c("pc_loyalty", `${e.loyalty.toFixed(2)} %`), l && c("pc_attitude", `${e.hostility} / ${e.fear}`), n && c("pc_status", o(`ps_${n.status}`)), n && n.status !== "dead" && c("pc_health", `${n.hp}`), n && l && c("pc_weapon", n.weapon >= 0 ? o(`w_${n.weapon}`) : o("pc_unarmed")), n && (n.wanted > 0 || n.warrant) && c("pc_wanted", `${n.wanted}${n.warrant ? " · FBI" : ""}`), n && n.status === "jailed" && c("pc_jail", o("pc_jail_weeks", { n: n.jailWeeks })), n && n.bribedBy > 0 && c("pc_bribed", o("g_name", { name: t[n.bribedBy - 1]?.name ?? n.bribedBy })), n && n.employedBy > 0 && c("pc_employed", o("g_name", { name: t[n.employedBy - 1]?.name ?? n.employedBy })), n && n.street > 0 && c("pc_street", o(`so_${["none", "kill", "assault", "tail", "goTo"][n.street]}`))), r, /* @__PURE__ */ a.createElement("h4", null, o("pc_skills")), /* @__PURE__ */ a.createElement("dl", { className: "skills" }, ln.map((w, _) => /* @__PURE__ */ a.createElement("div", { key: w }, /* @__PURE__ */ a.createElement("dt", null, o(`sk_${w}`)), /* @__PURE__ */ a.createElement("dd", null, _s(e.skills[_]))))));
}
function ps({ gangs: e, t, names: o, onPerson: s, onClose: n }) {
  const r = (c) => c >= 0 ? /* @__PURE__ */ a.createElement("button", { className: "link", key: c, onClick: () => s(c) }, o(c)) : /* @__PURE__ */ a.createElement("span", { key: "none" }, "—"), l = e.findIndex((c) => c.player);
  return /* @__PURE__ */ a.createElement("aside", { className: "drawer gang-panel", "aria-label": t("g_title") }, /* @__PURE__ */ a.createElement("header", null, /* @__PURE__ */ a.createElement("h2", null, t("g_title")), /* @__PURE__ */ a.createElement("button", { className: "close", onClick: n, "aria-label": t("pc_close") }, "×")), e.map((c) => /* @__PURE__ */ a.createElement("section", { key: c.id }, /* @__PURE__ */ a.createElement("h3", null, /* @__PURE__ */ a.createElement("span", { className: "swatch", style: { background: Le[c.colour % 4] } }), " ", t("g_name", { name: c.name }), /* @__PURE__ */ a.createElement("small", null, " · ", c.player ? t("g_player") : t("g_rival", { p: c.profile }), c.eliminated ? ` · ${t("g_out")}` : "")), /* @__PURE__ */ a.createElement("dl", null, /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, t("g_boss")), /* @__PURE__ */ a.createElement("dd", null, r(c.boss))), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, t("g_lt")), /* @__PURE__ */ a.createElement("dd", null, r(c.lieutenant))), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, t("g_crew")), /* @__PURE__ */ a.createElement("dd", null, c.crew.length ? c.crew.map(r) : "—")), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, t("g_pool")), /* @__PURE__ */ a.createElement("dd", null, c.pool.length ? c.pool.map(r) : "—")), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, t("g_manager")), /* @__PURE__ */ a.createElement("dd", null, r(c.manager))), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, t("g_front")), /* @__PURE__ */ a.createElement("dd", null, be[c.frontType] ?? "—")), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, t("g_cash")), /* @__PURE__ */ a.createElement("dd", null, "$", c.cash.toLocaleString())), /* @__PURE__ */ a.createElement("div", null, /* @__PURE__ */ a.createElement("dt", null, t("g_wages")), /* @__PURE__ */ a.createElement("dd", null, t("g_wages_line", { owed: c.wagesOwed.toLocaleString(), paid: c.wages.toLocaleString(), rule: t(`wr_${ma(c.wagesOwed, c.wages)}`) })))), /* @__PURE__ */ a.createElement("p", { className: "sum" }, t("g_kit", { p: c.pistols, c: c.coupes, cp: c.crewPistols, cc: c.crewCoupes })), c.arms && /* @__PURE__ */ a.createElement("p", { className: "sum" }, t("g_arms", { list: c.arms.map((m, w) => m ? `${m} × ${t(`w_${w}`)}` : "").filter(Boolean).join(", ") || "—" })), /* @__PURE__ */ a.createElement("p", { className: "sum" }, t("g_protects", { n: c.protectedCount })), !c.player && l >= 0 && /* @__PURE__ */ a.createElement("p", { className: "sum" }, t("g_offers", { s: t(`st_${c.offered[l]}`) })))));
}
const Fe = { small: [36, 28], standard: [40, 32], large: [44, 35] };
function hs({ lang: e, seed: t, size: o, onStart: s, onCancel: n }) {
  const r = (i, p) => ea(e, i, p), [l, c] = a.useState(String(t)), [m, w] = a.useState(o), _ = /^\d{1,10}$/.test(l.trim()) ? Number(l.trim()) : NaN, u = Number.isInteger(_) && _ <= 4294967295;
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
    } }, /* @__PURE__ */ a.createElement("h2", { id: "ng-title" }, r("ng_title")), /* @__PURE__ */ a.createElement("label", null, r("ng_seed"), /* @__PURE__ */ a.createElement("input", { autoFocus: !0, inputMode: "numeric", value: l, onChange: (i) => c(i.target.value), "aria-invalid": !u })), !u && /* @__PURE__ */ a.createElement("p", { className: "warn" }, r("seed_bad")), /* @__PURE__ */ a.createElement("fieldset", null, /* @__PURE__ */ a.createElement("legend", null, r("ng_size")), Object.keys(Fe).map((i) => /* @__PURE__ */ a.createElement("label", { key: i, className: "choice" }, /* @__PURE__ */ a.createElement("input", { type: "radio", name: "size", checked: m === i, onChange: () => w(i) }), r(i), " ", /* @__PURE__ */ a.createElement("small", null, r("size_note", { w: Fe[i][0], h: Fe[i][1] }))))), /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { type: "button", className: "main", onClick: n }, r("cancel")), /* @__PURE__ */ a.createElement("button", { type: "submit", className: "main", disabled: !u }, r("ng_start"))))
  );
}
function gs({ city: e, selected: t, onSelect: o, turnSignal: s, visible: n, label: r, people: l, gangColours: c, person: m, onPerson: w, focus: _, markers: u, vehicles: i, effects: p }) {
  const h = Se(null), g = Se(null);
  return ee(() => {
    if (!h.current) return;
    const b = new Oo(h.current);
    g.current = b;
    const f = new ResizeObserver(() => b.update());
    return f.observe(h.current), () => {
      f.disconnect(), b.dispose(), g.current = null;
    };
  }, []), ee(() => {
    g.current?.setCity(e);
  }, [e]), ee(() => {
    g.current?.select(t);
  }, [t, e]), ee(() => {
    s && g.current?.turn();
  }, [s]), ee(() => {
    l && g.current?.setPeople(l, c, m);
  }, [l, c, m, e]), ee(() => {
    i && g.current?.setVehicles(i.cars, i.fleet, i.trams, c);
  }, [i, c, e]), ee(() => {
    _ && g.current?.lookAt(_.x, _.y);
  }, [_]), ee(() => {
    g.current?.setMarkers(u);
  }, [u, e]), ee(() => {
    p?.length && g.current?.addEffects(p);
  }, [p]), ee(() => {
    n && g.current?.update();
  }, [n]), ee(() => {
    const b = h.current;
    if (!b) return;
    const f = /* @__PURE__ */ new Map();
    let k = 0, T = 0;
    const y = (E) => {
      if (b.setPointerCapture(E.pointerId), f.set(E.pointerId, { x: E.clientX, y: E.clientY }), k = 0, f.size === 2) {
        const [v, G] = [...f.values()];
        T = Math.hypot(v.x - G.x, v.y - G.y);
      }
    }, H = (E) => {
      const v = f.get(E.pointerId);
      if (!(!v || !g.current) && (f.size === 1 && (g.current.drag(E.clientX - v.x, E.clientY - v.y), k += Math.abs(E.clientX - v.x) + Math.abs(E.clientY - v.y)), f.set(E.pointerId, { x: E.clientX, y: E.clientY }), f.size === 2)) {
        const [G, Q] = [...f.values()], X = Math.hypot(G.x - Q.x, G.y - Q.y);
        T > 0 && g.current.zoomBy(X / T), T = X, k = 99;
      }
    }, Y = (E) => {
      if (f.size === 1 && k < 4 && g.current) {
        const v = g.current.pick(E.clientX, E.clientY);
        v.person >= 0 ? w(v.person) : o(v.lot);
      }
      f.delete(E.pointerId), f.size < 2 && (T = 0);
    }, C = (E) => {
      E.preventDefault(), g.current?.zoomBy(Math.exp(-E.deltaY * 15e-4));
    };
    return b.addEventListener("pointerdown", y), b.addEventListener("pointermove", H), b.addEventListener("pointerup", Y), b.addEventListener("pointercancel", Y), b.addEventListener("wheel", C, { passive: !1 }), () => {
      b.removeEventListener("pointerdown", y), b.removeEventListener("pointermove", H), b.removeEventListener("pointerup", Y), b.removeEventListener("pointercancel", Y), b.removeEventListener("wheel", C);
    };
  }, [o, w]), ee(() => {
    const b = (f) => {
      if (!n || !g.current || f.target instanceof HTMLElement && f.target.closest("input, textarea")) return;
      const k = 60, T = { ArrowLeft: [k, 0], ArrowRight: [-k, 0], ArrowUp: [0, k], ArrowDown: [0, -k] };
      T[f.key] ? (f.preventDefault(), g.current.drag(...T[f.key])) : f.key === "+" || f.key === "=" ? g.current.zoomBy(1.25) : f.key === "-" && g.current.zoomBy(0.8);
    };
    return window.addEventListener("keydown", b), () => window.removeEventListener("keydown", b);
  }, [n]), /* @__PURE__ */ a.createElement("canvas", { className: "street-view", ref: h, "aria-label": r, style: { visibility: n ? "visible" : "hidden" } });
}
function bs({ lang: e }) {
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
const fs = { "en-GB": "en-US", de: "de-DE", es: "es-ES", fr: "fr-FR" }, ne = (e, t) => "$" + t.toLocaleString(fs[e]);
function Pt(e) {
  const t = Math.round(e), o = Math.abs(t), s = Math.floor(o / 60), n = o % 60, r = t < 0 ? "−" : "";
  return s ? `${r}${s}h ${n}m` : `${r}${n}m`;
}
const ws = {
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
}, at = (e, t) => qa[e][t] ?? qa["en-GB"][t] ?? ws[t] ?? t, ks = [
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
], ys = [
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
], oa = (e) => ks[e] ?? "?", yn = ["Pistol", "Shotgun", "Rifle", "Tommy Gun", "Twin Pistols", "Explosives"], En = ["bribe officials", "employ police"], Ua = ["the police", "the FBI"], Es = ["standing", "kneeling", "down"], vs = {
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
}, Va = st.indexOf("L_Took_Money"), Ss = (e) => Va >= 0 && st.indexOf(e) >= Va;
function Cs(e, t) {
  const { lang: o } = e, s = (c) => c >= 0 ? e.person(c) : "?", n = (c) => c >= 0 ? e.place(c) : "?", r = (c) => c === e.me ? R(o, "you", {}) : c > 0 ? e.gang(c) : "?", l = {
    a: t.a,
    b: t.b,
    c: t.c,
    d: t.d,
    a$: ne(o, t.a),
    b$: ne(o, t.b),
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
    weaponA: yn[t.a] ?? "?",
    jobA: En[t.a] ?? "?",
    byA: Ua[t.a] ?? Ua[0],
    deathB: ys[t.b] ?? "?",
    posture: Es[t.c] ?? ""
  };
  switch (t.kind) {
    case "M_Fbi_Came":
      return R(o, `M_Fbi_Came_${t.b === 1 ? 1 : 0}`, l);
    case "M_Missed":
      return R(o, `M_Missed_${t.c === 1 ? 1 : 0}`, l);
    case "G_Fbi_Came":
      return R(o, `G_Fbi_Came_${t.c === 1 ? 1 : 0}`, l);
    case "M_Fbi_Raided_Office":
      return R(o, t.kind, { ...l, bossB: t.b ? R(o, "boss_taken", {}) : "" });
    case "G_Fbi_Raid_Office":
      return R(o, t.kind, { ...l, bossC: t.c ? R(o, "boss_taken", {}) : "" });
    case "M_Spotted":
      return R(o, t.kind, {
        ...l,
        byPb: t.b >= 0 ? R(o, "by_who", { who: s(t.b) }) : "",
        atC: t.c >= 0 ? R(o, "at_place", { where: n(t.c) }) : ""
      });
    case "G_Died":
      return R(o, t.kind, { ...l, ofC: t.c > 0 ? R(o, "of_gang", { gang: r(t.c) }) : "" });
    default:
      return R(o, t.kind, l);
  }
}
const vn = {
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
}, Ns = {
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
}, Ms = {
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
}, Ls = {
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
}, Fs = { "en-GB": vn, de: Ns, es: Ms, fr: Ls };
function R(e, t, o) {
  return (Fs[e][t] ?? vn[t] ?? vs[t] ?? t).replace(/\{(\w+\$?)\}/g, (n, r) => String(o[r] ?? ""));
}
function de(e, t) {
  const { lang: o } = e, s = (l) => st[l] ?? "L_None", n = {
    a: t.a,
    b: t.b,
    c: t.c,
    d: t.d,
    a$: ne(o, t.a),
    b$: ne(o, t.b),
    d$: ne(o, t.d),
    bhm: Pt(t.b),
    chm: Pt(t.c)
  }, r = () => e.place(t.a);
  switch (t.kind) {
    case "L_None":
      return "";
    case "L_Opened":
    case "M_Opened":
      return R(o, t.kind, { type: e.type(t.a) });
    case "L_Refused_Pay":
      return R(o, t.kind, { owner: t.b >= 0 ? e.person(t.b) : R(o, "the_owner", {}) });
    case "L_Looked_Over": {
      const l = (m) => m === e.me ? R(o, "you", {}) : e.gang(m), c = t.b > 0 ? R(o, "owned_by", { who: l(t.b) }) : t.c > 0 ? R(o, "paying_to", { ...n, who: l(t.c) }) : R(o, "paying_nobody", {});
      return R(o, t.kind, { place: r(), standing: c });
    }
    case "L_Found_Hidden":
      return R(o, t.kind, { place: r(), hidden: e.building(t.b) });
    case "L_Nobody_Hiring":
      return t.b >= 0 ? R(o, "L_Nobody_Hiring_Else", { place: r(), else: e.place(t.b) }) : R(o, t.kind, { place: r() });
    case "L_Signed_On":
      return R(o, t.b === 1 ? "L_Signed_On_1" : "L_Signed_On_n", n);
    case "L_Patrolled":
      return R(o, t.b === 1 ? "L_Patrolled_1" : "L_Patrolled_n", n);
    case "L_Continuing":
      return R(o, t.kind, { ...n, order: at(o, Ae[t.a]) });
    case "F_Needs_Free":
      return R(o, t.b === 1 ? "F_Needs_Free_1" : "F_Needs_Free_n", { ...n, free: R(o, t.c === 1 ? "available" : "free", {}) });
    case "F_Never_Started":
      return R(o, t.kind, { inner: de(e, { kind: s(t.a), a: t.b, b: t.c, c: t.d, d: 0 }) });
    case "M_Uncovered":
      return R(o, t.kind, { hiddenB: e.building(t.b) });
    case "M_Order_Failed":
    case "M_Order_Cut_Short":
    case "M_Queued_Waiting":
      return R(o, t.kind, {
        order: at(o, Ae[t.a]),
        inner: de(e, { kind: s(t.b), a: t.c, b: t.d, c: 0, d: 0 })
      });
    default:
      return Ss(t.kind) ? Cs(e, t) : R(o, t.kind, { ...n, place: t.a >= 0 ? r() : "" });
  }
}
function me(e, t) {
  const { lang: o } = e, s = { a: t.a, b: t.b, c: t.c, d: t.d, a$: ne(o, t.a), b$: ne(o, t.b) }, n = t.kind;
  switch (n) {
    case "Y_Accepted":
    case "Y_Only_People":
    case "Y_No_Time_Trim":
    case "Y_No_Time":
      return R(o, n, { ...s, lt: e.person(t.a) });
    case "Y_Back_On_Street":
    case "Y_Promoted":
      return R(o, n, { pa: e.person(t.a) });
    case "Y_Joined":
    case "Y_Already_In":
      return R(o, n, { pa: e.person(t.a), crewB: e.crew(t.b) });
    case "Y_At_Most":
      return R(o, t.b === 1 ? "Y_At_Most_1" : "Y_At_Most_n", { ...s, order: at(o, Ae[t.a]) });
    case "Y_Bought":
      return R(o, n, { vehicle: R(o, `V_${t.a}`, {}) });
    case "Y_Staffing":
      return de(e, { kind: st[t.a] ?? "L_None", a: t.b, b: t.c, c: t.d, d: 0 });
    case "Y_Weapon_Bought":
      return R(o, n, { weaponA: yn[t.a] ?? "?" });
    case "Y_Job_Queued":
      return R(o, n, { jobA: En[t.a] ?? "?", pb: t.b >= 0 ? e.person(t.b) : "" });
    case "Y_Street_Given": {
      const r = t.c === 1 ? e.person(t.b) : R(o, "street_men", { n: t.c }), l = t.d >= 0 ? e.person(t.d) : "", c = R(o, ["", "street_kill", "street_assault", "street_tail", "street_go"][t.a] ?? "street_go", { pd: l });
      return R(o, n, { subject: r, what: c });
    }
    default:
      return R(o, n, s);
  }
}
function Ka(e, t) {
  return R(e, `V_${t}`, {});
}
const Ja = 10;
function As(e, t, o, s) {
  const n = fe(e, t);
  return { crews: n, orders: n.flatMap((r) => r.orders.map((l) => gn(e, l))), last: rt(e, t), pool: o, messages: s };
}
function Za({ t: e, x: t, o, onCancel: s, onShow: n }) {
  const r = tt[o.kind]?.target === "person" && o.person >= 0 ? t.person(o.person) : o.targets.length === 1 ? t.place(o.targets[0]) : o.point ? e("o_point") : e("o_sites", { n: o.targets.length }), l = o.finished >= 0 ? kn(e, o.finished) : null;
  return /* @__PURE__ */ a.createElement("li", { className: `order-line st-${o.state}` }, /* @__PURE__ */ a.createElement("button", { className: "link", onClick: n }, at(t.lang, o.kind)), /* @__PURE__ */ a.createElement("span", { className: "where" }, " · ", r), /* @__PURE__ */ a.createElement("span", { className: "state" }, " · ", e(`st_${o.state}`), o.estimate > 0 && o.state === "queued" ? ` · ${Pt(o.estimate)}` : "", l ? ` · ${e("o_done_at", { day: l.day, time: l.time })}` : "", o.assigned.length ? ` · ${o.assigned.map((c) => t.person(c)).join(", ")}` : ""), s && /* @__PURE__ */ a.createElement("button", { className: "mini", onClick: s, title: e("o_cancel"), "aria-label": e("o_cancel") }, "×"), o.fail.kind !== "L_None" && /* @__PURE__ */ a.createElement("div", { className: "fail" }, de(t, o.fail)), o.results.length > 0 && /* @__PURE__ */ a.createElement("ul", { className: "results" }, o.results.map((c, m) => /* @__PURE__ */ a.createElement("li", { key: m }, de(t, c)))));
}
function Ts({ t: e, x: t, core: o, view: s, running: n, onPerson: r, onNewOrder: l, onChanged: c, onClose: m, onShow: w }) {
  const _ = (p, h, g = 0) => c(le(o, p, h, g)), u = (p) => o.hs_get(F.person, p, te.pay), i = (p, h) => /* @__PURE__ */ a.createElement("li", { key: p, className: "man" }, /* @__PURE__ */ a.createElement("button", { className: "link", onClick: () => r(p) }, t.person(p)), /* @__PURE__ */ a.createElement("span", { className: "pay" }, " ", ne(t.lang, u(p))), /* @__PURE__ */ a.createElement("span", { className: "acts" }, /* @__PURE__ */ a.createElement("button", { className: "mini", title: e("o_pay_down"), "aria-label": e("o_pay_down"), onClick: () => _(K.setPay, p, Math.max(0, u(p) - Ja)) }, "−"), /* @__PURE__ */ a.createElement("button", { className: "mini", title: e("o_pay_up"), "aria-label": e("o_pay_up"), onClick: () => _(K.setPay, p, u(p) + Ja) }, "+"), h ? /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => _(K.moveToPool, p) }, e("o_to_pool")) : s.crews.map((g) => /* @__PURE__ */ a.createElement("button", { key: g.slot, className: "mini wide", onClick: () => _(K.moveToCrew, p, g.slot) }, e("o_to_crew", { crew: ge(g) }))), /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => _(K.promote, p) }, e("o_promote")), /* @__PURE__ */ a.createElement("button", { className: "mini wide danger", onClick: () => _(K.sack, p) }, e("o_sack"))));
  return /* @__PURE__ */ a.createElement("aside", { className: "drawer crews-panel", "aria-label": e("o_title") }, /* @__PURE__ */ a.createElement("header", null, /* @__PURE__ */ a.createElement("h2", null, e("o_title")), /* @__PURE__ */ a.createElement("button", { className: "close", onClick: m, "aria-label": e("pc_close") }, "×")), s.crews.map((p) => {
    const h = s.orders.filter((b) => b.crew === p.slot), g = Math.max(1, p.men) * Tt;
    return /* @__PURE__ */ a.createElement("section", { key: p.slot }, /* @__PURE__ */ a.createElement("h3", null, ge(p), " ", /* @__PURE__ */ a.createElement("small", null, "· ", e("o_lt"), " ", /* @__PURE__ */ a.createElement("button", { className: "link", onClick: () => r(p.lieutenant) }, t.person(p.lieutenant)))), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("o_crew_time", { used: p.timeUsed.toLocaleString(), cap: g.toLocaleString(), men: p.men })), /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("o_cars", { s: p.speedsters, c: p.coupes, t: p.trucks })), /* @__PURE__ */ a.createElement("div", { className: "row cars" }, Xo.map((b) => /* @__PURE__ */ a.createElement(
      "button",
      {
        key: b.kind,
        className: "mini wide",
        onClick: () => {
          const f = o.hs_get(F.gang, ce(o), $.cash);
          window.confirm(e("o_buy_confirm", { name: Ka(t.lang, b.kind), cost: ne(t.lang, b.cost), team: ge(p), cash: ne(t.lang, f) })) && _(K.buyVehicle, b.kind, p.slot);
        }
      },
      e("o_buy", { name: Ka(t.lang, b.kind), cost: ne(t.lang, b.cost) })
    ))), /* @__PURE__ */ a.createElement("p", { className: "sum" }, p.arms.some((b) => b > 0) ? e("o_arms", { list: p.arms.map((b, f) => b ? `${b} × ${e(`w_${f}`)}` : "").filter(Boolean).join(", ") }) : e("o_arms_none")), /* @__PURE__ */ a.createElement("div", { className: "row cars" }, pn.map((b) => /* @__PURE__ */ a.createElement(
      "button",
      {
        key: b.kind,
        className: "mini wide",
        onClick: () => {
          const f = o.hs_get(F.gang, ce(o), $.cash);
          window.confirm(e("o_buy_weapon_confirm", { name: e(`w_${b.kind}`), cost: ne(t.lang, b.cost), team: ge(p), cash: ne(t.lang, f) })) && _(K.buyWeapon, b.kind, p.slot);
        }
      },
      e("o_buy_weapon", { name: e(`w_${b.kind}`), cost: ne(t.lang, b.cost) })
    ))), /* @__PURE__ */ a.createElement("ul", { className: "men" }, p.members.length ? p.members.map((b) => i(b, p)) : /* @__PURE__ */ a.createElement("li", null, e("o_none"))), /* @__PURE__ */ a.createElement("h4", null, e("o_orders")), /* @__PURE__ */ a.createElement("ul", { className: "orders" }, h.length ? h.map((b) => /* @__PURE__ */ a.createElement(
      Za,
      {
        key: b.slot,
        t: e,
        x: t,
        o: b,
        onShow: () => w(b),
        onCancel: ["done", "failed", "cancelled"].includes(b.state) ? void 0 : () => _(K.cancel, b.slot)
      }
    )) : /* @__PURE__ */ a.createElement("li", null, e("o_none"))), /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { className: "main", onClick: () => l(p.slot) }, e("o_new")), /* @__PURE__ */ a.createElement("button", { className: "main danger", onClick: () => _(K.demote, p.slot) }, e("o_demote"))));
  }), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("o_pool")), /* @__PURE__ */ a.createElement("ul", { className: "men" }, s.pool.length ? s.pool.map((p) => i(p, null)) : /* @__PURE__ */ a.createElement("li", null, e("o_none")))), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("o_last")), /* @__PURE__ */ a.createElement("ul", { className: "orders" }, s.last.length ? s.last.map((p, h) => /* @__PURE__ */ a.createElement(a.Fragment, { key: h }, /* @__PURE__ */ a.createElement(Za, { t: e, x: t, o: p, onShow: () => w(p) }), /* @__PURE__ */ a.createElement("li", { className: "again" }, /* @__PURE__ */ a.createElement(
    "button",
    {
      className: "mini wide",
      disabled: n,
      onClick: () => c(le(o, K.repeat, p.slot))
    },
    e("o_again")
  )))) : /* @__PURE__ */ a.createElement("li", null, e("o_none")))), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("o_messages")), /* @__PURE__ */ a.createElement("ul", { className: "messages" }, s.messages.length ? s.messages.map((p, h) => /* @__PURE__ */ a.createElement("li", { key: h }, de(t, p))) : /* @__PURE__ */ a.createElement("li", null, e("o_no_messages")))));
}
const Bs = be.map((e, t) => ({ id: t, name: e, cost: bo[t], cls: go[t] })).filter((e) => e.cost > 0 && ["commercial", "industrial", "illegal"].includes(e.cls)).sort((e, t) => e.name.localeCompare(t.name));
function Ps({ t: e, x: t, core: o, crews: s, draft: n, setDraft: r, selectedBuilding: l, selectedBlock: c, selectedPerson: m, onIssued: w, onClose: _ }) {
  const u = tt[n.kind], [i, p] = a.useState(null), h = a.useMemo(() => fn(o, n), [o, n]), g = (y) => {
    p(null), r({ ...n, ...y });
  }, b = (y) => g({ ...Ce(n.crew, y), manpower: Math.min(n.manpower, tt[y].max) }), f = s.find((y) => y.slot === n.crew), k = u.target === "person" ? e("job_pick_person") : u.target === "point" ? e("job_pick_point") : u.target === "area" ? e("job_pick_area") : e("job_pick_building"), T = () => {
    const y = Ot(o, n);
    p(y), y.ok && w(y);
  };
  return /* @__PURE__ */ a.createElement("aside", { className: "card job-card", "aria-label": e("job_title") }, /* @__PURE__ */ a.createElement("header", null, /* @__PURE__ */ a.createElement("h3", null, e("job_title")), /* @__PURE__ */ a.createElement("button", { className: "close", onClick: _, "aria-label": e("job_close") }, "×")), /* @__PURE__ */ a.createElement("div", { className: "fields" }, /* @__PURE__ */ a.createElement("label", null, e("job_crew"), /* @__PURE__ */ a.createElement("select", { value: n.crew, onChange: (y) => g({ crew: Number(y.target.value) }) }, s.map((y) => /* @__PURE__ */ a.createElement("option", { key: y.slot, value: y.slot }, ge(y))))), /* @__PURE__ */ a.createElement("label", null, e("job_kind"), /* @__PURE__ */ a.createElement("select", { value: n.kind, onChange: (y) => b(y.target.value) }, Ae.map((y) => /* @__PURE__ */ a.createElement("option", { key: y, value: y }, at(t.lang, y))))), /* @__PURE__ */ a.createElement("label", null, e("job_men"), /* @__PURE__ */ a.createElement(
    "input",
    {
      type: "number",
      min: 1,
      max: u.max,
      value: n.manpower,
      onChange: (y) => g({ manpower: Math.max(1, Math.min(u.max, Math.trunc(Number(y.target.value) || 1))) })
    }
  ), /* @__PURE__ */ a.createElement("small", null, " ", e("job_men_note", { max: u.max, have: f ? f.members.length + 1 : 0 }))), n.kind === "donate" && /* @__PURE__ */ a.createElement("label", null, e("job_amount"), /* @__PURE__ */ a.createElement(
    "input",
    {
      type: "number",
      min: 0,
      step: 10,
      value: n.amount < 0 ? "" : n.amount,
      onChange: (y) => g({ amount: y.target.value === "" ? -1 : Math.max(0, Math.trunc(Number(y.target.value))) })
    }
  )), n.kind === "adjust" && /* @__PURE__ */ a.createElement("label", null, e("job_level"), /* @__PURE__ */ a.createElement(
    "input",
    {
      type: "number",
      min: 0,
      max: 200,
      step: 10,
      value: n.level < 0 ? "" : n.level,
      onChange: (y) => g({ level: y.target.value === "" ? -1 : Math.max(0, Math.min(200, Math.trunc(Number(y.target.value)))) })
    }
  )), n.kind === "setUp" && /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement("label", null, e("job_business"), /* @__PURE__ */ a.createElement("select", { value: n.business, onChange: (y) => g({ business: Number(y.target.value) }) }, /* @__PURE__ */ a.createElement("option", { value: -1 }, "—"), Bs.map((y) => /* @__PURE__ */ a.createElement("option", { key: y.id, value: y.id }, y.name, " · ", ne(t.lang, y.cost))))), /* @__PURE__ */ a.createElement("div", { className: "pickrow" }, e("job_front"), ": ", n.front >= 0 ? t.place(n.front) : "—", /* @__PURE__ */ a.createElement("button", { className: "mini wide", disabled: l < 0, onClick: () => g({ front: l }) }, e("job_front_pick")))), n.kind === "recruit" && /* @__PURE__ */ a.createElement("label", { className: "check" }, /* @__PURE__ */ a.createElement(
    "input",
    {
      type: "checkbox",
      checked: n.business === $a,
      onChange: (y) => g({ business: y.target.checked ? $a : -1 })
    }
  ), " ", e("job_lawyer")), (n.kind === "smashUp" || n.kind === "torch" || n.kind === "bomb") && /* @__PURE__ */ a.createElement("label", { className: "check" }, /* @__PURE__ */ a.createElement(
    "input",
    {
      type: "checkbox",
      checked: n.isPublic,
      onChange: (y) => g({ isPublic: y.target.checked })
    }
  ), " ", e("job_public")), /* @__PURE__ */ a.createElement("label", { className: "check" }, /* @__PURE__ */ a.createElement("input", { type: "checkbox", checked: n.repeat, onChange: (y) => g({ repeat: y.target.checked }) }), " ", e("job_repeat"))), /* @__PURE__ */ a.createElement("p", { className: "hint" }, k), /* @__PURE__ */ a.createElement("div", { className: "pickrow" }, u.target === "person" && /* @__PURE__ */ a.createElement(
    "button",
    {
      className: "mini wide",
      disabled: m < 0 || n.person === m,
      onClick: () => g({ person: m })
    },
    e("job_add_person")
  ), u.target !== "point" && u.target !== "person" && /* @__PURE__ */ a.createElement(
    "button",
    {
      className: "mini wide",
      disabled: l < 0 || n.buildings.includes(l),
      onClick: () => g({ buildings: u.target === "building" ? [l] : [...n.buildings, l] })
    },
    e("job_add")
  ), u.target === "area" && /* @__PURE__ */ a.createElement(
    "button",
    {
      className: "mini wide",
      disabled: c < 0 || n.blocks.includes(c),
      onClick: () => g({ blocks: [...n.blocks, c] })
    },
    e("job_block")
  ), /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => g({ buildings: [], blocks: [], point: null, person: -1 }) }, e("job_clear"))), /* @__PURE__ */ a.createElement("ul", { className: "targets" }, n.buildings.map((y) => /* @__PURE__ */ a.createElement("li", { key: `b${y}` }, t.place(y), " ", /* @__PURE__ */ a.createElement(
    "button",
    {
      className: "mini",
      "aria-label": e("job_remove"),
      onClick: () => g({ buildings: n.buildings.filter((H) => H !== y) })
    },
    "×"
  ))), n.blocks.map((y) => /* @__PURE__ */ a.createElement("li", { key: `k${y}` }, e("o_block", { n: y }), " ", /* @__PURE__ */ a.createElement(
    "button",
    {
      className: "mini",
      "aria-label": e("job_remove"),
      onClick: () => g({ blocks: n.blocks.filter((H) => H !== y) })
    },
    "×"
  ))), n.person >= 0 && /* @__PURE__ */ a.createElement("li", null, e("job_person", { name: t.person(n.person) }), " ", /* @__PURE__ */ a.createElement(
    "button",
    {
      className: "mini",
      "aria-label": e("job_remove"),
      onClick: () => g({ person: -1 })
    },
    "×"
  )), n.point && /* @__PURE__ */ a.createElement("li", null, e("o_point"), " (", Math.round(n.point.x / 256), ", ", Math.round(n.point.y / 256), " m)")), h && /* @__PURE__ */ a.createElement("p", { className: "estimate" }, h.order.targets.length > 0 || h.order.point ? e("job_estimate", { time: Pt(h.order.estimate) }) : "", h.order.cost > 0 ? ` · ${e("job_cost", { cost: ne(t.lang, h.order.cost) })}` : "", h.order.targets.length > 1 ? ` · ${e("o_sites", { n: h.order.targets.length })}` : "", !h.hasTime && (h.order.targets.length > 0 || h.order.point) ? ` · ${e("job_no_time")}` : "", h.staffing.kind !== "L_None" ? ` · ${de(t, h.staffing)}` : ""), i && /* @__PURE__ */ a.createElement("p", { className: i.ok ? "reply ok" : "reply bad", role: "status" }, me(t, i)), i && i.kind === "Y_No_Time_Trim" && i.kept.length > 0 && /* @__PURE__ */ a.createElement("div", { className: "pickrow" }, /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => g({ buildings: i.kept, blocks: [] }) }, e("job_take_kept", { n: i.kept.length }))), /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { className: "main", onClick: _ }, e("job_close")), /* @__PURE__ */ a.createElement("button", { className: "main", onClick: T }, e("job_issue"))));
}
function Rs({ t: e, x: t, core: o, gang: s, tick: n, onPerson: r, onChanged: l, onClose: c }) {
  const m = a.useMemo(() => ({
    lawyer: o.hs_get(F.gang, s, Ta.lawyer),
    free: o.hs_get(F.gang, s, Ta.lawyerFree),
    jobs: Eo(o, s),
    lists: vo(o, s),
    cases: Rt(o).filter((i) => i.gang === s),
    zeal: o.hs_count(ot.fbiZeal),
    cash: o.hs_get(F.gang, s, $.cash)
  }), [o, s, n]), w = (i, p, h = 0) => l(le(o, i, p, h)), _ = (i) => /* @__PURE__ */ a.createElement("button", { className: "link", key: i, onClick: () => r(i) }, t.person(i)), u = (i, p) => /* @__PURE__ */ a.createElement("li", { key: i, className: "man" }, _(i), " ", /* @__PURE__ */ a.createElement("small", null, "· ", e(`role_${So(o, i)}`)), /* @__PURE__ */ a.createElement("span", { className: "acts" }, /* @__PURE__ */ a.createElement("button", { className: "mini wide", disabled: m.lawyer < 0, onClick: () => w(K.lawyerJob, p, i) }, e(p === 0 ? "law_bribe" : "law_employ"))));
  return /* @__PURE__ */ a.createElement("aside", { className: "drawer law-panel", "aria-label": e("law_title") }, /* @__PURE__ */ a.createElement("header", null, /* @__PURE__ */ a.createElement("h2", null, e("law_title")), /* @__PURE__ */ a.createElement("button", { className: "close", onClick: c, "aria-label": e("pc_close") }, "×")), /* @__PURE__ */ a.createElement("section", null, m.lawyer < 0 ? /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("law_none")) : /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement("p", { className: "sum" }, e("law_lawyer", { name: t.person(m.lawyer) }), " · ", m.free ? e("law_free") : e("law_busy"), " · ", ne(t.lang, m.cash)), /* @__PURE__ */ a.createElement("h3", null, e("law_jobs")), /* @__PURE__ */ a.createElement("ul", { className: "orders" }, m.jobs.length ? m.jobs.map((i) => /* @__PURE__ */ a.createElement("li", { key: i.slot }, e("law_job_line", {
    job: e(`law_job_${i.kind}`),
    targets: i.targets.map((p) => t.person(p)).join(", "),
    working: i.working ? e("law_working") : ""
  }))) : /* @__PURE__ */ a.createElement("li", null, e("law_no_jobs"))), m.jobs.length > 0 && /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { className: "main danger", onClick: () => w(K.cancelLawyer, 0) }, e("law_cancel"))))), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("law_officials")), /* @__PURE__ */ a.createElement("ul", { className: "men" }, m.lists.bribe.length ? m.lists.bribe.map((i) => u(i, 0)) : /* @__PURE__ */ a.createElement("li", null, e("law_nobody"))), /* @__PURE__ */ a.createElement("h3", null, e("law_police")), /* @__PURE__ */ a.createElement("ul", { className: "men" }, m.lists.employ.length ? m.lists.employ.map((i) => u(i, 1)) : /* @__PURE__ */ a.createElement("li", null, e("law_nobody")))), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("law_cases")), /* @__PURE__ */ a.createElement("ul", { className: "orders" }, m.cases.length ? m.cases.map((i) => /* @__PURE__ */ a.createElement("li", { key: i.slot }, e("law_case", {
    who: t.person(i.defendant),
    crime: oa(i.crime),
    status: e(`cs_${i.status}`),
    weeks: i.status === "awaiting" ? e("law_weeks", { n: i.weeks }) : ""
  }), i.judgeBribed ? e("law_judge_bribed") : "")) : /* @__PURE__ */ a.createElement("li", null, e("law_no_cases")))), /* @__PURE__ */ a.createElement("section", null, /* @__PURE__ */ a.createElement("h3", null, e("law_wanted")), /* @__PURE__ */ a.createElement("ul", { className: "men" }, m.lists.wanted.length ? m.lists.wanted.map((i) => {
    const p = cn(o, i);
    return /* @__PURE__ */ a.createElement("li", { key: i }, _(i), " ", e("law_wanted_line", { who: "", n: p.wanted, warrant: p.warrant ? e("law_warrant") : "" }));
  }) : /* @__PURE__ */ a.createElement("li", null, e("law_no_wanted"))), /* @__PURE__ */ a.createElement("p", { className: "sum" }, m.zeal < 0 ? e("law_fbi_none") : e("law_fbi", { n: m.zeal }))));
}
const Ct = {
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
      beaten: 0,
      arrested: 0,
      cases: 0,
      messages: 1,
      citizen: "active",
      hood: "active"
    },
    {
      draws: 229435,
      cash: 4173,
      orders: [["kill", "failed", "Searched all week but never found Brendan Dolan."]],
      crimes: 1,
      dead: 0,
      beaten: 0,
      arrested: 0,
      cases: 0,
      messages: 6,
      citizen: "active",
      hood: "active"
    },
    { draws: 228492, cash: 3701, orders: [], crimes: 1, dead: 0, beaten: 0, arrested: 0, cases: 0, messages: 0, citizen: "active", hood: "active" }
  ]
}, Os = 65;
function Sn(e, t) {
  let o = -1;
  for (let s = 0; s < 4e4; s++) if (e.hs_get(F.building, s, 6) === 0 && ++o === t) return s;
  return -1;
}
function sa(e, t) {
  const o = e.hs_count(O.people);
  for (let s = 0; s < o; s++) if (e.hs_get(F.person, s, 0) === t) return s;
  return -1;
}
function Cn(e, t = () => performance.now()) {
  const o = [], s = [], n = [], r = {}, l = /^week 1: assault (state|reason)$|^week \d: crimes on file$|^week 2: kill reason$/, c = (C, E, v, G = "exact") => {
    G !== "info" && l.test(C) && (G = "info", C += " (v0.7.1 follow range)");
    const Q = String(E), X = String(v), ue = G === "info" ? !0 : G === "20%" ? Math.abs(Number(E) - Number(v)) <= 0.2 * Math.abs(Number(v)) : Q === X;
    o.push({ label: C, got: Q, want: X, mode: G, ok: ue });
  };
  e.hs_new_game(1932, 1932, 40, 32);
  const m = Xe(e, 1932), w = Yt(e), _ = ce(e), u = {
    lang: "en-GB",
    me: _,
    place: (C) => jt(e, m, w, C),
    building: (C) => Te(e, C),
    person: (C) => pe(e, C),
    gang: (C) => `The ${nt[e.hs_get(F.gang, C, $.surname)]} Gang`,
    crew: (C) => ge({ nameFirst: e.hs_get(re.crews, C, ae.nameFirst) }),
    type: (C) => be[C] ?? "?"
  }, i = fe(e, _)[0].slot, p = e.hs_get(F.gang, _, $.office), h = e.hs_get(F.building, p, 1), g = sa(e, Ct.setup.citizen), b = sa(e, Ct.setup.rivalHood), f = Sn(e, Ct.setup.smash);
  c("citizen (1.2.91 number 14261) found", g >= 0 ? "yes" : "no", "yes"), c("rival hood (1.2.91 number 17632) found", b >= 0 ? "yes" : "no", "yes"), c("smash-up site (1.2.91 number 1586) found", f >= 0 ? "yes" : "no", "yes"), r.citizen = g, r.rivalHood = b, r.smash = f, r.office = p, r.buyShotgun = me(u, le(e, K.buyWeapon, 1, i)), r.buyPistol = me(u, le(e, K.buyWeapon, 0, -1)), c("buy a shotgun for the crew", r.buyShotgun, "Bought a Shotgun."), c("buy a pistol for the office", r.buyPistol, "Bought a Pistol."), c("crew shotguns", e.hs_get(re.crews, i, 14), 1);
  const k = (C, E) => {
    const v = Ot(e, E);
    r[C] = v.ok ? "ok" : me(u, v), c(`${C}: reply`, me(u, v), v.ok ? me(u, v) : "(refused)", "info");
  };
  k("extort", { ...Ce(i, "extort"), blocks: [h] }), k("assault", { ...Ce(i, "assault"), person: g }), k("smashUp", { ...Ce(i, "smashUp"), buildings: [f] });
  const T = (C) => C < 0 ? "missing" : et[e.hs_get(F.person, C, V.status)] ?? "?";
  let y = 0;
  const H = (C) => {
    e.hs_launch_week();
    const E = t();
    e.hs_finish_week(), s.push(Math.round(t() - E));
    const v = dn(e, y), G = v.seq - y;
    y = v.seq;
    const Q = e.hs_count(O.people);
    let X = 0, ue = 0, A = 0;
    for (let j = 0; j < Q; j++) {
      const J = et[e.hs_get(F.person, j, V.status)];
      J === "dead" ? X++ : J === "beaten" ? ue++ : (J === "arrested" || J === "onTrial" || J === "jailed") && A++;
    }
    const I = rt(e, _), P = {
      week: C,
      draws: e.hs_count(O.drawsWeek),
      cash: e.hs_get(F.gang, _, $.cash),
      orders: I.map((j) => [j.kind, j.state, j.fail.kind === "L_None" ? "" : de(u, j.fail)]),
      crimes: e.hs_count(ot.crimes),
      dead: X,
      beaten: ue,
      arrested: A,
      cases: Rt(e).length,
      messages: e.hs_count(Os),
      effects: G,
      citizen: T(g),
      hood: T(b)
    };
    n.push(P);
    const N = Ct.weeks[C - 1];
    c(`week ${C}: random draws`, P.draws, N.draws, "20%"), c(`week ${C}: cash (1.2.91 books business income, item 8)`, P.cash, N.cash, "info"), c(`week ${C}: orders`, P.orders.length, N.orders.length), N.orders.forEach((j, J) => {
      const se = P.orders.find((xt) => xt[0] === j[0]);
      c(`week ${C}: ${j[0]} state`, se?.[1] ?? "missing", j[1]), c(`week ${C}: ${j[0]} reason`, se?.[2] ?? "missing", j[2]);
    }), c(`week ${C}: crimes on file`, P.crimes, N.crimes), c(`week ${C}: dead`, P.dead, N.dead), c(`week ${C}: beaten`, P.beaten, N.beaten), c(`week ${C}: arrested, on trial or jailed`, P.arrested, N.arrested), c(`week ${C}: court cases`, P.cases, N.cases), c(`week ${C}: messages`, P.messages, N.messages, "info"), c(`week ${C}: citizen`, P.citizen, N.citizen), c(`week ${C}: rival hood`, P.hood, N.hood), c(`week ${C}: effects drawn`, P.effects, "-", "info");
  };
  H(1), k("kill", { ...Ce(i, "kill"), person: b }), H(2), H(3);
  const Y = o.filter((C) => !C.ok).length;
  return { schema: "ada-hood-smoke7/1", rows: o, passed: o.length - Y, failed: Y, weeks: n, weekMs: s, setup: r };
}
function Ys({ t: e, canContinue: t, ready: o, onContinue: s, onNew: n }) {
  const r = (l, c) => /* @__PURE__ */ a.createElement("button", { key: l, className: "menu-item", disabled: !0, title: c }, /* @__PURE__ */ a.createElement("span", null, e(l)), /* @__PURE__ */ a.createElement("small", null, c));
  return /* @__PURE__ */ a.createElement("div", { className: "overlay open start-menu", role: "dialog", "aria-modal": "true", "aria-labelledby": "menu-title" }, /* @__PURE__ */ a.createElement("div", { className: "box" }, /* @__PURE__ */ a.createElement("h2", { id: "menu-title" }, e("title")), /* @__PURE__ */ a.createElement("p", { className: "menu-sub" }, e("subtitle")), /* @__PURE__ */ a.createElement("nav", { className: "menu-list" }, /* @__PURE__ */ a.createElement("button", { className: "menu-item live", disabled: !t, onClick: s, autoFocus: t }, /* @__PURE__ */ a.createElement("span", null, e("m_continue")), !t && /* @__PURE__ */ a.createElement("small", null, e("m_this_session"))), /* @__PURE__ */ a.createElement("button", { className: "menu-item live", disabled: !o, onClick: n, autoFocus: !t }, /* @__PURE__ */ a.createElement("span", null, e("m_new"))), r("m_load", e("m_unassigned")), r("m_tutorials", e("m_out")), r("m_hof", e("later", { n: 8 })), r("m_leaderboard", e("later", { n: 8 })), r("m_how", e("m_unassigned")), r("m_credits", e("m_unassigned")))));
}
function js(e, t) {
  let o = -1;
  for (let s = 0; s < 4e4; s++)
    if (e.hs_get(F.building, s, 6) === 0 && ++o === t) return s;
  return -1;
}
const xs = 33, Gs = [
  { draws: 254050, cash: 5308, wages: 836 },
  { draws: 229972, cash: 4022, wages: 836 },
  { draws: 228697, cash: 3186, wages: 836 },
  { draws: 231961, cash: 2266, wages: 920 }
];
function Nn(e, t = () => performance.now()) {
  const o = [], s = [], n = (A, I, P, N = "exact") => {
    const j = String(I), J = String(P), se = N === "info" ? !0 : N === "20%" ? Math.abs(Number(I) - Number(P)) <= 0.2 * Math.abs(Number(P)) : j === J;
    o.push({ label: A, got: j, want: J, mode: N, ok: se });
  };
  e.hs_new_game(1932, 1932, 40, 32);
  const r = Xe(e, 1932), l = Yt(e), c = ce(e), m = {
    lang: "en-GB",
    me: c,
    place: (A) => jt(e, r, l, A),
    building: (A) => Te(e, A),
    person: (A) => pe(e, A),
    gang: (A) => `The ${nt[e.hs_get(F.gang, A, $.surname)]} Gang`,
    crew: (A) => ge({ nameFirst: e.hs_get(re.crews, A, ae.nameFirst) }),
    type: (A) => be[A] ?? "?"
  }, w = (A) => js(e, A), _ = fe(e, c)[0].slot, u = e.hs_get(F.gang, c, $.office);
  n("lieutenant", pe(e, fe(e, c)[0].lieutenant), "Luigi Romano"), n("office (1.2.91 number 4576)", u, w(4576));
  const i = (A, I, P, N) => {
    const j = { ...Ce(_, I.kind), ...I }, J = fn(e, j);
    P !== null && n(`${A}: estimate (minutes)`, J ? J.order.estimate : -1, P);
    const se = Ot(e, j);
    return n(`${A}: reply`, me(m, se), N), { preview: J, reply: se };
  }, p = (A) => {
    let I = null;
    for (let P = 0; P < 512; P++) {
      if (e.hs_get(re.order, P, D.gang) !== c || Ae[e.hs_get(re.order, P, D.kind)] !== A) continue;
      const N = gn(e, P);
      (!I || N.id > I.id) && (I = N);
    }
    return I;
  }, h = (A) => rt(e, c).find((I) => I.kind === A), g = (A) => A ? A.results.map((I) => de(m, I)) : [], b = (A) => {
    const I = t();
    e.hs_finish_week(), s.push(Math.round(t() - I));
    const P = Gs[A - 1];
    n(`week ${A}: cash (1.2.91 less business income, item 8)`, e.hs_get(F.gang, c, $.cash), P.cash), n(`week ${A}: wages`, e.hs_get(F.gang, c, $.wages), P.wages), n(`week ${A}: random draws`, e.hs_count(O.drawsWeek), P.draws, "20%");
  }, f = (A, I, P) => {
    const N = h(A);
    n(`${I}: state`, N?.state ?? "missing", "done"), n(`${I}: done at minute (1.2.91 with cars)`, N?.finished ?? -1, P, "info");
  }, k = (A, I, P) => {
    const N = g(h(A));
    P.forEach((j, J) => n(`${I}: result ${J + 1}`, N[J] ?? "(none)", j)), N.length !== P.length && n(`${I}: results`, N.length, P.length);
  };
  i("collect 1407, 1578", { kind: "collect", buildings: [w(1407), w(1578)] }, 312, "Luigi Romano accepted the order.");
  const T = p("collect");
  n("collect: route", T ? T.targets.map((A) => A === w(1578) ? 1578 : A === w(1407) ? 1407 : A).join(" then ") : "", "1578 then 1407");
  const y = i("buy 1411", { kind: "buy", buildings: [w(1411)] }, 359, "Luigi Romano accepted the order.");
  n("buy 1411: price", y.preview?.order.cost ?? -1, 160), i("explore block 413", { kind: "explore", blocks: [413] }, 340, "Luigi Romano accepted the order."), n("explore: sites", p("explore")?.targets.length ?? 0, 5), i("recruit block 413", { kind: "recruit", blocks: [413] }, null, "Nothing there for that order."), i(
    "clear streets block 413",
    { kind: "clearStreets", blocks: [413] },
    null,
    "Clearing the streets needs the mayor or the police chief on your side (bribed)."
  ), i("explore with 3 men", { kind: "explore", blocks: [413], manpower: 3 }, null, "Luigi Romano has only 2 people."), e.hs_launch_week();
  const H = (A) => {
    const I = p(A);
    return I && I.assigned.length ? pe(e, I.assigned[0]) : I?.state ?? "";
  };
  n("week 1 hand-out: collect", H("collect"), "Sal Rinaldi"), n("week 1 hand-out: buy", H("buy"), "Luigi Romano"), n("week 1 hand-out: explore", H("explore"), "queued"), b(1), f("buy", "buy", 498), f("collect", "collect", 552), f("explore", "explore", 1321), k("collect", "collect", [
    "Collected $152 from Apartment Block on Cermak St at Wood Ave.",
    "Collected $152 from Apartment Block on Maxwell St at Paulina Ave."
  ]), k("buy", "buy", ["Bought Empty land on Maxwell St at Paulina Ave for $160."]), k("explore", "explore", [
    "Looked over Perfume Store on Archer St at Paulina Ave: owned by you.",
    "Looked over Residences on Cermak St at Paulina Ave: paying nobody.",
    "Looked over Residences on Cermak St at Paulina Ave: paying nobody.",
    "Looked over Residences on Cermak St at Hermitage Ave: paying nobody.",
    "Looked over Office on Cermak St at Paulina Ave: owned by you."
  ]), i("adjust 1407 to 150 %", { kind: "adjust", buildings: [w(1407)], level: 150 }, 142, "Luigi Romano accepted the order."), i(
    "set up a clothing bank at 1583",
    { kind: "setUp", buildings: [w(1583)], business: ho.indexOf("clothingBank") },
    538,
    "Luigi Romano accepted the order."
  );
  const Y = p("setUp");
  n("cancel the set-up", Y ? me(m, le(e, K.cancel, Y.slot)) : "", "Order cancelled."), i("clean up block 413", { kind: "cleanUp", blocks: [413] }, 338, "Luigi Romano accepted the order."), i("donate $200 to 1406", { kind: "donate", buildings: [w(1406)], amount: 200 }, 186, "Luigi Romano accepted the order."), e.hs_launch_week(), b(2), f("adjust", "adjust", 255), f("cleanUp", "clean up", 666), f("donate", "donate", 681), k("adjust", "adjust", ["Protection at Apartment Block on Maxwell St at Paulina Ave set to $228."]), k("cleanUp", "clean up", [
    "Cleaned up round Perfume Store on Archer St at Paulina Ave.",
    "Cleaned up round Residences on Cermak St at Paulina Ave.",
    "Cleaned up round Residences on Cermak St at Paulina Ave.",
    "Cleaned up round Residences on Cermak St at Hermitage Ave.",
    "Cleaned up round Office on Cermak St at Paulina Ave."
  ]), k("donate", "donate", ["Donated $200 to Church on Maxwell St at Laflin Ave."]), n("week 2: purchases", e.hs_get(F.gang, c, xs), 450), i("run 1583", { kind: "run", buildings: [w(1583)] }, 176, "Luigi Romano accepted the order.");
  const C = e.hs_get(F.building, u, De.lot), E = (A) => e.hs_get(F.lot, C, A);
  i(
    "go to the office",
    { kind: "goTo", point: { x: E(2) + Math.trunc(E(4) / 2), y: E(3) + Math.trunc(E(5) / 2) } },
    1200,
    "Luigi Romano accepted the order."
  ), e.hs_launch_week(), b(3), f("run", "run", 176), k("run", "run", ["New management installed at Perfume Store on Archer St at Paulina Ave."]);
  const v = h("goTo");
  n("go to: held position (minutes)", v?.results[0]?.b ?? -1, 2376, "20%"), n("go to: line", g(v)[0] ?? "", "Held position for 39h 36m.", "info"), n("week 3: crew", fe(e, c)[0].members.map((A) => pe(e, A)).join(", "), "Gino Costa");
  const G = [1, 2].map((A) => e.hs_get(F.pool, c, A));
  n("move the first of the pool to the crew", me(m, le(e, K.moveToCrew, G[0], _)), "Vito Ferrante joined Luigi's Crew."), n("move the second of the pool to the crew", me(m, le(e, K.moveToCrew, G[1], _)), "Carmela Romano joined Luigi's Crew."), i("patrol block 413", { kind: "patrol", blocks: [413] }, 600, "Luigi Romano accepted the order."), i("guard 1583", { kind: "guard", buildings: [w(1583)] }, 600, "Luigi Romano accepted the order."), i("recruit block 411", { kind: "recruit", blocks: [411] }, 213, "Luigi Romano accepted the order."), n("recruit: site (1.2.91 number 1570, the gym)", p("recruit")?.targets[0] ?? -1, w(1570)), e.hs_launch_week(), n("week 4 hand-out: patrol", H("patrol"), "Luigi Romano"), n("week 4 hand-out: guard", H("guard"), "Gino Costa"), n("week 4 hand-out: recruit", H("recruit"), "Vito Ferrante"), b(4), f("recruit", "recruit", 294), k("recruit", "recruit", ["1 hood signed on, waiting in the pool."]);
  const Q = h("patrol"), X = h("guard");
  n("patrol: blocks", Q?.results[0]?.b ?? -1, 1), n("patrol: minutes", Q?.results[0]?.c ?? -1, 2344, "20%"), n("patrol: line", g(Q)[0] ?? "", "Patrolled 1 block for 39h 4m.", "info"), n("guard: minutes", X?.results[0]?.b ?? -1, 2399, "20%"), n("guard: line", g(X)[0] ?? "", "Stood guard at Perfume Store on Archer St at Paulina Ave for 39h 59m.", "info"), n("week 4: pool, crew", `${e.hs_get(F.gang, c, $.poolCount)}, ${fe(e, c)[0].members.length}`, "2, 3");
  const ue = o.filter((A) => !A.ok).length;
  return { rows: o, passed: o.length - ue, failed: ue, weekMs: s };
}
const zs = 19, Me = { kind: 4, building: 5, victim: 6, perp: 3, witnesses: 7, reported: 8, risk: 10 }, Ds = [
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
], $s = ["trading", "ceased", "damaged", "destroyed", "empty"], Is = 10, Hs = [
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
    cash: 3245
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
    cash: 3281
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
    cash: 3248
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
    cash: 2752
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
    cash: 3253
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
    cash: 2622
  }
], Ve = { kind: "kill", person: 11216, men: 2, ref: "failed: There was not enough time in the week to perform the order." };
function Ws(e, t = () => performance.now()) {
  const o = [], s = [], n = [], r = (_, u, i, p = "exact") => {
    const h = String(u), g = String(i);
    o.push({ label: _, got: h, want: g, mode: p, ok: p === "info" ? !0 : h === g });
  }, l = (_, u, i, p) => {
    e.hs_new_game(1932, 1932, 40, 32);
    const h = Xe(e, 1932), g = Yt(e), b = ce(e), f = {
      lang: "en-GB",
      me: b,
      place: (N) => jt(e, h, g, N),
      building: (N) => Te(e, N),
      person: (N) => pe(e, N),
      gang: (N) => `The ${nt[e.hs_get(F.gang, N, $.surname)]} Gang`,
      crew: (N) => ge({ nameFirst: e.hs_get(re.crews, N, ae.nameFirst) }),
      type: (N) => be[N] ?? "?"
    }, k = fe(e, b)[0].slot;
    for (const N of [...ua(e)[b - 1].pool]) le(e, K.moveToCrew, N, k);
    for (let N = 0; N < 3; N++) le(e, K.buyWeapon, 1, k);
    _ === "bomb" && le(e, K.buyWeapon, 5, k);
    const T = u != null ? sa(e, u) : -1, y = i != null ? Sn(e, i) : -1, H = Ot(e, { ...Ce(k, _), manpower: p, person: T, buildings: y >= 0 ? [y] : [] });
    e.hs_launch_week();
    const Y = t();
    e.hs_tick(2399);
    const C = (N) => N >= 0 ? e.hs_get(F.person, N, 0) : null, E = (N) => {
      if (N < 0) return null;
      let j = 0;
      for (let J = 0; J < N; J++) e.hs_get(F.building, J, 6) === 0 && j++;
      return j;
    }, v = (N) => et[e.hs_get(F.person, N, V.status)] ?? "?", G = _ === "bribe" ? e.hs_get(F.person, T, V.bribedBy) === b ? "bribed" : "not bribed" : T >= 0 ? v(T) : $s[e.hs_get(F.premises, y, Is)] ?? "?", Q = T >= 0 ? e.hs_get(F.person, T, V.hp) : null, X = fe(e, b)[0], ue = [X.lieutenant, ...X.members].map((N) => `${C(N)}:${v(N)}:${e.hs_get(F.person, N, V.wanted)}`), A = [];
    for (let N = 1; N <= e.hs_count(ot.crimes); N++) {
      const j = (J) => e.hs_get(zs, N, J);
      A.push([
        Ds[j(Me.kind)] ?? "?",
        C(j(Me.victim)),
        E(j(Me.building)),
        C(j(Me.perp)) ?? -1,
        j(Me.witnesses),
        j(Me.reported) === 1,
        j(Me.risk)
      ]);
    }
    const I = Rt(e).length;
    e.hs_finish_week(), n.push(Math.round(t() - Y));
    const P = rt(e, b)[0];
    return {
      kind: _,
      target: T >= 0 ? `${pe(e, T)} #${u}` : `${Te(e, y)} (${i})`,
      state: P ? P.state : H.ok ? "missing" : `refused ${H.kind}`,
      fail: P && P.fail.kind !== "L_None" ? de(f, P.fail) : "",
      results: P ? P.results.map((N) => de(f, N)) : [],
      fin: P ? P.finished : -1,
      outcome: G,
      hp: Q,
      crimes: A,
      crew: ue,
      cases: I,
      draws: e.hs_count(O.drawsWeek),
      cash: e.hs_get(F.gang, b, $.cash)
    };
  };
  for (const _ of Hs) {
    const u = l(_.kind, _.person, _.site, _.men);
    s.push(u);
    const i = `${_.kind} (${u.target}, ${_.men} men)`;
    r(`${i}: state`, u.state, _.state), r(`${i}: reason`, u.fail, _.fail), r(`${i}: results`, u.results.join(" | "), _.results.join(" | ")), r(`${i}: finished at minute`, u.fin, _.fin), r(`${i}: target`, u.outcome, _.outcome), _.hp != null && r(`${i}: target health`, u.hp ?? "-", _.hp), r(`${i}: crimes on file`, u.crimes.length, _.crimes.length), _.crimes.forEach((p, h) => {
      const g = u.crimes[h];
      r(`${i}: crime ${h + 1} (kind, victim, site, culprit)`, g ? g.slice(0, 4).join(", ") : "missing", p.slice(0, 4).join(", ")), r(`${i}: crime ${h + 1} witnesses`, g ? g[4] : "missing", p[4]), r(`${i}: crime ${h + 1} reported to the police`, g ? String(g[5]) : "missing", String(p[5])), r(`${i}: crime ${h + 1} arrest risk (per mille)`, g ? g[6] : "missing", p[6]);
    }), r(`${i}: crew status and wanted`, [...u.crew].sort().join(" "), [..._.crew].sort().join(" ")), r(`${i}: court cases`, u.cases, _.cases), r(`${i}: random draws`, u.draws, _.draws), r(`${i}: cash (1.2.91 books business income, item 8)`, u.cash, _.cash, "info");
  }
  const c = l(Ve.kind, Ve.person, void 0, Ve.men);
  s.push(c);
  const m = `kill (${c.target}, walking his beat, ${Ve.men} men; v0.7.1 follow range)`;
  r(`${m}: target`, c.outcome, "dead"), r(`${m}: state`, c.state, "done"), r(`${m}: crimes on file`, c.crimes.length > 0 ? "yes" : "no", "yes"), r(`${m}: 1.2.91 for the same order`, Ve.ref, "-", "info");
  const w = o.filter((_) => !_.ok).length;
  return { schema: "ada-hood-results/1", rows: o, passed: o.length - w, failed: w, cases: s, weekMs: n };
}
function qs(e, t = () => performance.now()) {
  const o = Cn(e, t), s = Nn(e, t), n = Ws(e, t);
  return {
    schema: "ada-hood-autocheck/1",
    passed: o.passed + s.passed + n.passed,
    failed: o.failed + s.failed + n.failed,
    smoke: o,
    orderCheck: s,
    results: n
  };
}
const Ke = window.HS.stamp, Nt = matchMedia("(prefers-reduced-motion: reduce)"), Us = 10 / 3, Vs = 12;
function Je(e) {
  return Object.keys(Fe).find((t) => Fe[t][0] === e.w && Fe[t][1] === e.h) ?? "standard";
}
function Ks() {
  const [e, t] = z(() => {
    const d = Vt("ahs.lang", "en-GB");
    return La.includes(d) ? d : "en-GB";
  }), [o, s] = z(() => Vt("ahs.sound", "on") !== "off"), [n, r] = z(null), [l, c] = z(null), [m, w] = z(null), [_, u] = z(null), [i, p] = z(null), [h, g] = z(null), [b, f] = z(-1), [k, T] = z("street"), [y, H] = z(0), [Y, C] = z(!1), [E, v] = z(!1), [G, Q] = z(!1), [X, ue] = z(""), [A, I] = z(null), [P, N] = z(null), [j, J] = z([]), [se, xt] = z(null), [ie, lt] = z(-1), [it, Gt] = z(!1), [Be, Mn] = z(() => {
    const d = Number(Vt("ahs.speed", "1"));
    return [1, 2, 4, 8, 0].includes(d) ? d : 1;
  }), [Ie, zt] = z(!1), [Ln, pa] = z(null), [ha, Fn] = z(0), ct = Se(0), Dt = Se(null), [dt, $t] = z(!0), [An, Tn] = z(!1), [ut, It] = z(!1), [Pe, Bn] = z(null), [_e, Re] = z(null), [_t, mt] = z(""), [Pn, Rn] = z(null), [pt, ga] = z(!1), [Oe, ht] = z([]), [On, ba] = z([]), Ht = Se(0), [Yn, fa] = z(""), gt = Se(-1), B = je((d, S) => ea(e, d, S), [e]), Ne = je((d) => {
    I(Ko(d)), N(Jo(d));
    const S = ua(d);
    Zo(d, d.hs_count(O.lots) * 2, S), J(S), xt(Qo(d));
    const x = dn(d, Ht.current);
    Ht.current = x.seq, x.effects.length && ba(x.effects);
    const L = ce(d);
    Bn(L > 0 ? As(d, L, S[L - 1]?.pool ?? [], ss(d)) : null);
    const q = Ha(d);
    q !== gt.current && (gt.current >= 0 && p((U) => U && Xe(d, U.seed)), gt.current = q), Fn((U) => U + 1);
  }, []), Ye = je((d, S, x) => {
    const [L, q] = Fe[x], U = performance.now();
    d.hs_new_game(S, S, L, q), Ht.current = 0, ba([]), ht([]);
    const we = Xe(d, S);
    p(we), f(-1), lt(-1), g(d.hs_state_hash()), gt.current = Ha(d), Re(null), mt(""), Tn(!0), Ne(d), ke("new_game", {
      seed: S,
      size: x,
      ms: Math.round(performance.now() - U),
      city_hash: we.cityHash,
      structure_hash: we.structureHash,
      lots: we.counts.lots,
      status: we.status
    });
  }, [Ne]);
  ee(() => {
    if (!n || !se?.running || Ie || dt) return;
    let d = 0, S = performance.now();
    const x = (L) => {
      let q = 0;
      if (Be === 0) {
        const U = L + Vs;
        for (; performance.now() < U; ) {
          const we = n.hs_tick(4);
          if (q += we, we < 4) break;
        }
      } else {
        ct.current += (L - S) / 1e3 * Us * Be;
        const U = Math.floor(ct.current);
        ct.current -= U, U > 0 && (q = n.hs_tick(Math.min(U, 60)));
      }
      if (S = L, q > 0 && (Ne(n), n.hs_count(O.phase) === 0)) {
        g(n.hs_state_hash()), ke("week_settled", {
          week: n.hs_count(O.week) - 1,
          draws: n.hs_count(O.drawsWeek),
          ...Wa(n, ce(n), (U) => de(Dt.current, U)),
          state_hash: n.hs_state_hash() >>> 0
        }), ye(o, 523.25);
        return;
      }
      d = requestAnimationFrame(x);
    };
    return d = requestAnimationFrame(x), () => cancelAnimationFrame(d);
  }, [n, se?.running, Ie, dt, Be, Ne, o]);
  const jn = () => {
    n && (n.hs_launch_week(), ct.current = 0, zt(!1), W("launch_week", n.hs_count(O.week)), Ne(n));
  }, xn = () => {
    if (!n) return;
    const d = performance.now(), S = n.hs_count(O.week);
    n.hs_finish_week();
    const x = Math.round(performance.now() - d);
    Ne(n), g(n.hs_state_hash()), W("finish_week", S), ke("week_settled", {
      week: S,
      ms: x,
      draws: n.hs_count(O.drawsWeek),
      ...Wa(n, ce(n), (L) => de(Dt.current, L)),
      state_hash: n.hs_state_hash() >>> 0
    }), ye(o, 523.25);
  }, wa = je((d) => {
    lt(d), f(-1), d >= 0 && (W("select_person", d), ye(o, 587.33));
  }, [o]), Wt = (d) => {
    if (!n) return;
    wa(d);
    const S = Da(n, d);
    S && (T("street"), pa({ x: S.x, y: S.y, n: Date.now() }));
  }, Gn = xe(() => [0, ...j.map((d) => d.colour)], [j]), He = xe(
    () => n && ie >= 0 ? Da(n, ie) : null,
    // tickNo: the card follows him as he walks.
    [n, ie, ha]
  );
  ee(() => {
    Jn(window.HS.wasm, (d) => {
      Ze("last_chance", ea("en-GB", `err${d.code}`), { ...d }), w(d);
    }).then((d) => {
      d.hs_new_game(ze.seed, ze.auto, ze.w, ze.h);
      const S = {
        streams: [1, 2, 3].map((x) => Array.from({ length: 20 }, (L, q) => d.hs_rng_value(x, q + 1) >>> 0)),
        checks: Array.from({ length: 9 }, (x, L) => d.hs_check_value(L + 1)),
        gw: d.hs_grid_w(),
        gh: d.hs_grid_h(),
        pattern: Array.from({ length: 225 }, (x, L) => d.hs_cell_kind(L % 15, Math.floor(L / 15))),
        worldHash: d.hs_state_hash()
      };
      u(S), ke("core_loaded", { build_id: d.hs_build_id(), ...na(S) }), r(d);
    }).catch((d) => {
      d instanceof Xt || (c(String(d)), Ze("wasm_load", String(d)));
    });
  }, [Ye]), ee(() => {
    document.documentElement.lang = e, document.title = B("title");
  }, [e, B]), ee(() => {
    const d = (x) => {
      x.key === "F9" ? (x.preventDefault(), W("report_opened", "f9"), Q(!0)) : x.key === "Escape" && (Q(!1), v(!1));
    };
    window.addEventListener("keydown", d);
    const S = () => ke("reduced_motion", Nt.matches);
    return Nt.addEventListener?.("change", S), () => {
      window.removeEventListener("keydown", d), Nt.removeEventListener?.("change", S);
    };
  }, []);
  const ka = je((d) => {
    f(d), lt(-1), d >= 0 && (W("select_lot", d), ye(o, 659.25)), d >= 0 && n && i && Re((S) => {
      if (!S) return S;
      const x = i.lots[d];
      if (!x || tt[S.kind].target === "person") return S;
      if (S.kind === "goTo") return { ...S, point: { x: Math.round((x.x + x.w / 2) * 256), y: Math.round((x.y + x.h / 2) * 256) } };
      const L = Ia(n, i, d);
      return L < 0 ? S : ["buy", "setUp", "run", "donate", "guard"].includes(S.kind) ? { ...S, buildings: [L] } : S.buildings.includes(L) ? { ...S, buildings: S.buildings.filter((q) => q !== L) } : { ...S, buildings: [...S.buildings, L] };
    });
  }, [o, n, i]), ya = xe(() => n && i ? Yt(n) : { cols: [], rows: [] }, [n, i]), We = xe(() => ({
    lang: e,
    me: n ? ce(n) : 0,
    place: (d) => n && i ? jt(n, i, ya, d) : String(d),
    building: (d) => n ? Te(n, d) : String(d),
    person: (d) => n && d >= 0 ? pe(n, d) : "—",
    gang: (d) => B("g_name", { name: j[d - 1]?.name ?? String(d) }),
    crew: (d) => n ? ge({ nameFirst: n.hs_get(re.crews, d, ae.nameFirst) }) : String(d),
    type: (d) => be[d] ?? "?"
  }), [e, n, i, ya, j, B]);
  Dt.current = We;
  const bt = je((d) => {
    if (!n || !i) return null;
    const S = i.lots[n.hs_get(3, d, 0)];
    return S ? { x: S.x + S.w / 2, y: S.y + S.h / 2 } : null;
  }, [n, i]), Ea = xe(() => {
    const d = [];
    if (!i) return d;
    const S = j.find((L) => L.player), x = S ? Le[S.colour % 4] : "#f1d58f";
    for (const L of Pe?.orders ?? [])
      if (!["done", "failed", "cancelled"].includes(L.state)) {
        for (const q of L.targets) {
          const U = bt(q);
          U && d.push({ ...U, colour: x });
        }
        L.point && d.push({ x: L.point.x / 256, y: L.point.y / 256, colour: x });
      }
    if (_e) {
      for (const L of _e.buildings) {
        const q = bt(L);
        q && d.push({ ...q, colour: "#f1d58f" });
      }
      for (const L of _e.blocks)
        for (const q of i.lots) q.block === L && d.push({ x: q.x + q.w / 2, y: q.y + q.h / 2, colour: "#f1d58f" });
      _e.point && d.push({ x: _e.point.x / 256, y: _e.point.y / 256, colour: "#f1d58f" });
    }
    return d;
  }, [i, j, Pe, _e, bt]), zn = (d) => {
    const S = d.targets.length ? bt(d.targets[0]) : d.point ? { x: d.point.x / 256, y: d.point.y / 256 } : null;
    S && (T("street"), pa({ ...S, n: Date.now() }));
  }, ft = (d) => {
    const S = me(We, d);
    mt(S), W("command", { reply: d.kind, a: d.a, b: d.b }), n && Ne(n);
  }, wt = (d, S) => {
    if (!n || !i) return;
    le(n, K.streetMan, -1, 0);
    for (const L of Oe) le(n, K.streetMan, L, 0);
    if (d === 4) {
      const L = i.lots[b];
      if (!L) return;
      le(n, K.streetPoint, Math.round((L.x + L.w / 2) * 256), Math.round((L.y + L.h / 2) * 256));
    }
    const x = le(n, K.streetOrder, d, S);
    ft(x), x.ok && ht([]);
  }, Dn = () => {
    if (!n || !i) return;
    const d = i.seed, S = Je(i);
    W("smoke_test");
    const x = performance.now(), L = Cn(n), q = new Blob([JSON.stringify({ stamp: Ke, ...L }, null, 1)], { type: "application/json" }), U = document.createElement("a");
    U.href = URL.createObjectURL(q), U.download = "ada-hood-smoke7.json", U.click(), setTimeout(() => URL.revokeObjectURL(U.href), 1e3), fa(B("d_smoke_done", { ms: Math.round(performance.now() - x) })), ke("smoke_test", { passed: L.passed, failed: L.failed, week_ms: L.weekMs }), Ye(n, d, S);
  }, $n = () => {
    if (!n || !i) return;
    const d = i.seed, S = Je(i);
    W("auto_check");
    const x = performance.now(), L = qs(n), q = new Blob([JSON.stringify({ stamp: Ke, ...L }, null, 1)], { type: "application/json" }), U = document.createElement("a");
    U.href = URL.createObjectURL(q), U.download = "ada-hood-autocheck.json", U.click(), setTimeout(() => URL.revokeObjectURL(U.href), 1e3), fa(B("d_auto_done", { passed: L.passed, failed: L.failed, ms: Math.round(performance.now() - x) })), ke("auto_check", { passed: L.passed, failed: L.failed }), Ye(n, d, S);
  }, In = () => {
    if (!n || !i) return;
    const d = i.seed, S = Je(i);
    W("order_check");
    const x = Nn(n);
    Rn(x), ke("order_check", { passed: x.passed, failed: x.failed, week_ms: x.weekMs }), Ye(n, d, S);
  }, Hn = () => {
    $t(!0), W("menu");
  };
  ee(() => {
    if (!_t) return;
    const d = setTimeout(() => mt(""), 6e3);
    return () => clearTimeout(d);
  }, [_t]);
  const va = xe(() => ({
    stamp: Ke,
    lang: e,
    sound: o,
    reducedMotion: Nt.matches,
    seeds: i ? { city: i.seed, auto: i.seed } : null,
    stateHash: h === null ? null : "0x" + (h >>> 0).toString(16).padStart(8, "0"),
    custom: {
      build_id: n?.hs_build_id() ?? null,
      core_load_error: l,
      city: i ? {
        w: i.w,
        h: i.h,
        seed: i.seed,
        city_hash: i.cityHash,
        structure_hash: i.structureHash,
        rng_after_city: i.rngAfter,
        counts: i.counts,
        matches_reference: mn(i) !== null
      } : null,
      selected_lot: b,
      selected_person: ie,
      view: k,
      step2: _ ? na(_) : null,
      week: se,
      speed: Be,
      gangs: j.map((d) => ({ id: d.id, name: d.name, cash: d.cash, wages: d.wages, wages_owed: d.wagesOwed, wage_rule: ma(d.wagesOwed, d.wages), crew: d.crew.length, pool: d.pool.length })),
      people: n ? {
        count: n.hs_count(O.people),
        hashes: [1, 2, 3, 4].map((d) => n.hs_population_hash(d) >>> 0),
        rng_after_setup: (n.hs_count(O.setupLow) | n.hs_count(O.setupHigh) << 16) >>> 0,
        rng_after_minute_1: (n.hs_count(O.m1Low) | n.hs_count(O.m1High) << 16) >>> 0
      } : null
    }
  }), [e, o, i, h, n, l, b, ie, k, _, se, Be, j]), Wn = () => {
    W("crash_test");
    try {
      n?.hs_crash_test(4);
    } catch (d) {
      d instanceof Xt || Ze("wasm", String(d));
    }
  }, qn = i ? B(Je(i)) : "";
  return /* @__PURE__ */ a.createElement("div", { className: "game-shell" }, i && /* @__PURE__ */ a.createElement(
    gs,
    {
      city: i,
      selected: b,
      onSelect: ka,
      turnSignal: y,
      visible: k === "street",
      label: B("street"),
      people: A,
      gangColours: Gn,
      person: ie,
      onPerson: wa,
      focus: Ln,
      markers: Ea,
      vehicles: P,
      effects: On
    }
  ), i && k === "plan" && /* @__PURE__ */ a.createElement(Io, { city: i, selected: b, onSelect: ka, label: B("plan"), markers: Ea }), /* @__PURE__ */ a.createElement("header", { className: "map-buttons" }, /* @__PURE__ */ a.createElement("div", { className: "title" }, /* @__PURE__ */ a.createElement("strong", null, B("title")), /* @__PURE__ */ a.createElement("span", null, B("subtitle"))), /* @__PURE__ */ a.createElement("div", { className: "buttons" }, /* @__PURE__ */ a.createElement("button", { className: "hud-btn", "aria-pressed": k === "plan", onClick: () => {
    const d = k === "plan" ? "street" : "plan";
    T(d), W("view", d);
  } }, B(k === "plan" ? "street" : "plan")), /* @__PURE__ */ a.createElement("button", { className: "hud-btn", disabled: k !== "street", onClick: () => {
    H((d) => d + 1), W("turn_view");
  } }, B("turn_view")), /* @__PURE__ */ a.createElement("button", { className: "hud-btn", onClick: Hn }, B("m_menu")), /* @__PURE__ */ a.createElement("button", { className: "hud-btn", disabled: !n || !i, onClick: () => {
    C(!0), W("new_game_opened");
  } }, B("new_game")), /* @__PURE__ */ a.createElement("button", { className: "hud-btn", onClick: () => {
    const d = !o;
    s(d), Kt("ahs.sound", d ? "on" : "off"), W("sound", d ? "on" : "off"), ye(d);
  } }, B(o ? "sound_on" : "sound_off")), /* @__PURE__ */ a.createElement("button", { className: "hud-btn", "aria-pressed": E, onClick: () => {
    v(!E), W("debug", !E);
  } }, B("debug")), /* @__PURE__ */ a.createElement("button", { className: "hud-btn", onClick: () => {
    Q(!0), W("report_opened", "button");
  } }, B("feedback")), /* @__PURE__ */ a.createElement("span", { className: "flags", "aria-label": "Language" }, La.map((d) => /* @__PURE__ */ a.createElement("button", { key: d, "aria-pressed": d === e, title: d, onClick: () => {
    t(d), Kt("ahs.lang", d), W("language", d);
  } }, /* @__PURE__ */ a.createElement(bs, { lang: d }))))), i && /* @__PURE__ */ a.createElement("div", { className: "city-line" }, B("city_line", { seed: i.seed, size: qn, w: i.w, h: i.h, lots: i.counts.lots.toLocaleString(e) }))), /* @__PURE__ */ a.createElement(
    cs,
    {
      t: B,
      gangsOpen: it,
      onGangs: () => {
        Gt(!it), It(!1), W("gangs", !it);
      },
      ordersOpen: ut,
      onOrders: () => {
        It(!ut), Gt(!1), W("orders", !ut);
      },
      lawOpen: pt,
      onLaw: () => {
        ga(!pt), W("law", !pt);
      }
    }
  ), i && !He && !_e && /* @__PURE__ */ a.createElement(ls, { city: i, lot: b, t: B, gangs: j, onClose: () => f(-1) }), _e && n && i && Pe && /* @__PURE__ */ a.createElement(
    Ps,
    {
      t: B,
      x: We,
      core: n,
      crews: Pe.crews,
      draft: _e,
      setDraft: Re,
      selectedBuilding: b >= 0 ? Ia(n, i, b) : -1,
      selectedBlock: i.lots[b]?.block ?? -1,
      selectedPerson: ie,
      onIssued: (d) => {
        n && _e && W("order_given", rs(n, _e, d, ce(n))), ft(d), Re(null);
      },
      onClose: () => Re(null)
    }
  ), _t && /* @__PURE__ */ a.createElement("p", { className: "toast", role: "status", onClick: () => mt("") }, _t), He && n && (() => {
    const d = cn(n, ie), S = He.gang === ce(n), x = Oe.includes(ie);
    return /* @__PURE__ */ a.createElement(ms, { person: He, gangs: j, t: B, onClose: () => lt(-1), extra: d }, se?.running && /* @__PURE__ */ a.createElement("div", { className: "row so" }, S && d.status === "active" && /* @__PURE__ */ a.createElement(
      "button",
      {
        className: "mini wide",
        onClick: () => ht((L) => x ? L.filter((q) => q !== ie) : [...L, ie])
      },
      B(x ? "so_drop" : "so_add")
    ), Oe.length > 0 && /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement("span", { className: "sum" }, B("so_picked", { n: Oe.length })), !x && d.status !== "dead" && /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => wt(1, ie) }, B("so_kill_btn")), /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => wt(2, ie) }, B("so_assault_btn")), /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => wt(3, ie) }, B("so_tail_btn"))), /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => ht([]) }, B("so_clear")))));
  })(), !He && se?.running && Oe.length > 0 && b >= 0 && /* @__PURE__ */ a.createElement("p", { className: "toast street-go" }, /* @__PURE__ */ a.createElement("button", { className: "mini wide", onClick: () => wt(4, -1) }, B("so_go_btn")), " ", B("so_picked", { n: Oe.length })), pt && n && ce(n) > 0 && /* @__PURE__ */ a.createElement(
    Rs,
    {
      t: B,
      x: We,
      core: n,
      gang: ce(n),
      tick: ha,
      onPerson: Wt,
      onChanged: ft,
      onClose: () => ga(!1)
    }
  ), /* @__PURE__ */ a.createElement(
    us,
    {
      t: B,
      clock: se,
      speed: Be,
      paused: Ie,
      onSpeed: (d) => {
        Mn(d), Kt("ahs.speed", String(d)), W("speed", d);
      },
      onPause: () => {
        zt(!Ie), W("pause", !Ie);
      },
      onLaunch: jn,
      onFinish: xn
    }
  ), ut && n && Pe && /* @__PURE__ */ a.createElement(
    Ts,
    {
      t: B,
      x: We,
      core: n,
      view: Pe,
      running: !!se?.running,
      onPerson: Wt,
      onNewOrder: (d) => {
        Re(Ce(d, "collect")), W("job_card", d);
      },
      onChanged: ft,
      onClose: () => It(!1),
      onShow: zn
    }
  ), it && n && /* @__PURE__ */ a.createElement(
    ps,
    {
      gangs: j,
      t: B,
      names: (d) => pe(n, d),
      onPerson: Wt,
      onClose: () => Gt(!1)
    }
  ), /* @__PURE__ */ a.createElement("p", { className: "view-help" }, B(k === "plan" ? "plan_key" : "view_help")), !i && !dt && /* @__PURE__ */ a.createElement("div", { className: "loading" }, l ? B("core_missing", { error: l }) : B("loading")), E && /* @__PURE__ */ a.createElement(
    qo,
    {
      t: B,
      stamp: Ke,
      buildId: n?.hs_build_id() ?? null,
      stateHash: h,
      step2: _,
      city: i,
      core: n,
      onClose: () => v(!1),
      onSound: () => {
        W("test_sound"), ye(o);
      },
      onCrash: Wn,
      orderCheck: Pn,
      onOrderCheck: In,
      onSmoke: Dn,
      onAuto: $n,
      smokeNote: Yn
    }
  ), dt && /* @__PURE__ */ a.createElement(
    Ys,
    {
      t: B,
      canContinue: An && !!i,
      ready: !!n,
      onContinue: () => {
        $t(!1), W("continue");
      },
      onNew: () => {
        n && ($t(!1), zt(!1), W("new_game", { seed: 1932, size: "standard", from: "menu" }), Ye(n, 1932, "standard"), ye(o, 392));
      }
    }
  ), Y && n && i && /* @__PURE__ */ a.createElement(
    hs,
    {
      lang: e,
      seed: i.seed,
      size: Je(i),
      onCancel: () => C(!1),
      onStart: (d, S) => {
        C(!1), W("new_game", { seed: d, size: S }), Ye(n, d, S), ye(o, 392);
      }
    }
  ), G && /* @__PURE__ */ a.createElement("div", { className: "overlay open", role: "dialog", "aria-modal": "true", "aria-labelledby": "fb-title" }, /* @__PURE__ */ a.createElement("div", { className: "box" }, /* @__PURE__ */ a.createElement("h2", { id: "fb-title" }, B("report_title")), /* @__PURE__ */ a.createElement("label", null, B("expected"), /* @__PURE__ */ a.createElement("textarea", { autoFocus: !0, value: X, onChange: (d) => ue(d.target.value) })), /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { className: "main", onClick: () => {
    W("report_cancelled"), Q(!1);
  } }, B("cancel")), /* @__PURE__ */ a.createElement(
    "button",
    {
      className: "main",
      disabled: X.trim() === "",
      onClick: () => {
        Fa("manual", X.trim(), va), ue(""), Q(!1);
      }
    },
    B("download")
  )))), m && /* @__PURE__ */ a.createElement("div", { className: "overlay open", role: "alertdialog", "aria-modal": "true", "aria-labelledby": "crash-title" }, /* @__PURE__ */ a.createElement("div", { className: "box" }, /* @__PURE__ */ a.createElement("h2", { id: "crash-title" }, B("crash_title")), /* @__PURE__ */ a.createElement("p", null, B("crash_text", { code: m.code, name: B(`err${m.code}`) })), /* @__PURE__ */ a.createElement("p", { className: "where" }, m.file, ":", m.line), /* @__PURE__ */ a.createElement("div", { className: "row" }, /* @__PURE__ */ a.createElement("button", { className: "main", onClick: () => Fa("crash", null, va) }, B("download")), /* @__PURE__ */ a.createElement("button", { className: "main", onClick: () => location.reload() }, B("reload"))))), /* @__PURE__ */ a.createElement("div", { className: "stamp" }, Ke));
}
Vn(document.getElementById("root")).render(/* @__PURE__ */ a.createElement(Ks, null));
