/* Fuel · Macro Tracker — all data stays on your device (localStorage). */
(() => {
'use strict';

// ---------------------------------------------------------------- Seed data
// Food bank, meal combos and targets come from the "Macros Calculator" Google Sheet.
const CATS = ['Meals', 'Protein', 'Supplements', 'Carbs', 'Dairy & Snacks', 'Treats', 'Produce', 'Fats & Sauces', 'Drinks', 'Custom'];
const CAT_EMOJI = { 'Meals': '🌯', 'Protein': '🍗', 'Supplements': '🥤', 'Carbs': '🍚', 'Dairy & Snacks': '🧀', 'Treats': '🍨', 'Produce': '🍓', 'Fats & Sauces': '🫒', 'Drinks': '🍺', 'Custom': '✨' };

const SEED_FOODS = [
  // Meals / quick combos
  ['Chicken Wrap with Chipotle Chicken', 308, 35, 6, 16, 'Meals', true],
  ['Chicken Wrap with Just Bare', 388, 35, 15, 21, 'Meals'],
  ['Just Bare Chicken Wrap', 378, 34, 17, 19, 'Meals'],
  ['Chicken Wrap with Rice', 468, 31, 53, 15, 'Meals'],
  ['Chicken Wrap (New)', 468, 31, 54, 14, 'Meals'],
  ['Ground Beef/Rice Wrap', 445, 39, 43, 16, 'Meals', true],
  ['Ground Beef Rice Burrito', 448, 32, 52, 11, 'Meals'],
  ['Ground Beef Slop (Rice & Sour Cream)', 418, 29, 49, 11, 'Meals'],
  ['Chicken/Cheese Pasta', 642, 75, 34, 25, 'Meals'],
  ['Alfredo Pasta (Petes Pasta)', 533, 56, 31, 18, 'Meals'],
  ['Pre-Workout Rice Cakes/Banana/Honey', 235, 2, 58, 0, 'Meals'],
  // Protein
  ['Just Bare Chicken (4oz)', 213, 21, 13, 9, 'Protein'],
  ['Costco Chipotle Chicken (4oz)', 133, 21, 4, 3.3, 'Protein'],
  ['Chicken (generic)', 170, 17, 11, 6, 'Protein'],
  ['Ground Beef (4oz)', 170, 23, 0, 12, 'Protein'],
  ['Ground Beef (6oz)', 255, 34, 0, 12, 'Protein'],
  ['Egg Whites (184g)', 100, 20, 4, 0, 'Protein'],
  ['Pepperoni (30g)', 80, 9, 0, 5, 'Protein'],
  ['Mozzarella (112g)', 180, 36, 8, 0, 'Protein'],
  // Supplements
  ['Phormula 1 Clear', 180, 44, 0, 0, 'Supplements', true],
  ['Phormula 1 (2 Scoops)', 200, 40, 4, 2, 'Supplements'],
  ['Level 1 (1 Scoop)', 140, 24, 7, 2.5, 'Supplements'],
  ['Level 1 (Serving)', 90, 22, 0, 0, 'Supplements'],
  ['Ignition', 170, 0, 43, 0, 'Supplements'],
  // Carbs
  ['Rice (1 cup cooked)', 213, 0, 48, 0, 'Carbs'],
  ['White Rice (minute)', 170, 4, 38, 0, 'Carbs'],
  ['Flour Carbless Tortilla', 70, 6, 2, 4, 'Carbs'],
  ['Rice Cakes', 35, 1, 7, 0, 'Carbs'],
  ['Rice Cake x2 + Honey', 125, 0, 31, 0, 'Carbs'],
  ['Potatoes', 110, 3, 26, 0, 'Carbs'],
  ['Petes Pasta', 110, 17, 7, 2.5, 'Carbs'],
  // Dairy & snacks
  ['Apple Pie Yogurt', 80, 12, 9, 0, 'Dairy & Snacks', true],
  ['Greek Yogurt', 35, 6, 3, 0, 'Dairy & Snacks'],
  ['Reduced Fat Cheese (1/4 Cup)', 90, 8, 0, 6, 'Dairy & Snacks'],
  ['Quest Protein Chips', 140, 19, 4, 6, 'Dairy & Snacks'],
  ['Cheddar Popcorn', 70, 1, 6, 4, 'Dairy & Snacks'],
  ['Popcorn Chips (16 pieces)', 140, 2, 19, 6, 'Dairy & Snacks'],
  // Treats (Creami & desserts)
  ['Protein Brownie', 290, 40, 22, 10, 'Treats'],
  ['Blueberry Cake', 455, 38, 56, 8, 'Treats'],
  ['Strawberry/Chocolate Jello', 363, 58, 2, 16, 'Treats'],
  ['Strawberry Sorbet', 96, 2, 23, 1, 'Treats'],
  ['1/2 Strawberry Sorbet', 48, 1, 12, 1, 'Treats'],
  ['Cookies and Cream Creami', 617, 56, 68, 9.5, 'Treats'],
  ['1/2 Cookies and Cream Creami', 309, 28, 34, 5, 'Treats'],
  ['Cosmic Brownie Creami', 280, 42, 17, 6, 'Treats'],
  ['1/2 Cosmic Brownie Creami', 140, 21, 9, 3, 'Treats'],
  ['Triple Chocolate Lava Creami', 510, 61, 41, 13, 'Treats'],
  ['Cinnamon Toast Crunch Creami', 503, 58, 41, 11, 'Treats'],
  ['Birthday Cake Bites (1 bag)', 90, 1, 15, 3, 'Treats'],
  ['Popsicle', 25, 0, 6, 0, 'Treats'],
  // Produce
  ['Banana', 70, 1, 18, 0, 'Produce'],
  ['Strawberries', 16, 0, 4, 0, 'Produce'],
  ['Broccoli (1 Cup)', 31, 2, 3, 1, 'Produce'],
  ['Lettuce', 40, 0, 0, 0, 'Produce'],
  // Fats & sauces
  ['Avocado Oil (1 tbsp)', 120, 0, 0, 14, 'Fats & Sauces'],
  ['Sauce', 15, 0, 0, 2, 'Fats & Sauces'],
  ['Ranch/Hot Sauce (1 tbsp)', 15, 0, 1, 1.25, 'Fats & Sauces'],
  ['Honey', 60, 0, 17, 0, 'Fats & Sauces'],
  ['Caesar Dressing', 142, 15, 10, 4, 'Fats & Sauces'],
  ['Cheese Sauce', 209, 20, 7, 11, 'Fats & Sauces'],
  // Drinks
  ['Beer', 475, 3, 13, 0, 'Drinks'],
];

const MEALS = [
  { id: 'breakfast', name: 'Breakfast', emoji: '☀️', until: 11 },
  { id: 'lunch', name: 'Lunch', emoji: '🥗', until: 15 },
  { id: 'dinner', name: 'Dinner', emoji: '🍽️', until: 21 },
  { id: 'snacks', name: 'Snacks', emoji: '🍿', until: 24 },
];

// Beers from the Weekend Drinks widget: per 12 oz, brewer-published values. Fat is 0 g.
const BEERS = [
  { name: 'Bud Light', short: 'Bud Light', cal: 110, c: 6.6, p: 0.9, abv: 4.2 },
  { name: 'Budweiser', short: 'Bud', cal: 145, c: 10.6, p: 1.3, abv: 5.0 },
  { name: 'Michelob Ultra', short: 'Mich Ultra', cal: 95, c: 2.6, p: 0.6, abv: 4.2 },
  { name: 'Coors Light', short: 'Coors Lt', cal: 102, c: 5.0, p: 0.9, abv: 4.2 },
  { name: 'Miller Lite', short: 'Miller Lt', cal: 96, c: 3.2, p: 1.0, abv: 4.2 },
  { name: 'Busch Light', short: 'Busch Lt', cal: 95, c: 3.2, p: 0.7, abv: 4.1 },
  { name: 'Modelo', short: 'Modelo', cal: 144, c: 13.8, p: 1.1, abv: 4.4 },
  { name: 'Corona', short: 'Corona', cal: 148, c: 13.9, p: 1.2, abv: 4.6 },
];
const ALC = b => 355 * b.abv / 100 * 0.789; // grams of alcohol in 12 oz

const THEMES = [
  ['aurora', '#8b7bff', '#5ee7df', 'Aurora'],
  ['ember', '#ff6a3d', '#ffc15e', 'Ember'],
  ['ocean', '#2f8cff', '#33e1c6', 'Ocean'],
  ['forest', '#2ecc71', '#b8f15a', 'Forest'],
  ['rose', '#ff4d8d', '#ffa6c9', 'Rose'],
  ['mono', '#9aa3b5', '#e5e8ef', 'Mono'],
];

// ---------------------------------------------------------------- Utils
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const r0 = n => Math.round(n);
const r1 = n => Math.round(n * 10) / 10;
const fmt = n => r0(n).toLocaleString();
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const dkey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return dkey(d); };
const todayKey = () => dkey(new Date());
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const niceDate = k => { const d = parseKey(k); return `${DOW[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`; };
const haptic = (ms = 8) => { try { if (S && S.settings && S.settings.haptics === false) return; navigator.vibrate && navigator.vibrate(ms); } catch (_) {} };

// ---------------------------------------------------------------- State
const KEY = 'fuel.macros.v1';
const defaultState = () => {
  const foods = SEED_FOODS.map(([name, cal, p, c, f, cat, fav]) => ({ id: uid(), name, cal, p, c, f, cat, fav: !!fav, uses: 0 }));
  const byName = n => foods.find(x => x.name === n);
  // Seed yesterday's real log from the sheet's Food Log (Dec 16, net of undos)
  const log = {};
  const seedDay = '2026-12-16';
  const seed = [
    ['Chicken Wrap with Chipotle Chicken', 'lunch', '12:28'],
    ['Phormula 1 Clear', 'lunch', '14:36'],
    ['Apple Pie Yogurt', 'snacks', '14:36'],
    ['Apple Pie Yogurt', 'snacks', '21:19'],
  ];
  if (todayKey() >= seedDay) {
    log[seedDay] = seed.map(([n, meal, time]) => { const f = byName(n); f.uses++; return entryFrom(f, 1, meal, time); });
  }
  return {
    v: 1,
    targets: { cal: 1500, p: 135, c: 182, f: 41, water: 8 },
    foods, log, water: {}, weights: {},
    settings: { theme: 'aurora', mode: 'auto', name: 'Fernando', haptics: true },
    profile: { sex: 'male', age: 28, heightIn: 70, weightLb: 175, activity: 1.55, goal: 'cut', rate: 1, proteinPerLb: 0.9, fatPct: 25 },
  };
};
function entryFrom(f, qty, meal, time) {
  return { id: uid(), foodId: f.id, name: f.name, qty, cal: f.cal * qty, p: f.p * qty, c: f.c * qty, f: f.f * qty, meal, time: time || nowTime() };
}
const nowTime = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const mealName = id => id === 'drinks' ? 'Drinks' : (MEALS.find(m => m.id === id) || MEALS[3]).name;
const mealForNow = () => { const h = new Date().getHours(); return (MEALS.find(m => h < m.until) || MEALS[3]).id; };

let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (_) { S = null; }
if (!S || !S.v) S = defaultState();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Storage is full'); } queueSync(); };

// ---------------------------------------------------------------- Google Sheet sync
// Sends a snapshot to the user's Apps Script web app, which rewrites the "Fuel Log" tab.
// The Daily Macros widget reads that tab.
let syncTimer;
function queueSync(delay = 1500) {
  if (!S || !S.settings || !S.settings.syncUrl) return;
  clearTimeout(syncTimer); syncTimer = setTimeout(syncNow, delay);
}
async function syncNow() {
  const url = S.settings.syncUrl; if (!url) return false;
  const today = todayKey();
  const days = Object.keys(S.log).filter(k => S.log[k].length || k === today).sort().reverse().slice(0, 45)
    .map(k => { const t = totals(k); return { date: k, cal: t.cal, p: t.p, c: t.c, f: t.f, drinks: t.drinks, alc: t.alc }; });
  if (!days.length || days[0].date !== today) days.unshift({ date: today, cal: 0, p: 0, c: 0, f: 0, drinks: 0, alc: 0 });
  const items = dayEntries(today).slice().sort((a, b) => a.time.localeCompare(b.time)).map(e => ({ time: e.time, meal: e.meal, name: e.name, cal: e.cal, p: e.p, c: e.c, f: e.f }));
  const body = JSON.stringify({ today, targets: S.targets, days, items });
  try {
    await fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body });
    S.settings.lastSync = Date.now(); localStorage.setItem(KEY, JSON.stringify(S));
    return true;
  } catch (_) { return false; }
}
save();

