const FREEB_CACHE_V = '20261201-1';
/* FreeB app — styles.css needs: .logo-free, .bee-body, .wing, .wing-l, .wing-r, .bee-trail,
   .map-shell, .map-shell.map-fs, #leaflet-map, .map-toolbar, .sources-strip, .ev-badges,
   .badge, .section-hdr, .demo-toggle */

const DEMO_LOC = {
  lawn: 'lawn',
  amph: 'amph',
  rice: 'rice',
  newc: 'newcomb',
  clark: 'clark',
  old: 'old_dorms'
};

const C = [
  { id: 'gayner', n: 'Gayner Family Sustainable Investment Fund', c: 'Business', about: 'Student-run fund focused on sustainable companies and hands-on investing.', opp: 'First-years welcome — spring analyst apps are open.' },
  { id: 'pancake', n: "Pancakes for Parkinson's", c: 'Service', about: 'Campus breakfasts that raise money for Parkinson\'s research.', opp: 'Help at the next breakfast or join the spring fundraiser team.' },
  { id: 'eng', n: 'Hoos Build Engineering', c: 'Engineering', about: 'Weekly build nights for robots, apps, and hardware projects.', opp: 'No experience needed — pick a team at the next meeting.' },
  { id: 'mic', n: 'Open Mic Society', c: 'Arts', about: 'Open nights for music, poetry, and comedy.', opp: 'Sign up for a five-minute slot at the next show.' },
  { id: 'tutor', n: 'Study Buddies Peer Tutoring', c: 'Service', about: 'Upperclass tutors for intro courses, free for students.', opp: 'Get a tutor or apply to tutor yourself.' },
  { id: 'frisbee', n: 'Hoos Ultimate', c: 'Sports', about: 'Casual and competitive ultimate — two practices a week on Grounds.', opp: 'Come to this week\'s beginner-friendly pickup.' }
];

let G = [
  { id: 1, item: 'Candy', k: 'candy', club: 'gayner', loc: 'lawn', time: '11:00–1:00', live: 1, qty: 9, tot: 60, cat: 'Food' },
  { id: 2, item: 'Pancakes', k: 'pan', club: 'pancake', loc: 'amph', time: '9:00–11:30', live: 1, qty: 34, tot: 80, cat: 'Food' },
  { id: 3, item: 'Pizza', k: 'pizza', club: 'eng', loc: 'rice', time: '12:00–2:00', live: 1, qty: 38, tot: 60, cat: 'Food' },
  { id: 4, item: 'Coffee', k: 'cof', club: 'mic', loc: 'newc', time: '8:00–10:00', live: 1, qty: 25, tot: 40, cat: 'Drinks' },
  { id: 5, item: 'Notebooks', k: 'note', club: 'tutor', loc: 'clark', time: '1:00–3:00', live: 0, qty: 50, tot: 50, cat: 'Gear' },
  { id: 6, item: 'T-shirts', k: 'tee', club: 'frisbee', loc: 'lawn', time: '4:00–5:30', live: 0, qty: 75, tot: 75, cat: 'Gear' },
  { id: 7, item: 'Donuts', k: 'don', club: 'pancake', loc: 'old', time: '10:00–12:00', live: 1, qty: 22, tot: 36, cat: 'Food' }
];

let PLACES = {};

const S = {
  tab: 'home',
  loc: 'gooch_dillard',
  locMode: 'dorm',
  locOpen: 0,
  locQ: '',
  q: '',
  cat: 'All',
  evCat: 'All',
  savedOnly: 0,
  saved: new Set(),
  evSaved: new Set(),
  joined: new Set(),
  ints: new Set(),
  mode: 'student',
  my: 'eng',
  sheet: null,
  mg: null,
  mev: null,
  wm: 0,
  ad: null,
  bonus: 0,
  dark: 0,
  demoMode: false,
  evData: null,
  mapCat: 'All',
  mapFs: 0,
  map: null,
  markers: [],
  userMarker: null,
  userAcc: null,
  userLatLng: null,
  gpsAccuracy: null,
  gpsWatch: null,
  gpsLoading: 0,
  gpsError: '',
  gpsPoorWarned: 0,
  startMarker: null
};

const GEO_OPTS = { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 };
const GPS_POOR_M = 75;

function dormPt() {
  const pid = (S.evData?.residences || []).find((r) => r.id === S.loc)?.placeId || S.loc;
  const p = PLACES[pid] || PLACES[S.loc];
  if (p) return [p.lat, p.lng];
  return [38.034, -78.505];
}

