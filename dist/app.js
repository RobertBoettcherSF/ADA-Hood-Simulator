import * as N from "./vendor/three.module.min.js?v=v0.7.0%20b20261129-1014%207e8540d";
const t = window.React, { createElement: Ys, Fragment: js, useCallback: Pe, useEffect: Z, useMemo: Re, useReducer: xs, useRef: Ce, useState: x } = t, xn = window.ReactDOM, { createRoot: Gn } = xn, O = {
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
}, B = { block: 1, lot: 2, building: 3, person: 5, gang: 6, crew: 7, pool: 8, premises: 9 }, Q = {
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
}, zn = { protectGang: 3 }, xe = { lot: 0, type: 2 }, Ot = { cars: 4, fleet: 5, trams: 6 }, Yt = 480, Et = 2400, ga = { name: 12, plan: 19 }, ba = 12, fa = 10;
class Ht extends Error {
}
async function Dn(e, a) {
  let o = null;
  const s = () => {
    if (!o) return "";
    let r = "";
    const d = o.hs_error_file_length();
    for (let _ = 1; _ <= d; _++) r += String.fromCharCode(o.hs_error_file_char(_));
    return r;
  }, n = Uint8Array.from(atob(e), (r) => r.charCodeAt(0)), { instance: l } = await WebAssembly.instantiate(n, {
    env: {
      hs_host_error(r, d) {
        const _ = { code: r, file: s(), line: d };
        throw a(_), new Ht(`Ada core stopped: ${_.file}:${d}`);
      }
    }
  });
  return o = l.exports, o;
}
const V = (e) => e >>> 0, wa = (e) => "0x" + V(e).toString(16).padStart(8, "0"), ee = 54, ct = 14, dt = 3, Oe = 256, Wa = ["downtown", "commercial", "industrial", "residential", "civic"], In = ["urban", "park", "civic", "plaza", "avenue", "water"], $a = ["empty", "residential", "tenement", "commercial", "industrial", "municipal", "charity", "illegal"], Hn = ["north", "east", "south", "west"], Wn = 192;
function vt(e, a) {
  const o = (m) => new Int32Array(e.memory.buffer, e.hs_draw_ptr(m), e.hs_draw_len(m)), s = o(1), n = o(2), l = [];
  for (let m = 0; m * ba < s.length; m++) {
    const u = m * ba;
    l.push({
      id: m,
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
      name: e.hs_get(B.block, m, ga.name),
      plan: e.hs_get(B.block, m, ga.plan)
    });
  }
  const r = [];
  for (let m = 0; m * fa < n.length; m++) {
    const u = m * fa;
    r.push({
      id: m,
      block: n[u],
      index: n[u + 1],
      x: n[u + 2] / Oe,
      y: n[u + 3] / Oe,
      w: n[u + 4] / Oe,
      h: n[u + 5] / Oe,
      face: n[u + 6],
      type: n[u + 7],
      cls: n[u + 8],
      storeys: n[u + 9]
    });
  }
  const d = [];
  for (let m = 1; m <= 4; m++) {
    const u = e.hs_get(B.gang, m, D.office), i = u >= 0 ? r[e.hs_get(B.building, u, xe.lot)] : void 0;
    if (!i) continue;
    const p = i.x + i.w / 2, h = i.y + i.h / 2;
    d.push({
      gang: m,
      colour: e.hs_get(B.gang, m, D.colour),
      block: i.block,
      lot: i.id,
      fx: Math.floor(p / (ee / 5)),
      fy: Math.floor(h / (ee / 5))
    });
  }
  const _ = e.hs_count(O.blocksX), g = e.hs_count(O.blocksY);
  return {
    seed: a,
    w: _,
    h: g,
    standard: _ === 40 && g === 32,
    blocks: l,
    lots: r,
    hq: d,
    cityHash: V(e.hs_city_hash()),
    structureHash: V(e.hs_structure_hash()),
    rngAfter: V(e.hs_count(O.rngLow) | e.hs_count(O.rngHigh) << 16),
    retries: e.hs_count(O.retries),
    status: e.hs_count(O.status),
    counts: {
      blocks: e.hs_count(O.blocks),
      merged: e.hs_count(O.merged),
      lots: e.hs_count(O.lots),
      // As generated, before the gangs turned fronts and offices (item 4).
      buildings: e.hs_count(O.buildings),
      typesUsed: e.hs_count(O.builtTypes),
      classes: $a.map((m, u) => e.hs_count(O.builtClassBase + u)),
      districts: Wa.map((m, u) => e.hs_count(O.districtBase + u)),
      uses: In.map((m, u) => e.hs_count(O.useBase + u))
    }
  };
}
function qa(e) {
  return {
    x: e.gx * ee + ct / 2 + dt,
    y: e.gy * ee + ct / 2 + dt,
    w: e.spanX * ee - ct - 2 * dt,
    h: e.spanY * ee - ct - 2 * dt
  };
}
function $n(e, a, o) {
  const s = Math.floor(a / ee), n = Math.floor(o / ee);
  if (s < 0 || n < 0 || s >= e.w || n >= e.h) return -1;
  let l = e.blocks[n * e.w + s];
  l.merged >= 0 && (l = e.blocks[l.merged]);
  for (const r of e.lots)
    if (r.block === l.id && a >= r.x && a <= r.x + r.w && o >= r.y && o <= r.y + r.h) return r.id;
  return -1;
}
const ka = ["en-GB", "de", "es", "fr"], Ua = {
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
}, Va = {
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
  d_smoke_done: "Smoke JSON downloaded ({ms} ms)."
}, qn = {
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
}, Un = {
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
}, Vn = {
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
}, Kn = { "en-GB": { ...Ua, ...Va }, de: qn, es: Un, fr: Vn }, Jn = { ...Ua, ...Va };
function Wt(e, a, o = {}) {
  return (Kn[e][a] ?? Jn[a] ?? a).replace(/\{(\w+)\}/g, (s, n) => String(o[n] ?? ""));
}
const Zn = performance.now(), Jt = 500, Zt = () => Math.round(performance.now() - Zn), ft = [], wt = [], kt = [];
let Ka = 0, Ja = 0;
function H(e, a) {
  ft.length >= Jt && (ft.shift(), Ka++), ft.push({ t_ms: Zt(), action: e, ...a === void 0 ? {} : { detail: a } });
}
function ve(e, a) {
  wt.length >= Jt && (wt.shift(), Ja++), wt.push({ t_ms: Zt(), event: e, ...a === void 0 ? {} : { detail: a } });
}
function $e(e, a, o = {}) {
  kt.length >= Jt && kt.shift(), kt.push({ t_ms: Zt(), kind: e, message: a, ...o });
}
window.addEventListener("error", (e) => $e("javascript", String(e.message), { file: e.filename, line: e.lineno }));
window.addEventListener("unhandledrejection", (e) => $e("javascript", String(e.reason)));
function ya(e, a, o) {
  const s = {
    schema: "poncelet-report",
    schema_version: 1,
    kind: e,
    stamp: o.stamp,
    created: (/* @__PURE__ */ new Date()).toISOString(),
    seeds: o.seeds,
    test_key: null,
    expected: a,
    state_hash: o.stateHash,
    action_log: ft,
    actions_dropped: Ka,
    events: wt,
    events_dropped: Ja,
    errors: kt,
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
let He = null;
function be(e, a = 523.25) {
  if (!e) return;
  He ??= new AudioContext();
  const o = He.createOscillator(), s = He.createGain(), n = He.currentTime;
  o.type = "sine", o.frequency.value = a, s.gain.setValueAtTime(0, n), s.gain.linearRampToValueAtTime(0.05, n + 0.02), s.gain.exponentialRampToValueAtTime(1e-4, n + 0.3), o.connect(s).connect(He.destination), o.start(n), o.stop(n + 0.35);
}
function jt(e, a) {
  try {
    return localStorage.getItem(e) ?? a;
  } catch {
    return a;
  }
}
function xt(e, a) {
  try {
    localStorage.setItem(e, a);
  } catch {
  }
}
const Qn = 0.55, Xn = 11, Ea = 1.5, We = 900, eo = 240, Qt = Math.SQRT2 * Math.tan(Math.PI / 6), yt = Math.hypot(1, Qt, 1), Za = Qt / yt;
function Xt(e) {
  return eo / e;
}
function to(e) {
  const a = e ? -1 : 1;
  return [a / yt, Qt / yt, a / yt];
}
function ao(e) {
  return Math.min(Xn, Math.max(Qn, e));
}
function no(e, a, o, s) {
  const n = Xt(e.zoom), l = n * a, r = n * Math.SQRT1_2 / (2 * Za) + l * Math.SQRT1_2 / 2, d = (_, g) => g - r < r ? g / 2 : Math.min(g - r, Math.max(r, _));
  return { ...e, x: d(e.x, o), z: d(e.z, s) };
}
function oo(e, a, o, s) {
  const n = Xt(e.zoom) / s, l = e.turned ? -1 : 1, r = -a * n, d = o * n / Za;
  return {
    ...e,
    x: e.x + (r * l - d * l) * Math.SQRT1_2,
    z: e.z + (-r * l - d * l) * Math.SQRT1_2
  };
}
const me = ["Bakers", "Butchers", "Grocers", "Convenience Store", "Shoe Store", "Tailors", "Book Store", "Printers", "Pawnbrokers", "Jewellers", "Furrier", "Drug Store", "Plumbers", "Cafe", "Milk Bar", "Breakfast Bar", "Restaurant", "Pool Hall", "Gymnasium", "Health Center", "Massage Parlor", "Dance Studio", "Barbers", "Laundry", "Hardware Store", "Auto Shop", "Finance Company", "Accountancy Firm", "Law Offices", "Hotel", "Hotel (Large)", "Department Store", "Bank", "Main Bank", "Newspaper Offices", "Radio Station", "Warehouse", "Foundry", "Mill", "Cannery", "Garage Depot", "Trade Union", "Docks", "Railroad Terminal", "Tenement Block", "Apartment Block", "Residences", "City Hall", "Courthouse", "Police Headquarters", "Hospital", "School", "Library", "Labour Exchange", "Fire House", "F.B.I. Headquarters", "Museum", "Public Baths", "US Post", "Power Plant", "Water Plant", "Residences", "Church", "Orphanage", "Soup Kitchen", "Clothing Bank", "Office", "Speakeasy", "Moonshine Still", "Casino", "Card Games", "Dice Game", "Gambling Den", "Prizefight Ring", "Grifters", "Insider Trading", "Loan Shark", "Counterfeit Press", "Numbers Racket", "Rented Rooms", "Teamsters", "Acupuncture Clinic", "Antiques Dealer", "Art Gallery", "Auction Rooms", "Auto Dealers", "Bailiffs", "Beauty Parlor", "Blacksmiths", "Bridal Parlor", "Cab Company", "Cake Store", "Candy Store", "Carpet Store", "Catering Suppliers", "Cheese Store", "China Store", "Chiropodists", "Clothiers", "Coffin Makers", "Cosmetics Store", "Delicatessen", "Orthodontists", "Detective Agency", "Diamond Merchant", "Doctors", "Dressmakers", "Electrical Suppliers", "Electricians", "Costume Store", "Fishmongers", "Florists", "Fortune Tellers", "French Polishers", "Fruit and Veg. Store", "Funeral Directors", "Furniture Store", "Gardening Suppliers", "Gas Station/Mechanic", "Gift Store", "Gold Merchants", "Golf Store", "Gramophone Store", "Glassware", "Haberdashery", "Hair Salon", "Wig Makers", "Ice Store", "Ice Cream Parlor", "Ladieswear", "Lingerie Store", "Local Store", "Locksmiths", "Lumber Merchant", "Milliners", "Movie Theater", "Music Store", "News Agency", "Nursery Store", "Optometrist", "Perfume Store", "Pest Controllers", "Pet Store", "Photographers", "Piano Store", "Real Estate", "Record Store", "Removals Company", "Saddlers", "Shoe Repairs", "Sign Writers", "Soda Fountain", "Sports Equipment", "Stamp and Coin Dealers", "Stationers", "Tattoo Parlor", "Telegraph Office", "Theater", "Tobacconists", "Toy Store", "Upholsterers", "Watchmakers", "Window Cleaners", "Abattoir", "Builders", "Cement Factory", "Ceramics", "Chandler", "Leather Curers", "Engineers", "Excavators", "Fabricators", "Factory", "Food Processors", "Freight Forwarding", "Furriers", "Glaziers", "Ice House", "Ironmongers", "Joiners", "Junk Yard", "Lumber Yard", "Milk Yard", "Packaging Plant", "Paper Mill", "Sheet Workers", "Steel Mill", "Stone Masons", "Tanners", "Textiles", "Weavers", "Wheelwrights", "Empty land"], so = ["bakers", "butchers", "grocers", "convenienceStore", "shoeStore", "tailors", "bookStore", "printers", "pawnbroker", "jewellers", "furrier", "drugStore", "plumbers", "cafe", "milkBar", "breakfastBar", "restaurant", "poolHall", "gym", "healthCenter", "massageParlor", "danceStudio", "barbers", "laundry", "hardwareStore", "autoShop", "financeCompany", "accountancy", "lawFirm", "hotelSmall", "hotelLarge", "departmentStore", "bankSmall", "bankLarge", "newspaper", "radioStation", "warehouse", "foundry", "mill", "cannery", "garageDepot", "tradeUnion", "docks", "railroad", "tenementPoor", "tenementMid", "tenementRich", "cityHall", "courthouse", "policeHQ", "hospital", "school", "library", "labourExchange", "firehouse", "fbiHQ", "museum", "publicBaths", "usPost", "powerPlant", "waterPlant", "residence", "church", "orphanage", "soupKitchen", "clothingBank", "office", "speakeasy", "moonshineStill", "casino", "cardGames", "diceGame", "gamblingDen", "prizeFight", "grifters", "insiderTrading", "loanShark", "counterfeitPress", "numbersRacket", "rentedRooms", "teamsters", "acupunctureClinic", "antiquesDealer", "artGallery", "auctionRooms", "autoDealers", "bailiffs", "beautyParlor", "blacksmiths", "bridalParlor", "cabCompany", "cakeStore", "candyStore", "carpetStore", "cateringSuppliers", "cheeseStore", "chinaStore", "chiropodists", "clothiers", "coffinMakers", "cosmeticsStore", "delicatessen", "orthodontists", "detectiveAgency", "diamondMerchant", "doctors", "dressmakers", "electricalSuppliers", "electricians", "costumeStore", "fishmongers", "florists", "fortuneTellers", "frenchPolishers", "fruitAndVegStore", "funeralDirectors", "furnitureStore", "gardeningSuppliers", "gasStationMechanic", "giftStore", "goldMerchants", "golfStore", "gramophoneStore", "glassware", "haberdashery", "hairSalon", "wigMakers", "iceStore", "iceCreamParlor", "ladieswear", "lingerieStore", "localStore", "locksmiths", "lumberMerchant", "milliners", "movieTheater", "musicStore", "newsAgency", "nurseryStore", "optometrist", "perfumeStore", "pestControllers", "petStore", "photographers", "pianoStore", "realEstate", "recordStore", "removalsCompany", "saddlers", "shoeRepairs", "signWriters", "sodaFountain", "sportsEquipment", "stampAndCoinDealers", "stationers", "tattooParlor", "telegraphOffice", "theater", "tobacconists", "toyStore", "upholsterers", "watchmakers", "windowCleaners", "abattoir", "builders", "cementFactory", "ceramics", "chandler", "leatherCurers", "engineers", "excavators", "fabricators", "factory", "foodProcessors", "freightForwarding", "furriers", "glaziers", "iceHouse", "ironmongers", "joiners", "junkYard", "lumberYard", "milkYard", "packagingPlant", "paperMill", "sheetWorkers", "steelMill", "stoneMasons", "tanners", "textiles", "weavers", "wheelwrights", "emptyLand"], ro = ["commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "tenement", "tenement", "tenement", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "municipal", "residential", "charity", "charity", "charity", "charity", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "illegal", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "commercial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "industrial", "empty"], lo = [5200, 5600, 6e3, 14200, 6800, 7200, 6600, 8200, 7e3, 12500, 12e3, 7400, 5800, 6200, 5800, 5600, 16800, 7600, 4500, 9e3, 8400, 3800, 4800, 5400, 6600, 9200, 5900, 11e3, 12e3, 13e3, 26e3, 34e3, 22e3, 46e3, 44e3, 44e3, 9e3, 16e3, 14e3, 23800, 11e3, 12e3, 41200, 3e4, 4200, 7e3, 12e3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3e3, 2e3, 6e3, 8e3, 4500, 18e3, 4e3, 3600, 6500, 7e3, 4200, 12e3, 7500, 9500, 5e3, 11e3, 8500, 5800, 8100, 8100, 13900, 10400, 4100, 7e3, 4400, 7e3, 10400, 5800, 4400, 10400, 5800, 5500, 8100, 8100, 5500, 5800, 7e3, 5800, 8100, 5500, 11600, 8100, 8100, 5800, 5500, 4100, 5800, 4400, 4600, 5500, 5800, 5800, 11600, 5800, 4400, 7e3, 8100, 4600, 5800, 2900, 5800, 5800, 4600, 4400, 5800, 8100, 7e3, 13900, 5500, 5800, 5800, 11600, 4400, 5500, 5800, 8100, 7e3, 4400, 4100, 5800, 5500, 8100, 5500, 10400, 4100, 4100, 5500, 5800, 5800, 4100, 4400, 2900, 5500, 9300, 4100, 4100, 5500, 10400, 4100, 5800, 16200, 16200, 16200, 31900, 16200, 20900, 16200, 31900, 16200, 20900, 16200, 31900, 16200, 2300, 16200, 16200, 2300, 5800, 16200, 16200, 20900, 20900, 31900, 16200, 16200, 20900, 16200, 16200, 0], io = ["Volstead Green", "Hinge Oak", "Lantern Park", "Cinder Gardens"], co = ["St. Michael’s", "St. Mary’s", "St. Joseph’s", "St. Patrick’s"], ut = ["Wabash", "Clark", "Dearborn", "State", "Halsted", "Ashland", "Racine", "Morgan", "Sangamon", "Peoria", "Carpenter", "Laflin", "Wood", "Paulina", "Hermitage", "Wolcott", "Damen", "Leavitt", "Oakley", "Claremont"], _t = ["Madison", "Monroe", "Adams", "Jackson", "Van Buren", "Harrison", "Polk", "Taylor", "Roosevelt", "Maxwell", "Cermak", "Archer", "Pershing", "Garfield", "Lawrence", "Belmont", "Fullerton", "Diversey", "Addison", "Irving"], Mt = ["Alphonse", "Vito", "Salvatore", "Frank", "Johnny", "Tommy", "Angelo", "Rocco", "Carmine", "Dominic", "Enzo", "Gino", "Luigi", "Marco", "Nico", "Paulie", "Sal", "Tony", "Vinnie", "Bugsy", "Dutch", "Lefty", "Moe", "Jake", "Abe", "Sam", "Meyer", "Solly", "Hymie", "Sean", "Declan", "Patrick", "Liam", "Eamon", "Rory", "Mickey", "Fergus", "Brendan", "Walter", "Harold", "Clarence", "Chester", "Herbert", "Raymond", "Ernest", "Floyd", "Otto", "Klaus", "Heinrich", "Wilhelm", "Stefan", "Anton", "Ludwig", "Amos", "Cyrus", "Silas", "Homer", "Virgil", "Emmett", "Wilbur", "Elmer", "Orville", "Rosa", "Concetta", "Maria", "Angelina", "Lucia", "Carmela", "Gina", "Nina", "Sofia", "Bridget", "Maureen", "Nora", "Colleen", "Kathleen", "Siobhan", "Aileen", "Ruth", "Esther", "Sadie", "Belle", "Pearl", "Mabel", "Hazel", "Edna", "Vera", "Opal", "Dorothy", "Gladys", "Mildred", "Beatrice", "Constance", "Harriet", "Florence", "Greta", "Ilse", "Anneliese", "Hilde", "Marlene", "Lillian", "Wilma", "Norma", "Thelma", "Bessie", "Myrtle", "Ada", "Capone", "Moretti", "Bellini", "Ricci", "Costa", "Rinaldi", "Marino", "Gallo", "Fontana", "Genovese", "Lombardi", "Barbieri", "Vitale", "Ferrante", "Bruno", "Greco", "Rizzo", "OConnell", "Doyle", "Kelly", "Sullivan", "Murphy", "Flanagan", "Gallagher", "Quinn", "Byrne", "Donnelly", "Fitzgerald", "Rourke", "Maguire", "Brennan", "Rosenberg", "Goldstein", "Weiss", "Kaplan", "Lansky", "Bernstein", "Shapiro", "Roth", "Schmidt", "Braun", "Wagner", "Keller", "Hoffman", "Zimmer", "Krause", "Bauer", "Kowalski", "Nowak", "Wozniak", "Zielinski", "Jankowski", "Whitaker", "Ashford", "Carmichael", "Blackwood", "Hollis", "Vance", "Sterling", "Marsh", "Doyle", "Crane", "Hargrove", "Pemberton", "Locke", "Radcliffe", "Winslow", "Petrov", "Sokolov", "Ivanov", "Volkov", "Papadakis", "Stavros", "Kostas", "Scarface", "The Enforcer", "Bugs", "Baby Face", "Pretty Boy", "Lucky", "The Waiter", "Machine Gun", "The Chin", "Three Fingers", "The Cigar", "Ice Pick", "Knuckles", "The Weasel", "Fats", "Slim", "The Ghost", "Nails", "Trigger", "Whitey", "Doc", "The Butcher", "Sleepy", "Cricket", "Half-Moon", "Tick-Tock", "Silk", "Curly", "Moretti", "OConnell", "Rosenberg", "Vanetti", "Delgado", "Kowalski", "Bellini", "Doyle", "Marchetti", "Sullivan", "Weiss", "Corvino", "Clarence", "Amos", "Floyd", "Ellis", "Jesse", "Otis", "Rufus", "Willie", "Booker", "Luther", "Calvin", "Odell", "Pearl", "Bessie", "Hazel", "Mattie", "Viola", "Ida", "Lula", "Minnie", "Washington", "Jefferson", "Coleman", "Freeman", "Banks", "Tillman", "Haywood", "Hollins", "Mosley", "Gaines", "Pruitt", "Dawson", "Walter", "Clarence", "Chester", "Harold", "Herbert", "Leonard", "Raymond", "Everett", "Howard", "Lloyd", "Russell", "Wesley", "Dorothy", "Mildred", "Edna", "Gladys", "Irene", "Myrtle", "Agnes", "Vera", "Whitaker", "Carmichael", "Pemberton", "Ashford", "Blakely", "Hollis", "Prescott", "Thornton", "Granger", "Whitfield", "Kendall", "Hartley", "Henry", "Walter", "Eddie", "Tommy", "Albert", "Johnny", "Frank", "Sam", "George", "Harry", "Mae", "Lillian", "Rose", "Ruby", "Grace", "Alice", "Lee", "Wong", "Chin", "Chan", "Fong", "Lum", "Yee", "Quan", "Moy", "Louie", "Otto", "Heinrich", "Ludwig", "Fritz", "Hans", "Karl", "Werner", "Max", "Franz", "Wilhelm", "Emil", "Gustav", "Greta", "Hilde", "Ilse", "Frieda", "Marta", "Klara", "Liesl", "Erna", "Schmidt", "Keller", "Bauer", "Wagner", "Weber", "Hoffmann", "Kruger", "Fischer", "Becker", "Schulz", "Vogel", "Braun", "Nikos", "Kostas", "Yannis", "Dimitri", "Spiros", "Christos", "Vasilis", "Andreas", "Petros", "Stelios", "Eleni", "Sophia", "Katerina", "Despina", "Irini", "Anastasia", "Papadakis", "Stavros", "Kostas", "Pappas", "Karras", "Demos", "Galanis", "Vlahos", "Manos", "Lykos", "Declan", "Brendan", "Mickey", "Fergus", "Seamus", "Liam", "Cormac", "Dermot", "Owen", "Paddy", "Kieran", "Ronan", "Bridget", "Maureen", "Nora", "Siobhan", "Kathleen", "Peggy", "Eileen", "Molly", "Doyle", "Flanagan", "Maguire", "OConnell", "Sullivan", "Callahan", "Brennan", "Keane", "Murphy", "Quinlan", "Dolan", "Hennessy", "Salvatore", "Rocco", "Carmine", "Vito", "Angelo", "Enzo", "Luigi", "Marco", "Paolo", "Domenico", "Sal", "Nunzio", "Tony", "Frankie", "Gino", "Aldo", "Concetta", "Rosa", "Carmela", "Lucia", "Gina", "Teresa", "Filomena", "Angela", "Moretti", "Rinaldi", "Ferrante", "Vanetti", "Corvino", "Bellini", "Marchetti", "Ricci", "Costa", "Lombardi", "Esposito", "Greco", "Russo", "Romano", "Santoro", "Meyer", "Abe", "Solly", "Moe", "Izzy", "Benny", "Hymie", "Sam", "Lou", "Morris", "Irving", "Nat", "Esther", "Sadie", "Ruth", "Miriam", "Rivka", "Bella", "Fanny", "Goldie", "Rosenberg", "Kaplan", "Shapiro", "Weiss", "Goldberg", "Levine", "Feldman", "Siegel", "Abrams", "Horowitz", "Adler", "Bernstein", "Miguel", "Rafael", "Ernesto", "Jose", "Luis", "Ramon", "Alfonso", "Joaquin", "Arturo", "Ignacio", "Guadalupe", "Rosa", "Elena", "Consuelo", "Dolores", "Lupita", "Carmen", "Juana", "Delgado", "Ramirez", "Castillo", "Morales", "Herrera", "Navarro", "Fuentes", "Ortega", "Salazar", "Mendoza", "Stefan", "Anton", "Kazimierz", "Jan", "Tadeusz", "Wojciech", "Jozef", "Marek", "Leon", "Bronislaw", "Wanda", "Halina", "Jadwiga", "Zofia", "Irena", "Stasia", "Kowalski", "Nowak", "Zielinski", "Wisniewski", "Lewandowski", "Kaminski", "Mazur", "Sobczak", "Pawlak", "Dudek"], Qa = ["boss", "lieutenant", "hood", "accountant", "lawyer", "citizen", "owner", "police", "firefighter", "policeChief", "fbi", "fbiHead", "judge", "da", "mayor", "reporter", "clergy", "snitch"], Xa = ["intelligence", "organization", "business", "firearms", "fists", "knives", "arson", "explosives", "intimidation", "driving", "stealth"], ea = { effectSeq: 115, fbiZeal: 116, crimes: 117 }, ta = { case: 16, job: 17, effect: 18 }, K = {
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
}, va = { lawyer: 56, lawyerFree: 57 }, $t = ["active", "arrested", "onTrial", "jailed", "kidnapped", "beaten", "dead"], uo = ["awaiting", "onTrial", "dismissed", "acquitted", "convicted"], _o = ["shot", "hit", "death", "fire", "explosion", "throw", "blow"], Sa = 256;
function en(e, a) {
  const o = (s) => e.hs_get(B.person, a, s);
  return {
    status: $t[o(K.status)] ?? "active",
    weapon: o(K.weapon),
    hp: o(K.hp),
    wanted: o(K.wanted),
    bribedBy: o(K.bribedBy),
    employedBy: o(K.employedBy),
    jailWeeks: o(K.jailWeeks),
    street: o(K.street),
    retainer: o(K.retainer),
    warrant: o(K.warrant) === 1,
    capturedBy: o(K.capturedBy)
  };
}
function tn(e) {
  const a = [];
  for (let o = 1; o <= 128; o++) {
    const s = (n) => e.hs_get(ta.case, o, n);
    s(0) === 1 && a.push({
      slot: o,
      id: s(1),
      defendant: s(2),
      gang: s(3),
      crime: s(4),
      weeks: s(9),
      status: uo[s(10)] ?? "awaiting",
      judge: s(5),
      judgeBribed: s(11) === 1,
      strength: s(12),
      witnesses: Array.from({ length: s(7) }, (n, l) => s(21 + l))
    });
  }
  return a;
}
function mo(e, a) {
  const o = [];
  for (let s = 1; s <= 16; s++) {
    const n = (l) => e.hs_get(ta.job, s, l);
    n(0) !== 1 || n(1) !== a || o.push({
      slot: s,
      kind: n(2),
      person: n(3),
      targets: Array.from({ length: n(4) }, (l, r) => n(11 + r)),
      cursor: n(5),
      working: n(6) === 1
    });
  }
  return o;
}
function po(e, a) {
  const o = e.hs_count(O.people), s = { bribe: [], employ: [], wanted: [] };
  for (let n = 0; n < o; n++) {
    const l = (r) => e.hs_get(B.person, n, r);
    l(K.canBribe) === 1 && s.bribe.push(n), l(K.canEmploy) === 1 && s.employ.push(n), l(K.gang) === a && (l(K.wanted) > 0 || l(K.warrant) === 1) && l(K.status) !== 6 && s.wanted.push(n);
  }
  return s;
}
const ho = (e, a) => Qa[e.hs_get(B.person, a, K.role)] ?? "";
function an(e, a) {
  const o = e.hs_count(ea.effectSeq), s = Math.max(a, o - Sa), n = [];
  for (let l = s; l < o; l++) {
    const r = (d) => e.hs_get(ta.effect, l % Sa, d);
    n.push({ kind: _o[r(0)] ?? "shot", minute: r(1), from: r(2), to: r(3), x: r(4) / 256, y: r(5) / 256, a: r(6) });
  }
  return { effects: n, seq: o };
}
function go(e, a) {
  if (a) return "civilian";
  const o = e * 17 + 3;
  return o % 9 !== 0 ? "civilian" : o % 45 === 0 ? "paddy" : "police";
}
const St = ["#5d5240", "#c49a6c", "#9b5a48", "#5f8fa8", "#7c7a74", "#e0d9c6", "#a08cc0", "#7a3b3b"], Ca = ["#8a8478", "#4f6e3a", "#9b9688", "#a99f8a", "#47474a", "#2e4f66"], Ne = ["#c0392b", "#2e8b57", "#2f5fb3", "#d9822b"], bo = "#3a3937", Na = 2830392, Ma = 4.2, fe = 0.3, La = 0.8, we = ee / 5, Gt = 1.8, Fa = 0.9, Aa = [4.4, 1.9, 1.5], fo = [6.5, 2.3, 2.6], wo = [11, 2.4, 3.2], ko = [[4, 1.8, 1.3], [4.4, 1.9, 1.5], [6.5, 2.3, 2.6]], Ta = ["#2b2b2b", "#5a2a27", "#2f3e57", "#44513a", "#6b6155", "#8a7f6a", "#3d3d45", "#7a6040"], yo = "#5b4a35", Eo = "#9b5143", vo = [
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
], So = "#121a2c", Co = "#1d1d1d", Ba = {
  shot: ["#ffe08a", 0.6, 500],
  hit: ["#d13b2e", 0.9, 900],
  death: ["#7a1010", 1.4, 2500],
  fire: ["#ff7a1a", 9, 6e3],
  explosion: ["#fff1b0", 14, 2500],
  throw: ["#c9c2b4", 0.8, 900],
  blow: ["#f4f0e6", 0.6, 500]
};
class No {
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
  view = { x: 0, z: 0, zoom: Ea, turned: !1 };
  frame = 0;
  flashes = new N.Group();
  constructor(a) {
    this.renderer = new N.WebGLRenderer({ canvas: a, antialias: !0 }), this.renderer.setPixelRatio(Math.min(2, devicePixelRatio)), this.scene.background = new N.Color(Na), this.scene.fog = new N.Fog(Na, We + 300, We + 2600), this.scene.add(new N.HemisphereLight(15262420, 3814184, 1.6));
    const o = new N.DirectionalLight(16773852, 1.8);
    o.position.set(-300, 600, -150), this.scene.add(o), this.scene.add(this.group), this.outline = new N.LineSegments(
      new N.EdgesGeometry(new N.BoxGeometry(1, 1, 1)),
      new N.LineBasicMaterial({ color: 16769674 })
    ), this.outline.visible = !1, this.scene.add(this.outline), this.ring = new N.Mesh(new N.RingGeometry(1.4, 2.2, 24), new N.MeshBasicMaterial({ color: 16769674, side: N.DoubleSide })), this.ring.rotation.x = -Math.PI / 2, this.ring.visible = !1, this.scene.add(this.ring);
  }
  setCity(a) {
    const o = !!this.city && this.city.seed === a.seed && this.city.w === a.w && this.city.h === a.h;
    this.city = a;
    for (const u of [...this.group.children])
      this.group.remove(u), u instanceof N.Mesh && (u.geometry.dispose(), u.material.dispose());
    const s = a.w * ee, n = a.h * ee, l = new N.Mesh(
      new N.PlaneGeometry(s + 400, n + 400),
      new N.MeshLambertMaterial({ color: bo })
    );
    l.rotation.x = -Math.PI / 2, l.position.set(s / 2, 0, n / 2), this.group.add(l);
    const r = a.blocks.filter((u) => u.merged < 0), d = new N.InstancedMesh(new N.BoxGeometry(1, 1, 1), new N.MeshLambertMaterial(), r.length), _ = new N.Matrix4(), g = new N.Color();
    r.forEach((u, i) => {
      const p = qa(u), y = u.use === 4 || u.use === 5 ? 0.05 : fe;
      _.makeScale(p.w, y, p.h).setPosition(p.x + p.w / 2, y / 2, p.y + p.h / 2), d.setMatrixAt(i, _), d.setColorAt(i, g.set(Ca[u.use] ?? Ca[0]));
    }), this.group.add(d), this.lotOfInstance = a.lots.map((u) => u.id);
    const m = new N.InstancedMesh(new N.BoxGeometry(1, 1, 1), new N.MeshLambertMaterial(), a.lots.length);
    a.lots.forEach((u, i) => {
      const h = u.cls === 0 ? 0.25 : Math.max(1, u.storeys) * Ma, y = Math.max(0.5, u.w - 2 * La), b = Math.max(0.5, u.h - 2 * La);
      _.makeScale(y, h, b).setPosition(u.x + u.w / 2, fe + h / 2, u.y + u.h / 2), m.setMatrixAt(i, _), m.setColorAt(i, g.set(St[u.cls] ?? St[0]));
    }), this.buildings = m, this.group.add(m);
    for (const u of a.hq) {
      const i = new N.MeshLambertMaterial({ color: Ne[u.colour % 4] }), p = new N.Mesh(new N.CylinderGeometry(0.6, 0.6, 40, 8), i);
      p.position.set(u.fx * we + we / 2, 20, u.fy * we + we / 2), this.group.add(p);
      const h = new N.Mesh(new N.BoxGeometry(12, 7, 0.4), i.clone());
      h.position.set(u.fx * we + we / 2 + 6.5, 36, u.fy * we + we / 2), this.group.add(h);
    }
    this.walkers = null, this.cars = this.fleet = this.trams = null, this.ring.visible = !1, this.outline.visible = !1, o || (this.view = { x: s / 2, z: n / 2, zoom: Ea, turned: !1 }), this.update();
  }
  /** Item 5: pins over order sites (metres; the job card's in gold, given orders in the gang's colour). */
  setMarkers(a) {
    if (this.markers && (this.scene.remove(this.markers), this.markers.geometry.dispose(), this.markers.material.dispose(), this.markers = null), a.length) {
      const o = new N.InstancedMesh(new N.ConeGeometry(2.2, 7, 10).rotateX(Math.PI), new N.MeshBasicMaterial(), a.length), s = new N.Matrix4(), n = new N.Color();
      a.forEach((l, r) => {
        s.makeTranslation(l.x, 34, l.y), o.setMatrixAt(r, s), o.setColorAt(r, n.set(l.colour));
      }), this.markers = o, this.scene.add(o);
    }
    this.render();
  }
  /** The people layer (x, y, role, gang, indoors per person): figures for
   * everyone not indoors. gangColours maps gang number to colour index. */
  setPeople(a, o, s) {
    const n = a.length / 5;
    if (!this.walkers || this.walkers.instanceMatrix.count < n) {
      this.walkers && (this.group.remove(this.walkers), this.walkers.geometry.dispose(), this.walkers.material.dispose());
      const _ = new N.CylinderGeometry(Fa / 2, Fa / 2, Gt, 6);
      _.translate(0, Gt / 2 + fe, 0), this.walkers = new N.InstancedMesh(_, new N.MeshLambertMaterial(), Math.max(n, 1)), this.walkers.frustumCulled = !1, this.group.add(this.walkers);
    }
    this.gangColour = o;
    const l = new N.Matrix4(), r = new N.Color();
    let d = 0;
    this.personOfInstance.length = 0;
    for (let _ = 0; _ < n; _++) {
      const g = _ * 5, m = a[g + 4];
      if (m !== 0 && m !== 4) continue;
      l.makeTranslation(a[g] / 256, 0, a[g + 1] / 256), m === 4 && l.scale(new N.Vector3(1.6, 0.2, 1.6)), this.walkers.setMatrixAt(d, l);
      const u = a[g + 3];
      this.walkers.setColorAt(d++, r.set(u > 0 ? Ne[(this.gangColour[u] ?? 0) % 4] : vo[a[g + 2]] ?? "#ffffff")), this.personOfInstance.push(_), _ === s && this.ring.position.set(a[g] / 256, fe + 0.05, a[g + 1] / 256);
    }
    return this.ring.visible = s >= 0 && s < n && (a[s * 5 + 4] === 0 || a[s * 5 + 4] === 4), this.walkers.count = d, this.walkers.instanceMatrix.needsUpdate = !0, this.walkers.instanceColor && (this.walkers.instanceColor.needsUpdate = !0), this.walkers.computeBoundingSphere(), this.render(), d;
  }
  /** Item 6: one instanced box layer, grown as needed. */
  boxes(a, o) {
    if (a && a.instanceMatrix.count >= o) return a;
    a && (this.group.remove(a), a.geometry.dispose(), a.material.dispose());
    const s = new N.BoxGeometry(1, 1, 1);
    s.translate(0, 0.5, 0);
    const n = new N.InstancedMesh(s, new N.MeshLambertMaterial(), Math.max(o, 1) + 16);
    return n.frustumCulled = !1, this.group.add(n), n;
  }
  /** Item 6: the city's cars (x, y, heading, truck, colour, halted), the gang
   * cars (x, y, kind, gang, crew, riders, heading) and the trams (x, y,
   * direction x, y, on the map, line), positions in 1/256 m. */
  setVehicles(a, o, s, n) {
    const l = new N.Matrix4(), r = new N.Quaternion(), d = new N.Vector3(), _ = new N.Vector3(), g = new N.Vector3(0, 1, 0), m = new N.Color(), u = (f, k, Y, v, I, E, C) => {
      r.setFromAxisAngle(g, I), d.set(E[0], E[2], E[1]), _.set(Y, fe, v), f.setMatrixAt(k, l.compose(_, r, d)), f.setColorAt(k, m.set(C));
    }, i = (f) => -f * Math.PI / 2, p = a.length / 6;
    this.cars = this.boxes(this.cars, p);
    for (let f = 0; f < p; f++) {
      const k = f * 6, Y = a[k + 3] === 1, v = go(f, Y);
      u(
        this.cars,
        f,
        a[k] / 256,
        a[k + 1] / 256,
        i(a[k + 2]),
        Y ? fo : Aa,
        Y ? yo : v === "police" ? So : v === "paddy" ? Co : Ta[a[k + 4] % Ta.length]
      );
    }
    this.cars.count = p;
    const h = o.length / 7;
    this.fleet = this.boxes(this.fleet, h);
    for (let f = 0; f < h; f++) {
      const k = f * 7, Y = o[k + 6];
      u(
        this.fleet,
        f,
        o[k] / 256,
        o[k + 1] / 256,
        i(Y < 0 ? 0 : Y),
        ko[o[k + 2]] ?? Aa,
        Ne[(n[o[k + 3]] ?? 0) % 4]
      );
    }
    this.fleet.count = h;
    const y = s.length / 6;
    this.trams = this.boxes(this.trams, y);
    let b = 0;
    for (let f = 0; f < y; f++) {
      const k = f * 6;
      s[k + 4] === 1 && u(this.trams, b++, s[k] / 256, s[k + 1] / 256, -Math.atan2(s[k + 3], s[k + 2]), wo, Eo);
    }
    this.trams.count = b;
    for (const f of [this.cars, this.fleet, this.trams])
      f.instanceMatrix.needsUpdate = !0, f.instanceColor && (f.instanceColor.needsUpdate = !0);
    this.render();
  }
  /** Item 7: a short flash for each new effect (shots, blows, deaths, fires, blasts, throws). */
  addEffects(a) {
    this.flashes.parent || this.group.add(this.flashes);
    for (const o of a.slice(-48)) {
      const [s, n, l] = Ba[o.kind] ?? Ba.shot, r = new N.Mesh(
        new N.SphereGeometry(n, 10, 8),
        new N.MeshBasicMaterial({ color: s, transparent: !0, opacity: 0.75 })
      );
      r.position.set(o.x, fe + 1.2 + n * 0.3, o.y), this.flashes.add(r), setTimeout(() => {
        this.flashes.remove(r), r.geometry.dispose(), r.material.dispose(), this.render();
      }, l);
    }
    this.render();
  }
  select(a) {
    const o = this.city?.lots[a];
    if (!o) {
      this.outline.visible = !1, this.render();
      return;
    }
    const s = o.cls === 0 ? 0.6 : Math.max(1, o.storeys) * Ma + 0.4;
    this.outline.scale.set(o.w, s, o.h), this.outline.position.set(o.x + o.w / 2, fe + s / 2, o.y + o.h / 2), this.outline.visible = !0, this.render();
  }
  size() {
    const a = this.renderer.domElement;
    return { w: a.clientWidth || 1, h: a.clientHeight || 1 };
  }
  /** Applies the view: clamps it, places the camera, renders. */
  update() {
    if (!this.city) return;
    const { w: a, h: o } = this.size();
    this.renderer.setSize(a, o, !1), this.view = no({ ...this.view, zoom: ao(this.view.zoom) }, a / o, this.city.w * ee, this.city.h * ee);
    const s = Xt(this.view.zoom), n = s * (a / o);
    Object.assign(this.camera, { left: -n / 2, right: n / 2, top: s / 2, bottom: -s / 2 }), this.camera.updateProjectionMatrix();
    const [l, r, d] = to(this.view.turned);
    this.camera.position.set(this.view.x + l * We, r * We, this.view.z + d * We), this.camera.lookAt(this.view.x, 0, this.view.z), this.render();
  }
  render() {
    cancelAnimationFrame(this.frame), this.frame = requestAnimationFrame(() => this.renderer.render(this.scene, this.camera));
  }
  drag(a, o) {
    this.view = oo(this.view, a, o, this.size().h), this.update();
  }
  zoomBy(a) {
    this.view = { ...this.view, zoom: this.view.zoom * a }, this.update();
  }
  turn() {
    this.view = { ...this.view, turned: !this.view.turned }, this.update();
  }
  lookAt(a, o) {
    this.view = { ...this.view, x: a, z: o }, this.update();
  }
  /** What is under a canvas point: a person (nearest figure within a few
   * pixels) or else a lot; -1 for nothing. */
  pick(a, o) {
    if (!this.buildings) return { person: -1, lot: -1 };
    const s = this.renderer.domElement.getBoundingClientRect(), n = new N.Vector2((a - s.left) / s.width * 2 - 1, -((o - s.top) / s.height) * 2 + 1);
    if (this.walkers && this.walkers.count > 0) {
      const r = new N.Matrix4(), d = new N.Vector3();
      let _ = -1, g = 64;
      for (let m = 0; m < this.walkers.count; m++) {
        this.walkers.getMatrixAt(m, r), d.setFromMatrixPosition(r).setY(fe + Gt / 2).project(this.camera);
        const u = (d.x - n.x) * s.width / 2, i = (d.y - n.y) * s.height / 2, p = u * u + i * i;
        p < g && (g = p, _ = m);
      }
      if (_ >= 0) return { person: this.personOfInstance[_], lot: -1 };
    }
    this.raycaster.setFromCamera(n, this.camera);
    const l = this.raycaster.intersectObject(this.buildings, !1)[0];
    return { person: -1, lot: l?.instanceId != null ? this.lotOfInstance[l.instanceId] : -1 };
  }
  dispose() {
    cancelAnimationFrame(this.frame), this.renderer.dispose();
  }
}
const Mo = ["#d8c59a", "#cdbf9f", "#a9a49a", "#c8b9a0", "#bfc3c7"], Lo = "#7d9a5d", Fo = "#5f86a3", Ao = "#8f8a80", To = "#d6ccb4", Bo = "#e9dfc6", Po = "#b9ad93";
function Ro({ city: e, selected: a, onSelect: o, label: s, markers: n }) {
  const l = Ce(null), r = Ce({ scale: 1, ox: 0, oy: 0 });
  Z(() => {
    const _ = l.current;
    if (!_) return;
    const g = () => {
      const u = Math.min(2, devicePixelRatio), i = _.clientWidth, p = _.clientHeight;
      _.width = Math.round(i * u), _.height = Math.round(p * u);
      const h = _.getContext("2d");
      if (!h) return;
      const y = e.w * ee, b = e.h * ee, f = 24, k = Math.min((i - 2 * f) / y, (p - 2 * f) / b), Y = (i - y * k) / 2, v = (p - b * k) / 2;
      r.current = { scale: k, ox: Y, oy: v }, h.setTransform(u * k, 0, 0, u * k, u * Y, u * v), h.fillStyle = Bo, h.fillRect(-f / k, -f / k, y + 2 * f / k, b + 2 * f / k), h.fillStyle = Po, h.fillRect(0, 0, y, b);
      for (const E of e.blocks) {
        if (E.merged >= 0) continue;
        const C = qa(E);
        h.fillStyle = E.use === 1 ? Lo : E.use === 5 ? Fo : E.use === 4 ? Ao : E.use === 3 ? To : Mo[E.district], h.fillRect(C.x - 2, C.y - 2, C.w + 4, C.h + 4);
      }
      for (const E of e.lots)
        h.fillStyle = St[E.cls] ?? St[0], h.globalAlpha = E.cls === 0 ? 0.35 : 0.9, h.fillRect(E.x + 0.6, E.y + 0.6, Math.max(0.5, E.w - 1.2), Math.max(0.5, E.h - 1.2));
      h.globalAlpha = 1;
      const I = e.lots[a];
      I && (h.strokeStyle = "#1b1208", h.lineWidth = 2.5 / k, h.strokeRect(I.x - 1, I.y - 1, I.w + 2, I.h + 2));
      for (const E of n)
        h.fillStyle = E.colour, h.strokeStyle = "#1b1208", h.lineWidth = 1 / k, h.beginPath(), h.arc(E.x, E.y, 6 / k, 0, Math.PI * 2), h.fill(), h.stroke();
      for (const E of e.hq) {
        const C = (E.fx + 0.5) * (ee / 5), w = (E.fy + 0.5) * (ee / 5), L = 9 / k;
        h.fillStyle = "#1b1208", h.fillRect(C - 0.6 / k, w - 2.2 * L, 1.2 / k, 2.2 * L), h.fillStyle = Ne[E.colour % 4], h.beginPath(), h.moveTo(C, w - 2.2 * L), h.lineTo(C + 1.6 * L, w - 1.7 * L), h.lineTo(C, w - 1.2 * L), h.fill();
      }
    };
    g();
    const m = new ResizeObserver(g);
    return m.observe(_), () => m.disconnect();
  }, [e, a, n]);
  const d = (_) => {
    const g = _.currentTarget.getBoundingClientRect(), m = r.current;
    o($n(e, (_.clientX - g.left - m.ox) / m.scale, (_.clientY - g.top - m.oy) / m.scale));
  };
  return /* @__PURE__ */ t.createElement("canvas", { className: "city-plan", ref: l, onClick: d, "aria-label": s });
}
const qt = [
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
], nn = [48, 31, 59, 54, 80, 33, 22, 63, 76, 45, 72, 89, 91, 73, 21, 13, 95, 51, 49, 97], on = [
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
], Ut = [13824, 2764, 1280, 362, 46341, 65536, 128, 5, 38500], Oo = [
  { w: 36, h: 28, seed: 1932, rng: 787968811, city: 130389902, structure: 2172434479, blocks: 1008, merged: 140, lots: 8769, buildings: 8769, types: 164, hq: [] },
  { w: 40, h: 32, seed: 1932, rng: 1183664769, city: 162525796, structure: 3010893233, blocks: 1280, merged: 22, lots: 4580, buildings: 4580, types: 170, hq: [[13, 10], [31, 4], [7, 20], [36, 25]] },
  { w: 44, h: 35, seed: 1932, rng: 214220379, city: 1231309806, structure: 2436981367, blocks: 1540, merged: 209, lots: 13488, buildings: 13488, types: 166, hq: [] },
  { w: 40, h: 32, seed: 187, rng: 1183663024, city: 2335500783, structure: 2753879728, blocks: 1280, merged: 20, lots: 4733, buildings: 4733, types: 170, hq: [[11, 9], [29, 4], [9, 17], [25, 23]] }
], Yo = [
  { w: 40, h: 32, seed: 1932, people: 8479, rngSetup: 532198006, rngMinute1: 3184470837, hashes: [762905189, 59061474, 867735307, 2325457386] },
  { w: 44, h: 35, seed: 1932, people: 20879, rngSetup: 3696518514, rngMinute1: 2775660613, hashes: [4085821087, 1945027344, 3513816520, 825993883] }
], Ye = { seed: 1932, auto: 1932, w: 44, h: 35 };
function Vt(e) {
  const a = [qt, nn, on];
  return {
    random: e.streams.reduce((o, s, n) => o + s.filter((l, r) => l === a[n][r]).length, 0),
    checks: e.checks.filter((o, s) => o === Ut[s]).length
  };
}
function sn(e) {
  return Oo.find((a) => a.w === e.w && a.h === e.h && a.seed === e.seed) ?? null;
}
const mt = ({ v: e, expect: a }) => /* @__PURE__ */ t.createElement("td", { className: e === a ? "ok" : "bad" }, e);
function jo({ t: e, stamp: a, buildId: o, stateHash: s, step2: n, city: l, core: r, onClose: d, onSound: _, onCrash: g, orderCheck: m, onOrderCheck: u, onSmoke: i, smokeNote: p }) {
  const h = l ? Yo.find((C) => C.w === l.w && C.h === l.h && C.seed === l.seed) ?? null : null, y = (C, w) => r ? V(r.hs_count(C) | r.hs_count(w) << 16) : 0, b = r && l ? [
    [e("d_people"), r.hs_count(O.people), h?.people ?? null],
    [e("d_rng"), y(O.setupLow, O.setupHigh), h?.rngSetup ?? null],
    ...["people", "positions", "opinions", "names"].map((C, w) => [`${C} hash`, V(r.hs_population_hash(w + 1)), h?.hashes[w] ?? null]),
    // Shown once week 1 has run its first minute (0 before).
    [e("d_minute1"), y(O.m1Low, O.m1High), h?.rngMinute1 ?? null]
  ] : [], f = b.filter(([, C, w]) => w !== null && V(C) === V(w)).length, k = l ? sn(l) : null, Y = l ? [
    [e("d_rng"), l.rngAfter, k?.rng ?? null],
    [e("d_city"), l.cityHash, k?.city ?? null],
    [e("d_structure"), l.structureHash, k?.structure ?? null],
    ["blocks", l.counts.blocks, k?.blocks ?? null],
    ["merged", l.counts.merged, k?.merged ?? null],
    ["lots", l.counts.lots, k?.lots ?? null],
    ["buildings", l.counts.buildings, k?.buildings ?? null],
    ["types", l.counts.typesUsed, k?.types ?? null],
    ...k?.hq.length ? k.hq.map((C, w) => {
      const L = l.hq[w] ? l.blocks[l.hq[w].block] : null;
      return [`HQ ${w + 1} (gx·100 + gy)`, L ? L.gx * 100 + L.gy : -1, C[0] * 100 + C[1]];
    }) : []
  ] : [], v = Y.filter(([, C, w]) => w !== null && V(C) === V(w)).length, I = n ? Vt(n) : null, E = [qt, nn, on];
  return /* @__PURE__ */ t.createElement("aside", { className: "drawer", "aria-label": e("d_title") }, /* @__PURE__ */ t.createElement("header", null, /* @__PURE__ */ t.createElement("h2", null, e("d_title")), /* @__PURE__ */ t.createElement("button", { className: "close", onClick: d, "aria-label": e("d_close") }, "×")), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("d_step5")), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("d_order_note")), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { className: "main", disabled: !r || !l, onClick: u }, e("d_order_check"))), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("d_smoke_note")), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { className: "main", disabled: !r || !l, onClick: i }, e("d_smoke"))), p && /* @__PURE__ */ t.createElement("p", { className: "sum" }, p), m && /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("d_order_sum", { n: m.passed, m: m.rows.length, ms: m.weekMs.join(", ") })), /* @__PURE__ */ t.createElement("div", { className: "scroll" }, /* @__PURE__ */ t.createElement("table", { className: "checks" }, /* @__PURE__ */ t.createElement("thead", null, /* @__PURE__ */ t.createElement("tr", null, /* @__PURE__ */ t.createElement("th", null, e("col_check")), /* @__PURE__ */ t.createElement("th", null, e("col_ada")), /* @__PURE__ */ t.createElement("th", null, "1.2.91"), /* @__PURE__ */ t.createElement("th", null))), /* @__PURE__ */ t.createElement("tbody", null, m.rows.map((C, w) => /* @__PURE__ */ t.createElement("tr", { key: w }, /* @__PURE__ */ t.createElement("th", null, C.label), /* @__PURE__ */ t.createElement("td", { className: C.mode === "info" ? "" : C.ok ? "ok" : "bad" }, C.got), /* @__PURE__ */ t.createElement("td", null, C.want), /* @__PURE__ */ t.createElement("td", null, C.mode === "20%" ? "±20 %" : C.mode === "info" ? "info" : "=")))))))), r && l && /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("d_step4")), /* @__PURE__ */ t.createElement("p", { className: "sum" }, h ? e("d_match", { n: f, m: b.length }) : e("d_no_ref")), /* @__PURE__ */ t.createElement("table", null, /* @__PURE__ */ t.createElement("tbody", null, b.map(([C, w, L]) => /* @__PURE__ */ t.createElement("tr", { key: C }, /* @__PURE__ */ t.createElement("th", null, C), L === null ? /* @__PURE__ */ t.createElement("td", null, V(w)) : /* @__PURE__ */ t.createElement(mt, { v: V(w), expect: V(L) }), /* @__PURE__ */ t.createElement("td", null, L === null ? "" : V(L))))))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("d_step3")), l && /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("d_counts", {
    b: l.counts.blocks,
    m: l.counts.merged,
    l: l.counts.lots,
    n: l.counts.buildings,
    t: l.counts.typesUsed,
    r: l.retries
  })), /* @__PURE__ */ t.createElement("p", { className: "sum" }, k ? e("d_match", { n: v, m: Y.length }) : e("d_no_ref")), /* @__PURE__ */ t.createElement("table", null, /* @__PURE__ */ t.createElement("tbody", null, Y.map(([C, w, L]) => /* @__PURE__ */ t.createElement("tr", { key: C }, /* @__PURE__ */ t.createElement("th", null, C), L === null ? /* @__PURE__ */ t.createElement("td", null, V(w)) : /* @__PURE__ */ t.createElement(mt, { v: V(w), expect: V(L) }), /* @__PURE__ */ t.createElement("td", null, L === null ? "" : V(L))))))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("d_step1")), /* @__PURE__ */ t.createElement("table", null, /* @__PURE__ */ t.createElement("tbody", null, /* @__PURE__ */ t.createElement("tr", null, /* @__PURE__ */ t.createElement("th", null, e("d_stamp")), /* @__PURE__ */ t.createElement("td", null, a)), /* @__PURE__ */ t.createElement("tr", null, /* @__PURE__ */ t.createElement("th", null, e("d_build_id")), /* @__PURE__ */ t.createElement("td", null, o ?? "…")), /* @__PURE__ */ t.createElement("tr", null, /* @__PURE__ */ t.createElement("th", null, e("d_state")), /* @__PURE__ */ t.createElement("td", null, s === null ? "…" : `${wa(s)} (${V(s)})`)))), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { className: "main", onClick: _ }, e("test_sound")), /* @__PURE__ */ t.createElement("button", { className: "main danger", onClick: g }, e("crash_test")))), n && I && /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("d_step2")), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("random_sum", { n: I.random, m: 60 })), /* @__PURE__ */ t.createElement("div", { className: "scroll" }, /* @__PURE__ */ t.createElement("table", null, /* @__PURE__ */ t.createElement("thead", null, /* @__PURE__ */ t.createElement("tr", null, /* @__PURE__ */ t.createElement("th", null, e("col_i")), /* @__PURE__ */ t.createElement("th", null, e("col_main")), /* @__PURE__ */ t.createElement("th", null, e("col_ref")), /* @__PURE__ */ t.createElement("th", null, e("col_int")), /* @__PURE__ */ t.createElement("th", null, e("col_ref")), /* @__PURE__ */ t.createElement("th", null, e("col_plan")), /* @__PURE__ */ t.createElement("th", null, e("col_ref")))), /* @__PURE__ */ t.createElement("tbody", null, qt.map((C, w) => /* @__PURE__ */ t.createElement("tr", { key: w }, /* @__PURE__ */ t.createElement("td", null, w + 1), [0, 1, 2].map((L) => /* @__PURE__ */ t.createElement(t.Fragment, { key: L }, /* @__PURE__ */ t.createElement(mt, { v: n.streams[L][w], expect: E[L][w] }), /* @__PURE__ */ t.createElement("td", null, E[L][w])))))))), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("numbers_sum", { n: I.checks, m: n.checks.length })), /* @__PURE__ */ t.createElement("table", null, /* @__PURE__ */ t.createElement("thead", null, /* @__PURE__ */ t.createElement("tr", null, /* @__PURE__ */ t.createElement("th", null, e("col_check")), /* @__PURE__ */ t.createElement("th", null, e("col_ada")), /* @__PURE__ */ t.createElement("th", null, e("col_exp")))), /* @__PURE__ */ t.createElement("tbody", null, n.checks.map((C, w) => /* @__PURE__ */ t.createElement("tr", { key: w }, /* @__PURE__ */ t.createElement("th", null, e(`c${w + 1}`)), /* @__PURE__ */ t.createElement(mt, { v: C, expect: Ut[w] }), /* @__PURE__ */ t.createElement("td", null, Ut[w]))))), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("grid_sum", { w: n.gw, h: n.gh, n: n.gw * n.gh })), /* @__PURE__ */ t.createElement("div", { className: "grid-sample", "aria-hidden": "true" }, n.pattern.map((C, w) => /* @__PURE__ */ t.createElement("i", { key: w, className: C === 1 ? "b" : C === 0 ? "s" : "x" }))), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("grid_legend")), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("world_sum", {
    seed: Ye.seed,
    auto: Ye.auto,
    w: n.gw,
    h: n.gh,
    hash: `${wa(n.worldHash)} (${V(n.worldHash)})`
  }))));
}
function xo({ city: e, lot: a, t: o, onClose: s, gangs: n }) {
  const l = e.lots[a];
  if (!l) return /* @__PURE__ */ t.createElement("aside", { className: "card building-card idle" }, /* @__PURE__ */ t.createElement("p", null, o("card_none")));
  const r = e.blocks[l.block], d = e.hq.find((u) => u.lot === l.id), g = (l.type === me.indexOf("Church") && r.name >= 0 ? co[r.name] : null) ?? me[l.type] ?? me[Wn], m = (u, i) => /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, o(u)), /* @__PURE__ */ t.createElement("dd", null, i));
  return /* @__PURE__ */ t.createElement("aside", { className: "card building-card", "aria-live": "polite" }, /* @__PURE__ */ t.createElement("header", null, /* @__PURE__ */ t.createElement("span", { className: "swatch", "data-cls": l.cls }), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("h3", null, g), /* @__PURE__ */ t.createElement("div", { className: "sub" }, o(`cls_${$a[l.cls]}`), " · ", o(`dist_${Wa[r.district]}`))), /* @__PURE__ */ t.createElement("button", { className: "close", onClick: s, "aria-label": o("card_close") }, "×")), /* @__PURE__ */ t.createElement("dl", null, m("card_value", r.landValue), m("card_squalor", r.squalor), m("card_block", `${r.gx}, ${r.gy}${r.spanX * r.spanY > 1 ? ` (${r.spanX} × ${r.spanY})` : ""}`), m("card_plot", l.index), m("card_storeys", l.storeys), m("card_faces", o(`face_${Hn[l.face]}`))), d && /* @__PURE__ */ t.createElement("p", { className: "note" }, o("card_hq", { name: n[d.gang - 1]?.name ?? d.gang })), r.use === 1 && r.name >= 0 && /* @__PURE__ */ t.createElement("p", { className: "note" }, io[r.name]));
}
const Go = [
  ["p_money", 8],
  ["p_rivals", 9],
  ["p_reports", 10],
  ["p_auto", 11]
];
function zo({ t: e, gangsOpen: a, onGangs: o, ordersOpen: s, onOrders: n, lawOpen: l, onLaw: r }) {
  return /* @__PURE__ */ t.createElement("nav", { className: "journal", "aria-label": "Journal" }, /* @__PURE__ */ t.createElement("button", { className: "live", "aria-pressed": a, onClick: o }, /* @__PURE__ */ t.createElement("span", null, e("p_gangs"))), /* @__PURE__ */ t.createElement("button", { className: "live", "aria-pressed": s, onClick: n }, /* @__PURE__ */ t.createElement("span", null, e("p_orders"))), /* @__PURE__ */ t.createElement("button", { className: "live", "aria-pressed": l, onClick: r }, /* @__PURE__ */ t.createElement("span", null, e("p_police"))), Go.map(([d, _]) => /* @__PURE__ */ t.createElement("button", { key: d, disabled: !0, title: e("later_title", { n: _ }) }, /* @__PURE__ */ t.createElement("span", null, e(d)), /* @__PURE__ */ t.createElement("small", null, e("later", { n: _ })))));
}
const Do = [1, 2, 4, 8, 0];
function rn(e, a) {
  const o = Math.min(a, Et - 1), s = Math.floor(o / Yt), n = a >= Et ? Yt : o % Yt, l = 8 + Math.floor(n / 60), r = n % 60;
  return { day: e(`day${s}`), time: `${l}:${String(r).padStart(2, "0")}` };
}
function Io({ t: e, clock: a, speed: o, onSpeed: s, onLaunch: n, onFinish: l, paused: r, onPause: d }) {
  if (!a) return null;
  const { day: _, time: g } = rn(e, a.minute), m = Math.floor(a.minute * 100 / Et);
  return /* @__PURE__ */ t.createElement("div", { className: "card week-clock", "aria-live": "off" }, /* @__PURE__ */ t.createElement("div", { className: "clock-line" }, /* @__PURE__ */ t.createElement("strong", null, e("clock_line", { w: a.week, day: a.running ? _ : e("planning"), time: a.running ? g : "" })), /* @__PURE__ */ t.createElement("small", null, e("walking_now", { n: a.walking.toLocaleString() }))), /* @__PURE__ */ t.createElement(
    "div",
    {
      className: "week-bar",
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": m,
      "aria-label": e("week_bar", { w: a.week, pct: m }),
      title: e("week_bar", { w: a.week, pct: m })
    },
    [0, 1, 2, 3, 4].map((u) => /* @__PURE__ */ t.createElement("i", { key: u })),
    /* @__PURE__ */ t.createElement("b", { style: { width: `${m}%` } })
  ), a.gameOver ? /* @__PURE__ */ t.createElement("p", { className: "note" }, e("game_over")) : /* @__PURE__ */ t.createElement("div", { className: "clock-buttons" }, a.running ? /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("button", { className: "main", "aria-pressed": r, onClick: d }, e("pause")), /* @__PURE__ */ t.createElement("button", { className: "main", onClick: l }, e("finish"))) : /* @__PURE__ */ t.createElement("button", { className: "main", onClick: n }, e("launch")), /* @__PURE__ */ t.createElement("span", { className: "speeds", "aria-label": e("speed") }, Do.map((u) => /* @__PURE__ */ t.createElement("button", { key: u, "aria-pressed": o === u, onClick: () => s(u) }, u === 0 ? e("speed_max") : `${u}×`)))));
}
const Ho = (e) => "★".repeat(Math.floor(e / 2)) + (e % 2 ? "½" : "");
function Wo({ person: e, gangs: a, t: o, onClose: s, extra: n, children: l }) {
  const r = e.gang > 0 ? a[e.gang - 1] : null, d = (g, m) => /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, o(g)), /* @__PURE__ */ t.createElement("dd", null, m)), _ = e.walking ? o("pc_walking") : e.building >= 0 ? o("pc_inside") : o("pc_standing");
  return /* @__PURE__ */ t.createElement("aside", { className: "card building-card person-card", "aria-live": "polite" }, /* @__PURE__ */ t.createElement("header", null, /* @__PURE__ */ t.createElement("span", { className: "swatch", style: { background: r ? Ne[r.colour % 4] : "#b9ab8f", borderRadius: "50%" } }), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("h3", null, e.name), /* @__PURE__ */ t.createElement("div", { className: "sub" }, o(`role_${e.role}`), " · #", e.id)), /* @__PURE__ */ t.createElement("button", { className: "close", onClick: s, "aria-label": o("pc_close") }, "×")), /* @__PURE__ */ t.createElement("dl", null, d("pc_gang", r ? o("g_name", { name: r.name }) : o("pc_none")), d("pc_where", _), r && e.role !== "boss" && d("pc_pay", `$${e.pay}`), r && e.role !== "boss" && d("pc_demand", `$${e.demand}`), r && d("pc_loyalty", `${e.loyalty.toFixed(2)} %`), r && d("pc_attitude", `${e.hostility} / ${e.fear}`), n && d("pc_status", o(`ps_${n.status}`)), n && n.status !== "dead" && d("pc_health", `${n.hp}`), n && r && d("pc_weapon", n.weapon >= 0 ? o(`w_${n.weapon}`) : o("pc_unarmed")), n && (n.wanted > 0 || n.warrant) && d("pc_wanted", `${n.wanted}${n.warrant ? " · FBI" : ""}`), n && n.status === "jailed" && d("pc_jail", o("pc_jail_weeks", { n: n.jailWeeks })), n && n.bribedBy > 0 && d("pc_bribed", o("g_name", { name: a[n.bribedBy - 1]?.name ?? n.bribedBy })), n && n.employedBy > 0 && d("pc_employed", o("g_name", { name: a[n.employedBy - 1]?.name ?? n.employedBy })), n && n.street > 0 && d("pc_street", o(`so_${["none", "kill", "assault", "tail", "goTo"][n.street]}`))), l, /* @__PURE__ */ t.createElement("h4", null, o("pc_skills")), /* @__PURE__ */ t.createElement("dl", { className: "skills" }, Xa.map((g, m) => /* @__PURE__ */ t.createElement("div", { key: g }, /* @__PURE__ */ t.createElement("dt", null, o(`sk_${g}`)), /* @__PURE__ */ t.createElement("dd", null, Ho(e.skills[m]))))));
}
function $o({ gangs: e, t: a, names: o, onPerson: s, onClose: n }) {
  const l = (d) => d >= 0 ? /* @__PURE__ */ t.createElement("button", { className: "link", key: d, onClick: () => s(d) }, o(d)) : /* @__PURE__ */ t.createElement("span", { key: "none" }, "—"), r = e.findIndex((d) => d.player);
  return /* @__PURE__ */ t.createElement("aside", { className: "drawer gang-panel", "aria-label": a("g_title") }, /* @__PURE__ */ t.createElement("header", null, /* @__PURE__ */ t.createElement("h2", null, a("g_title")), /* @__PURE__ */ t.createElement("button", { className: "close", onClick: n, "aria-label": a("pc_close") }, "×")), e.map((d) => /* @__PURE__ */ t.createElement("section", { key: d.id }, /* @__PURE__ */ t.createElement("h3", null, /* @__PURE__ */ t.createElement("span", { className: "swatch", style: { background: Ne[d.colour % 4] } }), " ", a("g_name", { name: d.name }), /* @__PURE__ */ t.createElement("small", null, " · ", d.player ? a("g_player") : a("g_rival", { p: d.profile }), d.eliminated ? ` · ${a("g_out")}` : "")), /* @__PURE__ */ t.createElement("dl", null, /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, a("g_boss")), /* @__PURE__ */ t.createElement("dd", null, l(d.boss))), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, a("g_lt")), /* @__PURE__ */ t.createElement("dd", null, l(d.lieutenant))), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, a("g_crew")), /* @__PURE__ */ t.createElement("dd", null, d.crew.length ? d.crew.map(l) : "—")), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, a("g_pool")), /* @__PURE__ */ t.createElement("dd", null, d.pool.length ? d.pool.map(l) : "—")), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, a("g_manager")), /* @__PURE__ */ t.createElement("dd", null, l(d.manager))), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, a("g_front")), /* @__PURE__ */ t.createElement("dd", null, me[d.frontType] ?? "—")), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, a("g_cash")), /* @__PURE__ */ t.createElement("dd", null, "$", d.cash.toLocaleString())), /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("dt", null, a("g_wages")), /* @__PURE__ */ t.createElement("dd", null, "$", d.wages.toLocaleString()))), /* @__PURE__ */ t.createElement("p", { className: "sum" }, a("g_kit", { p: d.pistols, c: d.coupes, cp: d.crewPistols, cc: d.crewCoupes })), d.arms && /* @__PURE__ */ t.createElement("p", { className: "sum" }, a("g_arms", { list: d.arms.map((_, g) => _ ? `${_} × ${a(`w_${g}`)}` : "").filter(Boolean).join(", ") || "—" })), /* @__PURE__ */ t.createElement("p", { className: "sum" }, a("g_protects", { n: d.protectedCount })), !d.player && r >= 0 && /* @__PURE__ */ t.createElement("p", { className: "sum" }, a("g_offers", { s: a(`st_${d.offered[r]}`) })))));
}
const Me = { small: [36, 28], standard: [40, 32], large: [44, 35] };
function qo({ lang: e, seed: a, size: o, onStart: s, onCancel: n }) {
  const l = (i, p) => Wt(e, i, p), [r, d] = t.useState(String(a)), [_, g] = t.useState(o), m = /^\d{1,10}$/.test(r.trim()) ? Number(r.trim()) : NaN, u = Number.isInteger(m) && m <= 4294967295;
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
      i.preventDefault(), u && s(m, _);
    } }, /* @__PURE__ */ t.createElement("h2", { id: "ng-title" }, l("ng_title")), /* @__PURE__ */ t.createElement("label", null, l("ng_seed"), /* @__PURE__ */ t.createElement("input", { autoFocus: !0, inputMode: "numeric", value: r, onChange: (i) => d(i.target.value), "aria-invalid": !u })), !u && /* @__PURE__ */ t.createElement("p", { className: "warn" }, l("seed_bad")), /* @__PURE__ */ t.createElement("fieldset", null, /* @__PURE__ */ t.createElement("legend", null, l("ng_size")), Object.keys(Me).map((i) => /* @__PURE__ */ t.createElement("label", { key: i, className: "choice" }, /* @__PURE__ */ t.createElement("input", { type: "radio", name: "size", checked: _ === i, onChange: () => g(i) }), l(i), " ", /* @__PURE__ */ t.createElement("small", null, l("size_note", { w: Me[i][0], h: Me[i][1] }))))), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { type: "button", className: "main", onClick: n }, l("cancel")), /* @__PURE__ */ t.createElement("button", { type: "submit", className: "main", disabled: !u }, l("ng_start"))))
  );
}
const Uo = ["alliance", "peace", "ceasefire", "aggression", "war"], Vo = 255;
function Ko(e) {
  return new Int32Array(e.memory.buffer, e.hs_draw_ptr(3), e.hs_draw_len(3)).slice();
}
function Jo(e) {
  const a = (o) => new Int32Array(e.memory.buffer, e.hs_draw_ptr(o), e.hs_draw_len(o)).slice();
  return { cars: a(Ot.cars), fleet: a(Ot.fleet), trams: a(Ot.trams) };
}
function ke(e, a) {
  const o = e.hs_get(B.person, a, Q.nameLength);
  let s = "";
  for (let n = 1; n <= o; n++) s += String.fromCharCode(e.hs_name_char(a, n));
  return s;
}
function Pa(e, a) {
  if (a < 0 || a >= e.hs_count(O.people)) return null;
  const o = (s) => e.hs_get(B.person, a, s);
  return {
    index: a,
    id: o(Q.id),
    name: ke(e, a),
    role: Qa[o(Q.role)],
    gang: o(Q.gang),
    female: o(Q.female) === 1,
    skills: Xa.map((s, n) => o(Q.skill + n)),
    pay: o(Q.pay),
    demand: o(Q.demand),
    loyalty: o(Q.loyalty) / Vo,
    building: o(Q.building),
    x: o(Q.x) / Oe,
    y: o(Q.y) / Oe,
    walking: o(Q.walking) === 1,
    hostility: o(Q.hostility),
    fear: o(Q.fear),
    opinion: [1, 2, 3, 4].map((s) => o(Q.opinion + s))
  };
}
function zt(e) {
  const a = [];
  for (let o = 1; o <= 4; o++) {
    const s = (_) => e.hs_get(B.gang, o, _), n = s(D.office), l = s(D.front), r = [], d = [];
    for (let _ = 1; _ <= s(D.crewCount); _++) r.push(e.hs_get(B.crew, o, _));
    for (let _ = 1; _ <= s(D.poolCount); _++) d.push(e.hs_get(B.pool, o, _));
    a.push({
      id: o,
      colour: s(D.colour),
      name: Mt[s(D.surname)] ?? "?",
      player: s(D.player) === 1,
      profile: s(D.profile),
      boss: s(D.boss),
      cash: s(D.cash),
      office: n,
      officeLot: n >= 0 ? e.hs_get(B.building, n, xe.lot) : -1,
      front: l,
      frontType: l >= 0 ? e.hs_get(B.building, l, xe.type) : -1,
      manager: s(D.manager),
      lieutenant: s(D.lieutenant),
      crew: r,
      pool: d,
      pistols: s(D.pistols),
      coupes: s(D.coupes),
      crewPistols: s(D.crewPistols),
      crewCoupes: s(D.crewCoupes),
      wages: s(D.wages),
      eliminated: s(D.eliminated) === 1,
      offered: [1, 2, 3, 4].map((_) => Uo[s(D.offered + _)] ?? "peace"),
      protectedCount: 0,
      arms: [0, 1, 2, 3, 4, 5].map((_) => s(50 + _))
      // item 7: F_G_Arms + Weapon_Kind'Pos
    });
  }
  return a;
}
function Zo(e, a, o) {
  for (let s = 0; s < a; s++) {
    const n = e.hs_get(B.premises, s, zn.protectGang);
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
function Xo({ city: e, selected: a, onSelect: o, turnSignal: s, visible: n, label: l, people: r, gangColours: d, person: _, onPerson: g, focus: m, markers: u, vehicles: i, effects: p }) {
  const h = Ce(null), y = Ce(null);
  return Z(() => {
    if (!h.current) return;
    const b = new No(h.current);
    y.current = b;
    const f = new ResizeObserver(() => b.update());
    return f.observe(h.current), () => {
      f.disconnect(), b.dispose(), y.current = null;
    };
  }, []), Z(() => {
    y.current?.setCity(e);
  }, [e]), Z(() => {
    y.current?.select(a);
  }, [a, e]), Z(() => {
    s && y.current?.turn();
  }, [s]), Z(() => {
    r && y.current?.setPeople(r, d, _);
  }, [r, d, _, e]), Z(() => {
    i && y.current?.setVehicles(i.cars, i.fleet, i.trams, d);
  }, [i, d, e]), Z(() => {
    m && y.current?.lookAt(m.x, m.y);
  }, [m]), Z(() => {
    y.current?.setMarkers(u);
  }, [u, e]), Z(() => {
    p?.length && y.current?.addEffects(p);
  }, [p]), Z(() => {
    n && y.current?.update();
  }, [n]), Z(() => {
    const b = h.current;
    if (!b) return;
    const f = /* @__PURE__ */ new Map();
    let k = 0, Y = 0;
    const v = (w) => {
      if (b.setPointerCapture(w.pointerId), f.set(w.pointerId, { x: w.clientX, y: w.clientY }), k = 0, f.size === 2) {
        const [L, ae] = [...f.values()];
        Y = Math.hypot(L.x - ae.x, L.y - ae.y);
      }
    }, I = (w) => {
      const L = f.get(w.pointerId);
      if (!(!L || !y.current) && (f.size === 1 && (y.current.drag(w.clientX - L.x, w.clientY - L.y), k += Math.abs(w.clientX - L.x) + Math.abs(w.clientY - L.y)), f.set(w.pointerId, { x: w.clientX, y: w.clientY }), f.size === 2)) {
        const [ae, J] = [...f.values()], se = Math.hypot(ae.x - J.x, ae.y - J.y);
        Y > 0 && y.current.zoomBy(se / Y), Y = se, k = 99;
      }
    }, E = (w) => {
      if (f.size === 1 && k < 4 && y.current) {
        const L = y.current.pick(w.clientX, w.clientY);
        L.person >= 0 ? g(L.person) : o(L.lot);
      }
      f.delete(w.pointerId), f.size < 2 && (Y = 0);
    }, C = (w) => {
      w.preventDefault(), y.current?.zoomBy(Math.exp(-w.deltaY * 15e-4));
    };
    return b.addEventListener("pointerdown", v), b.addEventListener("pointermove", I), b.addEventListener("pointerup", E), b.addEventListener("pointercancel", E), b.addEventListener("wheel", C, { passive: !1 }), () => {
      b.removeEventListener("pointerdown", v), b.removeEventListener("pointermove", I), b.removeEventListener("pointerup", E), b.removeEventListener("pointercancel", E), b.removeEventListener("wheel", C);
    };
  }, [o, g]), Z(() => {
    const b = (f) => {
      if (!n || !y.current || f.target instanceof HTMLElement && f.target.closest("input, textarea")) return;
      const k = 60, Y = { ArrowLeft: [k, 0], ArrowRight: [-k, 0], ArrowUp: [0, k], ArrowDown: [0, -k] };
      Y[f.key] ? (f.preventDefault(), y.current.drag(...Y[f.key])) : f.key === "+" || f.key === "=" ? y.current.zoomBy(1.25) : f.key === "-" && y.current.zoomBy(0.8);
    };
    return window.addEventListener("keydown", b), () => window.removeEventListener("keydown", b);
  }, [n]), /* @__PURE__ */ t.createElement("canvas", { className: "street-view", ref: h, "aria-label": l, style: { visibility: n ? "visible" : "hidden" } });
}
function es({ lang: e }) {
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
const Ge = { last: 64, messages: 65, cityVersion: 66, playerGang: 68, avenueCol: 100, avenueRow: 104 }, oe = { crews: 10, gangCrews: 11, order: 12, last: 13, message: 14, preview: 15 }, te = {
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
}, G = {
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
}, ue = { building: 1, block: 2, point: 3, amount: 4, level: 5, business: 6, front: 7, repeat: 8, person: 9, isPublic: 10 }, U = {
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
}, ln = [
  { kind: 0, key: "pistol", cost: 100 },
  { kind: 1, key: "shotgun", cost: 750 },
  { kind: 2, key: "rifle", cost: 750 },
  { kind: 3, key: "tommy", cost: 2e3 },
  { kind: 4, key: "twinPistols", cost: 3e3 },
  { kind: 5, key: "explosives", cost: 500 }
], ts = [{ kind: 0, cost: 5e3, seats: 2 }, { kind: 1, cost: 3e3, seats: 4 }, { kind: 2, cost: 3e3, seats: 10 }], Ra = 4, as = 13, ns = 3, os = 13, Le = [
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
], Ct = {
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
}, ss = ["queued", "travelling", "waiting", "executing", "done", "failed", "cancelled"], Ve = [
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
], cn = [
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
], rs = cn.indexOf("Y_Done"), qe = (e, a) => ({
  kind: Ve[e(a)] ?? "L_None",
  a: e(a + 1),
  b: e(a + 2),
  c: e(a + 3),
  d: e(a + 4)
}), _e = (e) => e.hs_count(Ge.playerGang);
function je(e, a) {
  const o = [], s = e.hs_get(oe.gangCrews, a, 0);
  for (let n = 1; n <= s; n++) {
    const l = e.hs_get(oe.gangCrews, a, n);
    if (l < 0) continue;
    const r = (g) => e.hs_get(oe.crews, l, g), d = r(te.count), _ = r(te.orderCount);
    o.push({
      slot: l,
      id: r(te.id),
      lieutenant: r(te.lieutenant),
      nameFirst: r(te.nameFirst),
      members: Array.from({ length: d }, (g, m) => r(te.member + m + 1)),
      orders: Array.from({ length: _ }, (g, m) => r(te.order + m + 1)),
      timeUsed: r(te.timeUsed),
      men: r(te.men),
      pistols: r(te.pistols),
      coupes: r(te.coupes),
      speedsters: r(te.speedsters),
      trucks: r(te.trucks),
      arms: ln.map((g) => r(as + g.kind))
    });
  }
  return o;
}
function ye(e) {
  return `${Mt[e.nameFirst] ?? "?"}'s Crew`;
}
function aa(e, a, o) {
  const s = (l) => e.hs_get(a, o, l), n = (l, r) => Array.from({ length: r }, (d, _) => s(l + _));
  return {
    slot: o,
    id: s(G.id),
    crew: s(G.crew),
    kind: Le[s(G.kind)],
    state: ss[s(G.state)],
    manpower: s(G.manpower),
    repeat: s(G.repeat) === 1,
    amount: s(G.amount),
    level: s(G.level),
    business: s(G.business),
    front: s(G.front),
    point: s(G.hasPoint) === 1 ? { x: s(G.px), y: s(G.py) } : null,
    targets: n(G.target, s(G.targets)),
    blocks: n(G.block, s(G.blocks)),
    assigned: n(G.person, s(G.assigned)),
    completed: s(G.completed),
    estimate: s(G.estimate),
    worked: s(G.worked),
    started: s(G.started),
    finished: s(G.finished),
    cost: s(G.cost),
    person: s(G.personTarget),
    fail: qe(s, G.fail),
    waiting: qe(s, G.waiting),
    results: Array.from({ length: s(G.results) }, (l, r) => qe(s, G.result + 5 * r))
  };
}
const dn = (e, a) => aa(e, oe.order, a);
function na(e, a) {
  const o = [];
  for (let s = 0; s < e.hs_count(Ge.last); s++)
    e.hs_get(oe.last, s, G.gang) === a && o.push(aa(e, oe.last, s));
  return o;
}
function ls(e) {
  return Array.from({ length: e.hs_count(Ge.messages) }, (a, o) => qe((s) => e.hs_get(oe.message, o + 1, s), 0));
}
const Se = (e, a) => ({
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
function un(e, a) {
  e.hs_order_begin(a.crew, Le.indexOf(a.kind), a.manpower);
  for (const o of a.buildings) e.hs_order_add(ue.building, o, 0);
  for (const o of a.blocks) e.hs_order_add(ue.block, o, 0);
  a.point && e.hs_order_add(ue.point, a.point.x, a.point.y), a.amount !== -1 && e.hs_order_add(ue.amount, a.amount, 0), a.level !== -1 && e.hs_order_add(ue.level, a.level, 0), a.business !== -1 && e.hs_order_add(ue.business, a.business, 0), a.front !== -1 && e.hs_order_add(ue.front, a.front, 0), a.repeat && e.hs_order_add(ue.repeat, 1, 0), a.person >= 0 && e.hs_order_add(ue.person, a.person, 0), a.isPublic && e.hs_order_add(ue.isPublic, 1, 0);
}
function _n(e, a) {
  if (un(e, a), e.hs_order_preview() !== 1) return null;
  const o = (s) => e.hs_get(oe.preview, 0, s);
  return { order: aa(e, oe.preview, 0), hasTime: o(G.hasTime) === 1, staffing: qe(o, G.staffing) };
}
function mn(e, a) {
  const o = e.hs_reply(5);
  return {
    kind: cn[a] ?? "Y_None",
    ok: a >= 1 && a <= rs,
    a: e.hs_reply(1),
    b: e.hs_reply(2),
    c: e.hs_reply(3),
    d: e.hs_reply(4),
    kept: Array.from({ length: o }, (s, n) => e.hs_reply(10 + n)),
    slot: e.hs_reply(6)
  };
}
function oa(e, a) {
  return un(e, a), mn(e, e.hs_order_issue());
}
function ie(e, a, o, s = 0) {
  return mn(e, e.hs_command(a, o, s));
}
function sa(e) {
  const a = (o) => [0, 1, 2, 3].map((s) => e.hs_count(o + s)).filter((s) => s >= 0);
  return { cols: a(Ge.avenueCol), rows: a(Ge.avenueRow) };
}
function Dt(e, a) {
  const o = e.cols.includes(a - 1) ? a - 1 : a;
  return `${ut[(o % ut.length + ut.length) % ut.length]} Ave`;
}
function It(e, a) {
  const o = e.rows.includes(a - 1) ? a - 1 : a;
  return `${_t[(o % _t.length + _t.length) % _t.length]} St`;
}
function Lt(e, a) {
  return a < 0 ? "nowhere" : e.hs_get(B.building, a, ns) === 0 ? "Empty land" : me[e.hs_get(B.building, a, xe.type)] ?? "unknown";
}
function ra(e, a, o, s) {
  const n = Lt(e, s), l = a.lots[e.hs_get(B.building, s, xe.lot)], r = l ? a.blocks[l.block] : void 0;
  if (!l || !r) return n;
  if (!a.standard && (r.use === 2 || e.hs_get(B.block, r.id, os) >= 0)) {
    const i = ["north", "east", "south", "west"][l.face], p = r.gx + (i === "east" ? r.spanX : 0), h = r.gy + (i === "south" ? r.spanY : 0);
    return `${n} on ${i === "east" || i === "west" ? Dt(o, p) : It(o, h)}`;
  }
  const _ = l.index % 3, g = Math.floor(l.index / 3), m = _ === 2 ? r.gx + 1 : r.gx, u = g === 2 ? r.gy + 1 : r.gy;
  return g === 1 && _ !== 1 ? `${n} on ${Dt(o, m)} at ${It(o, u)}` : `${n} on ${It(o, u)} at ${Dt(o, m)}`;
}
function Oa(e, a, o) {
  return o >= 0 && o < a.lots.length ? e.hs_get(B.lot, o, 7) : -1;
}
const Ya = (e) => e.hs_count(Ge.cityVersion), is = { "en-GB": "en-US", de: "de-DE", es: "es-ES", fr: "fr-FR" }, X = (e, a) => "$" + a.toLocaleString(is[e]);
function Nt(e) {
  const a = Math.round(e), o = Math.abs(a), s = Math.floor(o / 60), n = o % 60, l = a < 0 ? "−" : "";
  return s ? `${l}${s}h ${n}m` : `${l}${n}m`;
}
const cs = {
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
}, ja = {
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
}, Ue = (e, a) => ja[e][a] ?? ja["en-GB"][a] ?? cs[a] ?? a, ds = [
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
], us = [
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
], Kt = (e) => ds[e] ?? "?", pn = ["Pistol", "Shotgun", "Rifle", "Tommy Gun", "Twin Pistols", "Explosives"], hn = ["bribe officials", "employ police"], xa = ["the police", "the FBI"], _s = ["standing", "kneeling", "down"], ms = {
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
}, Ga = Ve.indexOf("L_Took_Money"), ps = (e) => Ga >= 0 && Ve.indexOf(e) >= Ga;
function hs(e, a) {
  const { lang: o } = e, s = (d) => d >= 0 ? e.person(d) : "?", n = (d) => d >= 0 ? e.place(d) : "?", l = (d) => d === e.me ? T(o, "you", {}) : d > 0 ? e.gang(d) : "?", r = {
    a: a.a,
    b: a.b,
    c: a.c,
    d: a.d,
    a$: X(o, a.a),
    b$: X(o, a.b),
    pa: s(a.a),
    pb: s(a.b),
    pc: s(a.c),
    placeA: n(a.a),
    placeB: n(a.b),
    ga: l(a.a),
    gb: l(a.b),
    gc: l(a.c),
    crimeB: Kt(a.b),
    crimeC: Kt(a.c),
    weaponA: pn[a.a] ?? "?",
    jobA: hn[a.a] ?? "?",
    byA: xa[a.a] ?? xa[0],
    deathB: us[a.b] ?? "?",
    posture: _s[a.c] ?? ""
  };
  switch (a.kind) {
    case "M_Fbi_Came":
      return T(o, `M_Fbi_Came_${a.b === 1 ? 1 : 0}`, r);
    case "M_Missed":
      return T(o, `M_Missed_${a.c === 1 ? 1 : 0}`, r);
    case "G_Fbi_Came":
      return T(o, `G_Fbi_Came_${a.c === 1 ? 1 : 0}`, r);
    case "M_Fbi_Raided_Office":
      return T(o, a.kind, { ...r, bossB: a.b ? T(o, "boss_taken", {}) : "" });
    case "G_Fbi_Raid_Office":
      return T(o, a.kind, { ...r, bossC: a.c ? T(o, "boss_taken", {}) : "" });
    case "M_Spotted":
      return T(o, a.kind, {
        ...r,
        byPb: a.b >= 0 ? T(o, "by_who", { who: s(a.b) }) : "",
        atC: a.c >= 0 ? T(o, "at_place", { where: n(a.c) }) : ""
      });
    case "G_Died":
      return T(o, a.kind, { ...r, ofC: a.c > 0 ? T(o, "of_gang", { gang: l(a.c) }) : "" });
    default:
      return T(o, a.kind, r);
  }
}
const gn = {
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
}, gs = {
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
}, bs = {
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
}, fs = {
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
}, ws = { "en-GB": gn, de: gs, es: bs, fr: fs };
function T(e, a, o) {
  return (ws[e][a] ?? gn[a] ?? ms[a] ?? a).replace(/\{(\w+\$?)\}/g, (n, l) => String(o[l] ?? ""));
}
function pe(e, a) {
  const { lang: o } = e, s = (r) => Ve[r] ?? "L_None", n = {
    a: a.a,
    b: a.b,
    c: a.c,
    d: a.d,
    a$: X(o, a.a),
    b$: X(o, a.b),
    d$: X(o, a.d),
    bhm: Nt(a.b),
    chm: Nt(a.c)
  }, l = () => e.place(a.a);
  switch (a.kind) {
    case "L_None":
      return "";
    case "L_Opened":
    case "M_Opened":
      return T(o, a.kind, { type: e.type(a.a) });
    case "L_Refused_Pay":
      return T(o, a.kind, { owner: a.b >= 0 ? e.person(a.b) : T(o, "the_owner", {}) });
    case "L_Looked_Over": {
      const r = (_) => _ === e.me ? T(o, "you", {}) : e.gang(_), d = a.b > 0 ? T(o, "owned_by", { who: r(a.b) }) : a.c > 0 ? T(o, "paying_to", { ...n, who: r(a.c) }) : T(o, "paying_nobody", {});
      return T(o, a.kind, { place: l(), standing: d });
    }
    case "L_Found_Hidden":
      return T(o, a.kind, { place: l(), hidden: e.building(a.b) });
    case "L_Nobody_Hiring":
      return a.b >= 0 ? T(o, "L_Nobody_Hiring_Else", { place: l(), else: e.place(a.b) }) : T(o, a.kind, { place: l() });
    case "L_Signed_On":
      return T(o, a.b === 1 ? "L_Signed_On_1" : "L_Signed_On_n", n);
    case "L_Patrolled":
      return T(o, a.b === 1 ? "L_Patrolled_1" : "L_Patrolled_n", n);
    case "L_Continuing":
      return T(o, a.kind, { ...n, order: Ue(o, Le[a.a]) });
    case "F_Needs_Free":
      return T(o, a.b === 1 ? "F_Needs_Free_1" : "F_Needs_Free_n", { ...n, free: T(o, a.c === 1 ? "available" : "free", {}) });
    case "F_Never_Started":
      return T(o, a.kind, { inner: pe(e, { kind: s(a.a), a: a.b, b: a.c, c: a.d, d: 0 }) });
    case "M_Uncovered":
      return T(o, a.kind, { hiddenB: e.building(a.b) });
    case "M_Order_Failed":
    case "M_Order_Cut_Short":
    case "M_Queued_Waiting":
      return T(o, a.kind, {
        order: Ue(o, Le[a.a]),
        inner: pe(e, { kind: s(a.b), a: a.c, b: a.d, c: 0, d: 0 })
      });
    default:
      return ps(a.kind) ? hs(e, a) : T(o, a.kind, { ...n, place: a.a >= 0 ? l() : "" });
  }
}
function ce(e, a) {
  const { lang: o } = e, s = { a: a.a, b: a.b, c: a.c, d: a.d, a$: X(o, a.a), b$: X(o, a.b) }, n = a.kind;
  switch (n) {
    case "Y_Accepted":
    case "Y_Only_People":
    case "Y_No_Time_Trim":
    case "Y_No_Time":
      return T(o, n, { ...s, lt: e.person(a.a) });
    case "Y_Back_On_Street":
    case "Y_Promoted":
      return T(o, n, { pa: e.person(a.a) });
    case "Y_Joined":
    case "Y_Already_In":
      return T(o, n, { pa: e.person(a.a), crewB: e.crew(a.b) });
    case "Y_At_Most":
      return T(o, a.b === 1 ? "Y_At_Most_1" : "Y_At_Most_n", { ...s, order: Ue(o, Le[a.a]) });
    case "Y_Bought":
      return T(o, n, { vehicle: T(o, `V_${a.a}`, {}) });
    case "Y_Staffing":
      return pe(e, { kind: Ve[a.a] ?? "L_None", a: a.b, b: a.c, c: a.d, d: 0 });
    case "Y_Weapon_Bought":
      return T(o, n, { weaponA: pn[a.a] ?? "?" });
    case "Y_Job_Queued":
      return T(o, n, { jobA: hn[a.a] ?? "?", pb: a.b >= 0 ? e.person(a.b) : "" });
    case "Y_Street_Given": {
      const l = a.c === 1 ? e.person(a.b) : T(o, "street_men", { n: a.c }), r = a.d >= 0 ? e.person(a.d) : "", d = T(o, ["", "street_kill", "street_assault", "street_tail", "street_go"][a.a] ?? "street_go", { pd: r });
      return T(o, n, { subject: l, what: d });
    }
    default:
      return T(o, n, s);
  }
}
function za(e, a) {
  return T(e, `V_${a}`, {});
}
const Da = 10;
function ks(e, a, o, s) {
  const n = je(e, a);
  return { crews: n, orders: n.flatMap((l) => l.orders.map((r) => dn(e, r))), last: na(e, a), pool: o, messages: s };
}
function Ia({ t: e, x: a, o, onCancel: s, onShow: n }) {
  const l = Ct[o.kind]?.target === "person" && o.person >= 0 ? a.person(o.person) : o.targets.length === 1 ? a.place(o.targets[0]) : o.point ? e("o_point") : e("o_sites", { n: o.targets.length }), r = o.finished >= 0 ? rn(e, o.finished) : null;
  return /* @__PURE__ */ t.createElement("li", { className: `order-line st-${o.state}` }, /* @__PURE__ */ t.createElement("button", { className: "link", onClick: n }, Ue(a.lang, o.kind)), /* @__PURE__ */ t.createElement("span", { className: "where" }, " · ", l), /* @__PURE__ */ t.createElement("span", { className: "state" }, " · ", e(`st_${o.state}`), o.estimate > 0 && o.state === "queued" ? ` · ${Nt(o.estimate)}` : "", r ? ` · ${e("o_done_at", { day: r.day, time: r.time })}` : "", o.assigned.length ? ` · ${o.assigned.map((d) => a.person(d)).join(", ")}` : ""), s && /* @__PURE__ */ t.createElement("button", { className: "mini", onClick: s, title: e("o_cancel"), "aria-label": e("o_cancel") }, "×"), o.fail.kind !== "L_None" && /* @__PURE__ */ t.createElement("div", { className: "fail" }, pe(a, o.fail)), o.results.length > 0 && /* @__PURE__ */ t.createElement("ul", { className: "results" }, o.results.map((d, _) => /* @__PURE__ */ t.createElement("li", { key: _ }, pe(a, d)))));
}
function ys({ t: e, x: a, core: o, view: s, running: n, onPerson: l, onNewOrder: r, onChanged: d, onClose: _, onShow: g }) {
  const m = (p, h, y = 0) => d(ie(o, p, h, y)), u = (p) => o.hs_get(B.person, p, Q.pay), i = (p, h) => /* @__PURE__ */ t.createElement("li", { key: p, className: "man" }, /* @__PURE__ */ t.createElement("button", { className: "link", onClick: () => l(p) }, a.person(p)), /* @__PURE__ */ t.createElement("span", { className: "pay" }, " ", X(a.lang, u(p))), /* @__PURE__ */ t.createElement("span", { className: "acts" }, /* @__PURE__ */ t.createElement("button", { className: "mini", title: e("o_pay_down"), "aria-label": e("o_pay_down"), onClick: () => m(U.setPay, p, Math.max(0, u(p) - Da)) }, "−"), /* @__PURE__ */ t.createElement("button", { className: "mini", title: e("o_pay_up"), "aria-label": e("o_pay_up"), onClick: () => m(U.setPay, p, u(p) + Da) }, "+"), h ? /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => m(U.moveToPool, p) }, e("o_to_pool")) : s.crews.map((y) => /* @__PURE__ */ t.createElement("button", { key: y.slot, className: "mini wide", onClick: () => m(U.moveToCrew, p, y.slot) }, e("o_to_crew", { crew: ye(y) }))), /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => m(U.promote, p) }, e("o_promote")), /* @__PURE__ */ t.createElement("button", { className: "mini wide danger", onClick: () => m(U.sack, p) }, e("o_sack"))));
  return /* @__PURE__ */ t.createElement("aside", { className: "drawer crews-panel", "aria-label": e("o_title") }, /* @__PURE__ */ t.createElement("header", null, /* @__PURE__ */ t.createElement("h2", null, e("o_title")), /* @__PURE__ */ t.createElement("button", { className: "close", onClick: _, "aria-label": e("pc_close") }, "×")), s.crews.map((p) => {
    const h = s.orders.filter((b) => b.crew === p.slot), y = Math.max(1, p.men) * Et;
    return /* @__PURE__ */ t.createElement("section", { key: p.slot }, /* @__PURE__ */ t.createElement("h3", null, ye(p), " ", /* @__PURE__ */ t.createElement("small", null, "· ", e("o_lt"), " ", /* @__PURE__ */ t.createElement("button", { className: "link", onClick: () => l(p.lieutenant) }, a.person(p.lieutenant)))), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("o_crew_time", { used: p.timeUsed.toLocaleString(), cap: y.toLocaleString(), men: p.men })), /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("o_cars", { s: p.speedsters, c: p.coupes, t: p.trucks })), /* @__PURE__ */ t.createElement("div", { className: "row cars" }, ts.map((b) => /* @__PURE__ */ t.createElement(
      "button",
      {
        key: b.kind,
        className: "mini wide",
        onClick: () => {
          const f = o.hs_get(B.gang, _e(o), D.cash);
          window.confirm(e("o_buy_confirm", { name: za(a.lang, b.kind), cost: X(a.lang, b.cost), team: ye(p), cash: X(a.lang, f) })) && m(U.buyVehicle, b.kind, p.slot);
        }
      },
      e("o_buy", { name: za(a.lang, b.kind), cost: X(a.lang, b.cost) })
    ))), /* @__PURE__ */ t.createElement("p", { className: "sum" }, p.arms.some((b) => b > 0) ? e("o_arms", { list: p.arms.map((b, f) => b ? `${b} × ${e(`w_${f}`)}` : "").filter(Boolean).join(", ") }) : e("o_arms_none")), /* @__PURE__ */ t.createElement("div", { className: "row cars" }, ln.map((b) => /* @__PURE__ */ t.createElement(
      "button",
      {
        key: b.kind,
        className: "mini wide",
        onClick: () => {
          const f = o.hs_get(B.gang, _e(o), D.cash);
          window.confirm(e("o_buy_weapon_confirm", { name: e(`w_${b.kind}`), cost: X(a.lang, b.cost), team: ye(p), cash: X(a.lang, f) })) && m(U.buyWeapon, b.kind, p.slot);
        }
      },
      e("o_buy_weapon", { name: e(`w_${b.kind}`), cost: X(a.lang, b.cost) })
    ))), /* @__PURE__ */ t.createElement("ul", { className: "men" }, p.members.length ? p.members.map((b) => i(b, p)) : /* @__PURE__ */ t.createElement("li", null, e("o_none"))), /* @__PURE__ */ t.createElement("h4", null, e("o_orders")), /* @__PURE__ */ t.createElement("ul", { className: "orders" }, h.length ? h.map((b) => /* @__PURE__ */ t.createElement(
      Ia,
      {
        key: b.slot,
        t: e,
        x: a,
        o: b,
        onShow: () => g(b),
        onCancel: ["done", "failed", "cancelled"].includes(b.state) ? void 0 : () => m(U.cancel, b.slot)
      }
    )) : /* @__PURE__ */ t.createElement("li", null, e("o_none"))), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { className: "main", onClick: () => r(p.slot) }, e("o_new")), /* @__PURE__ */ t.createElement("button", { className: "main danger", onClick: () => m(U.demote, p.slot) }, e("o_demote"))));
  }), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("o_pool")), /* @__PURE__ */ t.createElement("ul", { className: "men" }, s.pool.length ? s.pool.map((p) => i(p, null)) : /* @__PURE__ */ t.createElement("li", null, e("o_none")))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("o_last")), /* @__PURE__ */ t.createElement("ul", { className: "orders" }, s.last.length ? s.last.map((p, h) => /* @__PURE__ */ t.createElement(t.Fragment, { key: h }, /* @__PURE__ */ t.createElement(Ia, { t: e, x: a, o: p, onShow: () => g(p) }), /* @__PURE__ */ t.createElement("li", { className: "again" }, /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "mini wide",
      disabled: n,
      onClick: () => d(ie(o, U.repeat, p.slot))
    },
    e("o_again")
  )))) : /* @__PURE__ */ t.createElement("li", null, e("o_none")))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("o_messages")), /* @__PURE__ */ t.createElement("ul", { className: "messages" }, s.messages.length ? s.messages.map((p, h) => /* @__PURE__ */ t.createElement("li", { key: h }, pe(a, p))) : /* @__PURE__ */ t.createElement("li", null, e("o_no_messages")))));
}
const Es = me.map((e, a) => ({ id: a, name: e, cost: lo[a], cls: ro[a] })).filter((e) => e.cost > 0 && ["commercial", "industrial", "illegal"].includes(e.cls)).sort((e, a) => e.name.localeCompare(a.name));
function vs({ t: e, x: a, core: o, crews: s, draft: n, setDraft: l, selectedBuilding: r, selectedBlock: d, selectedPerson: _, onIssued: g, onClose: m }) {
  const u = Ct[n.kind], [i, p] = t.useState(null), h = t.useMemo(() => _n(o, n), [o, n]), y = (v) => {
    p(null), l({ ...n, ...v });
  }, b = (v) => y({ ...Se(n.crew, v), manpower: Math.min(n.manpower, Ct[v].max) }), f = s.find((v) => v.slot === n.crew), k = u.target === "person" ? e("job_pick_person") : u.target === "point" ? e("job_pick_point") : u.target === "area" ? e("job_pick_area") : e("job_pick_building"), Y = () => {
    const v = oa(o, n);
    p(v), v.ok && g(v);
  };
  return /* @__PURE__ */ t.createElement("aside", { className: "card job-card", "aria-label": e("job_title") }, /* @__PURE__ */ t.createElement("header", null, /* @__PURE__ */ t.createElement("h3", null, e("job_title")), /* @__PURE__ */ t.createElement("button", { className: "close", onClick: m, "aria-label": e("job_close") }, "×")), /* @__PURE__ */ t.createElement("div", { className: "fields" }, /* @__PURE__ */ t.createElement("label", null, e("job_crew"), /* @__PURE__ */ t.createElement("select", { value: n.crew, onChange: (v) => y({ crew: Number(v.target.value) }) }, s.map((v) => /* @__PURE__ */ t.createElement("option", { key: v.slot, value: v.slot }, ye(v))))), /* @__PURE__ */ t.createElement("label", null, e("job_kind"), /* @__PURE__ */ t.createElement("select", { value: n.kind, onChange: (v) => b(v.target.value) }, Le.map((v) => /* @__PURE__ */ t.createElement("option", { key: v, value: v }, Ue(a.lang, v))))), /* @__PURE__ */ t.createElement("label", null, e("job_men"), /* @__PURE__ */ t.createElement(
    "input",
    {
      type: "number",
      min: 1,
      max: u.max,
      value: n.manpower,
      onChange: (v) => y({ manpower: Math.max(1, Math.min(u.max, Math.trunc(Number(v.target.value) || 1))) })
    }
  ), /* @__PURE__ */ t.createElement("small", null, " ", e("job_men_note", { max: u.max, have: f ? f.members.length + 1 : 0 }))), n.kind === "donate" && /* @__PURE__ */ t.createElement("label", null, e("job_amount"), /* @__PURE__ */ t.createElement(
    "input",
    {
      type: "number",
      min: 0,
      step: 10,
      value: n.amount < 0 ? "" : n.amount,
      onChange: (v) => y({ amount: v.target.value === "" ? -1 : Math.max(0, Math.trunc(Number(v.target.value))) })
    }
  )), n.kind === "adjust" && /* @__PURE__ */ t.createElement("label", null, e("job_level"), /* @__PURE__ */ t.createElement(
    "input",
    {
      type: "number",
      min: 0,
      max: 200,
      step: 10,
      value: n.level < 0 ? "" : n.level,
      onChange: (v) => y({ level: v.target.value === "" ? -1 : Math.max(0, Math.min(200, Math.trunc(Number(v.target.value)))) })
    }
  )), n.kind === "setUp" && /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("label", null, e("job_business"), /* @__PURE__ */ t.createElement("select", { value: n.business, onChange: (v) => y({ business: Number(v.target.value) }) }, /* @__PURE__ */ t.createElement("option", { value: -1 }, "—"), Es.map((v) => /* @__PURE__ */ t.createElement("option", { key: v.id, value: v.id }, v.name, " · ", X(a.lang, v.cost))))), /* @__PURE__ */ t.createElement("div", { className: "pickrow" }, e("job_front"), ": ", n.front >= 0 ? a.place(n.front) : "—", /* @__PURE__ */ t.createElement("button", { className: "mini wide", disabled: r < 0, onClick: () => y({ front: r }) }, e("job_front_pick")))), n.kind === "recruit" && /* @__PURE__ */ t.createElement("label", { className: "check" }, /* @__PURE__ */ t.createElement(
    "input",
    {
      type: "checkbox",
      checked: n.business === Ra,
      onChange: (v) => y({ business: v.target.checked ? Ra : -1 })
    }
  ), " ", e("job_lawyer")), (n.kind === "smashUp" || n.kind === "torch" || n.kind === "bomb") && /* @__PURE__ */ t.createElement("label", { className: "check" }, /* @__PURE__ */ t.createElement(
    "input",
    {
      type: "checkbox",
      checked: n.isPublic,
      onChange: (v) => y({ isPublic: v.target.checked })
    }
  ), " ", e("job_public")), /* @__PURE__ */ t.createElement("label", { className: "check" }, /* @__PURE__ */ t.createElement("input", { type: "checkbox", checked: n.repeat, onChange: (v) => y({ repeat: v.target.checked }) }), " ", e("job_repeat"))), /* @__PURE__ */ t.createElement("p", { className: "hint" }, k), /* @__PURE__ */ t.createElement("div", { className: "pickrow" }, u.target === "person" && /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "mini wide",
      disabled: _ < 0 || n.person === _,
      onClick: () => y({ person: _ })
    },
    e("job_add_person")
  ), u.target !== "point" && u.target !== "person" && /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "mini wide",
      disabled: r < 0 || n.buildings.includes(r),
      onClick: () => y({ buildings: u.target === "building" ? [r] : [...n.buildings, r] })
    },
    e("job_add")
  ), u.target === "area" && /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "mini wide",
      disabled: d < 0 || n.blocks.includes(d),
      onClick: () => y({ blocks: [...n.blocks, d] })
    },
    e("job_block")
  ), /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => y({ buildings: [], blocks: [], point: null, person: -1 }) }, e("job_clear"))), /* @__PURE__ */ t.createElement("ul", { className: "targets" }, n.buildings.map((v) => /* @__PURE__ */ t.createElement("li", { key: `b${v}` }, a.place(v), " ", /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "mini",
      "aria-label": e("job_remove"),
      onClick: () => y({ buildings: n.buildings.filter((I) => I !== v) })
    },
    "×"
  ))), n.blocks.map((v) => /* @__PURE__ */ t.createElement("li", { key: `k${v}` }, e("o_block", { n: v }), " ", /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "mini",
      "aria-label": e("job_remove"),
      onClick: () => y({ blocks: n.blocks.filter((I) => I !== v) })
    },
    "×"
  ))), n.person >= 0 && /* @__PURE__ */ t.createElement("li", null, e("job_person", { name: a.person(n.person) }), " ", /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "mini",
      "aria-label": e("job_remove"),
      onClick: () => y({ person: -1 })
    },
    "×"
  )), n.point && /* @__PURE__ */ t.createElement("li", null, e("o_point"), " (", Math.round(n.point.x / 256), ", ", Math.round(n.point.y / 256), " m)")), h && /* @__PURE__ */ t.createElement("p", { className: "estimate" }, h.order.targets.length > 0 || h.order.point ? e("job_estimate", { time: Nt(h.order.estimate) }) : "", h.order.cost > 0 ? ` · ${e("job_cost", { cost: X(a.lang, h.order.cost) })}` : "", h.order.targets.length > 1 ? ` · ${e("o_sites", { n: h.order.targets.length })}` : "", !h.hasTime && (h.order.targets.length > 0 || h.order.point) ? ` · ${e("job_no_time")}` : "", h.staffing.kind !== "L_None" ? ` · ${pe(a, h.staffing)}` : ""), i && /* @__PURE__ */ t.createElement("p", { className: i.ok ? "reply ok" : "reply bad", role: "status" }, ce(a, i)), i && i.kind === "Y_No_Time_Trim" && i.kept.length > 0 && /* @__PURE__ */ t.createElement("div", { className: "pickrow" }, /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => y({ buildings: i.kept, blocks: [] }) }, e("job_take_kept", { n: i.kept.length }))), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { className: "main", onClick: m }, e("job_close")), /* @__PURE__ */ t.createElement("button", { className: "main", onClick: Y }, e("job_issue"))));
}
function Ss({ t: e, x: a, core: o, gang: s, tick: n, onPerson: l, onChanged: r, onClose: d }) {
  const _ = t.useMemo(() => ({
    lawyer: o.hs_get(B.gang, s, va.lawyer),
    free: o.hs_get(B.gang, s, va.lawyerFree),
    jobs: mo(o, s),
    lists: po(o, s),
    cases: tn(o).filter((i) => i.gang === s),
    zeal: o.hs_count(ea.fbiZeal),
    cash: o.hs_get(B.gang, s, D.cash)
  }), [o, s, n]), g = (i, p, h = 0) => r(ie(o, i, p, h)), m = (i) => /* @__PURE__ */ t.createElement("button", { className: "link", key: i, onClick: () => l(i) }, a.person(i)), u = (i, p) => /* @__PURE__ */ t.createElement("li", { key: i, className: "man" }, m(i), " ", /* @__PURE__ */ t.createElement("small", null, "· ", e(`role_${ho(o, i)}`)), /* @__PURE__ */ t.createElement("span", { className: "acts" }, /* @__PURE__ */ t.createElement("button", { className: "mini wide", disabled: _.lawyer < 0, onClick: () => g(U.lawyerJob, p, i) }, e(p === 0 ? "law_bribe" : "law_employ"))));
  return /* @__PURE__ */ t.createElement("aside", { className: "drawer law-panel", "aria-label": e("law_title") }, /* @__PURE__ */ t.createElement("header", null, /* @__PURE__ */ t.createElement("h2", null, e("law_title")), /* @__PURE__ */ t.createElement("button", { className: "close", onClick: d, "aria-label": e("pc_close") }, "×")), /* @__PURE__ */ t.createElement("section", null, _.lawyer < 0 ? /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("law_none")) : /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("p", { className: "sum" }, e("law_lawyer", { name: a.person(_.lawyer) }), " · ", _.free ? e("law_free") : e("law_busy"), " · ", X(a.lang, _.cash)), /* @__PURE__ */ t.createElement("h3", null, e("law_jobs")), /* @__PURE__ */ t.createElement("ul", { className: "orders" }, _.jobs.length ? _.jobs.map((i) => /* @__PURE__ */ t.createElement("li", { key: i.slot }, e("law_job_line", {
    job: e(`law_job_${i.kind}`),
    targets: i.targets.map((p) => a.person(p)).join(", "),
    working: i.working ? e("law_working") : ""
  }))) : /* @__PURE__ */ t.createElement("li", null, e("law_no_jobs"))), _.jobs.length > 0 && /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { className: "main danger", onClick: () => g(U.cancelLawyer, 0) }, e("law_cancel"))))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("law_officials")), /* @__PURE__ */ t.createElement("ul", { className: "men" }, _.lists.bribe.length ? _.lists.bribe.map((i) => u(i, 0)) : /* @__PURE__ */ t.createElement("li", null, e("law_nobody"))), /* @__PURE__ */ t.createElement("h3", null, e("law_police")), /* @__PURE__ */ t.createElement("ul", { className: "men" }, _.lists.employ.length ? _.lists.employ.map((i) => u(i, 1)) : /* @__PURE__ */ t.createElement("li", null, e("law_nobody")))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("law_cases")), /* @__PURE__ */ t.createElement("ul", { className: "orders" }, _.cases.length ? _.cases.map((i) => /* @__PURE__ */ t.createElement("li", { key: i.slot }, e("law_case", {
    who: a.person(i.defendant),
    crime: Kt(i.crime),
    status: e(`cs_${i.status}`),
    weeks: i.status === "awaiting" ? e("law_weeks", { n: i.weeks }) : ""
  }), i.judgeBribed ? e("law_judge_bribed") : "")) : /* @__PURE__ */ t.createElement("li", null, e("law_no_cases")))), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("h3", null, e("law_wanted")), /* @__PURE__ */ t.createElement("ul", { className: "men" }, _.lists.wanted.length ? _.lists.wanted.map((i) => {
    const p = en(o, i);
    return /* @__PURE__ */ t.createElement("li", { key: i }, m(i), " ", e("law_wanted_line", { who: "", n: p.wanted, warrant: p.warrant ? e("law_warrant") : "" }));
  }) : /* @__PURE__ */ t.createElement("li", null, e("law_no_wanted"))), /* @__PURE__ */ t.createElement("p", { className: "sum" }, _.zeal < 0 ? e("law_fbi_none") : e("law_fbi", { n: _.zeal }))));
}
const pt = {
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
}, Cs = 65;
function Ns(e, a) {
  let o = -1;
  for (let s = 0; s < 4e4; s++) if (e.hs_get(B.building, s, 6) === 0 && ++o === a) return s;
  return -1;
}
function Ha(e, a) {
  const o = e.hs_count(O.people);
  for (let s = 0; s < o; s++) if (e.hs_get(B.person, s, 0) === a) return s;
  return -1;
}
function Ms(e, a = () => performance.now()) {
  const o = [], s = [], n = [], l = {}, r = (E, C, w, L = "exact") => {
    const ae = String(C), J = String(w), se = L === "info" ? !0 : L === "20%" ? Math.abs(Number(C) - Number(w)) <= 0.2 * Math.abs(Number(w)) : ae === J;
    o.push({ label: E, got: ae, want: J, mode: L, ok: se });
  };
  e.hs_new_game(1932, 1932, 40, 32);
  const d = vt(e, 1932), _ = sa(e), g = _e(e), m = {
    lang: "en-GB",
    me: g,
    place: (E) => ra(e, d, _, E),
    building: (E) => Lt(e, E),
    person: (E) => ke(e, E),
    gang: (E) => `The ${Mt[e.hs_get(B.gang, E, D.surname)]} Gang`,
    crew: (E) => ye({ nameFirst: e.hs_get(oe.crews, E, te.nameFirst) }),
    type: (E) => me[E] ?? "?"
  }, u = je(e, g)[0].slot, i = e.hs_get(B.gang, g, D.office), p = e.hs_get(B.building, i, 1), h = Ha(e, pt.setup.citizen), y = Ha(e, pt.setup.rivalHood), b = Ns(e, pt.setup.smash);
  r("citizen (1.2.91 number 14261) found", h >= 0 ? "yes" : "no", "yes"), r("rival hood (1.2.91 number 17632) found", y >= 0 ? "yes" : "no", "yes"), r("smash-up site (1.2.91 number 1586) found", b >= 0 ? "yes" : "no", "yes"), l.citizen = h, l.rivalHood = y, l.smash = b, l.office = i, l.buyShotgun = ce(m, ie(e, U.buyWeapon, 1, u)), l.buyPistol = ce(m, ie(e, U.buyWeapon, 0, -1)), r("buy a shotgun for the crew", l.buyShotgun, "Bought a Shotgun."), r("buy a pistol for the office", l.buyPistol, "Bought a Pistol."), r("crew shotguns", e.hs_get(oe.crews, u, 14), 1);
  const f = (E, C) => {
    const w = oa(e, C);
    l[E] = w.ok ? "ok" : ce(m, w), r(`${E}: reply`, ce(m, w), w.ok ? ce(m, w) : "(refused)", "info");
  };
  f("extort", { ...Se(u, "extort"), blocks: [p] }), f("assault", { ...Se(u, "assault"), person: h }), f("smashUp", { ...Se(u, "smashUp"), buildings: [b] });
  const k = (E) => E < 0 ? "missing" : $t[e.hs_get(B.person, E, K.status)] ?? "?";
  let Y = 0;
  const v = (E) => {
    e.hs_launch_week();
    const C = a();
    e.hs_finish_week(), s.push(Math.round(a() - C));
    const w = an(e, Y), L = w.seq - Y;
    Y = w.seq;
    const ae = e.hs_count(O.people);
    let J = 0, se = 0, he = 0;
    for (let z = 0; z < ae; z++) {
      const $ = $t[e.hs_get(B.person, z, K.status)];
      $ === "dead" ? J++ : $ === "beaten" ? se++ : ($ === "arrested" || $ === "onTrial" || $ === "jailed") && he++;
    }
    const M = na(e, g), P = {
      week: E,
      draws: e.hs_count(O.drawsWeek),
      cash: e.hs_get(B.gang, g, D.cash),
      orders: M.map((z) => [z.kind, z.state, z.fail.kind === "L_None" ? "" : pe(m, z.fail)]),
      crimes: e.hs_count(ea.crimes),
      dead: J,
      beaten: se,
      arrested: he,
      cases: tn(e).length,
      messages: e.hs_count(Cs),
      effects: L,
      citizen: k(h),
      hood: k(y)
    };
    n.push(P);
    const j = pt.weeks[E - 1];
    r(`week ${E}: random draws`, P.draws, j.draws, "20%"), r(`week ${E}: cash (1.2.91 books business income, item 8)`, P.cash, j.cash, "info"), r(`week ${E}: orders`, P.orders.length, j.orders.length), j.orders.forEach((z, $) => {
      const re = P.orders.find((ne) => ne[0] === z[0]);
      r(`week ${E}: ${z[0]} state`, re?.[1] ?? "missing", z[1]), r(`week ${E}: ${z[0]} reason`, re?.[2] ?? "missing", z[2]);
    }), r(`week ${E}: crimes on file`, P.crimes, j.crimes), r(`week ${E}: dead`, P.dead, j.dead), r(`week ${E}: beaten`, P.beaten, j.beaten), r(`week ${E}: arrested, on trial or jailed`, P.arrested, j.arrested), r(`week ${E}: court cases`, P.cases, j.cases), r(`week ${E}: messages`, P.messages, j.messages, "info"), r(`week ${E}: citizen`, P.citizen, j.citizen), r(`week ${E}: rival hood`, P.hood, j.hood), r(`week ${E}: effects drawn`, P.effects, "-", "info");
  };
  v(1), f("kill", { ...Se(u, "kill"), person: y }), v(2), v(3);
  const I = o.filter((E) => !E.ok).length;
  return { schema: "ada-hood-smoke7/1", rows: o, passed: o.length - I, failed: I, weeks: n, weekMs: s, setup: l };
}
function Ls({ t: e, canContinue: a, ready: o, onContinue: s, onNew: n }) {
  const l = (r, d) => /* @__PURE__ */ t.createElement("button", { key: r, className: "menu-item", disabled: !0, title: d }, /* @__PURE__ */ t.createElement("span", null, e(r)), /* @__PURE__ */ t.createElement("small", null, d));
  return /* @__PURE__ */ t.createElement("div", { className: "overlay open start-menu", role: "dialog", "aria-modal": "true", "aria-labelledby": "menu-title" }, /* @__PURE__ */ t.createElement("div", { className: "box" }, /* @__PURE__ */ t.createElement("h2", { id: "menu-title" }, e("title")), /* @__PURE__ */ t.createElement("p", { className: "menu-sub" }, e("subtitle")), /* @__PURE__ */ t.createElement("nav", { className: "menu-list" }, /* @__PURE__ */ t.createElement("button", { className: "menu-item live", disabled: !a, onClick: s, autoFocus: a }, /* @__PURE__ */ t.createElement("span", null, e("m_continue")), !a && /* @__PURE__ */ t.createElement("small", null, e("m_this_session"))), /* @__PURE__ */ t.createElement("button", { className: "menu-item live", disabled: !o, onClick: n, autoFocus: !a }, /* @__PURE__ */ t.createElement("span", null, e("m_new"))), l("m_load", e("m_unassigned")), l("m_tutorials", e("m_out")), l("m_hof", e("later", { n: 8 })), l("m_leaderboard", e("later", { n: 8 })), l("m_how", e("m_unassigned")), l("m_credits", e("m_unassigned")))));
}
function Fs(e, a) {
  let o = -1;
  for (let s = 0; s < 4e4; s++)
    if (e.hs_get(B.building, s, 6) === 0 && ++o === a) return s;
  return -1;
}
const As = 33, Ts = [
  { draws: 254050, cash: 5308, wages: 836 },
  { draws: 229972, cash: 4022, wages: 836 },
  { draws: 228697, cash: 3186, wages: 836 },
  { draws: 231961, cash: 2266, wages: 920 }
];
function Bs(e, a = () => performance.now()) {
  const o = [], s = [], n = (M, P, j, z = "exact") => {
    const $ = String(P), re = String(j), ne = z === "info" ? !0 : z === "20%" ? Math.abs(Number(P) - Number(j)) <= 0.2 * Math.abs(Number(j)) : $ === re;
    o.push({ label: M, got: $, want: re, mode: z, ok: ne });
  };
  e.hs_new_game(1932, 1932, 40, 32);
  const l = vt(e, 1932), r = sa(e), d = _e(e), _ = {
    lang: "en-GB",
    me: d,
    place: (M) => ra(e, l, r, M),
    building: (M) => Lt(e, M),
    person: (M) => ke(e, M),
    gang: (M) => `The ${Mt[e.hs_get(B.gang, M, D.surname)]} Gang`,
    crew: (M) => ye({ nameFirst: e.hs_get(oe.crews, M, te.nameFirst) }),
    type: (M) => me[M] ?? "?"
  }, g = (M) => Fs(e, M), m = je(e, d)[0].slot, u = e.hs_get(B.gang, d, D.office);
  n("lieutenant", ke(e, je(e, d)[0].lieutenant), "Luigi Romano"), n("office (1.2.91 number 4576)", u, g(4576));
  const i = (M, P, j, z) => {
    const $ = { ...Se(m, P.kind), ...P }, re = _n(e, $);
    j !== null && n(`${M}: estimate (minutes)`, re ? re.order.estimate : -1, j);
    const ne = oa(e, $);
    return n(`${M}: reply`, ce(_, ne), z), { preview: re, reply: ne };
  }, p = (M) => {
    let P = null;
    for (let j = 0; j < 512; j++) {
      if (e.hs_get(oe.order, j, G.gang) !== d || Le[e.hs_get(oe.order, j, G.kind)] !== M) continue;
      const z = dn(e, j);
      (!P || z.id > P.id) && (P = z);
    }
    return P;
  }, h = (M) => na(e, d).find((P) => P.kind === M), y = (M) => M ? M.results.map((P) => pe(_, P)) : [], b = (M) => {
    const P = a();
    e.hs_finish_week(), s.push(Math.round(a() - P));
    const j = Ts[M - 1];
    n(`week ${M}: cash (1.2.91 less business income, item 8)`, e.hs_get(B.gang, d, D.cash), j.cash), n(`week ${M}: wages`, e.hs_get(B.gang, d, D.wages), j.wages), n(`week ${M}: random draws`, e.hs_count(O.drawsWeek), j.draws, "20%");
  }, f = (M, P, j) => {
    const z = h(M);
    n(`${P}: state`, z?.state ?? "missing", "done"), n(`${P}: done at minute (1.2.91 with cars)`, z?.finished ?? -1, j, "info");
  }, k = (M, P, j) => {
    const z = y(h(M));
    j.forEach(($, re) => n(`${P}: result ${re + 1}`, z[re] ?? "(none)", $)), z.length !== j.length && n(`${P}: results`, z.length, j.length);
  };
  i("collect 1407, 1578", { kind: "collect", buildings: [g(1407), g(1578)] }, 312, "Luigi Romano accepted the order.");
  const Y = p("collect");
  n("collect: route", Y ? Y.targets.map((M) => M === g(1578) ? 1578 : M === g(1407) ? 1407 : M).join(" then ") : "", "1578 then 1407");
  const v = i("buy 1411", { kind: "buy", buildings: [g(1411)] }, 359, "Luigi Romano accepted the order.");
  n("buy 1411: price", v.preview?.order.cost ?? -1, 160), i("explore block 413", { kind: "explore", blocks: [413] }, 340, "Luigi Romano accepted the order."), n("explore: sites", p("explore")?.targets.length ?? 0, 5), i("recruit block 413", { kind: "recruit", blocks: [413] }, null, "Nothing there for that order."), i(
    "clear streets block 413",
    { kind: "clearStreets", blocks: [413] },
    null,
    "Clearing the streets needs the mayor or the police chief on your side (bribed)."
  ), i("explore with 3 men", { kind: "explore", blocks: [413], manpower: 3 }, null, "Luigi Romano has only 2 people."), e.hs_launch_week();
  const I = (M) => {
    const P = p(M);
    return P && P.assigned.length ? ke(e, P.assigned[0]) : P?.state ?? "";
  };
  n("week 1 hand-out: collect", I("collect"), "Sal Rinaldi"), n("week 1 hand-out: buy", I("buy"), "Luigi Romano"), n("week 1 hand-out: explore", I("explore"), "queued"), b(1), f("buy", "buy", 498), f("collect", "collect", 552), f("explore", "explore", 1321), k("collect", "collect", [
    "Collected $152 from Apartment Block on Cermak St at Wood Ave.",
    "Collected $152 from Apartment Block on Maxwell St at Paulina Ave."
  ]), k("buy", "buy", ["Bought Empty land on Maxwell St at Paulina Ave for $160."]), k("explore", "explore", [
    "Looked over Perfume Store on Archer St at Paulina Ave: owned by you.",
    "Looked over Residences on Cermak St at Paulina Ave: paying nobody.",
    "Looked over Residences on Cermak St at Paulina Ave: paying nobody.",
    "Looked over Residences on Cermak St at Hermitage Ave: paying nobody.",
    "Looked over Office on Cermak St at Paulina Ave: owned by you."
  ]), i("adjust 1407 to 150 %", { kind: "adjust", buildings: [g(1407)], level: 150 }, 142, "Luigi Romano accepted the order."), i(
    "set up a clothing bank at 1583",
    { kind: "setUp", buildings: [g(1583)], business: so.indexOf("clothingBank") },
    538,
    "Luigi Romano accepted the order."
  );
  const E = p("setUp");
  n("cancel the set-up", E ? ce(_, ie(e, U.cancel, E.slot)) : "", "Order cancelled."), i("clean up block 413", { kind: "cleanUp", blocks: [413] }, 338, "Luigi Romano accepted the order."), i("donate $200 to 1406", { kind: "donate", buildings: [g(1406)], amount: 200 }, 186, "Luigi Romano accepted the order."), e.hs_launch_week(), b(2), f("adjust", "adjust", 255), f("cleanUp", "clean up", 666), f("donate", "donate", 681), k("adjust", "adjust", ["Protection at Apartment Block on Maxwell St at Paulina Ave set to $228."]), k("cleanUp", "clean up", [
    "Cleaned up round Perfume Store on Archer St at Paulina Ave.",
    "Cleaned up round Residences on Cermak St at Paulina Ave.",
    "Cleaned up round Residences on Cermak St at Paulina Ave.",
    "Cleaned up round Residences on Cermak St at Hermitage Ave.",
    "Cleaned up round Office on Cermak St at Paulina Ave."
  ]), k("donate", "donate", ["Donated $200 to Church on Maxwell St at Laflin Ave."]), n("week 2: purchases", e.hs_get(B.gang, d, As), 450), i("run 1583", { kind: "run", buildings: [g(1583)] }, 176, "Luigi Romano accepted the order.");
  const C = e.hs_get(B.building, u, xe.lot), w = (M) => e.hs_get(B.lot, C, M);
  i(
    "go to the office",
    { kind: "goTo", point: { x: w(2) + Math.trunc(w(4) / 2), y: w(3) + Math.trunc(w(5) / 2) } },
    1200,
    "Luigi Romano accepted the order."
  ), e.hs_launch_week(), b(3), f("run", "run", 176), k("run", "run", ["New management installed at Perfume Store on Archer St at Paulina Ave."]);
  const L = h("goTo");
  n("go to: held position (minutes)", L?.results[0]?.b ?? -1, 2376, "20%"), n("go to: line", y(L)[0] ?? "", "Held position for 39h 36m.", "info"), n("week 3: crew", je(e, d)[0].members.map((M) => ke(e, M)).join(", "), "Gino Costa");
  const ae = [1, 2].map((M) => e.hs_get(B.pool, d, M));
  n("move the first of the pool to the crew", ce(_, ie(e, U.moveToCrew, ae[0], m)), "Vito Ferrante joined Luigi's Crew."), n("move the second of the pool to the crew", ce(_, ie(e, U.moveToCrew, ae[1], m)), "Carmela Romano joined Luigi's Crew."), i("patrol block 413", { kind: "patrol", blocks: [413] }, 600, "Luigi Romano accepted the order."), i("guard 1583", { kind: "guard", buildings: [g(1583)] }, 600, "Luigi Romano accepted the order."), i("recruit block 411", { kind: "recruit", blocks: [411] }, 213, "Luigi Romano accepted the order."), n("recruit: site (1.2.91 number 1570, the gym)", p("recruit")?.targets[0] ?? -1, g(1570)), e.hs_launch_week(), n("week 4 hand-out: patrol", I("patrol"), "Luigi Romano"), n("week 4 hand-out: guard", I("guard"), "Gino Costa"), n("week 4 hand-out: recruit", I("recruit"), "Vito Ferrante"), b(4), f("recruit", "recruit", 294), k("recruit", "recruit", ["1 hood signed on, waiting in the pool."]);
  const J = h("patrol"), se = h("guard");
  n("patrol: blocks", J?.results[0]?.b ?? -1, 1), n("patrol: minutes", J?.results[0]?.c ?? -1, 2344, "20%"), n("patrol: line", y(J)[0] ?? "", "Patrolled 1 block for 39h 4m.", "info"), n("guard: minutes", se?.results[0]?.b ?? -1, 2399, "20%"), n("guard: line", y(se)[0] ?? "", "Stood guard at Perfume Store on Archer St at Paulina Ave for 39h 59m.", "info"), n("week 4: pool, crew", `${e.hs_get(B.gang, d, D.poolCount)}, ${je(e, d)[0].members.length}`, "2, 3");
  const he = o.filter((M) => !M.ok).length;
  return { rows: o, passed: o.length - he, failed: he, weekMs: s };
}
const ht = window.HS.stamp, gt = matchMedia("(prefers-reduced-motion: reduce)"), Ps = 10 / 3, Rs = 12;
function bt(e) {
  return Object.keys(Me).find((a) => Me[a][0] === e.w && Me[a][1] === e.h) ?? "standard";
}
function Os() {
  const [e, a] = x(() => {
    const c = jt("ahs.lang", "en-GB");
    return ka.includes(c) ? c : "en-GB";
  }), [o, s] = x(() => jt("ahs.sound", "on") !== "off"), [n, l] = x(null), [r, d] = x(null), [_, g] = x(null), [m, u] = x(null), [i, p] = x(null), [h, y] = x(null), [b, f] = x(-1), [k, Y] = x("street"), [v, I] = x(0), [E, C] = x(!1), [w, L] = x(!1), [ae, J] = x(!1), [se, he] = x(""), [M, P] = x(null), [j, z] = x(null), [$, re] = x([]), [ne, bn] = x(null), [le, Ke] = x(-1), [Je, Ft] = x(!1), [Fe, fn] = x(() => {
    const c = Number(jt("ahs.speed", "1"));
    return [1, 2, 4, 8, 0].includes(c) ? c : 1;
  }), [ze, At] = x(!1), [wn, la] = x(null), [ia, kn] = x(0), Ze = Ce(0), [Qe, Tt] = x(!0), [yn, En] = x(!1), [Xe, Bt] = x(!1), [Ae, vn] = x(null), [de, Te] = x(null), [et, tt] = x(""), [Sn, Cn] = x(null), [at, ca] = x(!1), [Be, nt] = x([]), [Nn, da] = x([]), Pt = Ce(0), [Mn, Ln] = x(""), ot = Ce(-1), A = Pe((c, S) => Wt(e, c, S), [e]), Ee = Pe((c) => {
    P(Ko(c)), z(Jo(c));
    const S = zt(c);
    Zo(c, c.hs_count(O.lots) * 2, S), re(S), bn(Qo(c));
    const R = an(c, Pt.current);
    Pt.current = R.seq, R.effects.length && da(R.effects);
    const F = _e(c);
    vn(F > 0 ? ks(c, F, S[F - 1]?.pool ?? [], ls(c)) : null);
    const W = Ya(c);
    W !== ot.current && (ot.current >= 0 && p((q) => q && vt(c, q.seed)), ot.current = W), kn((q) => q + 1);
  }, []), De = Pe((c, S, R) => {
    const [F, W] = Me[R], q = performance.now();
    c.hs_new_game(S, S, F, W), Pt.current = 0, da([]), nt([]);
    const ge = vt(c, S);
    p(ge), f(-1), Ke(-1), y(c.hs_state_hash()), ot.current = Ya(c), Te(null), tt(""), En(!0), Ee(c), ve("new_game", {
      seed: S,
      size: R,
      ms: Math.round(performance.now() - q),
      city_hash: ge.cityHash,
      structure_hash: ge.structureHash,
      lots: ge.counts.lots,
      status: ge.status
    });
  }, [Ee]);
  Z(() => {
    if (!n || !ne?.running || ze || Qe) return;
    let c = 0, S = performance.now();
    const R = (F) => {
      let W = 0;
      if (Fe === 0) {
        const q = F + Rs;
        for (; performance.now() < q; ) {
          const ge = n.hs_tick(4);
          if (W += ge, ge < 4) break;
        }
      } else {
        Ze.current += (F - S) / 1e3 * Ps * Fe;
        const q = Math.floor(Ze.current);
        Ze.current -= q, q > 0 && (W = n.hs_tick(Math.min(q, 60)));
      }
      if (S = F, W > 0 && (Ee(n), n.hs_count(O.phase) === 0)) {
        y(n.hs_state_hash()), ve("week_settled", {
          week: n.hs_count(O.week) - 1,
          draws: n.hs_count(O.drawsWeek),
          wages: zt(n).map((q) => q.wages),
          state_hash: n.hs_state_hash() >>> 0
        }), be(o, 523.25);
        return;
      }
      c = requestAnimationFrame(R);
    };
    return c = requestAnimationFrame(R), () => cancelAnimationFrame(c);
  }, [n, ne?.running, ze, Qe, Fe, Ee, o]);
  const Fn = () => {
    n && (n.hs_launch_week(), Ze.current = 0, At(!1), H("launch_week", n.hs_count(O.week)), Ee(n));
  }, An = () => {
    if (!n) return;
    const c = performance.now(), S = n.hs_count(O.week);
    n.hs_finish_week();
    const R = Math.round(performance.now() - c);
    Ee(n), y(n.hs_state_hash()), H("finish_week", S), ve("week_settled", {
      week: S,
      ms: R,
      draws: n.hs_count(O.drawsWeek),
      wages: zt(n).map((F) => F.wages),
      state_hash: n.hs_state_hash() >>> 0
    }), be(o, 523.25);
  }, ua = Pe((c) => {
    Ke(c), f(-1), c >= 0 && (H("select_person", c), be(o, 587.33));
  }, [o]), Rt = (c) => {
    if (!n) return;
    ua(c);
    const S = Pa(n, c);
    S && (Y("street"), la({ x: S.x, y: S.y, n: Date.now() }));
  }, Tn = Re(() => [0, ...$.map((c) => c.colour)], [$]), Ie = Re(
    () => n && le >= 0 ? Pa(n, le) : null,
    // tickNo: the card follows him as he walks.
    [n, le, ia]
  );
  Z(() => {
    Dn(window.HS.wasm, (c) => {
      $e("last_chance", Wt("en-GB", `err${c.code}`), { ...c }), g(c);
    }).then((c) => {
      c.hs_new_game(Ye.seed, Ye.auto, Ye.w, Ye.h);
      const S = {
        streams: [1, 2, 3].map((R) => Array.from({ length: 20 }, (F, W) => c.hs_rng_value(R, W + 1) >>> 0)),
        checks: Array.from({ length: 9 }, (R, F) => c.hs_check_value(F + 1)),
        gw: c.hs_grid_w(),
        gh: c.hs_grid_h(),
        pattern: Array.from({ length: 225 }, (R, F) => c.hs_cell_kind(F % 15, Math.floor(F / 15))),
        worldHash: c.hs_state_hash()
      };
      u(S), ve("core_loaded", { build_id: c.hs_build_id(), ...Vt(S) }), l(c);
    }).catch((c) => {
      c instanceof Ht || (d(String(c)), $e("wasm_load", String(c)));
    });
  }, [De]), Z(() => {
    document.documentElement.lang = e, document.title = A("title");
  }, [e, A]), Z(() => {
    const c = (R) => {
      R.key === "F9" ? (R.preventDefault(), H("report_opened", "f9"), J(!0)) : R.key === "Escape" && (J(!1), L(!1));
    };
    window.addEventListener("keydown", c);
    const S = () => ve("reduced_motion", gt.matches);
    return gt.addEventListener?.("change", S), () => {
      window.removeEventListener("keydown", c), gt.removeEventListener?.("change", S);
    };
  }, []);
  const _a = Pe((c) => {
    f(c), Ke(-1), c >= 0 && (H("select_lot", c), be(o, 659.25)), c >= 0 && n && i && Te((S) => {
      if (!S) return S;
      const R = i.lots[c];
      if (!R || Ct[S.kind].target === "person") return S;
      if (S.kind === "goTo") return { ...S, point: { x: Math.round((R.x + R.w / 2) * 256), y: Math.round((R.y + R.h / 2) * 256) } };
      const F = Oa(n, i, c);
      return F < 0 ? S : ["buy", "setUp", "run", "donate", "guard"].includes(S.kind) ? { ...S, buildings: [F] } : S.buildings.includes(F) ? { ...S, buildings: S.buildings.filter((W) => W !== F) } : { ...S, buildings: [...S.buildings, F] };
    });
  }, [o, n, i]), ma = Re(() => n && i ? sa(n) : { cols: [], rows: [] }, [n, i]), st = Re(() => ({
    lang: e,
    me: n ? _e(n) : 0,
    place: (c) => n && i ? ra(n, i, ma, c) : String(c),
    building: (c) => n ? Lt(n, c) : String(c),
    person: (c) => n && c >= 0 ? ke(n, c) : "—",
    gang: (c) => A("g_name", { name: $[c - 1]?.name ?? String(c) }),
    crew: (c) => n ? ye({ nameFirst: n.hs_get(oe.crews, c, te.nameFirst) }) : String(c),
    type: (c) => me[c] ?? "?"
  }), [e, n, i, ma, $, A]), rt = Pe((c) => {
    if (!n || !i) return null;
    const S = i.lots[n.hs_get(3, c, 0)];
    return S ? { x: S.x + S.w / 2, y: S.y + S.h / 2 } : null;
  }, [n, i]), pa = Re(() => {
    const c = [];
    if (!i) return c;
    const S = $.find((F) => F.player), R = S ? Ne[S.colour % 4] : "#f1d58f";
    for (const F of Ae?.orders ?? [])
      if (!["done", "failed", "cancelled"].includes(F.state)) {
        for (const W of F.targets) {
          const q = rt(W);
          q && c.push({ ...q, colour: R });
        }
        F.point && c.push({ x: F.point.x / 256, y: F.point.y / 256, colour: R });
      }
    if (de) {
      for (const F of de.buildings) {
        const W = rt(F);
        W && c.push({ ...W, colour: "#f1d58f" });
      }
      for (const F of de.blocks)
        for (const W of i.lots) W.block === F && c.push({ x: W.x + W.w / 2, y: W.y + W.h / 2, colour: "#f1d58f" });
      de.point && c.push({ x: de.point.x / 256, y: de.point.y / 256, colour: "#f1d58f" });
    }
    return c;
  }, [i, $, Ae, de, rt]), Bn = (c) => {
    const S = c.targets.length ? rt(c.targets[0]) : c.point ? { x: c.point.x / 256, y: c.point.y / 256 } : null;
    S && (Y("street"), la({ ...S, n: Date.now() }));
  }, lt = (c) => {
    const S = ce(st, c);
    tt(S), H("command", { reply: c.kind, a: c.a, b: c.b }), n && Ee(n);
  }, it = (c, S) => {
    if (!n || !i) return;
    ie(n, U.streetMan, -1, 0);
    for (const F of Be) ie(n, U.streetMan, F, 0);
    if (c === 4) {
      const F = i.lots[b];
      if (!F) return;
      ie(n, U.streetPoint, Math.round((F.x + F.w / 2) * 256), Math.round((F.y + F.h / 2) * 256));
    }
    const R = ie(n, U.streetOrder, c, S);
    lt(R), R.ok && nt([]);
  }, Pn = () => {
    if (!n || !i) return;
    const c = i.seed, S = bt(i);
    H("smoke_test");
    const R = performance.now(), F = Ms(n), W = new Blob([JSON.stringify({ stamp: ht, ...F }, null, 1)], { type: "application/json" }), q = document.createElement("a");
    q.href = URL.createObjectURL(W), q.download = "ada-hood-smoke7.json", q.click(), setTimeout(() => URL.revokeObjectURL(q.href), 1e3), Ln(A("d_smoke_done", { ms: Math.round(performance.now() - R) })), ve("smoke_test", { passed: F.passed, failed: F.failed, week_ms: F.weekMs }), De(n, c, S);
  }, Rn = () => {
    if (!n || !i) return;
    const c = i.seed, S = bt(i);
    H("order_check");
    const R = Bs(n);
    Cn(R), ve("order_check", { passed: R.passed, failed: R.failed, week_ms: R.weekMs }), De(n, c, S);
  }, On = () => {
    Tt(!0), H("menu");
  };
  Z(() => {
    if (!et) return;
    const c = setTimeout(() => tt(""), 6e3);
    return () => clearTimeout(c);
  }, [et]);
  const ha = Re(() => ({
    stamp: ht,
    lang: e,
    sound: o,
    reducedMotion: gt.matches,
    seeds: i ? { city: i.seed, auto: i.seed } : null,
    stateHash: h === null ? null : "0x" + (h >>> 0).toString(16).padStart(8, "0"),
    custom: {
      build_id: n?.hs_build_id() ?? null,
      core_load_error: r,
      city: i ? {
        w: i.w,
        h: i.h,
        seed: i.seed,
        city_hash: i.cityHash,
        structure_hash: i.structureHash,
        rng_after_city: i.rngAfter,
        counts: i.counts,
        matches_reference: sn(i) !== null
      } : null,
      selected_lot: b,
      selected_person: le,
      view: k,
      step2: m ? Vt(m) : null,
      week: ne,
      speed: Fe,
      gangs: $.map((c) => ({ id: c.id, name: c.name, cash: c.cash, wages: c.wages, crew: c.crew.length, pool: c.pool.length })),
      people: n ? {
        count: n.hs_count(O.people),
        hashes: [1, 2, 3, 4].map((c) => n.hs_population_hash(c) >>> 0),
        rng_after_setup: (n.hs_count(O.setupLow) | n.hs_count(O.setupHigh) << 16) >>> 0,
        rng_after_minute_1: (n.hs_count(O.m1Low) | n.hs_count(O.m1High) << 16) >>> 0
      } : null
    }
  }), [e, o, i, h, n, r, b, le, k, m, ne, Fe, $]), Yn = () => {
    H("crash_test");
    try {
      n?.hs_crash_test(4);
    } catch (c) {
      c instanceof Ht || $e("wasm", String(c));
    }
  }, jn = i ? A(bt(i)) : "";
  return /* @__PURE__ */ t.createElement("div", { className: "game-shell" }, i && /* @__PURE__ */ t.createElement(
    Xo,
    {
      city: i,
      selected: b,
      onSelect: _a,
      turnSignal: v,
      visible: k === "street",
      label: A("street"),
      people: M,
      gangColours: Tn,
      person: le,
      onPerson: ua,
      focus: wn,
      markers: pa,
      vehicles: j,
      effects: Nn
    }
  ), i && k === "plan" && /* @__PURE__ */ t.createElement(Ro, { city: i, selected: b, onSelect: _a, label: A("plan"), markers: pa }), /* @__PURE__ */ t.createElement("header", { className: "map-buttons" }, /* @__PURE__ */ t.createElement("div", { className: "title" }, /* @__PURE__ */ t.createElement("strong", null, A("title")), /* @__PURE__ */ t.createElement("span", null, A("subtitle"))), /* @__PURE__ */ t.createElement("div", { className: "buttons" }, /* @__PURE__ */ t.createElement("button", { className: "hud-btn", "aria-pressed": k === "plan", onClick: () => {
    const c = k === "plan" ? "street" : "plan";
    Y(c), H("view", c);
  } }, A(k === "plan" ? "street" : "plan")), /* @__PURE__ */ t.createElement("button", { className: "hud-btn", disabled: k !== "street", onClick: () => {
    I((c) => c + 1), H("turn_view");
  } }, A("turn_view")), /* @__PURE__ */ t.createElement("button", { className: "hud-btn", onClick: On }, A("m_menu")), /* @__PURE__ */ t.createElement("button", { className: "hud-btn", disabled: !n || !i, onClick: () => {
    C(!0), H("new_game_opened");
  } }, A("new_game")), /* @__PURE__ */ t.createElement("button", { className: "hud-btn", onClick: () => {
    const c = !o;
    s(c), xt("ahs.sound", c ? "on" : "off"), H("sound", c ? "on" : "off"), be(c);
  } }, A(o ? "sound_on" : "sound_off")), /* @__PURE__ */ t.createElement("button", { className: "hud-btn", "aria-pressed": w, onClick: () => {
    L(!w), H("debug", !w);
  } }, A("debug")), /* @__PURE__ */ t.createElement("button", { className: "hud-btn", onClick: () => {
    J(!0), H("report_opened", "button");
  } }, A("feedback")), /* @__PURE__ */ t.createElement("span", { className: "flags", "aria-label": "Language" }, ka.map((c) => /* @__PURE__ */ t.createElement("button", { key: c, "aria-pressed": c === e, title: c, onClick: () => {
    a(c), xt("ahs.lang", c), H("language", c);
  } }, /* @__PURE__ */ t.createElement(es, { lang: c }))))), i && /* @__PURE__ */ t.createElement("div", { className: "city-line" }, A("city_line", { seed: i.seed, size: jn, w: i.w, h: i.h, lots: i.counts.lots.toLocaleString(e) }))), /* @__PURE__ */ t.createElement(
    zo,
    {
      t: A,
      gangsOpen: Je,
      onGangs: () => {
        Ft(!Je), Bt(!1), H("gangs", !Je);
      },
      ordersOpen: Xe,
      onOrders: () => {
        Bt(!Xe), Ft(!1), H("orders", !Xe);
      },
      lawOpen: at,
      onLaw: () => {
        ca(!at), H("law", !at);
      }
    }
  ), i && !Ie && !de && /* @__PURE__ */ t.createElement(xo, { city: i, lot: b, t: A, gangs: $, onClose: () => f(-1) }), de && n && i && Ae && /* @__PURE__ */ t.createElement(
    vs,
    {
      t: A,
      x: st,
      core: n,
      crews: Ae.crews,
      draft: de,
      setDraft: Te,
      selectedBuilding: b >= 0 ? Oa(n, i, b) : -1,
      selectedBlock: i.lots[b]?.block ?? -1,
      selectedPerson: le,
      onIssued: (c) => {
        lt(c), Te(null);
      },
      onClose: () => Te(null)
    }
  ), et && /* @__PURE__ */ t.createElement("p", { className: "toast", role: "status", onClick: () => tt("") }, et), Ie && n && (() => {
    const c = en(n, le), S = Ie.gang === _e(n), R = Be.includes(le);
    return /* @__PURE__ */ t.createElement(Wo, { person: Ie, gangs: $, t: A, onClose: () => Ke(-1), extra: c }, ne?.running && /* @__PURE__ */ t.createElement("div", { className: "row so" }, S && c.status === "active" && /* @__PURE__ */ t.createElement(
      "button",
      {
        className: "mini wide",
        onClick: () => nt((F) => R ? F.filter((W) => W !== le) : [...F, le])
      },
      A(R ? "so_drop" : "so_add")
    ), Be.length > 0 && /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("span", { className: "sum" }, A("so_picked", { n: Be.length })), !R && c.status !== "dead" && /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => it(1, le) }, A("so_kill_btn")), /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => it(2, le) }, A("so_assault_btn")), /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => it(3, le) }, A("so_tail_btn"))), /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => nt([]) }, A("so_clear")))));
  })(), !Ie && ne?.running && Be.length > 0 && b >= 0 && /* @__PURE__ */ t.createElement("p", { className: "toast street-go" }, /* @__PURE__ */ t.createElement("button", { className: "mini wide", onClick: () => it(4, -1) }, A("so_go_btn")), " ", A("so_picked", { n: Be.length })), at && n && _e(n) > 0 && /* @__PURE__ */ t.createElement(
    Ss,
    {
      t: A,
      x: st,
      core: n,
      gang: _e(n),
      tick: ia,
      onPerson: Rt,
      onChanged: lt,
      onClose: () => ca(!1)
    }
  ), /* @__PURE__ */ t.createElement(
    Io,
    {
      t: A,
      clock: ne,
      speed: Fe,
      paused: ze,
      onSpeed: (c) => {
        fn(c), xt("ahs.speed", String(c)), H("speed", c);
      },
      onPause: () => {
        At(!ze), H("pause", !ze);
      },
      onLaunch: Fn,
      onFinish: An
    }
  ), Xe && n && Ae && /* @__PURE__ */ t.createElement(
    ys,
    {
      t: A,
      x: st,
      core: n,
      view: Ae,
      running: !!ne?.running,
      onPerson: Rt,
      onNewOrder: (c) => {
        Te(Se(c, "collect")), H("job_card", c);
      },
      onChanged: lt,
      onClose: () => Bt(!1),
      onShow: Bn
    }
  ), Je && n && /* @__PURE__ */ t.createElement(
    $o,
    {
      gangs: $,
      t: A,
      names: (c) => ke(n, c),
      onPerson: Rt,
      onClose: () => Ft(!1)
    }
  ), /* @__PURE__ */ t.createElement("p", { className: "view-help" }, A(k === "plan" ? "plan_key" : "view_help")), !i && !Qe && /* @__PURE__ */ t.createElement("div", { className: "loading" }, r ? A("core_missing", { error: r }) : A("loading")), w && /* @__PURE__ */ t.createElement(
    jo,
    {
      t: A,
      stamp: ht,
      buildId: n?.hs_build_id() ?? null,
      stateHash: h,
      step2: m,
      city: i,
      core: n,
      onClose: () => L(!1),
      onSound: () => {
        H("test_sound"), be(o);
      },
      onCrash: Yn,
      orderCheck: Sn,
      onOrderCheck: Rn,
      onSmoke: Pn,
      smokeNote: Mn
    }
  ), Qe && /* @__PURE__ */ t.createElement(
    Ls,
    {
      t: A,
      canContinue: yn && !!i,
      ready: !!n,
      onContinue: () => {
        Tt(!1), H("continue");
      },
      onNew: () => {
        n && (Tt(!1), At(!1), H("new_game", { seed: 1932, size: "standard", from: "menu" }), De(n, 1932, "standard"), be(o, 392));
      }
    }
  ), E && n && i && /* @__PURE__ */ t.createElement(
    qo,
    {
      lang: e,
      seed: i.seed,
      size: bt(i),
      onCancel: () => C(!1),
      onStart: (c, S) => {
        C(!1), H("new_game", { seed: c, size: S }), De(n, c, S), be(o, 392);
      }
    }
  ), ae && /* @__PURE__ */ t.createElement("div", { className: "overlay open", role: "dialog", "aria-modal": "true", "aria-labelledby": "fb-title" }, /* @__PURE__ */ t.createElement("div", { className: "box" }, /* @__PURE__ */ t.createElement("h2", { id: "fb-title" }, A("report_title")), /* @__PURE__ */ t.createElement("label", null, A("expected"), /* @__PURE__ */ t.createElement("textarea", { autoFocus: !0, value: se, onChange: (c) => he(c.target.value) })), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { className: "main", onClick: () => {
    H("report_cancelled"), J(!1);
  } }, A("cancel")), /* @__PURE__ */ t.createElement(
    "button",
    {
      className: "main",
      disabled: se.trim() === "",
      onClick: () => {
        ya("manual", se.trim(), ha), he(""), J(!1);
      }
    },
    A("download")
  )))), _ && /* @__PURE__ */ t.createElement("div", { className: "overlay open", role: "alertdialog", "aria-modal": "true", "aria-labelledby": "crash-title" }, /* @__PURE__ */ t.createElement("div", { className: "box" }, /* @__PURE__ */ t.createElement("h2", { id: "crash-title" }, A("crash_title")), /* @__PURE__ */ t.createElement("p", null, A("crash_text", { code: _.code, name: A(`err${_.code}`) })), /* @__PURE__ */ t.createElement("p", { className: "where" }, _.file, ":", _.line), /* @__PURE__ */ t.createElement("div", { className: "row" }, /* @__PURE__ */ t.createElement("button", { className: "main", onClick: () => ya("crash", null, ha) }, A("download")), /* @__PURE__ */ t.createElement("button", { className: "main", onClick: () => location.reload() }, A("reload"))))), /* @__PURE__ */ t.createElement("div", { className: "stamp" }, ht));
}
Gn(document.getElementById("root")).render(/* @__PURE__ */ t.createElement(Os, null));