const ui = { tab: 'today', day: todayKey(), foodCat: 'All', foodQuery: '', histRange: 7 };

// ---------------------------------------------------------------- Theme
const mq = matchMedia('(prefers-color-scheme: light)');
function applyTheme() {
  const mode = S.settings.mode === 'auto' ? (mq.matches ? 'light' : 'dark') : S.settings.mode;
  document.documentElement.dataset.mode = mode;
  document.documentElement.dataset.theme = S.settings.theme;
  $$('meta[name="theme-color"]').forEach(m => m.setAttribute('content', mode === 'light' ? '#f5f3ef' : '#0b0d12'));
}
mq.addEventListener && mq.addEventListener('change', applyTheme);
applyTheme();

// ---------------------------------------------------------------- Calc helpers
const dayEntries = k => S.log[k] || [];
const totals = k => dayEntries(k).reduce((a, e) => (a.cal += e.cal, a.p += e.p, a.c += e.c, a.f += e.f, a.alc += e.alc || 0, a.drinks += e.meal === 'drinks' ? e.qty : 0, a), { cal: 0, p: 0, c: 0, f: 0, alc: 0, drinks: 0 });
// A night out runs 6 AM to 6 AM, so a beer at 1 AM counts toward the night before.
const drinkDay = () => (ui.day === todayKey() && new Date().getHours() < 6) ? addDays(todayKey(), -1) : ui.day;
const pct = (v, t) => t > 0 ? v / t : 0;
const loggedDays = () => Object.keys(S.log).filter(k => S.log[k].length).sort();
function dayScore(k) { // 0..1 closeness to targets; >1 means over
  const t = totals(k), T = S.targets;
  if (!t.cal) return null;
  return t.cal / T.cal;
}
function streak() {
  let n = 0, k = todayKey();
  if (!dayEntries(k).length) k = addDays(k, -1);
  while (dayEntries(k).length) { n++; k = addDays(k, -1); }
  return n;
}