const $ = (s) => document.querySelector(s);
const cl = (id) => C.find((c) => c.id === id);
const gv = (id) => G.find((g) => g.id == id);
function loadSubmittedEvents() {
  try {
    const raw = localStorage.getItem('freeb-submitted-events');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function saveSubmittedEvents(list) {
  try {
    localStorage.setItem('freeb-submitted-events', JSON.stringify(list));
  } catch {}
}
function eventCatalog() {
  const map = new Map();
  (S.evData?.events || []).forEach((e) => map.set(e.id, e));
  loadSubmittedEvents().forEach((e) => map.set(e.id, e));
  return [...map.values()];
}
const evById = (id) => eventCatalog().find((e) => e.id === id);

const J = '#1A1917';
const H = '#E8A800';

const IC = {
  candy: `<defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF6B5B"/><stop offset="100%" stop-color="#C0392B"/></linearGradient></defs><path d="M8 24l-5-5v10zM40 24l5-5v10z" fill="${H}"/><ellipse cx="24" cy="24" rx="15" ry="11" fill="url(#cg)"/><path d="M15 16q9 8 0 16" stroke="#fff" stroke-width="2.5" fill="none" opacity=".9"/>`,
  pan: `<ellipse cx="24" cy="35" rx="18" ry="5" fill="#B8732A"/><ellipse cx="24" cy="28" rx="18" ry="5" fill="#F0C060"/><ellipse cx="24" cy="21" rx="18" ry="5" fill="#E8A030"/><ellipse cx="24" cy="14" rx="16" ry="4" fill="#FFF5E6"/><circle cx="24" cy="11" r="3" fill="#F5DEB3"/>`,
  pizza: `<path d="M24 44L5 10q19-9 38 0z" fill="#F5C542"/><path d="M5 10q19-9 38 0" stroke="#D49200" stroke-width="3" fill="none"/><circle cx="17" cy="18" r="3.5" fill="#C0392B"/><circle cx="28" cy="20" r="3" fill="#C0392B"/><circle cx="22" cy="30" r="3" fill="#8B4513"/><circle cx="32" cy="28" r="2.5" fill="#C0392B"/>`,
  cof: `<path d="M9 15h26v16a11 11 0 0 1-11 11h-4a11 11 0 0 1-11-11z" fill="#F5F0E4" stroke="${J}" stroke-width="2"/><path d="M35 19h4a6 6 0 0 1 0 12h-4" stroke="${J}" stroke-width="2.5" fill="none"/><rect x="11" y="17" width="22" height="6" rx="2" fill="#5C3D2E"/><ellipse cx="24" cy="17" rx="11" ry="3" fill="#3D2817"/>`,
  note: `<rect x="9" y="5" width="30" height="38" rx="3" fill="#4A7EB5"/><rect x="14" y="5" width="24" height="38" rx="2" fill="#FEFEFE"/><path d="M19 15h14M19 21h14M19 27h10" stroke="#94B5D8" stroke-width="2"/>`,
  tee: `<path d="M15 7L4 14l4 7 7-2v22h18V19l7 2 4-7L22 7q-3 4-14 0z" fill="${H}" stroke="#C98A00" stroke-width="1.5"/>`,
  don: `<circle cx="24" cy="24" r="18" fill="#C4823A"/><circle cx="24" cy="24" r="15" fill="#F4A5BC"/><circle cx="24" cy="24" r="6" fill="#FFF8E7"/><circle cx="24" cy="24" r="2.5" fill="#C0392B"/>`
};

const ic = (k) => `<svg viewBox="0 0 48 48">${IC[k]}</svg>`;

const bee = `<svg class="logo-bee-svg" viewBox="0 0 56 44" aria-hidden="true">
<path class="bee-trail" d="M2 36 Q14 28 24 30" stroke="var(--honey-d)" stroke-width="2" fill="none" stroke-dasharray="3 5" stroke-linecap="round" opacity=".55"/>
<g class="bee-float">
<ellipse class="wing wing-l" cx="20" cy="11" rx="6" ry="9" fill="#fff" stroke="${J}" stroke-width="1.4"/>
<ellipse class="wing wing-r" cx="32" cy="10" rx="6" ry="9" fill="#fff" stroke="${J}" stroke-width="1.4"/>
<ellipse class="bee-torso" cx="28" cy="28" rx="12" ry="9" fill="${H}" stroke="${J}" stroke-width="2"/>
<path d="M22 20v16M30 19v18" stroke="${J}" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="40" cy="27" r="3.5" fill="${J}"/>
</g>
</svg>`;

const logo = `<div class="logo"><span class="logo-free">Free</span><span class="logo-mark">B</span>${bee}</div>`;
const logoHero = `<div class="logo logo--hero"><span class="logo-free">Free</span><span class="logo-mark">B</span>${bee}</div>`;
const CORE_STATEMENT =
  'FreeB uniquely combines free item giveaways with exploring meaningful opportunities and clubs for first-year students on Grounds.';
const heart = (on) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M12 21s-8-5.5-8-11a4.5 4.5 0 0 1 8-2.7A4.5 4.5 0 0 1 20 10c0 5.5-8 11-8 11z"/></svg>`;
const themeBtn = `<button type="button" class="icon" data-a="theme" aria-label="Toggle dark mode"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"/></svg></button>`;

function demoPlaceName(loc) {
  const pid = DEMO_LOC[loc];
  return PLACES[pid]?.name || loc;
}

const GM = () => {
  const o = {};
  for (const [k, pid] of Object.entries(DEMO_LOC)) {
    o[k] = PLACES[pid]?.address || '';
  }
  return o;
};

function haversineMi(lat1, lon1, lat2, lon2) {
  const R = 3958.8;
  const toR = (d) => (d * Math.PI) / 180;
  const dLat = toR(lat2 - lat1);
  const dLon = toR(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toR(lat1)) * Math.cos(toR(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function saveLoc() {
  try {
    localStorage.setItem('freeb-loc', JSON.stringify({ loc: S.loc, locMode: S.locMode }));
  } catch {}
}
function loadLoc() {
  try {
    const raw = localStorage.getItem('freeb-loc');
    if (!raw) return;
    const o = JSON.parse(raw);
    if (o.loc) S.loc = o.loc;
    if (o.locMode) S.locMode = o.locMode;
  } catch {}
}
function gpsAccuracyLabel() {
  if (S.gpsAccuracy == null || !Number.isFinite(S.gpsAccuracy)) return '';
  return `±${Math.round(S.gpsAccuracy)} m`;
}
function gpsPoor() {
  return S.gpsAccuracy != null && S.gpsAccuracy > GPS_POOR_M;
}
function locLabel() {
  if (S.locMode === 'gps') {
    if (S.gpsLoading && !S.userLatLng) return 'Finding your location…';
    if (S.userLatLng) return `My location ${gpsAccuracyLabel()}`;
    return 'GPS — waiting for fix';
  }
  const r = (S.evData?.residences || []).find((x) => x.id === S.loc);
  if (r) return r.name;
  return PLACES[S.loc]?.name || 'Choose location';
}
function startPt() {
  if (S.locMode === 'gps') return S.userLatLng;
  return dormPt();
}
function originAddress() {
  if (S.locMode === 'gps') {
    if (!S.userLatLng) return '';
    return `${S.userLatLng[0]},${S.userLatLng[1]}`;
  }
  const pid = (S.evData?.residences || []).find((r) => r.id === S.loc)?.placeId || S.loc;
  return PLACES[pid]?.address || PLACES[S.loc]?.address || 'University of Virginia, Charlottesville, VA';
}

function placeOf(e) {
  return PLACES[e.placeId] || null;
}

function evWalk(e) {
  const p = placeOf(e);
  const from = startPt();
  if (!p || !from) return null;
  const [lat, lng] = from;
  const mi = haversineMi(lat, lng, p.lat, p.lng);
  return Math.max(1, Math.round(mi * 20));
}

function walk(g) {
  const pid = DEMO_LOC[g.loc];
  const p = PLACES[pid];
  if (!p) return 10;
  const from = startPt();
  if (!from) return null;
  const [lat, lng] = from;
  return Math.max(1, Math.round(haversineMi(lat, lng, p.lat, p.lng) * 20));
}

const stat = (g) => {
  if (g.fin || g.qty <= 0) return ['Gone', 'end'];
  if (!g.live) return ['Starts ' + g.time.split('–')[0], 'up'];
  if (g.qty <= Math.max(5, g.tot * 0.2)) return ['Almost gone', 'low'];
  return [g.qty + ' left', 'ok'];
};

const wk = (g) => walk(g) + ' min walk';

function activeEvents() {
  const now = Date.now();
  return eventCatalog().filter((e) => {
    if (e.end) {
      const end = new Date(e.end).getTime();
      if (!Number.isNaN(end) && end < now) return false;
    }
    return true;
  });
}
function eventTags(e) {
  return e.tags || [];
}
function activeResources() {
  return S.evData?.resources || [];
}
const EV_CATS = [
  'All',
  'Free food',
  'Giveaways',
  'Free only',
  'Winter & holidays',
  'Club events',
  'Social',
  'Career',
  'Volunteering',
  'Arts & music',
  'Sports',
  'Off Grounds',
  'Paid'
];
function evCatMatch(e) {
  const f = S.evCat;
  if (f === 'All') return true;
  if (f === 'Free food') return e.freeItems === true;
  if (f === 'Giveaways') return e.freeItems === true;
  if (f === 'Free only') return e.freeAdmission === true && e.paidAdmission !== true;
  if (f === 'Paid') return e.paidAdmission === true || e.freeAdmission === false;
  if (f === 'Winter & holidays') return eventTags(e).some((t) => t === 'winter' || t === 'holiday');
  if (f === 'Off Grounds') return e.offGrounds === true || eventTags(e).includes('off-grounds');
  if (f === 'Club events') return e.category === 'Clubs' || eventTags(e).includes('clubs');
  if (f === 'Arts & music') return e.category === 'Arts' || eventTags(e).includes('music');
  if (f === 'Sports') return e.category === 'Sports' || eventTags(e).includes('sports');
  return e.category === f;
}
const CAT_ART = {
  Food: `<svg viewBox="0 0 48 48"><path d="M8 20h32v4H8zM14 12v24M22 12v24M30 12v24" stroke="#E8A800" stroke-width="3" fill="none"/></svg>`,
  Arts: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="16" fill="#3B6EA5" opacity=".2"/><path d="M16 32l8-16 8 8 8-12" stroke="#1A1917" stroke-width="2.5" fill="none"/></svg>`,
  Career: `<svg viewBox="0 0 48 48"><rect x="12" y="14" width="24" height="22" rx="3" stroke="#1A1917" stroke-width="2" fill="none"/><path d="M20 14v-4h8v4" stroke="#E8A800" stroke-width="2"/></svg>`,
  Volunteering: `<svg viewBox="0 0 48 48"><path d="M24 8l4 8h9l-7 6 3 9-9-5-9 5 3-9-7-6h9z" fill="#E8A800" opacity=".7"/></svg>`,
  Social: `<svg viewBox="0 0 48 48"><circle cx="18" cy="20" r="6" fill="#E8A800" opacity=".5"/><circle cx="32" cy="22" r="5" fill="#E8A800" opacity=".5"/><path d="M10 38c2-8 10-12 14-12s12 4 14 12" stroke="#1A1917" stroke-width="2" fill="none"/></svg>`,
  Festival: `<svg viewBox="0 0 48 48"><path d="M12 36V18l12-8 12 8v18" stroke="#1A1917" stroke-width="2" fill="none"/><rect x="20" y="26" width="8" height="10" fill="#E8A800"/></svg>`,
  Opportunity: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="14" stroke="#E8A800" stroke-width="3" fill="none"/><path d="M24 14v10l6 6" stroke="#1A1917" stroke-width="2"/></svg>`,
  default: `<svg viewBox="0 0 48 48"><rect x="10" y="10" width="28" height="28" rx="6" fill="#F5F0E4" stroke="#E8E2D6"/></svg>`
};
function catSlug(c) {
  return (c || 'other').replace(/\s+/g, '-').toLowerCase();
}
function eventArt(e) {
  const local = e.imageLocal ? `assets/${e.imageLocal}` : null;
  const cat = CAT_ART[e.category] || CAT_ART.default;
  const slug = catSlug(e.category);
  const fb = `<div class="ev-fallback winter-art cat-${slug}">${cat}</div>`;
  if (local) return `<img src="${local}" alt="" loading="lazy" onerror="this.style.display='none'">${fb}`;
  if (e.image) return `<img src="${e.image}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'">${fb}`;
  return fb;
}

function evTimeLabel(e) {
  if (e.start) {
    const d = new Date(e.start);
    if (!Number.isNaN(d)) {
      const end = e.end ? new Date(e.end) : null;
      const ds = d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
      const ts = d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
      if (end && !Number.isNaN(end)) {
        const te = end.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
        return `${ds} · ${ts}–${te}`;
      }
      return `${ds} · ${ts}`;
    }
  }
  return [e.dateNote, e.timeNote].filter(Boolean).join(' · ') || 'Date TBA';
}

function evSearchMatch(e, q) {
  if (!q) return true;
  const p = placeOf(e);
  const blob = [e.title, e.org, e.category, e.description, p?.name].filter(Boolean).join(' ').toLowerCase();
  return blob.includes(q);
}

function evCard(e) {
  const w = evWalk(e);
  const walkLbl = w != null ? `${w} min` : '';
  const place = placeOf(e);
  const saved = S.evSaved.has(e.id);
  const slug = catSlug(e.category);
  const perks = [e.freeItems ? 'Free food' : '', e.freeAdmission && !e.paidAdmission ? 'Free admission' : '', e.costNote].filter(Boolean).join(' · ');
  const tip = e.submitted ? '<span class="cat-pill submitted">Community tip · this device only</span>' : '';
  return `<article class="card ev-card cat-${slug}" data-a="ev" data-v="${e.id}">
<div class="art">${eventArt(e)}</div>
<div class="b">
<div class="row">
<div class="ev-head">
${tip}<span class="cat-pill">${e.category || 'Event'}</span>
<h3>${e.title}</h3>
</div>
<button type="button" class="heart ${saved ? 'on' : ''}" data-a="evsave" data-v="${e.id}" aria-label="Save event">${heart(saved)}</button>
</div>
<p class="club">${e.org}</p>
<div class="ev-meta">
${place?.name ? `<p class="ev-meta-row"><span class="ev-meta-k">Where</span><span>${place.name}${walkLbl ? ` · ${walkLbl}` : ''}</span></p>` : walkLbl ? `<p class="ev-meta-row"><span class="ev-meta-k">Walk</span><span>${walkLbl}</span></p>` : ''}
<p class="ev-meta-row"><span class="ev-meta-k">When</span><span>${evTimeLabel(e)}</span></p>
${perks ? `<p class="ev-meta-row"><span class="ev-meta-k">Perks</span><span>${perks}</span></p>` : ''}
</div>
<span class="card-cta">View event</span>
</div></article>`;
}

const card = (g) => {
  const c = cl(g.club);
  const [t, k] = stat(g);
  return `<article class="card" data-a="open" data-v="${g.id}"><div class="art">${ic(g.k)}</div><div class="b"><div class="row"><div><p class="eyebrow">${g.cat} · demo</p><h3>Free ${g.item.toLowerCase()}</h3></div><button type="button" class="heart ${S.saved.has(g.id) ? 'on' : ''}" data-a="save" data-v="${g.id}" aria-label="Save">${heart(S.saved.has(g.id))}</button></div><p class="club">${c.n}</p><p class="meta">${demoPlaceName(g.loc)} · ${wk(g)} · ${g.time}</p><p class="hook">${c.opp}</p><div class="foot"><span class="st ${k}">${t}</span><span class="mut">Simulated</span></div></div></article>`;
};

const list = () => {
  const q = S.q.toLowerCase();
  let a = G.filter(
    (g) =>
      !g.fin &&
      (S.cat == 'All' || g.cat == S.cat) &&
      (!S.savedOnly || S.saved.has(g.id)) &&
      (!S.wm || walk(g) == null || walk(g) <= S.wm) &&
      (g.item + cl(g.club).n + demoPlaceName(g.loc)).toLowerCase().includes(q)
  ).sort((x, y) => walk(x) - walk(y));
  const live = a.filter((g) => g.live && g.qty > 0);
  const up = a.filter((g) => !g.live);
  return (live.length ? live.map(card).join('') : '<p class="mut">Nothing matches right now.</p>') + (up.length ? `<h2>Later today</h2>` + up.map(card).join('') : '');
};

const ads = () =>
  S.bonus
    ? `<div class="promo"><p class="eyebrow">Early alerts</p><h3 style="margin:0">You're on the early list</h3><p class="sm mut" style="margin-top:6px">New drops show up here first tomorrow.</p></div>`
    : `<div class="promo"><p class="eyebrow">Sponsored · optional</p><h3 style="margin:0">15-second spot for early alerts</h3><p class="sm mut" style="margin-top:6px">Skip anytime — FreeB works the same without it.</p><button type="button" class="btn s" style="margin-top:12px" data-a="ad">Watch sponsor</button></div>`;

function startOfDay(d) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

function isToday(d) {
  const t = startOfDay(new Date());
  const x = startOfDay(d);
  return x.getTime() === t.getTime();
}

function isThisWeek(d) {
  const t = startOfDay(new Date());
  const end = new Date(t);
  end.setDate(end.getDate() + 7);
  const x = startOfDay(d);
  return x >= t && x < end;
}

function filteredEvents() {
  const q = S.q.toLowerCase();
  return activeEvents()
    .filter((e) => evSearchMatch(e, q) && evCatMatch(e))
    .sort((a, b) => (evWalk(a) ?? 999) - (evWalk(b) ?? 999));
}

function featuredSpotlight() {
  const now = Date.now();
  const top = activeEvents()
    .filter((e) => (e.featurePriority || 0) > 0 || e.featured)
  .filter((e) => !e.end || new Date(e.end).getTime() >= now)
    .sort((a, b) => (b.featurePriority || 0) - (a.featurePriority || 0))[0];
  if (!top) return '';
  const w = evWalk(top);
  const place = placeOf(top);
  const art = top.imageLocal
    ? `<img src="assets/${top.imageLocal}" alt="" loading="lazy">`
    : eventArt(top);
  return `<section class="featured-spotlight" data-a="ev" data-v="${top.id}">
<div class="featured-spotlight-art">${art}</div>
<div class="featured-spotlight-body">
<p class="hero-season">Featured on Grounds</p>
<h2 class="featured-spotlight-title">${top.title}</h2>
<p class="sm">${top.org}</p>
<p class="sm mut">${evTimeLabel(top)}${place ? ` · ${place.name}` : ''}${w != null ? ` · ${w} min walk` : ''}</p>
<p class="sm">${top.description || ''}</p>
<button type="button" class="btn hero-btn" style="width:auto;margin-top:10px" data-a="ev" data-v="${top.id}">Event details</button>
</div></section>`;
}

function homeEventsSections() {
  const all = filteredEvents();
  const wmEvs = S.wm ? all.filter((e) => evWalk(e) == null || evWalk(e) <= S.wm) : all;
  const evs = wmEvs.length ? wmEvs : all;
  const altNote =
    S.wm && !wmEvs.length && all.length
      ? `<p class="sm mut alt-walk">Nothing within ${S.wm} min — showing nearby alternatives.</p>`
      : '';

  const spotEv = activeEvents()
    .filter((e) => (e.featurePriority || 0) > 0 || e.featured)
    .sort((a, b) => (b.featurePriority || 0) - (a.featurePriority || 0))[0];
  const seen = new Set(spotEv ? [spotEv.id] : []);
  const take = (arr, limit) => {
    const out = [];
    for (const e of arr) {
      if (seen.has(e.id)) continue;
      seen.add(e.id);
      out.push(e);
      if (limit && out.length >= limit) break;
    }
    return out;
  };
  const sec = (tag, title, items) =>
    items.length
      ? `<section class="section-block"><h2 class="section-hdr"><span class="grounds-tag">${tag}</span>${title}</h2><div class="card-grid">${items.map(evCard).join('')}</div></section>`
      : '';

  const dated = (list) => list.filter((e) => e.start && !Number.isNaN(new Date(e.start)));
  const food = take(evs.filter((e) => e.freeItems === true), 8);
  const today = take(dated(evs).filter((e) => isToday(new Date(e.start))));
  const week = take(
    dated(evs).filter((e) => isThisWeek(new Date(e.start)) && !isToday(new Date(e.start))),
    10
  );
  const clubs = take(
    evs.filter((e) => e.category === 'Clubs' || e.category === 'Social' || /club|org|society/i.test(e.org || '')),
    6
  );
  const near = take([...evs].sort((a, b) => (evWalk(a) ?? 999) - (evWalk(b) ?? 999)), 8);
  const future = take(
    dated(evs).filter((e) => {
      const d = new Date(e.start);
      return !isThisWeek(d) || d > new Date();
    }),
    12
  );

  const nearTitle = S.locMode === 'gps' && S.userLatLng ? 'Near You' : 'Near Your Dorm';
  let html = featuredSpotlight() + altNote;
  html += sec('Today', 'Happening Today', today);
  html += sec('Around Grounds', nearTitle, near);
  html += sec('Free finds', 'Free Food & Giveaways', food);
  html += sec('On Grounds', 'This Week on Grounds', week);
  html += sec('Discover', 'Clubs Worth Discovering', clubs);
  html += sec('Opportunities', 'You Should Know About', future);
  if (!seen.size) html += '<p class="mut">No matching campus events. Try All distances or another category.</p>';
  return html;
}

function resourcesBlock() {
  const rs = activeResources();
  if (!rs.length) return '';
  return `<section class="section-block"><h2 class="section-hdr"><span class="grounds-tag">Resources</span>Campus links & ongoing opportunities</h2>
<div class="resource-list">${rs
    .map(
      (r) =>
        `<a class="resource-card" href="${r.sourceUrl || r.url}" target="_blank" rel="noopener"><strong>${r.title}</strong><span class="sm mut">${r.description || r.org || ''}</span></a>`
    )
    .join('')}</div></section>`;
}

function residencesFiltered() {
  const q = S.locQ.toLowerCase().trim();
  return (S.evData?.residences || []).filter((r) => {
    if (r.id === 'gps') return false;
    if (!q) return true;
    const blob = [r.name, r.group, r.keywords].filter(Boolean).join(' ').toLowerCase();
    return blob.includes(q);
  });
}

function locationPicker() {
  const panel = S.locOpen
    ? `<div class="loc-panel" data-a="stay">
<button type="button" class="loc-gps ${S.locMode === 'gps' ? 'on' : ''}" data-a="gps">${S.gpsLoading && !S.userLatLng ? 'Finding your location…' : 'Use my location'}</button>
${S.locMode === 'gps' ? gpsStatusLine() : ''}
<input id="locq" placeholder="Search halls & areas…" value="${S.locQ}">
<div class="loc-scroll">${residencesFiltered()
        .map(
          (r) =>
            `<button type="button" class="loc-item ${S.loc === r.id && S.locMode === 'dorm' ? 'on' : ''}" data-a="loc" data-v="${r.id}"><span>${r.name}</span>${r.group ? `<span class="loc-grp">${r.group}</span>` : ''}</button>`
        )
        .join('')}</div></div>`
    : '';
  return `<div class="loc-picker"><button type="button" class="loc-trigger" data-a="locopen"><span class="loc-ico">◎</span> ${locLabel()}</button>${panel}</div>${S.locMode === 'gps' && !S.locOpen ? gpsStatusLine() : ''}`;
}

function gpsStatusLine() {
  const btns = `<button type="button" class="gps-mini" data-a="gpsrecenter">Recenter</button><button type="button" class="gps-mini" data-a="gpsretry">Retry</button>`;
  if (S.gpsLoading && !S.userLatLng) return `<p class="gps-status sm mut" id="gps-status">Finding your location… ${btns}</p>`;
  if (S.userLatLng) {
    const warn = gpsPoor() ? ' · Low accuracy — try outdoors or Retry.' : '';
    return `<p class="gps-status sm ${gpsPoor() ? 'gps-warn' : ''}" id="gps-status">GPS ${gpsAccuracyLabel()}${warn} ${btns}</p>`;
  }
  const err = S.gpsError === 'denied' ? 'Location denied.' : 'No GPS fix yet.';
  return `<p class="gps-status sm gps-warn" id="gps-status">${err} ${btns}</p>`;
}

function gpsMapHud() {
  if (S.locMode !== 'gps') return '';
  return `<div class="gps-hud" id="gps-hud">${gpsStatusLine()}</div>`;
}

function patchGpsStatusDom() {
  const el = document.getElementById('gps-status');
  if (el && el.parentElement) {
    const wrap = el.closest('.gps-hud, .loc-panel');
    const html = S.locMode === 'gps' ? gpsStatusLine() : '';
    if (el.parentElement.classList.contains('gps-hud')) el.parentElement.innerHTML = html;
    else if (html) {
      const s = document.getElementById('gps-status');
      if (s) s.outerHTML = html;
    }
  }
  const hud = document.getElementById('gps-hud');
  if (hud) hud.innerHTML = gpsStatusLine();
  const trig = document.querySelector('.loc-trigger');
  if (trig) trig.innerHTML = `<span class="loc-ico">◎</span> ${locLabel()}`;
}

function refreshDistancesFromGps() {
  const listEl = document.getElementById('list');
  if (listEl) listEl.innerHTML = homeEventsSections();
  const demoEl = document.getElementById('demo-list');
  if (demoEl) demoEl.innerHTML = list();
  patchGpsStatusDom();
}

function sourcesStrip() {
  const src = S.evData?.sources || [];
  if (!src.length) return '';
  return `<div class="sources-strip" style="margin:24px 0;padding:14px;border:1px solid var(--line);border-radius:10px;background:var(--soft)">
<p class="eyebrow">Sources</p>
<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:8px">${src
    .map((s) => `<a class="sm" href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`)
    .join('')}</div>
${S.evData?.lastUpdated ? `<p class="sm mut" style="margin-top:8px">Updated ${S.evData.lastUpdated}</p>` : ''}
</div>`;
}

function homeHero() {
  return `<section class="home-hero" aria-label="Winter on Grounds">
<span class="hero-garland" aria-hidden="true"></span>
<img class="hero-photo" src="assets/uva-rotunda-winter.jpg" alt="The Rotunda and Lawn at UVA in winter snow" width="2640" height="1865" fetchpriority="high" decoding="async">
<div class="hero-overlay"></div>
<div class="hero-snow" aria-hidden="true"></div>
<div class="hero-inner">
<p class="hero-season">Winter on Grounds</p>
<h1 class="hero-title">Find something free. Discover something new.</h1>
<p class="hero-lede">There's more to discover on Grounds — events, clubs, and giveaways for first-years.</p>
<div class="hero-actions">
<button type="button" class="btn hero-btn" data-a="scroll-events">What's free today?</button>
<button type="button" class="btn ghost hero-btn on-dark" data-a="tab" data-v="map">Explore map</button>
</div>
<p class="hero-photo-credit sm">Campus photo: Rotunda in snow · CC BY-SA (Wikimedia Commons)</p>
</div>
</section>
<p class="core-statement">${CORE_STATEMENT}</p>`;
}

function home() {
  const demoBlock = S.demoMode
  ? `<p class="demo">Simulated demo — giveaways and quantities are for class presentation only.</p>
<h2 class="section-hdr"><span class="grounds-tag">Demo</span>Giveaways on Grounds</h2>
<div class="filters">${['All', 'Food', 'Drinks', 'Gear']
      .map((c) => `<button type="button" class="chip ${S.cat == c ? 'on' : ''}" data-a="cat" data-v="${c}">${c}</button>`)
      .join('')}<button type="button" class="chip ${S.savedOnly ? 'on' : ''}" data-a="sv">Saved (${S.saved.size})</button></div>
<div id="demo-list" class="card-grid">${list()}</div>`
    : '';

  return `<div class="home-shell">
<section class="home-hero-wrap">
<header class="hdr hdr-on-hero">${logoHero}<div class="hdr-r hdr-r--hero">${locationPicker()}${themeBtn}</div></header>
${homeHero()}
</section>
<div class="home-toolbar" id="events-feed">
<div class="toolbar-row">
<div class="search"><input id="q" placeholder="${S.demoMode ? 'Search item, club, or place' : 'Search events on Grounds…'}" value="${S.q}"></div>
<button type="button" class="chip demo-chip ${S.demoMode ? 'on' : ''}" data-a="demo">${S.demoMode ? 'Demo on' : 'Demo giveaways'}</button>
</div>
<div class="filters ev-cats">${EV_CATS.map((c) => `<button type="button" class="chip ${S.evCat == c ? 'on' : ''}" data-a="evcat" data-v="${c}">${c}</button>`).join('')}</div>
<div class="filters walk-filters"><span class="sm mut">Walk</span><button type="button" class="chip ${S.wm == 0 ? 'on' : ''}" data-a="wm" data-v="0">All</button>${[5, 10, 15, 20, 30]
    .map((m) => `<button type="button" class="chip ${S.wm == m ? 'on' : ''}" data-a="wm" data-v="${m}">${m} min</button>`)
    .join('')}</div>
</div>
<div id="list" class="events-feed">${homeEventsSections()}</div>
${resourcesBlock()}
${demoBlock}
${sourcesStrip()}${ads()}
</div>`;
}

function mapEventCats() {
  const cats = new Set(['All']);
  activeEvents().forEach((e) => {
    if (e.category) cats.add(e.category);
  });
  return [...cats];
}

function mapSidePanel() {
  if (S.mev) {
    const e = evById(S.mev);
    if (!e) return '';
    const w = evWalk(e);
    const p = placeOf(e);
    const gm = GM();
    const origin = originAddress();
    const dest = p?.address || '';
    return `<div><div class="panel" data-a="stay">
<h3>${e.title}</h3>
<p class="sm mut">${e.org}</p>
<p class="sm" style="margin:8px 0">${p?.name || ''} · ${evTimeLabel(e)}${w != null ? `<br>Est. ${w} min walk` : ''}</p>
<p class="hook">${e.description || ''}</p>
<a class="btn" style="margin-top:12px" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(dest)}">Walking directions</a>
<button type="button" class="btn alt" style="margin-top:8px" data-a="ev" data-v="${e.id}">Event details</button>
</div></div>`;
  }
  if (S.mg) {
    const sg = gv(S.mg);
    if (!sg) return '';
    const c = cl(sg.club);
    const [t, k] = stat(sg);
    const o = originAddress();
    const gm = GM();
    return `<div><div class="panel" data-a="stay">
<div class="row"><h3>Free ${sg.item.toLowerCase()}</h3><span class="st ${k}">${t}</span></div>
<p class="sm mut">${c.n}</p>
<p class="sm" style="margin:8px 0">${demoPlaceName(sg.loc)} · ${sg.time}<br>${walk(sg)} min walk</p>
<p class="hook">${c.opp}</p>
<p class="sm mut">Simulated giveaway</p>
<a class="btn" style="margin-top:12px" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=${encodeURIComponent(o)}&destination=${encodeURIComponent(gm[sg.loc] || '')}">Walking directions</a>
<button type="button" class="btn alt" style="margin-top:8px" data-a="club" data-v="${c.id}">About ${c.n.split(' ')[0]}…</button>
</div></div>`;
  }
  if (!S.demoMode) return `<p class="mut sm">Tap a gold pin for a verified event. Enable demo mode on Home to see sample giveaways.</p>`;
  const act = G.filter((g) => !g.fin && g.qty > 0 && g.live);
  return `<h3 style="margin-bottom:10px">Demo giveaways nearby</h3>` + (act.sort((a, b) => walk(a) - walk(b)).map(card).join('') || '<p class="mut">Nothing live right now.</p>');
}

function mapView() {
  const shellCls = S.mapFs ? 'map-shell map-fs' : 'map-shell';
  const cats = mapEventCats();
  return `<header class="hdr">${logo}<div class="hdr-r">${locationPicker()}${themeBtn}</div></header><h1>Map</h1>
<p class="mut sm">OpenStreetMap · tap a pin for details. Start from your dorm or GPS.</p>
<div class="filters">${cats.map((c) => `<button type="button" class="chip ${S.mapCat == c ? 'on' : ''}" data-a="mapCat" data-v="${c}">${c}</button>`).join('')}</div>
<div class="mp"><div><div class="${shellCls}" style="position:relative">
<div id="leaflet-map" style="width:100%;height:min(70vh,480px);border-radius:12px;border:1px solid var(--line)"></div>
<button type="button" class="map-gps-fab ${S.locMode === 'gps' ? 'on' : ''}" data-a="gps" title="Use my location" aria-label="Use my location">${S.gpsLoading && !S.userLatLng ? '…' : '⌖'}</button>
${gpsMapHud()}
<button type="button" class="map-fs-btn" data-a="mapFs" title="Fullscreen">${S.mapFs ? '✕' : '⤢'}</button>
</div></div><div>${mapSidePanel()}</div></div>`;
}

function destroyMap() {
  if (S.map) {
    S.map.remove();
    S.map = null;
  }
  S.markers = [];
  S.userMarker = null;
  S.userAcc = null;
  S.startMarker = null;
}

function stopGpsWatch() {
  if (S.gpsWatch != null && navigator.geolocation) {
    navigator.geolocation.clearWatch(S.gpsWatch);
    S.gpsWatch = null;
  }
  S.gpsLoading = 0;
}

function onGpsPosition(pos) {
  S.gpsLoading = 0;
  S.gpsError = '';
  S.userLatLng = [pos.coords.latitude, pos.coords.longitude];
  S.gpsAccuracy = pos.coords.accuracy;
  if (S.tab === 'map' && S.map) refreshUserLayer(false);
  refreshDistancesFromGps();
  if (gpsPoor() && !S.gpsPoorWarned) {
    S.gpsPoorWarned = 1;
    toast(`GPS accuracy is low (${gpsAccuracyLabel()}). Move toward a window or outdoors.`);
  }
}

function onGpsError(err, final) {
  S.gpsLoading = 0;
  if (err.code === 1) {
    stopGpsWatch();
    S.locMode = 'dorm';
    S.userLatLng = null;
    S.gpsAccuracy = null;
    S.gpsError = 'denied';
    saveLoc();
    toast('Location denied — select a residence for distances');
    render();
    return;
  }
  if (final || !S.userLatLng) {
    stopGpsWatch();
    S.gpsError = err.code === 3 ? 'timeout' : 'unavailable';
    toast(err.code === 3 ? 'Location timed out — tap Retry' : 'GPS unavailable — tap Retry');
    patchGpsStatusDom();
    if (!S.userLatLng) render();
  }
}

function refreshUserLayer(recenter) {
  const LL = window.L;
  if (!LL || !S.map || !S.userLatLng || S.locMode !== 'gps') return;
  if (S.userMarker) S.map.removeLayer(S.userMarker);
  if (S.userAcc) S.map.removeLayer(S.userAcc);
  const acc = S.gpsAccuracy;
  const pop = `You are here · ${gpsAccuracyLabel() || 'accuracy unknown'}${gpsPoor() ? ' (low)' : ''}`;
  S.userMarker = LL.circleMarker(S.userLatLng, {
    radius: 10,
    color: '#fff',
    weight: 3,
    fillColor: '#0A84FF',
    fillOpacity: 1
  })
    .addTo(S.map)
    .bindPopup(pop);
  if (acc && Number.isFinite(acc)) {
    S.userAcc = LL.circle(S.userLatLng, {
      radius: acc,
      color: '#0A84FF',
      weight: 1,
      fillColor: '#0A84FF',
      fillOpacity: 0.12
    }).addTo(S.map);
  }
  if (recenter) S.map.setView(S.userLatLng, Math.max(S.map.getZoom(), 16));
}

function startGpsWatch() {
  if (!navigator.geolocation) {
    toast('Geolocation not supported in this browser');
    return;
  }
  stopGpsWatch();
  S.gpsLoading = 1;
  S.gpsError = '';
  S.locMode = 'gps';
  S.locOpen = 0;
  saveLoc();
  navigator.geolocation.getCurrentPosition(onGpsPosition, (err) => onGpsError(err, false), GEO_OPTS);
  S.gpsWatch = navigator.geolocation.watchPosition(onGpsPosition, (err) => onGpsError(err, !S.userLatLng), GEO_OPTS);
  if (S.tab === 'home' || S.locOpen) render();
  else patchGpsStatusDom();
}

function gpsRecenter() {
  if (!S.userLatLng) {
    toast('No GPS fix yet');
    return;
  }
  if (S.tab === 'map' && S.map) refreshUserLayer(true);
  else toast('Open Map to recenter');
}

function gpsRetry() {
  S.userLatLng = null;
  S.gpsAccuracy = null;
  S.gpsError = '';
  S.gpsPoorWarned = 0;
  startGpsWatch();
  render();
}

function selectDorm(id) {
  stopGpsWatch();
  S.locMode = 'dorm';
  S.loc = id;
  S.locOpen = 0;
  S.userLatLng = null;
  S.gpsAccuracy = null;
  S.gpsError = '';
  saveLoc();
}

function initMap() {
  const LL = window.L;
  const el = document.getElementById('leaflet-map');
  if (!LL || !el) return;
  destroyMap();
  S.map = LL.map(el, { scrollWheelZoom: true }).setView([38.034, -78.505], 15);
  LL.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(S.map);

  const [lat, lng] = startPt();
  const startIcon = LL.divIcon({
    className: 'start-pin',
    html: '<div style="width:14px;height:14px;border-radius:50%;background:#0A84FF;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.3)"></div>',
    iconSize: [14, 14],
    iconAnchor: [7, 7]
  });
  if (S.locMode !== 'gps') {
    S.startMarker = LL.marker([lat, lng], { icon: startIcon })
      .addTo(S.map)
      .bindPopup('Start: ' + locLabel());
    S.map.setView([lat, lng], 15);
  } else if (S.userLatLng) {
    refreshUserLayer(true);
  } else if (S.locMode === 'gps') {
    S.map.setView([38.034, -78.505], 15);
  } else {
    S.map.setView([lat, lng], 15);
  }

  S.markers = [];
  const cat = S.mapCat;
  activeEvents().forEach((e) => {
    if (cat !== 'All' && e.category !== cat) return;
    const p = placeOf(e);
    if (!p) return;
    const w = evWalk(e);
    const m = LL.circleMarker([p.lat, p.lng], {
      radius: S.mev === e.id ? 12 : 9,
      color: '#fff',
      weight: 2,
      fillColor: H,
      fillOpacity: 0.95
    }).addTo(S.map);
    m.bindPopup(
      `<strong>${e.title}</strong><br>${e.org}<br>${evTimeLabel(e)}${w != null ? `<br>Est. ${w} min walk` : ''}`
    );
    m.on('click', () => {
      S.mev = e.id;
      S.mg = null;
      render();
    });
    S.markers.push(m);
  });

  if (S.demoMode) {
    G.filter((g) => !g.fin && g.qty > 0).forEach((g) => {
      const pid = DEMO_LOC[g.loc];
      const p = PLACES[pid];
      if (!p) return;
      const m = LL.circleMarker([p.lat, p.lng], {
        radius: S.mg === g.id ? 11 : 8,
        color: '#fff',
        weight: 2,
        fillColor: g.live ? '#C0392B' : '#D4CFC4',
        fillOpacity: g.live ? 0.9 : 0.6
      }).addTo(S.map);
      const w = walk(g);
      m.bindPopup(`<strong>Free ${g.item.toLowerCase()}</strong> (demo)<br>${cl(g.club).n}<br>${g.time}<br>Est. ${w} min walk`);
      m.on('click', () => {
        S.mg = g.id;
        S.mev = null;
        render();
      });
      S.markers.push(m);
    });
  }

  if (S.locMode === 'gps' && S.userLatLng) refreshUserLayer(false);

  requestAnimationFrame(() => {
    if (S.map) S.map.invalidateSize();
  });
}

function calGroupEvents() {
  const evs = activeEvents();
  const tba = evs.filter((e) => !e.start);
  const now = startOfDay(new Date());
  const end = new Date(now);
  end.setDate(end.getDate() + 21);
  const byDay = new Map();

  evs.forEach((e) => {
    if (!e.start) return;
    const d = new Date(e.start);
    if (Number.isNaN(d) || d < now || d >= end) return;
    const key = startOfDay(d).toISOString();
    if (!byDay.has(key)) byDay.set(key, []);
    byDay.get(key).push(e);
  });

  const keys = [...byDay.keys()].sort();
  let html = keys
    .map((k) => {
      const d = new Date(k);
      const label = d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
      return `<h2 class="section-hdr">${label}</h2>${byDay.get(k).map(evCard).join('')}`;
    })
    .join('');

  if (tba.length) {
    html += `<h2 class="section-hdr">TBA / tradition</h2>${tba.map(evCard).join('')}`;
  }
  if (!html) html = '<p class="mut">No dated events in the next three weeks. See TBA listings on Home.</p>';
  return html;
}

function cal() {
  return `<header class="hdr">${logo}<div class="hdr-r">${themeBtn}</div></header>
<h1>Calendar</h1>
<p class="mut">Campus events for the next 21 days, plus TBA.</p>
<div class="cards">${calGroupEvents()}</div>`;
}

function disc() {
  const ints = ['Service', 'Business', 'Engineering', 'Arts', 'Sports'];
  const cs = C.filter((c) => !S.ints.size || S.ints.has(c.c)).sort(
    (a, b) => G.filter((g) => g.club == b.id && !g.fin).length - G.filter((g) => g.club == a.id && !g.fin).length
  );
  return `<header class="hdr">${logo}<div class="hdr-r">${themeBtn}</div></header><h1>Clubs</h1><p class="mut">Filter by interest. Giveaways are how a lot of people find groups.</p><div class="filters">${ints
    .map((i) => `<button type="button" class="chip ${S.ints.has(i) ? 'on' : ''}" data-a="int" data-v="${i}">${i}</button>`)
    .join('')}</div><div class="cards">${cs
    .map((c) => {
      const g = G.find((g) => g.club == c.id && !g.fin);
      return `<article class="card" data-a="club" data-v="${c.id}" style="display:block"><div class="row"><h3>${c.n}</h3><span class="sm mut">${c.c}</span></div><p class="sm mut" style="margin:6px 0">${c.about}</p>${
        g
          ? `<p class="sm">Demo: free <b>${g.item.toLowerCase()}</b> at ${demoPlaceName(g.loc)}, ${g.time}</p>`
          : '<p class="sm mut">No giveaway listed today</p>'
      }${S.joined.has(c.id) ? '<p class="st ok" style="margin-top:8px">Following</p>' : ''}</article>`;
    })
    .join('') || '<p class="mut">No clubs in this filter.</p>'}</div>`;
}

function host() {
  const seg = `<div class="seg" style="margin:16px 0"><button type="button" class="${S.mode == 'student' ? 'on' : ''}" data-a="mode" data-v="student">Student</button><button type="button" class="${S.mode == 'leader' ? 'on' : ''}" data-a="mode" data-v="leader">Club leader</button></div>`;
  if (S.mode == 'student') {
    const placeOpts = Object.keys(PLACES)
      .map((id) => `<option value="${id}">${PLACES[id].name}</option>`)
      .join('');
    const mine = loadSubmittedEvents();
    return `<header class="hdr">${logo}<div class="hdr-r">${themeBtn}</div></header><h1>Host</h1><p class="mut">Share something you spotted — saved on <strong>this device only</strong>, not verified by FreeB.</p>${seg}
<h2>Submit an event tip</h2>
<label>Event name</label><input id="fe-title" placeholder="Club meeting + free pizza">
<label>Organization</label><input id="fe-org" placeholder="Student org or host">
<label>Start</label><input id="fe-start" type="datetime-local">
<label>Location</label><select id="fe-place">${placeOpts}</select>
<label>Category</label><select id="fe-cat"><option>Food</option><option>Social</option><option>Clubs</option><option>Arts</option><option>Volunteering</option><option>Career</option></select>
<label>Source link (Instagram, flyer, GroupMe post…)</label><input id="fe-src" type="url" placeholder="https://…" required>
<label>Notes</label><input id="fe-desc" placeholder="Free food? RSVP?">
<label><input id="fe-food" type="checkbox"> Free food or swag confirmed</label>
<label><input id="fe-free" type="checkbox" checked> Free admission</label>
<button type="button" class="btn" style="margin-top:16px" data-a="evpost">Save tip on this device</button>
<h2 style="margin-top:24px">Your tips (${mine.length})</h2>
${mine.length ? mine.map((e) => `<p class="sm"><b>${e.title}</b> · ${e.org} · <span class="mut">${evTimeLabel(e)}</span></p>`).join('') : '<p class="mut">None yet.</p>'}
<p class="sm mut" style="margin-top:16px">Club leaders: switch to <b>Club leader</b> for demo giveaway posts.</p>`;
  }
  const mine = G.filter((g) => g.club == S.my);
  const locOpts = Object.keys(DEMO_LOC)
    .map((k) => `<option value="${k}">${demoPlaceName(k)}</option>`)
    .join('');
  return `<header class="hdr">${logo}<div class="hdr-r">${themeBtn}</div></header><h1>Dashboard</h1>${seg}<label>Your club</label><select id="my" data-a="my">${C.map(
    (c) => `<option value="${c.id}" ${c.id == S.my ? 'selected' : ''}>${c.n}</option>`
  ).join('')}</select>
<h2>Active posts</h2>${mine
    .map((g) => {
      const [t, k] = stat(g);
      return `<article class="card" style="display:block;cursor:default"><div class="row"><h3>${g.item}</h3><span class="st ${k}">${t}</span></div><p class="meta">${demoPlaceName(g.loc)} · ${g.time}</p><div class="bar"><i style="width:${
        g.fin ? 0 : (g.qty / g.tot) * 100
      }%"></i></div><div class="row" style="margin-top:12px"><div class="qty"><button type="button" class="btn alt s" data-a="q" data-v="${g.id}:-5">−5</button><button type="button" class="btn alt s" data-a="q" data-v="${g.id}:-1">−1</button><button type="button" class="btn alt s" data-a="q" data-v="${g.id}:1">+1</button></div>${
        g.fin ? '<span class="sm mut">Ended</span>' : `<button type="button" class="btn ghost s" data-a="fin" data-v="${g.id}">End post</button>`
      }</div></article>`;
    })
    .join('') || '<p class="mut">No posts yet.</p>'}
<h2>New post</h2><label>Item</label><input id="f-i" placeholder="Bagels"><label>Location</label><select id="f-l">${locOpts}</select><label>Quantity</label><input id="f-q" type="number" value="30" min="1"><label>Hours</label><input id="f-t" value="Now–2:00"><label>Category</label><select id="f-c"><option>Food</option><option>Drinks</option><option>Gear</option></select><button type="button" class="btn" style="margin-top:16px" data-a="post">Publish</button>`;
}

function occlusaAd() {
  const done = !S.ad.t;
  const pct = ((15 - (S.ad.t || 0)) / 15) * 100;
  return `<div class="ad-full" data-a="stay"><div class="ad-top"><span>Sponsored · optional</span><button type="button" class="btn-link" data-a="adx">${done ? 'Close' : 'Skip'}</button></div><div class="ad-scroll"><div class="oc-preview"><div class="oc-brand"><img src="assets/occlusa-logo.png" width="40" height="40" alt=""><span class="oc-name">Occlusa</span></div><p class="oc-sponsored">The next generation of dental software.</p><div class="oc-frame"><img class="oc-hero-shot" src="assets/occlusa-hero.png" width="1024" height="528" alt="Occlusa homepage — occlusadental.com" decoding="sync"></div></div></div><div class="ad-foot"><div class="bar"><i style="width:${pct}%;transition:width 1s linear"></i></div><p class="row"><span>${done ? 'Finished — back to FreeB' : 'About ' + S.ad.t + 's'}</span><span>Early alerts unlock when complete</span></p><a class="btn" href="https://occlusadental.com/" target="_blank" rel="noopener sponsored">Learn more</a><button type="button" class="btn ghost" data-a="adx">${done ? 'Continue to FreeB' : 'Close early'}</button></div></div>`;
}

function directionsUrl(e) {
  const p = placeOf(e);
  return `https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=${encodeURIComponent(originAddress())}&destination=${encodeURIComponent(p?.address || '')}`;
}

function icsBlob(e) {
  const p = placeOf(e);
  const uid = e.id + '@freeb.local';
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  let dtStart = stamp;
  let dtEnd = stamp;
  if (e.start) {
    const d = new Date(e.start);
    if (!Number.isNaN(d)) dtStart = d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  }
  if (e.end) {
    const d = new Date(e.end);
    if (!Number.isNaN(d)) dtEnd = d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  } else if (e.start) {
    const d = new Date(e.start);
    d.setHours(d.getHours() + 1);
    dtEnd = d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  }
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//FreeB//EN',
    'BEGIN:VEVENT',
    'UID:' + uid,
    'DTSTAMP:' + stamp,
    'DTSTART:' + dtStart,
    'DTEND:' + dtEnd,
    'SUMMARY:' + (e.title || 'Event').replace(/\n/g, ' '),
    'DESCRIPTION:' + (e.description || '').replace(/\n/g, '\\n'),
    'LOCATION:' + (p?.address || p?.name || '').replace(/\n/g, ' '),
    'URL:' + (e.sourceUrl || ''),
    'END:VEVENT',
    'END:VCALENDAR'
  ];
  return lines.join('\r\n');
}

function downloadIcs(id) {
  const e = evById(id);
  if (!e) return;
  const blob = new Blob([icsBlob(e)], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = (e.id || 'event') + '.ics';
  a.click();
  URL.revokeObjectURL(a.href);
  toast('Calendar file downloaded');
}

async function shareEv(id) {
  const e = evById(id);
  if (!e) return;
  const url = e.sourceUrl || location.href;
  const text = `${e.title} — ${e.org}`;
  try {
    if (navigator.share) await navigator.share({ title: e.title, text, url });
    else {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      toast('Link copied');
    }
  } catch {
    toast('Share cancelled');
  }
}

let lt = 'home';

function render() {
  const m = $('#m');
  const st = m.scrollTop;
  const views = { home, map: mapView, cal, disc, host };
  m.innerHTML = views[S.tab]();
  m.scrollTop = lt == S.tab ? st : 0;
  lt = S.tab;

  const I = {
    home: '<path d="M3 11l9-8 9 8v10H3z"/>',
    map: '<path d="M9 3L3 5v16l6-2 6 2 6-2V3l-6 2z"/><path d="M9 3v16M15 5v16"/>',
    cal: '<rect x="3" y="6" width="18" height="16" rx="2"/><path d="M8 4v4M16 4v4M3 11h18"/>',
    disc: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
    host: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 13h18"/>'
  };
  const N = { home: 'Home', map: 'Map', cal: 'Calendar', disc: 'Discover', host: 'Host' };
  $('#nav').innerHTML = Object.keys(N)
    .map(
      (k) =>
        `<button type="button" class="${S.tab == k ? 'on' : ''}" data-a="tab" data-v="${k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">${I[k]}</svg>${N[k]}</button>`
    )
    .join('');

  sheet();

  if (S.tab === 'map') {
    requestAnimationFrame(() => initMap());
  } else {
    destroyMap();
  }
}

function sheet() {
  const o = $('#ov');
  if (S.ad) {
    o.innerHTML = occlusaAd();
    return;
  }
  const s = S.sheet;
  if (!s) {
    o.innerHTML = '';
    return;
  }
  if (s.t == 'g') {
    const g = gv(s.id);
    const c = cl(g.club);
    const [t, k] = stat(g);
    o.innerHTML = `<div class="sheet" data-a="close"><div class="panel" data-a="stay"><div class="hero">${ic(g.k)}</div><div class="row"><h1 style="margin:0;font-size:22px">Free ${g.item.toLowerCase()}</h1><button type="button" class="heart ${S.saved.has(g.id) ? 'on' : ''}" data-a="save" data-v="${g.id}">${heart(S.saved.has(g.id))}</button></div><p class="mut">${c.n}</p><div class="foot" style="border:0;padding-top:6px"><span class="st ${k}">${t}</span><span>${g.time}</span></div><div class="bar"><i style="width:${g.fin ? 0 : (g.qty / g.tot) * 100}%"></i></div><p class="sm mut">${g.qty} of ${g.tot} left · simulated</p><p class="meta" style="margin-top:12px">${demoPlaceName(g.loc)} · ${wk(g)}</p><div class="block"><p class="eyebrow">Why this exists</p><p class="sm">${c.opp}</p></div><div class="block"><p class="eyebrow">About the club</p><p class="sm mut">${c.about}</p></div><button type="button" class="btn" data-a="club" data-v="${c.id}">Club profile</button></div></div>`;
  } else if (s.t == 'e') {
    const e = evById(s.id);
    if (!e) {
      o.innerHTML = '';
      return;
    }
    const p = placeOf(e);
    const w = evWalk(e);
    const badges = [
      e.submitted ? '<span class="badge">Community tip (local only)</span>' : '',
      e.freeItems === true ? '<span class="badge">Free food / swag</span>' : '',
      e.freeAdmission === true && !e.paidAdmission ? '<span class="badge">Free admission</span>' : '',
      e.paidAdmission ? `<span class="badge">${e.costNote || 'Paid admission'}</span>` : ''
    ]
      .filter(Boolean)
      .join(' ');
    o.innerHTML = `<div class="sheet" data-a="close"><div class="panel" data-a="stay">
<p class="eyebrow">${e.category}${e.verifiedOn ? ` · verified ${e.verifiedOn}` : ''}</p>
<div class="row"><h1 style="font-size:22px;margin:0">${e.title}</h1><button type="button" class="heart ${S.evSaved.has(e.id) ? 'on' : ''}" data-a="evsave" data-v="${e.id}">${heart(S.evSaved.has(e.id))}</button></div>
<p class="mut">${e.org}</p>
${badges ? `<div class="ev-badges" style="margin:12px 0;display:flex;gap:6px;flex-wrap:wrap">${badges}</div>` : ''}
<p class="meta">${p?.name || ''}${w != null ? ` · Est. ${w} min walk` : ''}</p>
<p class="sm" style="margin-top:8px">${evTimeLabel(e)}</p>
<div class="block"><p class="eyebrow">About</p><p class="sm">${e.description || '—'}</p></div>
${e.sourceUrl ? `<a class="sm" href="${e.sourceUrl}" target="_blank" rel="noopener">Source: ${e.sourceName || e.sourceUrl}</a>` : ''}
<button type="button" class="btn" style="margin-top:16px" data-a="share" data-v="${e.id}">Share</button>
<button type="button" class="btn ghost" style="margin-top:8px" data-a="ics" data-v="${e.id}">Add to calendar (.ics)</button>
<a class="btn alt" style="margin-top:8px;display:block" target="_blank" rel="noopener" href="${directionsUrl(e)}">Directions</a>
<button type="button" class="btn ghost" style="margin-top:8px" data-a="evsave" data-v="${e.id}">${S.evSaved.has(e.id) ? 'Unsave' : 'Save event'}</button>
</div></div>`;
  } else {
    const c = cl(s.id);
    const gs = G.filter((g) => g.club == c.id && !g.fin);
    o.innerHTML = `<div class="sheet" data-a="close"><div class="panel" data-a="stay"><p class="eyebrow">${c.c}</p><h1 style="font-size:22px">${c.n}</h1><p class="mut" style="margin-top:8px">${c.about}</p><div class="block"><p class="eyebrow">Get involved</p><p class="sm">${c.opp}</p></div>${
      gs.length ? `<h3>Demo giveaways</h3>` + gs.map((g) => `<p class="sm" style="margin-bottom:6px"><b>${g.item}</b> · ${demoPlaceName(g.loc)}, ${g.time}</p>`).join('') : ''
    }<button type="button" class="btn ${S.joined.has(c.id) ? 'ghost' : ''}" style="margin-top:16px" data-a="join" data-v="${c.id}">${S.joined.has(c.id) ? 'Unfollow' : 'Follow club'}</button></div></div>`;
  }
}

function closeAd(notify) {
  S.ad = null;
  clearInterval(window.iv);
  if (notify !== 0) toast(notify || 'Back to FreeB');
  sheet();
  render();
}

let tm;
function toast(t) {
  $('#tt').innerHTML = `<div class="toast">${t}</div>`;
  clearTimeout(tm);
  tm = setTimeout(() => ($('#tt').innerHTML = ''), 2400);
}

const tog = (set, v) => (set.has(v) ? set.delete(v) : set.add(v));

document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-a]');
  if (!a) return;
  const k = a.dataset.a;
  const v = a.dataset.v;
  if (k == 'stay') return;
  e.stopPropagation();

  if (k == 'tab') {
    S.tab = v;
    S.sheet = null;
  } else if (k == 'locopen') S.locOpen = 1 - S.locOpen;
  else if (k == 'loc') {
    selectDorm(v);
  } else if (k == 'gps') startGpsWatch();
  else if (k == 'gpsrecenter') gpsRecenter();
  else if (k == 'gpsretry') gpsRetry();
  else if (k == 'scroll-events') {
    const el = document.getElementById('events-feed') || document.getElementById('list');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  } else if (k == 'evcat') S.evCat = v;
  else if (k == 'cat') S.cat = v;
  else if (k == 'sv') S.savedOnly = !S.savedOnly;
  else if (k == 'save') tog(S.saved, +v);
  else if (k == 'evsave') tog(S.evSaved, v);
  else if (k == 'open') S.sheet = { t: 'g', id: +v };
  else if (k == 'ev') S.sheet = { t: 'e', id: v };
  else if (k == 'club') S.sheet = { t: 'c', id: v };
  else if (k == 'close') S.sheet = null;
  else if (k == 'join') {
    tog(S.joined, v);
    toast(S.joined.has(v) ? 'Following' : 'Unfollowed');
  } else if (k == 'int') tog(S.ints, v);
  else if (k == 'mk') S.mg = +v;
  else if (k == 'demo') S.demoMode = !S.demoMode;
  else if (k == 'mapCat') S.mapCat = v;
  else if (k == 'mapFs') {
    S.mapFs = 1 - S.mapFs;
    requestAnimationFrame(() => {
      if (S.map) S.map.invalidateSize();
    });
  } else if (k == 'share') shareEv(v);
  else if (k == 'ics') downloadIcs(v);
  else if (k == 'wm') S.wm = +v === 0 ? 0 : S.wm == +v ? 0 : +v;
  else if (k == 'mode') S.mode = v;
  else if (k == 'theme') {
    S.dark = 1 - S.dark;
    document.documentElement.dataset.theme = S.dark ? 'dark' : 'light';
  } else if (k == 'q') {
    const [i, d] = v.split(':');
    const g = gv(i);
    g.qty = Math.max(0, Math.min(g.tot, g.qty + +d));
  } else if (k == 'fin') {
    gv(v).fin = 1;
    toast('Removed from Home');
  } else if (k == 'evpost') {
    const title = $('#fe-title')?.value?.trim();
    const org = $('#fe-org')?.value?.trim() || 'Unknown host';
    const start = $('#fe-start')?.value;
    const src = $('#fe-src')?.value?.trim();
    if (!title || !start || !src) return toast('Title, start time, and source link required');
    const ev = {
      id: 'tip-' + Date.now(),
      title,
      org,
      category: $('#fe-cat')?.value || 'Social',
      placeId: $('#fe-place')?.value || 'newcomb',
      start: new Date(start).toISOString(),
      end: null,
      description: $('#fe-desc')?.value?.trim() || 'Submitted by a student — verify at the source link.',
      freeAdmission: $('#fe-free')?.checked !== false,
      freeItems: $('#fe-food')?.checked === true,
      paidAdmission: false,
      submitted: true,
      tags: ['clubs'],
      sourceUrl: src,
      sourceName: 'Student tip',
      verifiedOn: null
    };
    const list = loadSubmittedEvents();
    list.unshift(ev);
    saveSubmittedEvents(list);
    toast('Saved on this device');
  } else if (k == 'post') {
    const it = $('#f-i').value.trim();
    if (!it) return toast('Name the item first');
    const n = Math.max(1, +$('#f-q').value || 1);
    G.unshift({
      id: Date.now(),
      item: it,
      k: { Food: 'pizza', Drinks: 'cof', Gear: 'tee' }[$('#f-c').value],
      club: S.my,
      loc: $('#f-l').value,
      time: $('#f-t').value || 'Now',
      live: 1,
      qty: n,
      tot: n,
      cat: $('#f-c').value
    });
    toast('Live on Home');
  } else if (k == 'ad') {
    S.ad = { t: 15 };
    clearInterval(window.iv);
    window.iv = setInterval(() => {
      if (!S.ad) return;
      S.ad.t--;
      sheet();
      if (S.ad.t <= 0) {
        S.bonus = 1;
        setTimeout(() => closeAd('Early alerts on'), 600);
      }
    }, 1000);
    sheet();
  } else if (k == 'adx') closeAd();

  render();
});

document.addEventListener('input', (e) => {
  if (e.target.id == 'q') {
    S.q = e.target.value;
    const listEl = $('#list');
    const demoEl = $('#demo-list');
    if (listEl) listEl.innerHTML = homeEventsSections();
    if (demoEl) demoEl.innerHTML = list();
  } else if (e.target.id == 'locq') {
    S.locQ = e.target.value;
    const panel = document.querySelector('.loc-scroll');
    if (panel) {
      panel.innerHTML = residencesFiltered()
        .map(
          (r) =>
            `<button type="button" class="loc-item ${S.loc === r.id && S.locMode === 'dorm' ? 'on' : ''}" data-a="loc" data-v="${r.id}"><span>${r.name}</span>${r.group ? `<span class="loc-grp">${r.group}</span>` : ''}</button>`
        )
        .join('');
    }
  }
});

document.addEventListener('change', (e) => {
  if (e.target.id == 'my') S.my = e.target.value;
});

async function boot() {
  loadLoc();
  try {
    const res = await fetch(`events.json?v=${FREEB_CACHE_V}`);
    S.evData = await res.json();
    PLACES = S.evData.places || {};
    const ok = (S.evData?.residences || []).some((r) => r.id === S.loc);
    if (!ok) S.loc = 'gooch_dillard';
  } catch {
    S.evData = { places: {}, events: [], sources: [], residences: [] };
    PLACES = {};
  }
  render();
  if (S.locMode === 'gps') startGpsWatch();
}

boot();