// ---------------------------------------------------------------- SVG rings
function ring(size, stroke, value, color, { track = true, glow = false, id = '' } = {}) {
  const r = (size - stroke) / 2, C = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(value, 1));
  const over = value > 1;
  const grad = id ? `url(#${id})` : color;
  return `<svg viewBox="0 0 ${size} ${size}">
    ${id ? `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${color[0]}"/><stop offset="1" stop-color="${color[1]}"/></linearGradient></defs>` : ''}
    ${track ? `<circle class="ring-track" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}"/>` : ''}
    <circle class="ring-bar" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}"
      stroke="${over ? 'var(--bad)' : grad}" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-off="${C * (1 - v)}"
      ${glow ? `style="filter: drop-shadow(0 0 8px ${over ? 'var(--bad)' : (Array.isArray(color) ? color[0] : color)})"` : ''}/>
    ${over ? `<circle class="ring-bar" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" stroke="var(--bad)" opacity=".55" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-off="${C * (1 - Math.min(value - 1, 1))}"/>` : ''}
  </svg>`;
}
function animateRings(root = document) {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    $$('.ring-bar', root).forEach(c => c.style.strokeDashoffset = c.dataset.off);
    $$('.bar > i[data-w]', root).forEach(b => b.style.width = b.dataset.w);
  }));
}
function countUp(el, to, dur = 900) {
  const from = 0, t0 = performance.now();
  const step = t => {
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(from + (to - from) * e);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ---------------------------------------------------------------- Router
const view = $('#view');
const TITLES = { today: 'Today', foods: 'Food Bank', history: 'History', plan: 'Macro Calculator', settings: 'Settings' };
function go(tab) {
  ui.tab = tab;
  $$('#tabbar button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  render();
  window.scrollTo({ top: 0 });
}
$('#tabbar').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { haptic(); go(b.dataset.tab); } });

function greeting() {
  const h = new Date().getHours();
  const g = h < 5 ? 'Late night' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  return `${g}${S.settings.name ? ', ' + esc(S.settings.name) : ''}`;
}
function render() {
  $('#greeting').innerHTML = ui.tab === 'today' ? greeting() : '&nbsp;';
  $('#page-title').textContent = ui.tab === 'today' ? (ui.day === todayKey() ? 'Today' : niceDate(ui.day)) : TITLES[ui.tab];
  $('#topbar-actions').innerHTML = '';
  $('#fab').classList.toggle('hidden', !(ui.tab === 'today' || ui.tab === 'foods'));
  view.style.animation = 'none'; void view.offsetWidth; view.style.animation = '';
  ({ today: renderToday, foods: renderFoods, history: renderHistory, plan: renderPlan, settings: renderSettings })[ui.tab]();
  animateRings(view);
}

// ---------------------------------------------------------------- TODAY
function renderToday() {
  const k = ui.day, T = S.targets, t = totals(k);
  const left = T.cal - t.cal;
  const st = streak();
  $('#topbar-actions').innerHTML = `
    <button class="icon-btn" id="streak-btn" aria-label="Streak" style="width:auto;padding:0 12px;border-radius:20px;font-weight:800;font-size:14px;gap:4px;display:flex">🔥 ${st}</button>`;

  // week strip
  const sel = parseKey(k);
  const start = addDays(k, -sel.getDay());
  let strip = '';
  for (let i = 0; i < 7; i++) {
    const dk = addDays(start, i), d = parseKey(dk), sc = dayScore(dk);
    const col = sc == null ? 'var(--track)' : sc > 1.05 ? 'var(--bad)' : sc >= .85 ? 'var(--good)' : 'var(--warn)';
    strip += `<button data-day="${dk}" class="${dk === k ? 'sel' : ''}">${DOW[d.getDay()][0]}<span class="d">${d.getDate()}</span>
      <span class="dot">${ring(22, 4, sc || 0, col)}</span></button>`;
  }

  const mealsHtml = MEALS.map(m => {
    const es = dayEntries(k).filter(e => e.meal === m.id).sort((a, b) => a.time.localeCompare(b.time));
    const kc = es.reduce((a, e) => a + e.cal, 0);
    return `<div class="card meal">
      <div class="meal-head"><h3><span>${m.emoji}</span>${m.name}${kc ? `<span class="kcal">· ${fmt(kc)} kcal</span>` : ''}</h3>
        <button class="meal-add" data-addmeal="${m.id}">+ Add</button></div>
      ${es.length ? es.map(entryRow).join('') : `<div class="empty-meal">Nothing logged yet</div>`}
    </div>`;
  }).join('');

  const w = S.water[k] || 0;
  view.innerHTML = `
    <div class="datebar">
      <button class="icon-btn" data-shift="-1" aria-label="Previous day"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>
      <div class="date-label">${niceDate(k)}<small>${k === todayKey() ? 'Today' : `<a href="#" id="jump-today" style="color:var(--accent)">Jump to today</a>`}</small></div>
      <button class="icon-btn" data-shift="1" aria-label="Next day"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
    </div>
    <div class="week-strip">${strip}</div>

    <div class="card hero">
      <div class="ring-wrap">
        ${ring(230, 20, pct(t.cal, T.cal), ['var(--accent)', 'var(--accent-2)'], { glow: true, id: 'gcal' })}
        <div class="ring-center">
          <div class="big num" id="cal-left">${fmt(Math.abs(left))}</div>
          <div class="lbl">${left >= 0 ? 'kcal remaining' : 'kcal over'}</div>
          <div class="sub">${r0(pct(t.cal, T.cal) * 100)}% of ${fmt(T.cal)}</div>
        </div>
      </div>
      <div class="hero-stats">
        <div><b class="num">${fmt(T.cal)}</b>Target</div>
        <div><b class="num">${fmt(t.cal)}</b>Eaten</div>
        <div><b class="num ${left >= 0 ? 'pos' : 'neg'}">${left >= 0 ? '−' : '+'}${fmt(Math.abs(left))}</b>${left >= 0 ? 'Deficit' : 'Surplus'}</div>
      </div>
    </div>

    <div class="macro-rings">
      ${macroCard('Protein', t.p, T.p, 'var(--pro)')}
      ${macroCard('Carbs', t.c, T.c, 'var(--carb)')}
      ${macroCard('Fat', t.f, T.f, 'var(--fat)')}
    </div>

    <div class="total-strip num"><span class="tot-text">Day total <b>${fmt(t.cal)} kcal</b> · <span class="c-p">${r0(t.p)}p</span> · <span class="c-c">${r0(t.c)}c</span> · <span class="c-f">${r0(t.f)}f</span>${t.drinks ? ` · 🍺 ${t.drinks}` : ''}</span>
      ${dayEntries(k).length ? `<button class="clear-btn" id="clear-day">Clear</button>` : ''}</div>

    <div class="card quick">
      <div class="card-title">⚡ One-tap add <small>favorites & most used</small></div>
      <div class="quick-row">${quickFoods().map(f => `<button class="qchip" data-qf="${f.id}"><span class="qn">${esc(f.name)}</span><span class="qk num">${fmt(f.cal)} kcal · ${r0(f.p)}p</span></button>`).join('')}</div>
      <div class="btn-row" style="margin-top:12px"><button class="btn ghost" id="build">🧩 Build a meal</button><button class="btn ghost" id="qcustom">✏️ Type macros</button></div>
    </div>

    <div class="card" style="margin-top:0">${insight(t, T, k)}</div>

    ${mealsHtml}

    ${drinksCard()}

    <div class="card">
      <div class="card-title">💧 Water <small>${w} / ${T.water} glasses</small></div>
      <div class="water">
        <div class="glasses">${Array.from({ length: Math.max(T.water, w) }, (_, i) => `<button class="glass ${i < w ? 'full' : ''}" data-glass="${i}" aria-label="Glass ${i + 1}"></button>`).join('')}</div>
      </div>
    </div>
    <p class="muted center">Tip: tap a logged item to edit it, or swipe it left to delete.</p>
  `;
  const big = $('#cal-left'); countUp(big, Math.abs(left));

  view.onclick = e => {
    const t = e.target;
    const sh = t.closest('[data-shift]'); if (sh) { ui.day = addDays(ui.day, +sh.dataset.shift); haptic(); return render(); }
    const qf = t.closest('[data-qf]'); if (qf) { const f = S.foods.find(x => x.id === qf.dataset.qf); qf.animate([{ transform: 'scale(1)' }, { transform: 'scale(.92)' }, { transform: 'scale(1)' }], { duration: 250 }); return logFood(f, 1, mealForNow()); }
    if (t.closest('#build')) return openBuilder(mealForNow());
    if (t.closest('#clear-day')) return clearDay(k);
    if (t.closest('#qcustom')) return openCustom(mealForNow());
    const bz = t.closest('[data-beer]'); if (bz) { bz.animate([{ transform: 'scale(1)' }, { transform: 'scale(.92)' }, { transform: 'scale(1)' }], { duration: 250 }); return logBeer(+bz.dataset.beer); }
    if (t.closest('#beer-undo')) return undoBeer();
    if (t.closest('#beer-other')) return openAdd('drinks');
    const dy = t.closest('[data-day]'); if (dy) { ui.day = dy.dataset.day; haptic(); return render(); }
    if (t.closest('#jump-today')) { e.preventDefault(); ui.day = todayKey(); return render(); }
    const am = t.closest('[data-addmeal]'); if (am) return openAdd(am.dataset.addmeal);
    const g = t.closest('[data-glass]'); if (g) { const i = +g.dataset.glass; S.water[k] = (S.water[k] || 0) === i + 1 ? i : i + 1; save(); haptic(); if (S.water[k] === T.water) celebrate('💧 Hydration goal hit!'); return render(); }
    const en = t.closest('.entry'); if (en && !en.dataset.swiped) return openEntry(en.dataset.id);
  };
  $('#streak-btn').onclick = () => toast(st ? `${st}-day logging streak. Keep it going!` : 'Log something today to start a streak');
  bindSwipe();
}
function macroCard(name, v, t, color) {
  const over = v > t * 1.0001;
  const rem = t - v;
  return `<div class="macro ${over ? 'over' : ''}">
    <div class="mini">${ring(78, 9, pct(v, t), color)}<div class="val num">${r0(v)}<small>/ ${r0(t)}g</small></div></div>
    <div class="name" style="color:${color}">${name}</div>
    <div class="rem num">${over ? `${r0(-rem)}g over` : `${r0(rem)}g left`}</div>
  </div>`;
}
function entryRow(e) {
  return `<div class="entry" data-id="${e.id}">
    <div class="info"><div class="nm">${esc(e.name)}${e.qty !== 1 ? ` <span style="color:var(--text-3);font-weight:700">×${r1(e.qty)}</span>` : ''}</div>
      <div class="mx"><i class="c-p">${r0(e.p)}p</i><i class="c-c">${r0(e.c)}c</i><i class="c-f">${r0(e.f)}f</i></div></div>
    <div class="cal num">${fmt(e.cal)}<small>${e.time}</small></div>
  </div>`;
}
function insight(t, T, k) {
  const isToday = k === todayKey();
  const h = new Date().getHours();
  const pLeft = T.p - t.p, cLeft = T.c - t.c, fLeft = T.f - t.f, kLeft = T.cal - t.cal;
  let emoji = '✨', msg;
  if (!t.cal) {
    emoji = isToday ? '🌅' : '📭';
    msg = isToday ? `Fresh start. You have <b>${fmt(T.cal)} kcal</b> and <b>${T.p}g protein</b> to work with today.` : 'Nothing was logged on this day.';
  } else if (kLeft < -50) {
    emoji = '🧯'; msg = `You're <b>${fmt(-kLeft)} kcal over</b> target. No stress, one day doesn't make a trend. Lean on protein and veggies for the rest of ${isToday ? 'today' : 'the day'}.`;
  } else if (pLeft <= 0 && kLeft >= 0) {
    emoji = '🏆'; msg = `Protein goal smashed (<b>${r0(t.p)}g</b>) with <b>${fmt(kLeft)} kcal</b> still in the bank. That's a textbook day.`;
  } else if (pLeft > 0 && kLeft > 0) {
    const ratio = pLeft * 4 / kLeft;
    const pick = bestFoodFor(pLeft, kLeft);
    if (ratio > .6) { emoji = '🥩'; msg = `You need <b>${r0(pLeft)}g protein</b> in only <b>${fmt(kLeft)} kcal</b>. Go lean${pick ? `: <b>${esc(pick.name)}</b> (${pick.p}g P, ${pick.cal} kcal) fits well` : ''}.`; }
    else { emoji = '🎯'; msg = `<b>${fmt(kLeft)} kcal</b> and <b>${r0(pLeft)}g protein</b> left${isToday && h >= 17 ? ' for tonight' : ''}.${pick ? ` Try <b>${esc(pick.name)}</b>.` : ''}`; }
  } else {
    emoji = '👌'; msg = `Calories are dialed in. Carbs ${cLeft >= 0 ? r0(cLeft) + 'g left' : r0(-cLeft) + 'g over'}, fat ${fLeft >= 0 ? r0(fLeft) + 'g left' : r0(-fLeft) + 'g over'}.`;
  }
  return `<div class="insight"><div class="emoji">${emoji}</div><p>${msg}</p></div>`;
}
function bestFoodFor(pLeft, kLeft) {
  const cands = S.foods.filter(f => f.cal > 0 && f.cal <= kLeft && f.p > 5);
  if (!cands.length) return null;
  cands.sort((a, b) => {
    const sa = Math.min(a.p, pLeft) / a.cal + (a.fav ? .02 : 0) + a.uses * .001;
    const sb = Math.min(b.p, pLeft) / b.cal + (b.fav ? .02 : 0) + b.uses * .001;
    return sb - sa;
  });
  return cands[0];
}

function quickFoods() {
  return S.foods.filter(f => f.cat !== 'Drinks').slice().sort((a, b) => ((b.uses || 0) + (b.fav ? 3 : 0)) - ((a.uses || 0) + (a.fav ? 3 : 0)) || a.name.localeCompare(b.name)).slice(0, 8);
}
function drinksCard() {
  const k = drinkDay(), es = dayEntries(k).filter(e => e.meal === 'drinks');
  const n = es.reduce((a, e) => a + e.qty, 0), cal = es.reduce((a, e) => a + e.cal, 0), carbs = es.reduce((a, e) => a + e.c, 0), alc = es.reduce((a, e) => a + (e.alc || 0), 0);
  const count = i => es.filter(e => e.beer === i).reduce((a, e) => a + e.qty, 0);
  // last 7 nights
  const nights = Array.from({ length: 7 }, (_, i) => addDays(k, i - 6));
  const cnt = nights.map(d => dayEntries(d).filter(e => e.meal === 'drinks').reduce((a, e) => a + e.qty, 0)), top = Math.max(4, ...cnt);
  return `<div class="card drinks">
    <div class="card-title">🍺 Drinks ${k === todayKey() ? 'tonight' : k === addDays(todayKey(), -1) && ui.day === todayKey() ? 'tonight' : 'this day'} <small>counts toward your totals</small></div>
    <div class="drink-top">
      <div class="drink-count"><b class="num">${n}</b><span>drink${n === 1 ? '' : 's'}</span></div>
      <div class="drink-stats num"><div><b>${fmt(cal)}</b>kcal</div><div><b>${r0(carbs)}g</b>carbs</div><div><b>${r0(alc)}g</b>alcohol</div></div>
      ${n ? `<button class="icon-btn" id="beer-undo" aria-label="Undo last drink"><svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg></button>` : ''}
    </div>
    <div class="taps">${BEERS.map((b, i) => `<button class="tap" data-beer="${i}"><i></i><span class="tn">${b.name}</span><span class="tc num ${count(i) ? 'on' : ''}">${count(i) ? '×' + count(i) : b.cal}</span></button>`).join('')}</div>
    <button class="meal-add" id="beer-other" style="margin-top:8px">+ Other drink from my foods</button>
    <div class="nights">${nights.map((d, i) => `<div><span class="num">${cnt[i] || ''}</span><i style="height:${Math.max(6, 46 * cnt[i] / top)}px;${cnt[i] ? '' : 'opacity:.35'}"></i><small>${DOW[parseKey(d).getDay()][0]}</small></div>`).join('')}</div>
    ${alc ? `<p class="muted" style="margin:10px 0 0">Alcohol adds about ${fmt(alc * 7)} of those calories, which is why they don't come from protein, carbs or fat.</p>` : ''}
  </div>`;
}
function logBeer(i) {
  const b = BEERS[i], k = drinkDay();
  (S.log[k] = S.log[k] || []).push({ id: uid(), name: b.name, qty: 1, cal: b.cal, p: b.p, c: b.c, f: 0, alc: ALC(b), beer: i, meal: 'drinks', time: nowTime() });
  save(); haptic(12); render();
  toast(`🍺 ${b.name} · ${b.cal} kcal`, 'Undo', undoBeer);
}
function undoBeer() {
  const k = drinkDay(), arr = dayEntries(k);
  for (let j = arr.length - 1; j >= 0; j--) if (arr[j].meal === 'drinks') { const [r] = arr.splice(j, 1); save(); render(); toast(`Removed ${r.name}`); return; }
}

// Build a meal from several foods
function openBuilder(meal) {
  const items = []; let q = '';
  const tot = () => items.reduce((a, it) => (a.cal += it.f.cal * it.q, a.p += it.f.p * it.q, a.c += it.f.c * it.q, a.f += it.f.f * it.q, a), { cal: 0, p: 0, c: 0, f: 0 });
  const draw = () => {
    const t = tot();
    $('#b-items').innerHTML = items.length ? items.map((it, i) => `<div class="food-row"><div class="info"><div class="nm">${esc(it.f.name)}</div><div class="mx num">${fmt(it.f.cal * it.q)} kcal · ${r1(it.f.p * it.q)}p · ${r1(it.f.c * it.q)}c · ${r1(it.f.f * it.q)}f</div></div>
      <div class="mini-step"><button data-bq="${i}" data-d="-0.5">−</button><span class="num">${r1(it.q)}</span><button data-bq="${i}" data-d="0.5">+</button></div></div>`).join('') : `<div class="empty-meal">Tap foods below to add them to this meal.</div>`;
    $('#b-total').innerHTML = `<div><b class="num c-k">${fmt(t.cal)}</b>kcal</div><div><b class="num c-p">${r0(t.p)}</b>protein</div><div><b class="num c-c">${r0(t.c)}</b>carbs</div><div><b class="num c-f">${r0(t.f)}</b>fat</div>`;
    let fs = S.foods.slice();
    if (q) fs = fs.filter(f => f.name.toLowerCase().includes(q.toLowerCase()));
    fs.sort(foodSort);
    $('#b-list').innerHTML = fs.slice(0, q ? 30 : 12).map(f => `<div class="food-row" data-bf="${f.id}"><div class="info"><div class="nm">${esc(f.name)}</div><div class="mx num">${fmt(f.cal)} kcal · ${r1(f.p)}p</div></div><span class="add"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span></div>`).join('');
  };
  openSheet(`
    <h2>Build a meal</h2>
    <label class="field"><span>Meal name</span><input class="input" id="b-name" placeholder="e.g. Chicken rice bowl"></label>
    <div class="card" style="padding:6px 14px;box-shadow:none" id="b-items"></div>
    <div class="preview" id="b-total"></div>
    <div class="btn-row" style="margin:0 0 16px"><button class="btn" id="b-log">Log meal</button><button class="btn ghost" id="b-save">Save to Meals</button></div>
    <div class="search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="b-q" placeholder="Add an ingredient" autocomplete="off"></div>
    <div id="b-list"></div>
  `, root => {
    draw();
    $('#b-q', root).oninput = e => { q = e.target.value.trim(); draw(); };
    root.onclick = e => {
      const bf = e.target.closest('[data-bf]'); if (bf) { const f = S.foods.find(x => x.id === bf.dataset.bf); const ex = items.find(it => it.f === f); ex ? ex.q++ : items.push({ f, q: 1 }); haptic(); return draw(); }
      const bq = e.target.closest('[data-bq]'); if (bq) { const it = items[+bq.dataset.bq]; it.q = r1(it.q + +bq.dataset.d); if (it.q <= 0) items.splice(+bq.dataset.bq, 1); haptic(); return draw(); }
      const mk = () => { if (!items.length) { toast('Add at least one food'); return null; } const t = tot(); const name = $('#b-name', root).value.trim() || items.map(it => it.f.name.replace(/\s*\(.*?\)/g, '')).slice(0, 3).join(' + '); return { id: uid(), name, cal: r0(t.cal), p: r1(t.p), c: r1(t.c), f: r1(t.f), cat: 'Meals', fav: false, uses: 0 }; };
      if (e.target.closest('#b-log')) { const f = mk(); if (!f) return; S.foods.push(f); items.forEach(it => it.f.uses = (it.f.uses || 0) + 1); logFood(f, 1, meal); closeSheet(); }
      if (e.target.closest('#b-save')) { const f = mk(); if (!f) return; S.foods.push(f); save(); toast(`Saved "${f.name}" to Meals`); closeSheet(); render(); }
    };
  });
}

// Swipe to delete
function bindSwipe() {
  $$('.entry', view).forEach(el => {
    let x0 = 0, y0 = 0, dx = 0, active = false, locked = null;
    el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; active = true; locked = null; el.style.transition = 'none'; }, { passive: true });
    el.addEventListener('touchmove', e => {
      if (!active) return;
      const mx = e.touches[0].clientX - x0, my = e.touches[0].clientY - y0;
      if (locked == null && (Math.abs(mx) > 8 || Math.abs(my) > 8)) locked = Math.abs(mx) > Math.abs(my) ? 'x' : 'y';
      if (locked !== 'x') return;
      dx = Math.min(0, mx); el.style.transform = `translateX(${dx}px)`; el.style.opacity = 1 + dx / 400;
    }, { passive: true });
    el.addEventListener('touchend', () => {
      active = false; el.style.transition = '';
      if (dx < -110) { el.dataset.swiped = '1'; el.style.transform = 'translateX(-110%)'; el.style.opacity = 0; haptic(15); setTimeout(() => deleteEntry(el.dataset.id), 200); }
      else { el.style.transform = ''; el.style.opacity = ''; if (Math.abs(dx) > 5) { el.dataset.swiped = '1'; setTimeout(() => delete el.dataset.swiped, 50); } }
    });
  });
}
// Clear every food and drink logged on a day, with Undo in case of a mis-tap.
function clearDay(k) {
  const removed = dayEntries(k); if (!removed.length) return;
  const kcal = removed.reduce((a, e) => a + e.cal, 0);
  delete S.log[k]; save(); haptic(20); render();
  toast(`Cleared ${removed.length} item${removed.length === 1 ? '' : 's'} · ${fmt(kcal)} kcal`, 'Undo', () => { S.log[k] = removed; save(); render(); });
}
function deleteEntry(id) {
  const k = ui.day, arr = dayEntries(k), i = arr.findIndex(e => e.id === id);
  if (i < 0) return;
  const [removed] = arr.splice(i, 1); save(); render();
  toast(`Removed ${removed.name}`, 'Undo', () => { (S.log[k] = S.log[k] || []).splice(i, 0, removed); save(); render(); });
}

// ---------------------------------------------------------------- Add food sheet
const sheet = $('#sheet'), backdrop = $('#sheet-backdrop'), sbody = $('#sheet-body');
function openSheet(html, onBind) {
  sbody.innerHTML = html; sheet.scrollTop = 0;
  sheet.classList.add('open'); backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
  onBind && onBind(sbody);
}
function closeSheet() { sheet.classList.remove('open'); backdrop.classList.remove('open'); document.body.style.overflow = ''; }
backdrop.onclick = closeSheet;
// drag-to-close on grip
(() => { let y0 = null; sheet.addEventListener('touchstart', e => { if (sheet.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
  sheet.addEventListener('touchmove', e => { if (y0 == null) return; const dy = e.touches[0].clientY - y0; if (dy > 0 && sheet.scrollTop <= 0) { sheet.style.transition = 'none'; sheet.style.transform = `translate(-50%, ${dy}px)`; } }, { passive: true });
  sheet.addEventListener('touchend', e => { if (y0 == null) return; const dy = e.changedTouches[0].clientY - y0; sheet.style.transition = ''; sheet.style.transform = ''; y0 = null; if (dy > 120) closeSheet(); }); })();

$('#fab').onclick = () => { haptic(); ui.tab === 'foods' ? openFoodEditor() : openAdd(mealForNow()); };

function foodSort(a, b) { return (b.fav - a.fav) || (b.uses - a.uses) || a.name.localeCompare(b.name); }
function openAdd(meal) {
  let cat = meal === 'drinks' ? 'Drinks' : 'All', q = '', curMeal = meal;
  const recent = () => {
    const seen = new Set(), out = [];
    for (const k of Object.keys(S.log).sort().reverse()) for (const e of [...S.log[k]].reverse()) {
      const f = S.foods.find(x => x.id === e.foodId); if (f && !seen.has(f.id)) { seen.add(f.id); out.push(f); } if (out.length >= 6) return out;
    }
    return out;
  };
  const list = () => {
    let fs = S.foods.slice();
    if (cat === '★') fs = fs.filter(f => f.fav);
    else if (cat === 'Recent') fs = recent();
    else if (cat !== 'All') fs = fs.filter(f => f.cat === cat);
    if (q) { const qq = q.toLowerCase(); fs = S.foods.filter(f => f.name.toLowerCase().includes(qq)); }
    if (cat !== 'Recent' || q) fs.sort(foodSort);
    if (!fs.length) return `<div class="empty-state"><div class="big">🔍</div>No match for "${esc(q)}".<br><br><button class="btn ghost" id="quick-custom">Log "${esc(q || 'custom food')}" with my own numbers</button></div>`;
    return fs.map(f => `<div class="food-row" data-food="${f.id}">
      <div class="info"><div class="nm">${f.fav ? '⭐ ' : ''}${esc(f.name)}</div><div class="mx num">${fmt(f.cal)} kcal · <span class="c-p">${r1(f.p)}p</span> · <span class="c-c">${r1(f.c)}c</span> · <span class="c-f">${r1(f.f)}f</span></div></div>
      <button class="add" data-quick="${f.id}" aria-label="Quick add"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>
    </div>`).join('');
  };
  const cats = ['All', '★', 'Recent', ...CATS.filter(c => S.foods.some(f => f.cat === c))];
  openSheet(`
    <h2>Log food</h2>
    <div class="seg" id="meal-seg" style="margin-bottom:12px">${MEALS.map(m => `<button data-meal="${m.id}" class="${m.id === curMeal ? 'on' : ''}">${m.emoji} ${m.name}</button>`).join('')}</div>
    <div class="search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="q" placeholder="Search your ${S.foods.length} foods" autocomplete="off"></div>
    <div class="chips" id="cats">${cats.map(c => `<button class="chip ${c === cat ? 'on' : ''}" data-cat="${c}">${c === '★' ? '⭐ Favorites' : c === 'All' ? 'All' : c === 'Recent' ? '🕘 Recent' : CAT_EMOJI[c] + ' ' + c}</button>`).join('')}</div>
    <div id="food-list">${list()}</div>
    <div style="margin-top:14px"><button class="btn ghost" id="custom">✏️ Quick add custom numbers</button></div>
  `, root => {
    const refresh = () => { $('#food-list', root).innerHTML = list(); };
    $('#q', root).oninput = e => { q = e.target.value.trim(); refresh(); };
    $('#cats', root).onclick = e => { const c = e.target.closest('[data-cat]'); if (!c) return; cat = c.dataset.cat; $$('.chip', root).forEach(x => x.classList.toggle('on', x === c)); refresh(); };
    $('#meal-seg', root).onclick = e => { const b = e.target.closest('[data-meal]'); if (!b) return; curMeal = b.dataset.meal; $$('#meal-seg button', root).forEach(x => x.classList.toggle('on', x === b)); };
    root.onclick = e => {
      const qa = e.target.closest('[data-quick]');
      if (qa) { const f = S.foods.find(x => x.id === qa.dataset.quick); logFood(f, 1, curMeal); qa.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 300 }); return; }
      const row = e.target.closest('[data-food]'); if (row) return openServing(S.foods.find(x => x.id === row.dataset.food), curMeal);
      if (e.target.closest('#custom') || e.target.closest('#quick-custom')) return openCustom(curMeal, q);
    };
  });
  setTimeout(() => { if (matchMedia('(hover: hover)').matches) $('#q')?.focus(); }, 350);
}
function logFood(f, qty, meal, quiet) {
  const k = meal === 'drinks' ? drinkDay() : ui.tab === 'today' ? ui.day : todayKey();
  const before = totals(k);
  (S.log[k] = S.log[k] || []).push(entryFrom(f, qty, meal));
  f.uses = (f.uses || 0) + 1;
  save(); haptic(12);
  const after = totals(k), T = S.targets;
  if (!quiet) toast(`Added ${f.name}${qty !== 1 ? ' ×' + r1(qty) : ''} · ${fmt(f.cal * qty)} kcal`, 'Undo', () => { const arr = S.log[k]; arr.pop(); f.uses--; save(); render(); });
  if (before.p < T.p && after.p >= T.p) setTimeout(() => celebrate('💪 Protein goal reached!'), 400);
  if (ui.tab === 'today') render();
}
function openServing(f, meal) {
  let qty = 1;
  const k = ui.tab === 'today' ? ui.day : todayKey();
  const t = totals(k), T = S.targets;
  const draw = () => {
    $('#qv').innerHTML = `${r1(qty)}<small>serving${qty === 1 ? '' : 's'}</small>`;
    $('#pv').innerHTML = `<div><b class="num c-k">${fmt(f.cal * qty)}</b>kcal</div><div><b class="num c-p">${r1(f.p * qty)}</b>protein</div><div><b class="num c-c">${r1(f.c * qty)}</b>carbs</div><div><b class="num c-f">${r1(f.f * qty)}</b>fat</div>`;
    const left = T.cal - t.cal - f.cal * qty;
    $('#after').innerHTML = left >= 0 ? `Leaves you <b>${fmt(left)} kcal</b> and <b>${r0(Math.max(0, T.p - t.p - f.p * qty))}g protein</b> to go` : `<span class="neg">Puts you ${fmt(-left)} kcal over target</span>`;
  };
  openSheet(`
    <h2>${esc(f.name)}</h2>
    <div class="muted" style="margin:-8px 0 8px">${CAT_EMOJI[f.cat] || ''} ${esc(f.cat)} · per serving ${fmt(f.cal)} kcal</div>
    <div class="stepper"><button id="minus">−</button><div class="q num" id="qv"></div><button id="plus">+</button></div>
    <div class="chips" style="justify-content:center">${[0.25, 0.5, 0.75, 1, 1.5, 2, 3].map(v => `<button class="chip" data-q="${v}">${v === 0.25 ? '¼' : v === 0.5 ? '½' : v === 0.75 ? '¾' : v}</button>`).join('')}</div>
    <div class="preview" id="pv"></div>
    <div class="after" id="after"></div>
    <div class="seg" id="meal-seg" style="margin-bottom:14px">${MEALS.map(m => `<button data-meal="${m.id}" class="${m.id === meal ? 'on' : ''}">${m.emoji} ${m.name}</button>`).join('')}</div>
    <button class="btn" id="go">Add to ${mealName(meal)}</button>
    <div class="btn-row"><button class="btn ghost" id="back">Back</button><button class="btn ghost" id="fav">${f.fav ? '★ Unfavorite' : '☆ Favorite'}</button></div>
  `, root => {
    draw();
    $('#minus', root).onclick = () => { qty = Math.max(0.25, r1(qty - 0.25)); haptic(); draw(); };
    $('#plus', root).onclick = () => { qty = r1(qty + 0.25); haptic(); draw(); };
    $$('[data-q]', root).forEach(b => b.onclick = () => { qty = +b.dataset.q; haptic(); draw(); });
    $('#meal-seg', root).onclick = e => { const b = e.target.closest('[data-meal]'); if (!b) return; meal = b.dataset.meal; $$('#meal-seg button', root).forEach(x => x.classList.toggle('on', x === b)); $('#go').textContent = `Add to ${mealName(meal)}`; };
    $('#go', root).onclick = () => { logFood(f, qty, meal); closeSheet(); };
    $('#back', root).onclick = () => openAdd(meal);
    $('#fav', root).onclick = e => { f.fav = !f.fav; save(); e.target.textContent = f.fav ? '★ Unfavorite' : '☆ Favorite'; haptic(); };
  });
}
function openCustom(meal, name = '') {
  openSheet(`
    <h2>Quick add</h2>
    <label class="field"><span>Name</span><input class="input" id="cn" value="${esc(name)}" placeholder="e.g. Restaurant burrito"></label>
    <div class="grid-4">
      <label class="field"><span>Kcal</span><input class="input num" id="ck" inputmode="decimal" placeholder="0"></label>
      <label class="field"><span class="c-p">Prot</span><input class="input num" id="cp" inputmode="decimal" placeholder="0"></label>
      <label class="field"><span class="c-c">Carb</span><input class="input num" id="cc" inputmode="decimal" placeholder="0"></label>
      <label class="field"><span class="c-f">Fat</span><input class="input num" id="cf" inputmode="decimal" placeholder="0"></label>
    </div>
    <p class="muted" id="auto-k" style="margin-top:-4px">Leave kcal empty and it'll be worked out from the macros (4/4/9).</p>
    <label class="list-row" style="padding:6px 4px 16px"><span>Save to my Food Bank</span><input type="checkbox" id="csave" checked style="width:22px;height:22px;accent-color:var(--accent)"></label>
    <button class="btn" id="go">Log it</button>
  `, root => {
    const num = id => parseFloat($(id, root).value) || 0;
    const upd = () => { const est = num('#cp') * 4 + num('#cc') * 4 + num('#cf') * 9; $('#auto-k', root).textContent = est ? `Macros add up to about ${fmt(est)} kcal.` : 'Leave kcal empty and it\'ll be worked out from the macros (4/4/9).'; };
    $$('input', root).forEach(i => i.oninput = upd);
    $('#go', root).onclick = () => {
      const nm = $('#cn', root).value.trim() || 'Quick add';
      let k = num('#ck'); const p = num('#cp'), c = num('#cc'), f = num('#cf');
      if (!k) k = p * 4 + c * 4 + f * 9;
      if (!k) return toast('Add at least calories or macros');
      const food = { id: uid(), name: nm, cal: k, p, c, f, cat: 'Custom', fav: false, uses: 0 };
      if ($('#csave', root).checked) S.foods.push(food);
      logFood(food, 1, meal); closeSheet();
    };
  });
}
function openEntry(id) {
  const k = ui.day, e = dayEntries(k).find(x => x.id === id); if (!e) return;
  const base = { cal: e.cal / e.qty, p: e.p / e.qty, c: e.c / e.qty, f: e.f / e.qty };
  let qty = e.qty, meal = e.meal;
  const draw = () => {
    $('#qv').innerHTML = `${r1(qty)}<small>serving${qty === 1 ? '' : 's'}</small>`;
    $('#pv').innerHTML = `<div><b class="num c-k">${fmt(base.cal * qty)}</b>kcal</div><div><b class="num c-p">${r1(base.p * qty)}</b>protein</div><div><b class="num c-c">${r1(base.c * qty)}</b>carbs</div><div><b class="num c-f">${r1(base.f * qty)}</b>fat</div>`;
  };
  openSheet(`
    <h2>${esc(e.name)}</h2>
    <div class="muted" style="margin:-8px 0 8px">Logged at ${e.time} · ${niceDate(k)}</div>
    <div class="stepper"><button id="minus">−</button><div class="q num" id="qv"></div><button id="plus">+</button></div>
    <div class="preview" id="pv"></div>
    <div class="seg" id="meal-seg" style="margin-bottom:12px">${MEALS.map(m => `<button data-meal="${m.id}" class="${m.id === meal ? 'on' : ''}">${m.emoji} ${m.name}</button>`).join('')}</div>
    <label class="field"><span>Time</span><input class="input" type="time" id="tm" value="${e.time}"></label>
    <button class="btn" id="save">Save changes</button>
    <div class="btn-row"><button class="btn ghost" id="dup">Log again</button><button class="btn danger" id="del">Delete</button></div>
  `, root => {
    draw();
    $('#minus', root).onclick = () => { qty = Math.max(0.25, r1(qty - 0.25)); draw(); };
    $('#plus', root).onclick = () => { qty = r1(qty + 0.25); draw(); };
    $('#meal-seg', root).onclick = ev => { const b = ev.target.closest('[data-meal]'); if (!b) return; meal = b.dataset.meal; $$('#meal-seg button', root).forEach(x => x.classList.toggle('on', x === b)); };
    $('#save', root).onclick = () => { Object.assign(e, { qty, meal, time: $('#tm', root).value || e.time, cal: base.cal * qty, p: base.p * qty, c: base.c * qty, f: base.f * qty }); save(); closeSheet(); render(); toast('Updated'); };
    $('#dup', root).onclick = () => { S.log[k].push({ ...e, id: uid(), time: nowTime() }); save(); closeSheet(); render(); toast(`Logged ${e.name} again`); };
    $('#del', root).onclick = () => { closeSheet(); deleteEntry(e.id); };
  });
}

// ---------------------------------------------------------------- FOODS
function renderFoods() {
  const cats = ['All', '★', ...CATS.filter(c => S.foods.some(f => f.cat === c))];
  view.innerHTML = `
    <div class="search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="fq" placeholder="Search foods" value="${esc(ui.foodQuery)}" autocomplete="off"></div>
    <div class="chips" id="fcats">${cats.map(c => `<button class="chip ${c === ui.foodCat ? 'on' : ''}" data-cat="${c}">${c === '★' ? '⭐ Favorites' : c === 'All' ? `All · ${S.foods.length}` : CAT_EMOJI[c] + ' ' + c}</button>`).join('')}</div>
    <div id="flist"></div>
    <p class="muted center">Tap a food to edit it. Tap ☆ to pin it to the top of your list.</p>`;
  const draw = () => {
    let fs = S.foods.slice();
    if (ui.foodCat === '★') fs = fs.filter(f => f.fav); else if (ui.foodCat !== 'All') fs = fs.filter(f => f.cat === ui.foodCat);
    if (ui.foodQuery) fs = fs.filter(f => f.name.toLowerCase().includes(ui.foodQuery.toLowerCase()));
    fs.sort(foodSort);
    const groups = {};
    fs.forEach(f => (groups[f.cat] = groups[f.cat] || []).push(f));
    const order = CATS.filter(c => groups[c]);
    $('#flist').innerHTML = fs.length ? order.map(c => `
      <div class="section-label">${CAT_EMOJI[c]} ${c} · ${groups[c].length}</div>
      <div class="card" style="padding:6px 14px">${groups[c].map(f => `
        <div class="food-row" data-edit="${f.id}">
          <button class="star ${f.fav ? 'on' : ''}" data-star="${f.id}" aria-label="Favorite">${f.fav ? '★' : '☆'}</button>
          <div class="info"><div class="nm">${esc(f.name)}</div>
            <div class="mx num"><span class="c-p">${r1(f.p)}p</span> · <span class="c-c">${r1(f.c)}c</span> · <span class="c-f">${r1(f.f)}f</span>${f.uses ? ` · logged ${f.uses}×` : ''}</div></div>
          <div class="cal num" style="font-weight:800">${fmt(f.cal)}<div style="font-size:11px;color:var(--text-3);font-weight:600;text-align:right">kcal</div></div>
        </div>`).join('')}</div>`).join('')
      : `<div class="empty-state"><div class="big">🥡</div>No foods here yet.</div>`;
  };
  draw();
  $('#fq').oninput = e => { ui.foodQuery = e.target.value; draw(); };
  $('#fcats').onclick = e => { const c = e.target.closest('[data-cat]'); if (!c) return; ui.foodCat = c.dataset.cat; $$('#fcats .chip').forEach(x => x.classList.toggle('on', x === c)); draw(); };
  view.onclick = e => {
    const s = e.target.closest('[data-star]'); if (s) { const f = S.foods.find(x => x.id === s.dataset.star); f.fav = !f.fav; save(); haptic(); return draw(); }
    const r = e.target.closest('[data-edit]'); if (r) openFoodEditor(S.foods.find(x => x.id === r.dataset.edit));
  };
}
function openFoodEditor(f) {
  const isNew = !f;
  f = f || { name: '', cal: '', p: '', c: '', f: '', cat: ui.foodCat !== 'All' && ui.foodCat !== '★' ? ui.foodCat : 'Custom', fav: false };
  openSheet(`
    <h2>${isNew ? 'New food' : 'Edit food'}</h2>
    <label class="field"><span>Name</span><input class="input" id="en" value="${esc(f.name)}" placeholder="e.g. Turkey Sandwich"></label>
    <label class="field"><span>Category</span><select class="input" id="ecat">${CATS.map(c => `<option ${c === f.cat ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
    <div class="grid-4">
      <label class="field"><span>Kcal</span><input class="input num" id="ek" inputmode="decimal" value="${f.cal}"></label>
      <label class="field"><span class="c-p">Prot</span><input class="input num" id="ep" inputmode="decimal" value="${f.p}"></label>
      <label class="field"><span class="c-c">Carb</span><input class="input num" id="ec" inputmode="decimal" value="${f.c}"></label>
      <label class="field"><span class="c-f">Fat</span><input class="input num" id="ef" inputmode="decimal" value="${f.f}"></label>
    </div>
    <p class="muted" id="chk" style="margin-top:-4px"></p>
    <button class="btn" id="save">${isNew ? 'Add to Food Bank' : 'Save'}</button>
    ${isNew ? '' : `<div class="btn-row"><button class="btn ghost" id="logit">Log it now</button><button class="btn danger" id="del">Delete</button></div>`}
  `, root => {
    const num = id => parseFloat($(id, root).value) || 0;
    const chk = () => { const est = num('#ep') * 4 + num('#ec') * 4 + num('#ef') * 9, k = num('#ek'); $('#chk', root).textContent = est ? `Macros add up to ${fmt(est)} kcal${k ? (Math.abs(est - k) > k * .15 ? ' (a bit different from the label, which is normal for fiber and rounding)' : ' ✓') : ''}.` : ''; };
    chk(); $$('input', root).forEach(i => i.oninput = chk);
    $('#save', root).onclick = () => {
      const name = $('#en', root).value.trim(); if (!name) return toast('Give it a name');
      let cal = num('#ek'); const p = num('#ep'), c = num('#ec'), fat = num('#ef'); if (!cal) cal = p * 4 + c * 4 + fat * 9;
      const data = { name, cal, p, c, f: fat, cat: $('#ecat', root).value };
      if (isNew) S.foods.push({ id: uid(), fav: false, uses: 0, ...data }); else Object.assign(f, data);
      save(); closeSheet(); render(); toast(isNew ? `Added ${name}` : 'Saved');
    };
    if (!isNew) {
      $('#logit', root).onclick = () => openServing(f, mealForNow());
      $('#del', root).onclick = () => { const i = S.foods.indexOf(f); S.foods.splice(i, 1); save(); closeSheet(); render(); toast(`Deleted ${f.name}`, 'Undo', () => { S.foods.splice(i, 0, f); save(); render(); }); };
    }
  });
}

// ---------------------------------------------------------------- HISTORY
function renderHistory() {
  const T = S.targets, n = ui.histRange, end = todayKey();
  const days = Array.from({ length: n }, (_, i) => addDays(end, i - n + 1));
  const data = days.map(k => ({ k, ...totals(k) }));
  const logged = data.filter(d => d.cal > 0);
  const avg = key => logged.length ? logged.reduce((a, d) => a + d[key], 0) / logged.length : 0;
  const onTarget = logged.filter(d => d.cal <= T.cal * 1.05 && d.cal >= T.cal * .8).length;
  const pHit = logged.filter(d => d.p >= T.p * .95).length;
  const netDeficit = logged.reduce((a, d) => a + (T.cal - d.cal), 0);

  // bar chart
  const W = 340, H = 190, padL = 30, padB = 22, padT = 10;
  const max = Math.max(T.cal * 1.3, ...data.map(d => d.cal));
  const bw = (W - padL) / n;
  const y = v => padT + (H - padT - padB) * (1 - v / max);
  let bars = '';
  data.forEach((d, i) => {
    const x = padL + i * bw + bw * .18, w = bw * .64;
    const h = (H - padT - padB) - (y(d.cal) - padT);
    const col = !d.cal ? 'var(--track)' : d.cal > T.cal * 1.05 ? 'var(--bad)' : 'url(#hb)';
    // stacked macro segments by calories
    bars += `<rect x="${x}" y="${d.cal ? y(d.cal) : H - padB - 3}" width="${w}" height="${d.cal ? Math.max(h, 2) : 3}" rx="${Math.min(6, w / 2)}" fill="${col}"><animate attributeName="height" from="0" to="${d.cal ? Math.max(h, 2) : 3}" dur=".7s" fill="freeze"/><animate attributeName="y" from="${H - padB}" to="${d.cal ? y(d.cal) : H - padB - 3}" dur=".7s" fill="freeze"/></rect>`;
    if (n <= 14 || i % 5 === 0) bars += `<text x="${x + w / 2}" y="${H - 6}" text-anchor="middle">${n <= 7 ? DOW[parseKey(d.k).getDay()][0] : parseKey(d.k).getDate()}</text>`;
  });
  const ty = y(T.cal);
  const chart = `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <defs><linearGradient id="hb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent-2)"/><stop offset="1" stop-color="var(--accent)"/></linearGradient></defs>
    <text x="0" y="${y(max) + 8}">${fmt(max / 1000 * 10) / 10}k</text><text x="0" y="${H - padB}">0</text>
    ${bars}
    <line x1="${padL}" x2="${W}" y1="${ty}" y2="${ty}" stroke="var(--text-2)" stroke-dasharray="4 4" stroke-width="1"/>
    <text x="${W}" y="${ty - 4}" text-anchor="end" style="fill:var(--text-2)">target ${fmt(T.cal)}</text>
  </svg>`;

  // macro averages
  const mbar = (lbl, v, t, col) => `<div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:6px"><span style="color:${col}">${lbl}</span><span class="num">${r0(v)} / ${t}g</span></div><div class="bar"><i data-w="${Math.min(100, pct(v, t) * 100)}%" style="width:0;background:${col}"></i></div></div>`;

  // heatmap: last 35 days aligned to weeks
  const hmEnd = todayKey(), hmStart = addDays(hmEnd, -34 - parseKey(addDays(hmEnd, -34)).getDay());
  let heat = DOW.map(d => `<div style="background:none;font-size:10px">${d[0]}</div>`).join('');
  for (let k = hmStart; k <= hmEnd; k = addDays(k, 1)) {
    const sc = dayScore(k); const cls = sc == null ? '' : sc > 1.05 ? 'ho' : sc >= .9 ? 'h3' : sc >= .7 ? 'h2' : 'h1';
    heat += `<div class="${cls} ${k === hmEnd ? 'today' : ''}" title="${niceDate(k)}">${parseKey(k).getDate()}</div>`;
  }

  // weekly totals (week starting Sunday, like the sheet)
  const weeks = {};
  loggedDays().forEach(k => { const d = parseKey(k); const wk = addDays(k, -d.getDay()); const t = totals(k); const w = weeks[wk] = weeks[wk] || { cal: 0, p: 0, c: 0, f: 0, n: 0 }; w.cal += t.cal; w.p += t.p; w.c += t.c; w.f += t.f; w.n++; });
  const wkRows = Object.keys(weeks).sort().reverse().slice(0, 8).map(wk => {
    const w = weeks[wk], tgt = T.cal * w.n, diff = tgt - w.cal;
    return `<tr><td>${MON[parseKey(wk).getMonth()]} ${parseKey(wk).getDate()}<span class="delta" style="color:var(--text-3)">${w.n} day${w.n > 1 ? 's' : ''}</span></td><td class="num">${fmt(w.cal)}<span class="delta ${diff >= 0 ? 'pos' : 'neg'}">${diff >= 0 ? '−' : '+'}${fmt(Math.abs(diff))}</span></td><td class="num c-p">${r0(w.p)}</td><td class="num c-c">${r0(w.c)}</td><td class="num c-f">${r0(w.f)}</td></tr>`;
  }).join('');

  // weight
  const wKeys = Object.keys(S.weights).sort();
  const lastW = wKeys.length ? S.weights[wKeys[wKeys.length - 1]] : null;
  const firstW = wKeys.length ? S.weights[wKeys[0]] : null;

  view.innerHTML = `
    <div class="seg" id="range" style="margin-bottom:14px">${[7, 14, 30].map(r => `<button data-r="${r}" class="${r === n ? 'on' : ''}">${r} days</button>`).join('')}</div>
    <div class="card"><div class="card-title">Calories <small>avg ${fmt(avg('cal'))} / day</small></div>${chart}</div>
    <div class="stat-grid">
      <div class="stat"><div class="k">Days on target</div><div class="v num">${onTarget}<small> / ${logged.length}</small></div></div>
      <div class="stat"><div class="k">Protein goal hit</div><div class="v num">${pHit}<small> / ${logged.length}</small></div></div>
      <div class="stat"><div class="k">Net ${netDeficit >= 0 ? 'deficit' : 'surplus'}</div><div class="v num ${netDeficit >= 0 ? 'pos' : 'neg'}">${fmt(Math.abs(netDeficit))}<small> kcal</small></div></div>
      <div class="stat"><div class="k">🍺 Drinks</div><div class="v num">${fmt(data.reduce((a, d) => a + d.drinks, 0))}<small> · ${fmt(data.reduce((a, d) => a + d.alc, 0) * 7)} kcal from alcohol</small></div></div>
      <div class="stat"><div class="k">Avg protein</div><div class="v num">${r0(avg('p'))}<small> g / day</small></div></div>
      <div class="stat"><div class="k">≈ Fat ${netDeficit >= 0 ? 'lost' : 'gained'}</div><div class="v num">${r1(Math.abs(netDeficit) / 3500)}<small> lb</small></div></div>
    </div>
    <div class="card" style="margin-top:14px"><div class="card-title">Average macros <small>${logged.length} logged day${logged.length === 1 ? '' : 's'}</small></div>
      ${mbar('Protein', avg('p'), T.p, 'var(--pro)')}${mbar('Carbs', avg('c'), T.c, 'var(--carb)')}${mbar('Fat', avg('f'), T.f, 'var(--fat)')}
    </div>
    <div class="card"><div class="card-title">Consistency <small>last 5 weeks</small></div>
      <div class="heat">${heat}</div>
      <div class="legend"><span><i style="background:var(--good)"></i>On target</span><span><i style="background:color-mix(in srgb,var(--good) 30%,transparent)"></i>Under</span><span><i style="background:color-mix(in srgb,var(--bad) 45%,transparent)"></i>Over</span></div>
    </div>
    <div class="card"><div class="card-title">Weekly totals <small>weeks start Sunday</small></div>
      ${wkRows ? `<table class="tbl"><tr><th>Week</th><th>Kcal</th><th>P</th><th>C</th><th>F</th></tr>${wkRows}</table>` : `<div class="empty-state">Log some food to see weekly totals.</div>`}
    </div>
    <div class="card"><div class="card-title">⚖️ Body weight <small>${lastW ? `${lastW} lb${firstW && wKeys.length > 1 ? ` · ${lastW - firstW >= 0 ? '+' : ''}${r1(lastW - firstW)} since ${niceDate(wKeys[0])}` : ''}` : 'optional'}</small></div>
      ${wKeys.length > 1 ? weightChart(wKeys) : ''}
      <div class="grid-2" style="margin-top:8px"><input class="input num" id="wt" inputmode="decimal" placeholder="Today's weight (lb)" value="${S.weights[todayKey()] || ''}"><button class="btn" id="wsave" style="height:48px">Save</button></div>
    </div>`;
  $('#range').onclick = e => { const b = e.target.closest('[data-r]'); if (b) { ui.histRange = +b.dataset.r; render(); } };
  $('#wsave').onclick = () => { const v = parseFloat($('#wt').value); if (!v) return toast('Enter a weight'); S.weights[todayKey()] = v; S.profile.weightLb = v; save(); render(); toast('Weight saved'); };
}
function weightChart(keys) {
  const W = 340, H = 110, vals = keys.map(k => S.weights[k]);
  const mn = Math.min(...vals) - 1, mx = Math.max(...vals) + 1;
  const pts = keys.map((k, i) => [i / (keys.length - 1) * (W - 10) + 5, 10 + (H - 20) * (1 - (S.weights[k] - mn) / (mx - mn))]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p.join(',')).join(' ');
  return `<svg class="chart" style="height:110px" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <path d="${d} L${W - 5},${H} L5,${H} Z" fill="color-mix(in srgb, var(--accent) 18%, transparent)"/>
    <path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="var(--accent)"/>`).join('')}
  </svg>`;
}

// ---------------------------------------------------------------- PLAN (calculator)
const ACTIVITY = [[1.2, 'Sedentary', 'Desk job, little exercise'], [1.375, 'Light', '1–3 workouts / week'], [1.55, 'Moderate', '3–5 workouts / week'], [1.725, 'Very active', '6–7 hard sessions / week'], [1.9, 'Athlete', 'Physical job + training']];
function calcPlan(P) {
  const kg = P.weightLb * 0.4536, cm = P.heightIn * 2.54;
  const bmr = 10 * kg + 6.25 * cm - 5 * P.age + (P.sex === 'male' ? 5 : -161);
  const tdee = bmr * P.activity;
  let cal = tdee;
  if (P.goal === 'cut') cal = tdee - P.rate * 500;
  if (P.goal === 'bulk') cal = tdee + P.rate * 250;
  cal = Math.max(P.sex === 'male' ? 1400 : 1100, cal);
  const p = P.weightLb * P.proteinPerLb;
  const f = cal * P.fatPct / 100 / 9;
  const c = Math.max(0, (cal - p * 4 - f * 9) / 4);
  return { bmr, tdee, cal: Math.round(cal / 10) * 10, p: r0(p), c: r0(c), f: r0(f) };
}
function renderPlan() {
  const P = S.profile;
  view.innerHTML = `
    <div class="card">
      <div class="card-title">About you</div>
      <div class="seg" id="sex" style="margin-bottom:12px"><button data-v="male" class="${P.sex === 'male' ? 'on' : ''}">Male</button><button data-v="female" class="${P.sex === 'female' ? 'on' : ''}">Female</button></div>
      <div class="grid-2">
        <label class="field"><span>Age</span><input class="input num" data-k="age" inputmode="numeric" value="${P.age}"></label>
        <label class="field"><span>Weight (lb)</span><input class="input num" data-k="weightLb" inputmode="decimal" value="${P.weightLb}"></label>
        <label class="field"><span>Height (ft)</span><input class="input num" id="hft" inputmode="numeric" value="${Math.floor(P.heightIn / 12)}"></label>
        <label class="field"><span>Height (in)</span><input class="input num" id="hin" inputmode="numeric" value="${P.heightIn % 12}"></label>
      </div>
      <label class="field"><span>Activity</span><select class="input" data-k="activity">${ACTIVITY.map(([v, n, d]) => `<option value="${v}" ${v === P.activity ? 'selected' : ''}>${n} · ${d}</option>`).join('')}</select></label>
    </div>
    <div class="card">
      <div class="card-title">Goal</div>
      <div class="seg" id="goal" style="margin-bottom:14px">${[['cut', '🔥 Cut'], ['maintain', '⚖️ Maintain'], ['bulk', '💪 Bulk']].map(([v, l]) => `<button data-v="${v}" class="${P.goal === v ? 'on' : ''}">${l}</button>`).join('')}</div>
      <div id="rate-wrap" style="${P.goal === 'maintain' ? 'display:none' : ''}">
        <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700"><span>Rate</span><span id="rate-l"></span></div>
        <input type="range" class="range" data-k="rate" min="0.25" max="${P.goal === 'bulk' ? 1 : 2}" step="0.25" value="${P.rate}">
      </div>
      <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-top:10px"><span>Protein</span><span id="pro-l"></span></div>
      <input type="range" class="range" data-k="proteinPerLb" min="0.6" max="1.4" step="0.05" value="${P.proteinPerLb}">
      <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-top:10px"><span>Fat share of calories</span><span id="fat-l"></span></div>
      <input type="range" class="range" data-k="fatPct" min="15" max="40" step="1" value="${P.fatPct}">
    </div>
    <div class="card" id="result"></div>
    <p class="muted center">Uses the Mifflin–St Jeor equation. 3,500 kcal ≈ 1 lb of body fat. Estimates are a starting point: adjust after 2–3 weeks based on the scale.</p>`;
  const out = () => {
    const R = calcPlan(P), T = S.targets;
    $('#rate-l').textContent = P.goal === 'cut' ? `lose ${P.rate} lb / week` : `gain ${P.rate / 2} lb / week`;
    $('#pro-l').textContent = `${P.proteinPerLb} g per lb · ${r0(P.weightLb * P.proteinPerLb)}g`;
    $('#fat-l').textContent = `${P.fatPct}%`;
    const kp = R.p * 4, kc = R.c * 4, kf = R.f * 9, tot = kp + kc + kf || 1;
    $('#result').innerHTML = `
      <div class="result-big"><div class="n num">${fmt(R.cal)}</div><div class="l">kcal per day</div></div>
      <div class="split"><i style="flex:${kp};background:var(--pro)"></i><i style="flex:${kc};background:var(--carb)"></i><i style="flex:${kf};background:var(--fat)"></i></div>
      <div class="preview" style="grid-template-columns:repeat(3,1fr)">
        <div><b class="num c-p">${R.p}g</b>protein · ${r0(kp / tot * 100)}%</div><div><b class="num c-c">${R.c}g</b>carbs · ${r0(kc / tot * 100)}%</div><div><b class="num c-f">${R.f}g</b>fat · ${r0(kf / tot * 100)}%</div>
      </div>
      <div class="stat-grid" style="margin-bottom:14px">
        <div class="stat"><div class="k">BMR (at rest)</div><div class="v num">${fmt(R.bmr)}</div></div>
        <div class="stat"><div class="k">Maintenance (TDEE)</div><div class="v num">${fmt(R.tdee)}</div></div>
      </div>
      <p class="muted" style="margin-top:0">Your current targets: <b>${fmt(T.cal)} kcal</b> · ${T.p}P · ${T.c}C · ${T.f}F</p>
      <button class="btn" id="apply">Use these as my targets</button>`;
    $('#apply').onclick = () => { const old = { ...S.targets }; Object.assign(S.targets, { cal: R.cal, p: R.p, c: R.c, f: R.f }); save(); out(); toast('Targets updated', 'Undo', () => { S.targets = old; save(); render(); }); celebrate(); };
  };
  out();
  view.oninput = e => {
    const k = e.target.dataset.k;
    if (k) P[k] = parseFloat(e.target.value) || 0;
    if (e.target.id === 'hft' || e.target.id === 'hin') P.heightIn = (parseFloat($('#hft').value) || 0) * 12 + (parseFloat($('#hin').value) || 0);
    save(); out();
  };
  view.onclick = e => {
    const s = e.target.closest('#sex [data-v]'); if (s) { P.sex = s.dataset.v; $$('#sex button').forEach(b => b.classList.toggle('on', b === s)); save(); out(); }
    const g = e.target.closest('#goal [data-v]'); if (g) { P.goal = g.dataset.v; if (P.goal === 'bulk' && P.rate > 1) P.rate = 0.5; save(); render(); }
  };
}

// ---------------------------------------------------------------- SETTINGS
function renderSettings() {
  const T = S.targets, st = S.settings;
  const kFromMacros = T.p * 4 + T.c * 4 + T.f * 9;
  view.innerHTML = `
    <div class="card">
      <div class="card-title">Daily targets</div>
      ${[['cal', 'Calories', 'var(--cal)', 'kcal'], ['p', 'Protein', 'var(--pro)', 'g'], ['c', 'Carbs', 'var(--carb)', 'g'], ['f', 'Fat', 'var(--fat)', 'g'], ['water', 'Water', 'var(--carb)', 'glasses']].map(([k, n, c, u]) => `
        <div class="target-row"><span class="sw" style="background:${c}"></span><span style="font-weight:700">${n} <small style="color:var(--text-3)">${u}</small></span><input class="input num" data-t="${k}" inputmode="decimal" value="${T[k]}" style="text-align:right"></div>`).join('')}
      <p class="muted" id="tchk">Your macros add up to ${fmt(kFromMacros)} kcal${Math.abs(kFromMacros - T.cal) > 60 ? `, ${kFromMacros > T.cal ? 'above' : 'below'} your ${fmt(T.cal)} kcal target. Totally fine, just so you know.` : ' ✓'}</p>
    </div>

    <div class="card">
      <div class="card-title">Appearance</div>
      <div class="seg" id="mode" style="margin-bottom:22px">${[['auto', '🌗 Auto'], ['light', '☀️ Light'], ['dark', '🌙 Dark']].map(([v, l]) => `<button data-v="${v}" class="${st.mode === v ? 'on' : ''}">${l}</button>`).join('')}</div>
      <div class="swatches" id="themes" style="margin-bottom:22px">${THEMES.map(([id, a, b, n]) => `<button class="swatch ${st.theme === id ? 'on' : ''}" data-v="${id}" style="background:linear-gradient(135deg,${a},${b})" aria-label="${n}"><span>${n}</span></button>`).join('')}</div>
    </div>

    <div class="card">
      <div class="card-title">You</div>
      <label class="field"><span>Name for greeting</span><input class="input" id="nm" value="${esc(st.name || '')}"></label>
      <div class="list-row"><div>Vibration feedback<small>Light taps when you log food</small></div><input type="checkbox" id="hap" ${st.haptics ? 'checked' : ''} style="width:22px;height:22px;accent-color:var(--accent)"></div>
    </div>

    <div class="card">
      <div class="card-title">📊 Google Sheet sync <small>${st.syncUrl ? (st.lastSync ? 'last sent ' + new Date(st.lastSync).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : 'on') : 'off'}</small></div>
      <p class="muted" style="margin-top:0">Sends your totals to the "Fuel Log" tab of your Macros Calculator sheet after each change, so your Daily Macros widget can show them. Paste the Apps Script web app link here.</p>
      <input class="input" id="sync-url" inputmode="url" placeholder="https://script.google.com/macros/s/…/exec" value="${esc(st.syncUrl || '')}">
      <div class="btn-row"><button class="btn ghost" id="sync-now">🔄 Sync now</button><a class="btn ghost" href="https://github.com/fmolina17/fuel-macro-tracker/blob/main/SHEET-SYNC.md" target="_blank" rel="noopener" style="text-decoration:none">How to set up</a></div>
    </div>

    <div class="card">
      <div class="card-title">Your data</div>
      <p class="muted" style="margin-top:0">Everything is stored privately on this phone. Export a backup now and then, or use it to move to a new phone.</p>
      <div class="btn-row" style="margin-top:0"><button class="btn ghost" id="exp-csv">⬇️ Log as CSV</button><button class="btn ghost" id="exp-json">💾 Backup</button></div>
      <div class="btn-row"><button class="btn ghost" id="imp">📂 Restore backup</button><button class="btn danger" id="reset">Reset app</button></div>
      <input type="file" id="impf" accept="application/json,.json" hidden>
    </div>

    <div class="card">
      <div class="card-title">Install on your phone</div>
      <p class="muted" style="margin:0"><b>iPhone:</b> open this page in Safari, tap the Share button, then <b>Add to Home Screen</b>.<br><b>Android:</b> in Chrome, tap ⋮ then <b>Install app</b>.<br>It opens full-screen and works offline.</p>
    </div>
    <p class="muted center">Fuel v1.0 · built from your Macros Calculator sheet</p>`;

  view.oninput = e => {
    const k = e.target.dataset.t;
    if (k) { const v = parseFloat(e.target.value); if (v >= 0) { S.targets[k] = v; save(); const km = S.targets.p * 4 + S.targets.c * 4 + S.targets.f * 9; $('#tchk').textContent = `Your macros add up to ${fmt(km)} kcal${Math.abs(km - S.targets.cal) > 60 ? `, ${km > S.targets.cal ? 'above' : 'below'} your ${fmt(S.targets.cal)} kcal target. Totally fine, just so you know.` : ' ✓'}`; } }
    if (e.target.id === 'nm') { st.name = e.target.value.trim(); save(); }
    if (e.target.id === 'sync-url') { const v = e.target.value.trim(); st.syncUrl = /^https:\/\/script\.google(usercontent)?\.com\//.test(v) ? v : ''; save(); }
  };
  view.onchange = e => { if (e.target.id === 'hap') { st.haptics = e.target.checked; save(); } };
  view.onclick = e => {
    const m = e.target.closest('#mode [data-v]'); if (m) { st.mode = m.dataset.v; save(); applyTheme(); $$('#mode button').forEach(b => b.classList.toggle('on', b === m)); }
    const t = e.target.closest('#themes [data-v]'); if (t) { st.theme = t.dataset.v; save(); applyTheme(); haptic(); $$('#themes .swatch').forEach(b => b.classList.toggle('on', b === t)); }
    if (e.target.closest('#sync-now')) { if (!st.syncUrl) return toast('Paste your Apps Script link first'); syncNow().then(ok => { toast(ok ? 'Sent to your sheet' : 'Could not reach your sheet'); if (ok) render(); }); }
    if (e.target.closest('#exp-csv')) exportCSV();
    if (e.target.closest('#exp-json')) download(`fuel-backup-${todayKey()}.json`, JSON.stringify(S, null, 1), 'application/json');
    if (e.target.closest('#imp')) $('#impf').click();
    if (e.target.closest('#reset')) confirmReset();
  };
  $('#impf').onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    try { const d = JSON.parse(await file.text()); if (!d.v || !d.foods || !d.log) throw 0; S = d; save(); applyTheme(); render(); toast('Backup restored'); }
    catch (_) { toast("That file isn't a Fuel backup"); }
  };
}
function confirmReset() {
  openSheet(`<h2>Reset everything?</h2><p class="muted">This deletes your log, weights and custom foods on this phone and restores the original food bank from your sheet. Export a backup first if you want to keep anything.</p>
    <button class="btn danger" id="yes">Yes, reset</button><div style="height:10px"></div><button class="btn ghost" id="no">Cancel</button>`, root => {
    $('#yes', root).onclick = () => { S = defaultState(); save(); applyTheme(); closeSheet(); go('today'); toast('App reset'); };
    $('#no', root).onclick = closeSheet;
  });
}
function exportCSV() {
  const rows = [['Date', 'Time', 'Meal', 'Food', 'Servings', 'Calories', 'Protein (g)', 'Carbs (g)', 'Fat (g)', 'Alcohol (g)']];
  Object.keys(S.log).sort().forEach(k => S.log[k].slice().sort((a, b) => a.time.localeCompare(b.time)).forEach(e => rows.push([k, e.time, e.meal, e.name, e.qty, r0(e.cal), r1(e.p), r1(e.c), r1(e.f), r1(e.alc || 0)])));
  download(`fuel-log-${todayKey()}.csv`, rows.map(r => r.map(v => /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : v).join(',')).join('\n'), 'text/csv');
}
function download(name, text, type) {
  const blob = new Blob([text], { type }), url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ---------------------------------------------------------------- Toast & confetti
let toastTimer;
function toast(text, action, fn) {
  const el = $('#toast'); $('#toast-text').textContent = text;
  const b = $('#toast-action'); b.textContent = action || '';
  b.onclick = () => { el.classList.remove('show'); fn && fn(); };
  el.classList.add('show'); clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), action ? 4500 : 2200);
}
function celebrate(msg) {
  if (msg) toast(msg);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
  const dpr = devicePixelRatio || 1; c.width = innerWidth * dpr; c.height = innerHeight * dpr; const ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
  const cs = getComputedStyle(document.documentElement);
  const cols = ['--accent', '--accent-2', '--pro', '--carb', '--fat'].map(v => cs.getPropertyValue(v).trim());
  const ps = Array.from({ length: 90 }, () => ({ x: innerWidth / 2, y: innerHeight * .35, vx: (Math.random() - .5) * 12, vy: Math.random() * -12 - 4, r: Math.random() * 6 + 3, c: cols[Math.random() * cols.length | 0], a: Math.random() * 6, va: (Math.random() - .5) * .3 }));
  let t = 0;
  (function frame() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .35; p.vx *= .99; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.globalAlpha = Math.max(0, 1 - t / 110); ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore(); });
    if (++t < 110) requestAnimationFrame(frame); else c.remove();
  })();
}

// ---------------------------------------------------------------- Boot
// Refresh "today" when the app comes back after midnight
let lastDay = todayKey();
document.addEventListener('visibilitychange', () => { if (!document.hidden && todayKey() !== lastDay) { if (ui.day === lastDay) ui.day = todayKey(); lastDay = todayKey(); render(); } });
render();
queueSync(500);
document.addEventListener('visibilitychange', () => { if (!document.hidden) queueSync(500); });

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
})();
