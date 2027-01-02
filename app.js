(() => {
'use strict';
const APP = window.APP, VERSION = APP.version, IDEAS = window.FUN_IDEAS; // the version and its notes live in version.js
const $ = (s, el = document) => el.querySelector(s);
const app = $('#app'), sheet = $('#sheet'), tour = $('#tour');

/* ---------- Small helpers ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const newId = () => crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
const iso = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const noon = d => new Date(d + 'T12:00:00');
const ageOf = d => Math.max(0, Math.round((noon(iso()) - noon(d)) / 864e5));
const day = d => { const n = ageOf(d); return n === 0 ? 'today' : n === 1 ? 'yesterday' : noon(d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }); };
const store = { get(k) { try { return JSON.parse(localStorage.getItem(APP.id + '.' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(APP.id + '.' + k, JSON.stringify(v)); return true; } catch { return false; } } };
const ICONS = { close: 'M6 6l12 12M18 6L6 18', apps: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', info: 'M12 2.8a9.2 9.2 0 1 0 0 18.4a9.2 9.2 0 1 0 0-18.4M12 11v6M12 7.2v.1', spin: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4', list: 'M4 5h4v4H4zM11 7h9M4 11.500h4v4H4zM11 13.500h9M4 18h4v2.500H4zM11 19.300h9', plus: 'M12 5v14M5 12h14', more: 'M5 12h.1M12 12h.1M19 12h.1', dots: 'M12 5h.1M12 12h.1M12 19h.1',
  help: 'M12 2.8a9.2 9.2 0 1 0 0 18.4a9.2 9.2 0 1 0 0-18.4M9.3 9.4a2.8 2.8 0 1 1 4.1 2.500c-.9.5-1.4 1-1.4 2M12 17v.1', feedback: 'M4 4h16v12h-9l-5 4v-4h-2z', pen: 'M4 20l1-5L16 4l4 4L9 19z', star: 'M12 3l2.7 5.8l6.3.8l-4.6 4.300l1.2 6.300L12 17l-5.6 3.200l1.2-6.300L3 9.600l6.3-.8z', gear: 'M12 8.500a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
  news: 'M5 4h14v16H5zM8 8h8M8 12h8M8 16h5', phone: 'M7 2h10v20H7zM11 18.500h2', heart: 'M12 20C2 13 5 5 9 5q2 0 3 2q1-2 3-2c4 0 7 8-3 15z', play: 'M7 4l13 8l-13 8z', check: 'M4 12l6 6L20 6', down: 'M6 9l6 6l6-6', trash: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6', note: 'M9 18V5h9v3H9M6.5 15.500a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5', share: 'M12 15V3m0 0L8 7m4-4l4 4M7 11H5v10h14V11h-2',
  aloud: 'M14.6 2.08a1 1 0 0 1 1.32-.49c.26.14 0 0 0 0h.01l.02.02.3.16q.31.15.8.49c.65.43 1.5 1.1 2.32 2.01A10.8 10.8 0 0 1 22 13.13a1 1 0 0 1-1.98-.26 8.8 8.8 0 0 0-2.13-7.27 10 10 0 0 0-2.8-2.19 1 1 0 0 1-.49-1.33M9.92 4.63a1 1 0 0 0-1.86 0l-5.5 14a1 1 0 0 0 1.86.74L6.15 15h5.7l1.72 4.37a1 1 0 0 0 1.86-.74zM11.07 13H6.93L9 7.73zm4.38-7.4a1 1 0 0 0-.9 1.8c.3.14.8.57 1.23 1.26.42.67.72 1.48.72 2.34a1 1 0 0 0 2 0c0-1.31-.45-2.5-1.03-3.41a5.6 5.6 0 0 0-2.02-1.98', speak: 'M4 9.500v5h3.500L12 18.500v-13L7.5 9.500zM15.5 9a4 4 0 0 1 0 6M18 6.500a7.5 7.5 0 0 1 0 11', stop: 'M7 7h10v10H7z', camera: 'M3 8h4l2-3h6l2 3h4v11H3zM12 10a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7', bulb: 'M9 18h6M10 21h4M8 14.500a6 6 0 1 1 8 0c-.7.7-1 1.5-1 2.500H9c0-1-.3-1.8-1-2.5', swap: 'M4 9h13l-3.5-3.500M20 15H7l3.5 3.5', cloud: 'M7 15.500a4 4 0 0 1 .3-8a5.5 5.5 0 0 1 10.5 1.300a3.4 3.4 0 0 1-.3 6.700M8.5 18.500l-1 2.500M12.5 18.500l-1 2.500M16.5 18.500l-1 2.5', clock: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 7v5l3.5 2', box: 'M5 9h14l-1 11H6zM4 6h16v3H4zM9 13h6',
  // One for each kind of activity
  move: 'M14.5 3a1.7 1.7 0 1 0 0 3.400a1.7 1.7 0 1 0 0-3.400M6 11l4-3l4 1.500l1.5 3l3.5 1M12 9.500l-2 5l4 2.500v4.500M10 14.500L8 18H4', kplay: 'M4 4h16v16H4zM8.5 8.500h.1M15.5 8.500h.1M12 12h.1M8.5 15.500h.1M15.5 15.500h.1', make: 'M4 20c0-3 1-5 3.5-5S11 17 9 19s-5 1-5 1M10 15L19 4l1.5 1.500L12 16.5', relax: 'M5 19C4 9 11 5 20 5c0 9-4 15-13 13M4 21c2-5 5-8 10-10', home: 'M3.5 11.500L12 4l8.5 7.500M6 10v10h12V10M10 20v-6h4v6', screen: 'M7 8h10a4 4 0 0 1 4 4.500l-.6 3.500a2.3 2.3 0 0 1-4 1L15 15.500H9L7.6 17a2.3 2.3 0 0 1-4-1L3 12.500A4 4 0 0 1 7 8M8 10.500v3M6.5 12h3M15 11h.1M17 13h.1' };
// The read aloud icon is from Fluent System Icons, copyright (c) Microsoft Corporation, used under the MIT License: https://github.com/microsoft/fluentui-system-icons
const icon = n => `<svg class="ico${n === 'more' || n === 'dots' ? ' fat' : ''}" viewBox="0 0 24 24" aria-hidden="true" data-safe><path${n === 'aloud' ? ' fill="currentColor" stroke="none"' : ''} d="${ICONS[n]}"/></svg>`;
const line = (ico, text, act, id = '', now = '', more = '') => `<button class="ln" type="button" data-do="${act}" ${id ? `data-id="${id}"` : ''} ${more}>${icon(ico)}<span data-safe>${text}</span>${now ? `<small>${now}</small>` : ''}</button>`;
const times = n => n === 1 ? 'once' : n === 2 ? 'twice' : n + ' times';
const same = s => String(s).trim().toLowerCase();
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const say = t => { $('#say').textContent = ''; setTimeout(() => { $('#say').textContent = t; }, 60); };
// A short message. It goes where it covers no button, closes with a tap or Escape, and can be read aloud.
function toast(t) { if (Working.on) { Working.done(t); return; } toastOff(); const el = $('#toast'); el.innerHTML = `<p>${esc(t)}</p>${speakBtn()}`; place(el); requestAnimationFrame(() => place(el)); toastSoon(5000); }
function toastOff() { clearTimeout(toast.t); if ($('#toast .speak.on')) hush(); $('#toast').replaceChildren(); }
// It stays while it is read aloud, or while its button has the focus.
function toastSoon(ms) { clearTimeout(toast.t); toast.t = setTimeout(() => { if ($('#toast :is(.on, :focus-visible)')) toastSoon(1000); else toastOff(); }, ms); }
// Looks upward from the menu for a place without buttons. Where there is none, it takes the place that covers the least.
function place(el) {
  const { left, right, height } = el.getBoundingClientRect(); if (!height) return;
  const floor = ($('nav.tabs')?.getBoundingClientRect().top ?? innerHeight) - 10, roof = ($('header.top')?.getBoundingClientRect().bottom ?? 0) + 6;
  const taps = [...document.querySelectorAll(':is(main, #timer, #update) :is(button, a, input, select, textarea, summary, label)')].map(x => [x.getBoundingClientRect(), x.matches('.btn.main') ? 99 : 1]).filter(([b]) => b.width && b.right > left && b.left < right); // the main button counts most
  let best = floor, least = Infinity;
  for (let low = floor; low - height >= roof && least; low -= 6) { const hidden = taps.reduce((n, [b, much]) => n + much * Math.max(0, Math.min(low, b.bottom - 2) - Math.max(low - height, b.top + 2)) * (Math.min(right, b.right) - Math.max(left, b.left)), 0); if (hidden < least) { least = hidden; best = low; } }
  el.style.bottom = `${Math.round(innerHeight - best)}px`;
}
const mmss = n => (n >= 3600 ? Math.floor(n / 3600) + ':' + String(Math.floor(n % 3600 / 60)).padStart(2, '0') : Math.floor(n / 60)) + ':' + String(n % 60).padStart(2, '0');
const minText = n => n === 1 ? '1 minute' : n === 60 ? '1 hour' : n > 60 && n % 60 === 0 ? n / 60 + ' hours' : n + ' minutes';
const longText = n => n < 60 ? n + ' min' : Math.floor(n / 60) + ' hr' + (n % 60 ? ' ' + n % 60 + ' min' : '');
const orList = a => a.length < 2 ? String(a[0] ?? '') : a.slice(0, -1).join(', ') + ' or ' + a.at(-1);

/* ---------- What is saved on this phone ---------- */
const KINDS = { play: ['Play', 'kplay'], move: ['Get moving', 'move'], make: ['Make something', 'make'], relax: ['Relax', 'relax'], home: ['Yard and home', 'home'], screen: ['Screens', 'screen'] };
const PLACES = { any: 'Anywhere', in: 'Inside', out: 'Outside' }, LIKES = { 3: 'Loved it', 2: 'It was okay', 1: 'Not for me' }, QUICK = [5, 10, 15, 20, 30, 45, 60], MAX = 480;
const TEXTS = { normal: 'Normal', large: 'Large', xl: 'Larger', xxl: 'Largest' };
const fresh = () => ({ v: 1, things: [], picks: [], seen: {}, skip: { day: '', ids: [] },
  settings: { warn: true, favs: false, weather: false, snow: true, goals: true, motion: 'phone', sound: false, text: 'normal', look: 'playground', mode: 'phone', font: 'plain', contrast: false } });
// Each look has the wheel's colors, in order around the wheel. The rest of its colors are in styles.css.
const LOOKS = {
  playground: ['Playground', ['#5b2bbf', '#ffe27a'], '#ff8a6b'], ocean: ['Ocean', ['#0b5c86', '#bfe9f2'], '#ffd35c'], garden: ['Garden', ['#2f6b3a', '#f3e08a'], '#e8925a'],
  berry: ['Berry', ['#8a1d5c', '#ffd0e4'], '#e0699f'], stone: ['Stone', ['#4d5358', '#e3e1dc'], '#9aa0a5'],
  // Rainbow stripes, alternating with the arrow colors of the progress flag.
  fantastic: ['Fantastic', ['#e40303', '#ffffff', '#ff8c00', '#ffafc8', '#ffed00', '#74d7ee', '#008026', '#613915', '#004dff', '#000000', '#750787', '#ffffff'], '#008026']
};
const cleanTimes = a => [...new Set((Array.isArray(a) ? a : []).map(n => Math.round(+n)).filter(n => n >= 1 && n <= MAX))].sort((x, y) => x - y).slice(0, 8);
let canSave = true, D = read();
function applyLook() {
  const h = document.documentElement, s = D.settings;
  Object.assign(h.dataset, { text: s.text, look: s.look, mode: s.mode, font: s.font, contrast: s.contrast ? 'high' : 'normal' });
  $('meta[name=theme-color]').content = getComputedStyle(h).getPropertyValue('--bar').trim() || '#2a1a5e';
}
function tidy(x) {
  const f = fresh(), d = Object.assign(f, x, { settings: Object.assign(f.settings, x?.settings) }), id = v => String(v).replace(/[^\w-]/g, ''), pick = (o, v, or) => Object.hasOwn(o, v) ? v : or;
  for (const k of ['things', 'picks']) d[k] = (Array.isArray(d[k]) ? d[k] : []).filter(r => r && typeof r === 'object' && r.id && r.name).map(r => ({ ...r, id: id(r.id), name: String(r.name).slice(0, 60) }));
  let mine = false; d.things = d.things.map(r => ({ id: r.id, name: r.name, kind: pick(KINDS, r.kind, 'play'), place: pick(PLACES, r.place, 'any'), times: cleanTimes(r.times), note: String(r.note || '').slice(0, 300), pic: r.pic === true, paused: r.paused === true, sample: r.sample === true, ...(r.usual === true && !mine ? (mine = true, { usual: true }) : {}), ...(typeof r.calm === 'boolean' ? { calm: r.calm } : {}) }));
  d.picks = d.picks.filter(p => !isNaN(new Date(p.at))).map(p => ({ id: p.id, thing: id(p.thing || ''), name: p.name, at: String(p.at), mins: clamp(Math.round(+p.mins) || 0, 0, 1440), like: LIKES[p.like] ? +p.like : 0, kind: pick(KINDS, p.kind, guessFun(p.name).kind), place: pick(PLACES, p.place, guessFun(p.name).place), sample: p.sample === true }));
  if (!d.seen || typeof d.seen !== 'object') d.seen = {};
  if (!d.skip || !Array.isArray(d.skip.ids)) d.skip = { day: '', ids: [] };
  const s = d.settings; s.look = pick(LOOKS, s.look, 'playground'); s.text = pick(TEXTS, s.text, 'normal'); s.mode = ['phone', 'light', 'dark'].includes(s.mode) ? s.mode : 'phone'; s.font = ['plain', 'atkinson', 'lexend'].includes(s.font) ? s.font : 'plain'; s.motion = ['phone', 'full', 'gentle', 'off'].includes(s.motion) ? s.motion : 'phone';
  return d;
}
function read() { try { localStorage.getItem('x'); } catch { canSave = false; } const x = Saves.read(APP.id + '.data', undefined, APP.id + '.damaged'); return x ? tidyLater(x) : fresh(); }
function tidyLater(x) { try { return tidy(x); } catch { store.set('damaged', x); return fresh(); } }
function save() { canSave = store.set('data', D); }

/* ---------- Photos: small copies, kept on this phone ---------- */
const PICS = new Map(); // activity id -> an address the page can show
const photos = {
  db: null,
  open() { return this.db ||= new Promise((ok, no) => { const r = indexedDB.open(APP.id, 1); r.onupgradeneeded = () => r.result.createObjectStore('photos'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); },
  async run(mode, fn) { const db = await this.open(); return new Promise((ok, no) => { const t = db.transaction('photos', mode), r = fn(t.objectStore('photos')); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => no(t.error); }); },
  show(id, blob) { URL.revokeObjectURL(PICS.get(id)); PICS.set(id, URL.createObjectURL(blob)); },
  async put(id, blob) { await this.run('readwrite', s => s.put(blob, id)); this.show(id, blob); },
  async drop(id) { URL.revokeObjectURL(PICS.get(id)); PICS.delete(id); await this.run('readwrite', s => s.delete(id)); },
  async clear() { PICS.forEach(u => URL.revokeObjectURL(u)); PICS.clear(); await this.run('readwrite', s => s.clear()); },
  // Puts new photos in place of all the old ones, together with the rest: `keep` saves that, and says whether it could. Either everything is kept, or the old photos all stay
  async replace(list, keep) {
    const db = await this.open(); await new Promise((ok, no) => {
      const t = db.transaction('photos', 'readwrite'), s = t.objectStore('photos'); t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error || 'full');
      try { let last = s.clear(); for (const [id, b] of list) last = s.put(b, id); last.onsuccess = () => { if (!keep()) t.abort(); }; } catch { t.abort(); }
    });
    PICS.forEach(u => URL.revokeObjectURL(u)); PICS.clear(); for (const [id, b] of list) this.show(id, b);
  },
  async all() { const keys = await this.run('readonly', s => s.getAllKeys()), vals = await this.run('readonly', s => s.getAll()); return keys.map((k, i) => [k, vals[i]]); }
};
async function loadPhotos() { try { for (const [id, blob] of await photos.all()) if (byId(id)?.pic) photos.show(id, blob); else photos.drop(id).catch(() => {}); } catch { /* photos can't be kept in this browser */ } if (PICS.size && !spinning && !sheet.open && !tour.open) draw(); }
async function shrink(src) { // a photo file or a camera picture, made small
  let img = src;
  if (src instanceof Blob) { const u = URL.createObjectURL(src); img = new Image(); img.src = u; try { await img.decode(); } catch { throw 'That photo couldn\'t be opened. Try a different one.'; } finally { setTimeout(() => URL.revokeObjectURL(u), 1000); } }
  const w = img.videoWidth || img.naturalWidth || img.width, h = img.videoHeight || img.naturalHeight || img.height, k = Math.min(1, 900 / Math.max(w, h)), c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no('That photo couldn\'t be saved. Try again.'), 'image/jpeg', .82));
}
const thumb = f => `<span class="thumb" aria-hidden="true">${PICS.has(f.id) ? `<img src="${PICS.get(f.id)}" alt="">` : icon(KINDS[f.kind][1])}</span>`;

/* ---------- Activities ---------- */
const byId = id => D.things.find(f => f.id === id);
const picksOf = name => D.picks.filter(p => same(p.name) === same(name));
const lastPick = list => list.reduce((a, p) => !a || p.at > a.at ? p : a, null);
const doneText = name => { const l = picksOf(name); return l.length ? `You've done this ${times(l.length)}. Last time: ${day(iso(new Date(lastPick(l).at)))}.` : 'You haven\'t done this one before.'; };
const likeOf = name => lastPick(picksOf(name).filter(p => p.like))?.like || 0;
const skipped = () => D.skip.day === iso() ? D.skip.ids : [];
const weight = f => !D.settings.favs ? 1 : { 3: 2, 1: .5 }[likeOf(f.name)] || 1;
const timeText = f => f.times.length ? orList(f.times) + ' min' : 'No set time';
let filter = { time: 0, place: 'any', kind: 'any' };
const inTime = f => filter.time ? f.times.filter(t => t <= filter.time) : f.times;
// Relax activities count as calm until someone says otherwise. Only that choice about the activity is saved, never how a person feels.
const isCalm = f => f.calm ?? f.kind === 'relax';
const suits = f => !(badOut() && f.place === 'out') && (filter.kind === 'any' || (filter.kind === 'off' ? f.kind !== 'screen' : filter.kind === 'calm' ? isCalm(f) : f.kind === filter.kind)) && (filter.place === 'any' || f.place === 'any' || f.place === filter.place);
const fits = f => suits(f) && (!f.times.length || inTime(f).length > 0);
const wheelThings = () => D.things.filter(f => !f.paused && fits(f) && !skipped().includes(f.id));
// One of its times, picked at random. With no set time, it gets the time you said you have, if you said.
const pickMins = f => { const t = inTime(f); return t.length ? t[Math.floor(Math.random() * t.length)] : filter.time; };

/* ---------- Weather check: off until someone turns it on ---------- */
let SKY = store.get('sky'), skyOk = false, skySay = '', skyBusy = false; // only the weather is kept, never the place
const skyNow = () => D.settings.weather && SKY && Date.now() - SKY.at < 36e5 ? SKY : null;
function skyWhy(w) {
  const c = w.code, snow = [71, 73, 75, 77, 85, 86].includes(c);
  return c >= 95 ? 'Stormy' : [56, 57, 66, 67].includes(c) ? 'Icy rain' : (c >= 51 && c <= 65) || (c >= 80 && c <= 82) ? 'Rainy' : snow && (!D.settings.snow || c === 75 || c === 86) ? 'Snowy' : w.feels >= 95 ? 'Very hot' : w.feels <= 15 ? 'Very cold' : w.gust >= 40 ? 'Very windy' : '';
}
const badOut = () => { const w = skyNow(); return !skyOk && w ? skyWhy(w) : ''; };
const skyText = () => { const w = skyNow(); if (skyBusy) return 'Checking the weather…'; if (skySay) return skySay; if (!w) return ''; const y = skyWhy(w); return `${y || 'Good for outside'}, ${w.temp}°F. ${y ? (skyOk ? 'Outside is back on the wheel.' : 'Outside activities are off the wheel.') : ''}`; };
async function checkSky(asked) {
  if (!D.settings.weather || skyBusy || (!asked && skyNow())) return;
  if (asked) Working.show('Checking the weather…');
  skyBusy = true; skySay = ''; showSky();
  try {
    if (!navigator.geolocation || window.claude) throw { code: 9 };
    const at = (await new Promise((ok, no) => navigator.geolocation.getCurrentPosition(ok, no, { maximumAge: 36e5, timeout: 15000 }))).coords;
    // Rounded to about 7 miles, so it gives the area and not the address.
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${at.latitude.toFixed(1)}&longitude=${at.longitude.toFixed(1)}&current=temperature_2m,apparent_temperature,weather_code,wind_gusts_10m&temperature_unit=fahrenheit&wind_speed_unit=mph`, { credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(12000) });
    const c = (await r.json()).current, w = { at: Date.now(), temp: Math.round(c.temperature_2m), feels: +c.apparent_temperature, code: +c.weather_code, gust: +c.wind_gusts_10m || 0 };
    if (![w.temp, w.feels, w.code].every(Number.isFinite)) throw { code: 8 };
    SKY = w; skyOk = false; store.set('sky', w);
  } catch (e) {
    if (e.code === 1) { D.settings.weather = false; save(); }
    skySay = e.code === 1 ? 'Location is blocked, so the weather check is off. You can allow it in your browser\'s site settings.' : e.code === 9 ? 'The weather check works once the app is on its own web address.' : 'Couldn\'t get the weather right now. Nothing was taken off the wheel.';
  }
  skyBusy = false; showSky(); if (asked) skySay ? Working.fail(skySay) : Working.done('The weather check is on.');
}
function showSky() {
  if (!landed && !spinning && tab === 'spin') draw();
  const el = $('#sky'); if (!el) return; el.innerHTML = skyBox(); const b = $('[data-set=weather]', sheet); if (b) b.checked = D.settings.weather; if ($('#fits')) $('#fits').textContent = fitText();
}
const skyBox = () => `${esc(skyText())}${skyNow() && skyWhy(skyNow()) ? ` <button class="link inline" type="button" data-do="skyok">${skyOk ? 'Take outside off' : 'Show outside anyway'}</button>` : ''}`;

/* ---------- Little goals: a fresh start every Sunday, with nothing to lose ---------- */
const moving = p => p.kind === 'move' || (p.place === 'out' && ['play', 'home'].includes(p.kind));
function goals(skip) {
  const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - d.getDay());
  const all = D.picks.filter(p => p.id !== skip && p.id !== RUN?.pick), week = all.filter(p => !p.sample && new Date(p.at) >= d), old = new Set(all.filter(p => p.sample || new Date(p.at) < d).map(p => same(p.name))), sum = l => l.reduce((a, p) => a + p.mins, 0);
  return { list: [['Try something new', new Set(week.map(p => same(p.name)).filter(n => !old.has(n))).size, 1, 'bulb'], ['Get moving', week.filter(moving).length, 3, 'move'], ['Do things off screen', week.filter(p => p.kind !== 'screen').length, 5, 'relax']], off: sum(week.filter(p => p.kind !== 'screen')), on: sum(week.filter(p => p.kind === 'screen')) };
}
const goalHtml = () => { const g = goals(); return `<section class="goals" aria-label="Little goals this week"><h2>Little goals this week</h2><ul>${g.list.map(([t, n, of, ic]) => `<li class="${n >= of ? 'met' : ''}">${icon(n >= of ? 'check' : ic)}<b>${Math.min(n, of)} of ${of}</b><span>${t}</span></li>`).join('')}</ul>${g.off + g.on ? `<p class="small soft">Off screens ${g.off ? longText(g.off) : '0 min'}, on screens ${g.on ? longText(g.on) : '0 min'}.</p>` : ''}</section>`; };
// What's worth a huzzah: something new, something not done in a while, moving, or a break from screens.
function cheers(p) {
  const past = D.picks.filter(x => x.id !== p.id && x.at < p.at), mine = lastPick(past.filter(x => same(x.name) === same(p.name))), last = lastPick(past), out = [];
  if (!mine) out.push('That was something new for you.'); else if (ageOf(iso(new Date(mine.at))) >= 14) out.push(`You hadn't done this in ${ageOf(iso(new Date(mine.at)))} days.`);
  const screen = last?.kind === 'screen' && p.kind !== 'screen';
  if (moving(p)) out.push(screen ? 'You went from a screen to moving your body.' : 'You got your body moving.'); else if (screen) out.push('A good break from screens.');
  if (D.settings.goals) { const was = goals(p.id).list; goals().list.forEach(([t, n, of], i) => { if (n >= of && was[i][1] < of) out.push(`Little goal reached: ${t}${of > 1 ? ', ' + of + ' times' : ''}.`); }); }
  return out;
}

/* ---------- Examples ---------- */
const daysAgo = (n, h = 12) => { const d = new Date(); d.setDate(d.getDate() - n); d.setHours(h, 0, 0, 0); return d; };
const hasSamples = () => D.things.some(x => x.sample) || D.picks.some(x => x.sample);
const add = (name, more = {}) => { const f = { id: newId(), name, ...guessFun(name), times: [], note: '', pic: false, paused: false, sample: false, ...more }; D.things.push(f); return f; };
function loadSamples() {
  clearSamples();
  // name, times done, how it was, a reminder
  [['Take a walk', 5, 3, 'Around the block and back.'], ['Swing', 4, 3, ''], ['Rake leaves', 1, 2, 'The rake is in the shed. One small pile counts.'], ['Minecraft', 6, 3, ''], ['Halo', 3, 3, 'Ask who wants to join.'], ['Coloring', 2, 2, 'Pencils are in the art drawer.'], ['Go to the park', 2, 3, 'Bring water.'], ['Exercise', 1, 2, ''], ['Massage', 2, 3, 'Hands, shoulders or feet.'], ['Gardening', 0, 0, ''], ['Board game', 1, 3, ''], ['Read a book', 3, 2, '']].forEach(([name, n, like, note]) => {
    if (D.things.some(f => same(f.name) === same(name))) return;
    const i = IDEAS.find(x => x[0] === name), f = add(name, { times: [...i[3]], note, sample: true });
    for (let k = 0; k < n; k++) D.picks.push({ id: newId(), sample: true, thing: f.id, name, at: daysAgo(1 + k * 4 + name.length % 4, 9 + (k * 5) % 10).toISOString(), mins: f.times[k % f.times.length], like, kind: f.kind, place: f.place });
  });
  D.seen.samples = true;
}
function clearSamples() { const gone = D.things.filter(x => x.sample && x.pic).map(x => x.id); for (const k of ['things', 'picks']) D[k] = D[k].filter(x => !x.sample); gone.forEach(id => photos.drop(id).catch(() => {})); }

/* ---------- Screens ---------- */
const TABS = [['spin', 'Spin'], ['things', 'Activities', 'list'], ['add', 'Add', 'plus'], ['fun', 'My fun', 'star'], ['more', 'More']];
let tab = 'spin', landed = null, mins = 0, seenNow = [], spins = 0, spinning = false, angle = 0, period = 'all', show = 'all', seek = '';
const title = (t, talk) => talk ? `<div class="hd"><h1 tabindex="-1" data-safe>${t}</h1>${speakBtn()}</div>` : `<h1 tabindex="-1" data-safe>${t}</h1>`;
const topBtn = (act, name, ico, more = '') => `<button ${more} data-do="${act}" aria-label="${name}">${ico}</button>`;
function draw(focus) {
  if (tab === 'spin') trail.length = 0; Back.need(depth());
  applyLook(); document.documentElement.dataset.tab = tab;
  const here = tab === 'settings' ? 'more' : tab;
  app.innerHTML = `<header class="top" data-safe><b>Fun Roulette</b><span class="tools">${topBtn('sound', 'Sound', `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS.note}${D.settings.sound ? '' : 'M3 3l18 18'}"/></svg>`, `id="sound" aria-pressed="${D.settings.sound}"`)}${topBtn('feedback', 'Feedback', icon('feedback'))}${topBtn('help', 'Help', icon('help'))}</span></header>
  ${canSave ? '' : '<p class="banner">This browser isn\'t letting the app save. Your activities will be gone when you close it.</p>'}
  <main class="${tab}${landed && tab === 'spin' ? ' landed' : ''}">${SCREENS[tab]()}</main>
  <nav class="tabs" data-safe aria-label="Main menu">${TABS.map(([k, t, ico]) => { const menu = k === 'add' || k === 'more'; return `<button data-do="${menu ? k + 'sheet' : 'tab'}" data-id="${k}" class="${k === 'add' ? 'add' : ''}" ${k === here ? 'aria-current="page"' : ''} ${menu ? 'aria-haspopup="dialog"' : ''}><span class="pill">${icon(ico || k)}</span><span>${t}</span></button>`; }).join('')}</nav>`;
  if (focus) (app.querySelector(focus) || app.querySelector('h1'))?.focus({ preventScroll: true });
}
// The phone's Back button. Spin is the first screen. trail holds the screens passed on the way to this one.
const trail = [];
const depth = () => tab === 'spin' ? (landed || spinning ? 2 : 1) : 2 + trail.length;
function stepBack() {
  if (tab === 'spin' && !landed) return false;
  hush(); if (tab === 'spin') landed = null; else { tab = trail.pop() || 'spin'; landed = null; seek = ''; }
  lastTap = 'h1'; draw('h1'); scrollTo(0, 0); return true;
}
function goBack() {
  if (spinning) { spin.reveal?.(); return true; }
  if (Back.dirty(app)) { Back.ask(stepBack); return true; }
  return stepBack();
}
const go = t => { if (spinning) return; hush(); if (t !== tab) { const i = trail.indexOf(t); if (i >= 0) trail.length = i; else if (tab !== 'spin') trail.push(tab); } tab = t; seek = ''; landed = null; lastTap = 'h1'; close(); draw('h1'); scrollTo(0, 0); };

// One plain color slice for each activity that can come up right now. Which is which stays a surprise until it lands.
let slices = 0;
const pt = (a, r) => { const x = (a - 90) * Math.PI / 180; return (r * Math.cos(x)).toFixed(2) + ' ' + (r * Math.sin(x)).toFixed(2); };
const sliceColor = (i, n) => { // the first and last slices touch, so they never get the same color
  const [, set, extra] = LOOKS[D.settings.look], c = D.settings.contrast ? ['#000000', '#ffffff'] : set, x = D.settings.contrast ? '#8a8a8a' : extra;
  return n > 1 && i === n - 1 && i % c.length === 0 ? x : c[i % c.length];
};
function wheel() {
  if (!landed && !spinning) { const n = wheelThings().length; if (n !== slices) { slices = n; angle = 0; } }
  const n = slices, size = 360 / n, edge = n > 60 ? .4 : n > 30 ? .8 : 1.5;
  const parts = n < 2 ? `<circle r="100" fill="${n ? sliceColor(0, 1) : 'var(--band)'}"/>${n ? `<path d="M0 0V-100" stroke="var(--rim)" stroke-width="${edge}"/>` : ''}`
    : Array.from({ length: n }, (_, i) => `<path d="M0 0L${pt(i * size - size / 2, 100)}A100 100 0 0 1 ${pt(i * size + size / 2, 100)}Z" fill="${sliceColor(i, n)}" stroke="var(--rim)" stroke-width="${edge}"/>`).join('');
  return `<div class="wheelbox" data-safe ${!landed && !spinning && n ? 'data-do="spin"' : ''}><svg viewBox="-112 -118 224 232" aria-hidden="true"><circle r="110" fill="var(--rim)"/><g id="disc" style="transform:rotate(${angle}deg)">${parts}</g>
  ${Array.from({ length: 24 }, (_, i) => { const [x, y] = pt(i * 15 + 7.5, 105).split(' '); return `<circle cx="${x}" cy="${y}" r="2.6" class="stud"/>`; }).join('')}
  <circle r="17" fill="var(--rim)"/><path stroke="var(--stud)" stroke-width="2" stroke-linejoin="round" fill="var(--stud)" d="M0 -9.500L2.6 -3.300L9 -2.900L4 1.400L5.6 7.700L0 4.200L-5.6 7.700L-4 1.400L-9 -2.900L-2.6 -3.300Z"/>
  <path id="pointer" d="M-10 -117H10L0 -92Z" fill="#fff" stroke="#000" stroke-width="3" stroke-linejoin="round"/></svg></div>`;
}
const seg = (name, list, now) => `<div class="seg">${Object.entries(list).map(([v, t]) => `<label><input type="radio" name="${name}" value="${esc(v)}" ${v === String(now) ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>`;
const radios = (name, list, now) => `<div class="choices">${Object.entries(list).map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}" ${v === now ? 'checked' : ''}>${t}</label>`).join('')}</div>`;
const chips = (name, list, on = []) => `<div class="chips">${list.map(([v, t]) => `<label><input type="checkbox" name="${name}" value="${esc(v)}" ${on.includes(v) ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div>`;
const KIND_F = { any: 'Anything', calm: 'Something calm', off: 'No screens', ...Object.fromEntries(Object.entries(KINDS).map(([k, v]) => [k, v[0]])) };
const filterText = () => [filter.time ? `${minText(filter.time)} or less` : '', filter.place === 'any' ? '' : PLACES[filter.place], filter.kind === 'any' ? '' : KIND_F[filter.kind], badOut() ? badOut() + ': no outside' : ''].filter(Boolean).join(', ') || 'Anything goes';
const MOTION = { phone: 'System', full: 'Full spin', gentle: 'Gentle spin', off: 'Off: just show it' };
const swatch = k => { const c = LOOKS[k][1], n = c.length > 2 ? c : [...c, ...c, ...c, ...c]; return `<i class="swatch" style="background:conic-gradient(${n.map((x, i) => `${x} ${i * 360 / n.length}deg ${(i + 1) * 360 / n.length}deg`).join(',')})"></i>`; };
const themePick = p => `<fieldset><legend>Color theme</legend><div class="looks">${radios(p + 'look', Object.fromEntries(Object.keys(LOOKS).map(k => [k, swatch(k) + LOOKS[k][0]])), D.settings.look)}</div></fieldset><fieldset><legend>Light or dark</legend>${seg(p + 'mode', { phone: 'System', light: 'Light', dark: 'Dark' }, D.settings.mode)}</fieldset>`;
const textPick = p => `<fieldset><legend>Text size</legend>${seg(p + 'text', TEXTS, D.settings.text)}</fieldset><fieldset><legend>Lettering</legend>${seg(p + 'font', { plain: 'Standard', atkinson: 'Atkinson', lexend: 'Lexend' }, D.settings.font)}<span class="hint">Atkinson is made for low vision. Lexend is made for easier reading.</span></fieldset>`;
const row = (f, name, sub, main, dots) => `<li>${f ? thumb(f) : ''}<div class="who">${name}<p>${sub}</p></div>${main}${dots}</li>`;
const dotsBtn = (id, name) => `<button class="dots" data-do="menu" data-id="${id}" aria-haspopup="dialog" aria-label="More for ${esc(name)}">${icon('dots')}</button>`;
const btn = (d, f, t, cls = '') => `<button data-safe class="btn ${cls}" data-do="${d}" data-id="${f.id}" aria-label="${t}: ${esc(f.name)}">${t}</button>`;
const when = at => new Date(at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const SCREENS = {
  spin() {
    const list = wheelThings(), off = skipped().filter(id => byId(id) && !byId(id).paused).length;
    if (landed) {
      const f = landed, pic = PICS.get(f.id);
      return `<div class="hero">${speakBtn()}${pic ? `<div class="shot"><img src="${pic}" alt="Your photo of ${esc(f.name)}"></div>` : wheel()}<div class="answer"><h1 tabindex="-1" class="result">${esc(f.name)}</h1><p class="long">${mins ? 'for ' + minText(mins) : 'for as long as you like'}</p>${f.note ? `<p>${esc(f.note)}</p>` : ''}<p class="small">${doneText(f.name)}</p></div>
      <button data-safe class="btn main big" data-do="begin" data-id="${f.id}">Let's do it</button><div class="pair"><button data-safe class="btn" data-do="spin">Spin again</button><button data-safe class="btn" data-do="nottoday" data-id="${f.id}">Not today</button></div></div>`;
    }
    const mine = usualThing(), some = D.things.some(f => !f.paused), why = some ? filter.kind === 'calm' && !D.things.some(f => !f.paused && isCalm(f)) ? 'Nothing is marked as calm yet. Edit an activity and tick This one is calm.' : 'Nothing fits right now. Activities may be filtered out or set to Not today.' : D.things.length ? 'Everything is put away.' : 'Add a few things you like, and the wheel will pick for you.';
    return `<div class="hero">${hasSamples() && !D.seen.exnote ? '<div class="once"><p>These are <b>examples</b> to try.</p><button data-safe class="btn" data-do="clearsamples">Remove</button><button data-safe class="btn" data-do="keepsamples">Keep</button></div>' : ''}<div class="hrow"><i></i>${title(list.length ? 'What should we do?' : 'The wheel is empty')}${speakBtn()}</div>${wheel()}
      ${list.length ? '<button data-safe class="btn main big" data-do="spin">Spin</button>' : `<p>${why}</p>${some ? '<button data-safe class="btn main big" data-do="clearfilters">Put everything back</button>' : '<button data-safe class="btn main big" data-do="addsheet">Add something fun</button>'}`}
      <div class="chiprow"><button class="chip" data-safe data-do="filtersheet" aria-haspopup="dialog"><span class="sr">Choose from: </span>${filterText()}${off ? `, ${off} off today` : ''}${icon('down')}</button><button class="chip" data-safe data-do="plan" aria-haspopup="dialog">Plan my hour</button>${mine ? `<button class="usual" data-do="begin" data-id="${mine.id}" aria-haspopup="dialog"><span><span data-safe>My usual:</span> ${esc(mine.name)}</span></button>` : ''}</div></div>`;
  },
  things() {
    const q = same(seek), list = D.things.filter(f => !q || same(f.name + ' ' + f.note + ' ' + KINDS[f.kind][0]).includes(q)).filter(f => show === 'all' || (show === 'away' ? f.paused : f.kind === show)).sort((a, b) => a.paused - b.paused || a.name.localeCompare(b.name));
    const opts = { all: 'All', ...Object.fromEntries(Object.entries(KINDS).map(([k, v]) => [k, v[0]])), away: 'Put away' };
    return `<div class="bar2">${title('Activities', true)}${D.things.length ? `<select id="show" class="pick" aria-label="Show">${Object.entries(opts).map(([k, t]) => `<option value="${k}" ${k === show ? 'selected' : ''}>Show: ${t}</option>`).join('')}</select>` : ''}</div>
    ${D.things.length > 5 || seek ? `<label class="sr" for="seek">Search your activities</label><input id="seek" type="search" autocomplete="off" placeholder="Search your activities" value="${esc(seek)}">` : ''}
    ${list.length ? `<ul class="ledger rows">${list.map(f => row(f, `<h2>${esc(f.name)}</h2>`, [f.paused ? 'Put away' : '', timeText(f), f.place === 'any' ? '' : PLACES[f.place]].filter(Boolean).join(' · '), f.paused ? btn('unpause', f, 'Bring back') : btn('begin', f, 'Do it'), dotsBtn(f.id, f.name))).join('')}</ul>`
    : `<p class="empty">${seek ? 'Nothing matches that.' : D.things.length ? 'Nothing here right now.' : 'Nothing yet. Tap Add to type something you like or pick from ideas.'}</p>`}`;
  },
  fun() {
    const from = period === 'all' ? 0 : Date.now() - period * 864e5, list = D.picks.filter(p => new Date(p.at) >= from), g = {};
    list.forEach(p => { const k = same(p.name), x = g[k] ||= { name: p.name, n: 0, mins: 0, last: '' }; x.n++; x.mins += p.mins; if (p.at > x.last) { x.last = p.at; x.name = p.name; } });
    const top = Object.values(g).sort((a, b) => b.n - a.n || (a.last < b.last ? 1 : -1)), most = top[0]?.n || 1, sum = list.reduce((a, p) => a + p.mins, 0);
    return `<div class="bar2">${title('My fun', true)}${D.picks.length ? `<select id="period" class="pick" aria-label="Show">${[['all', 'All time'], ['30', 'Last 30 days'], ['7', 'Last 7 days']].map(([v, t]) => `<option value="${v}" ${v === period ? 'selected' : ''}>${t}</option>`).join('')}</select>` : ''}</div>${D.settings.goals ? goalHtml() : ''}
    ${D.picks.length ? `${top.length ? `<p>Done ${times(list.length)}${sum ? `, ${longText(sum)} in all` : ''}.</p><ol class="ledger rows" id="top">${top.map(t => { const l = likeOf(t.name); return `<li><div class="who"><h2>${esc(t.name)}</h2>${l ? `<p>${LIKES[l]}</p>` : ''}<div class="bar" style="width:${100 * t.n / most}%"></div></div><p class="much"><b>${t.n} ${t.n === 1 ? 'time' : 'times'}</b><br><span class="soft small">${t.mins ? longText(t.mins) : day(iso(new Date(t.last)))}</span></p></li>`; }).join('')}</ol>` : '<p class="empty">Nothing in this time.</p>'}${list.length ? '<button data-safe class="btn" data-do="history">See every time</button>' : ''}`
    : '<p class="empty">Each time you start something, it\'s counted here. Over time you\'ll see what you really like.</p>'}`;
  },
  settings() { return `${title('Settings', true)}<div class="lines">${Object.entries(SET).map(([k, x]) => line(x.icon, x.name, 'set', k, x.now())).join('')}</div>`; }
};
const check = (k, t, h) => `<label class="check"><input type="checkbox" data-set="${k}" ${D.settings[k] ? 'checked' : ''}><span>${t}${h ? `<span class="hint">${h}</span>` : ''}</span></label>`;
// Each setting opens in its own panel. now() is the short answer shown beside its name.
const SET = {
  look: { icon: 'star', name: 'Colors', now: () => LOOKS[D.settings.look][0], html: () => themePick('set-') + check('contrast', 'High contrast', 'Black, white and strong outlines. The wheel turns black and white.') },
  text: { icon: 'pen', name: 'Text', now: () => TEXTS[D.settings.text], html: () => textPick('set-') },
  sound: { icon: 'note', name: 'Sound and motion', now: () => D.settings.sound ? 'Sound on' : 'Sound off', html: () => `${check('sound', 'Sound', 'Clicks and a ding when you spin. The countdown always rings.')}<fieldset><legend>Wheel motion</legend>${radios('set-motion', MOTION, D.settings.motion)}</fieldset>` },
  time: { icon: 'clock', name: 'Countdown', now: () => D.settings.warn ? 'Heads-up on' : 'Heads-up off', html: () => check('warn', 'Give me a heads-up', 'A soft ding with 5 minutes and 1 minute left, so stopping isn\'t a surprise.') },
  weather: { icon: 'cloud', name: 'Weather check', now: () => D.settings.weather ? (skyNow() ? badOut() || skyNow().temp + '°F' : 'On') : 'Off', html: () => `${check('weather', 'Check the weather', 'Takes outside activities off the wheel when it\'s wet, stormy, very windy, or feels like 95°F or more or 15°F or less.')}<p id="sky" role="status">${skyBox()}</p>${check('snow', 'Snow is okay', 'Keeps outside activities on in light or steady snow. Heavy snow still takes them off.')}<p class="small soft">Your phone asks before sharing your location. Only your general area, rounded to about 7 miles, is sent to Open-Meteo to get the weather. The app doesn't keep it.</p>` },
  goals: { icon: 'star', name: 'Little goals', now: () => D.settings.goals ? 'Showing' : 'Hidden', html: () => check('goals', 'Show little goals in My fun', 'Try something new, get moving 3 times, and do 5 things off screen each week. They start fresh on Sunday, and nothing is lost if you miss one.') },
  favs: { icon: 'heart', name: 'Favorites', now: () => D.settings.favs ? 'More often' : 'Same chance', html: () => check('favs', 'What I love comes up more often', 'Things marked Loved it are twice as likely, and Not for me is half as likely. The slices stay even.') },
  samples: { icon: 'bulb', name: 'Examples', now: () => hasSamples() ? 'Loaded' : 'Removed', html: () => `<p>Made-up activities and history to try the app with. Edit an example to keep it as your own.</p><div class="row"><button data-safe class="btn" data-do="loadsamples">${hasSamples() ? 'Reset the examples' : 'Add examples'}</button>${hasSamples() ? '<button data-safe class="btn" data-do="clearsamples">Remove the examples</button>' : ''}</div>` },
  tour: { icon: 'play', name: 'Setup and walkthroughs', now: () => '', html: () => `<div class="lines">${line('gear', 'Setup wizard', 'wizard')}${Object.keys(TOURS).map(k => line('play', TOURS[k].name, 'tour', k)).join('')}</div>` },
  back: { icon: 'phone', name: 'Backup and erase', now: () => '', html: () => `<p>Your activities, photos and history are only on this phone. Save a backup now and then, or to move to a new phone.</p><button data-safe class="btn" data-do="backup">Save a backup file</button><div><label for="restore">Restore from a backup file</label><input type="file" id="restore" accept=".json,application/json"></div><h3>Start over</h3><p>Removes every activity, photo, setting and all history from this phone.</p><button data-safe class="btn danger" data-do="erase">Erase everything</button>` }
};
const setSheet = k => { open(SET[k].name, SET[k].html(), null, 'Done'); sheet.dataset.what = 'Settings, ' + SET[k].name; if (k !== 'weather') allSafe(); };
const moreSheet = () => open('More', `<div class="lines">${line('gear', 'Settings', 'tab', 'settings')}${line('play', 'Walkthrough', 'tour', 'all')}${line('news', 'What\'s new', 'news', '', 'Version ' + VERSION)}${line('share', 'Share this app', 'share')}${installed() ? '' : line('phone', 'Put it on your phone', 'setup')}${line('feedback', 'Feedback and rating', 'feedback')}${Vote.mark(line('feedback', 'Vote on ideas', 'vote'))}${line('apps', 'More of our apps', 'apps')}${line('info', 'About this app', 'credits')}</div>`);
const TIME_CHIPS = QUICK.map(n => [String(n), n === 60 ? '1 hour' : n + ' min']);
const TIME_HINT = '<span class="hint">Pick a few to be surprised, or none.</span>';
const addSheet = (good = '') => open('Add something fun', `${good ? `<p class="good" role="status">${esc(good)}</p>` : ''}<form id="quickform"><div><label for="have">What do you like to do?</label><input id="have" name="have" maxlength="60" autocomplete="off" required></div><fieldset><legend>How long?</legend>${chips('t', TIME_CHIPS)}${TIME_HINT}</fieldset><button data-safe class="btn main" type="submit">Add</button></form>
  <div class="tiles"><button data-safe class="btn" data-do="ideas">${icon('bulb')}Pick from ideas</button><button data-safe class="btn" data-do="addphoto">${icon('camera')}Add with a photo or reminder</button></div>`);
function ideasSheet() {
  const has = new Set(D.things.map(f => same(f.name)));
  open('Pick from ideas', `<form><p>Tap any you like. You can change them later.</p><div>${Object.entries(KINDS).map(([k, v], i) => { const l = IDEAS.filter(x => x[1] === k && !has.has(same(x[0]))); return l.length ? `<details name="ideas" ${i ? '' : 'open'}><summary>${v[0]}</summary><div class="in">${chips('idea', l.map(x => [x[0], x[0]]))}</div></details>` : ''; }).join('')}</div><p class="error" role="alert"></p><button data-safe class="btn main big" type="submit">Add these</button></form>`, d => {
    const l = d.getAll('idea'); if (!l.length) throw 'Tap at least one idea first.';
    addIdeas(l); save(); landed = null; close(); draw('h1'); toast(l.length === 1 ? l[0] + ' is on the wheel.' : l.length + ' activities are on the wheel.');
  }, 'Cancel');
}
const addIdeas = names => names.forEach(n => { const had = D.things.find(f => same(f.name) === same(n)), i = IDEAS.find(x => x[0] === n); if (had) { had.sample = false; had.paused = false; } else add(n, { times: [...i[3]] }); });
const TIME_F = { 0: 'Any', 10: '10 min', 20: '20 min', 30: '30 min', 60: '1 hour' };
function filterSheet() {
  const off = skipped().filter(id => byId(id) && !byId(id).paused).length;
  open('Choose from', `<fieldset><legend>How much time do you have?</legend>${seg('f-time', TIME_F, filter.time)}</fieldset><fieldset><legend>Where?</legend>${seg('f-place', PLACES, filter.place)}</fieldset><fieldset><legend>What kind?</legend><div class="chips">${Object.entries(KIND_F).map(([v, t]) => `<label><input type="radio" name="f-kind" value="${v}" ${v === filter.kind ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>${check('weather', 'Check the weather', 'Takes outside activities off the wheel when it\'s wet, stormy or extreme.')}<p id="sky" class="small" role="status">${skyBox()}</p><p id="fits" role="status">${fitText()}</p>${off ? `<button data-safe class="btn" data-do="unskip">Bring back ${off} set to Not today</button>` : ''}`, null, 'Done');
}
// The activity marked as the usual one. Until there is one, it's the one done most, once it has been done twice. One that's put away, off today or no good in this weather isn't offered.
function usualThing() {
  const ok = f => !f.paused && !skipped().includes(f.id) && !(badOut() && f.place === 'out'), mine = D.things.find(f => f.usual); if (mine) return ok(mine) ? mine : undefined;
  return D.things.filter(ok).map(f => [f, picksOf(f.name).length]).filter(x => x[1] > 1).sort((a, b) => b[1] - a[1])[0]?.[0];
}
function setUsual(f) { D.things.forEach(x => { delete x.usual; }); if (f) f.usual = true; save(); close(); later('h1'); toast(f ? `${f.name} is your usual.` : 'You have no usual now.'); }
const fitText = () => { const n = wheelThings().length; return `${n} ${n === 1 ? 'activity' : 'activities'} on the wheel`; };
const menuSheet = f => open(f.name, `<div class="top2">${thumb(f)}<div>${f.sample ? '<p class="soft">An example.</p>' : ''}${f.note ? `<p>${esc(f.note)}</p>` : ''}<p class="soft">${timeText(f)}. ${doneText(f.name)}</p></div></div><div class="lines">${f.paused ? line('spin', 'Bring back to the wheel', 'unpause', f.id) : line('play', 'Do it now', 'begin', f.id)}${line('pen', 'Edit', 'edit', f.id)}${f.usual ? line('heart', 'Stop using as my usual', 'notusual', f.id) : line('heart', 'Make this my usual', 'makeusual', f.id)}${line('camera', f.pic ? 'Change the photo' : 'Add a photo', 'photofor', f.id)}${f.paused ? '' : line('box', 'Put away for now', 'putaway', f.id)}${line('trash', 'Remove', 'remove', f.id)}</div>`);
function historySheet() {
  const from = period === 'all' ? 0 : Date.now() - period * 864e5, list = D.picks.filter(p => new Date(p.at) >= from).sort((a, b) => a.at < b.at ? 1 : -1);
  open('Every time, newest first', list.length ? `<ul class="ledger rows">${list.slice(0, 200).map(p => row(null, `<h3>${esc(p.name)}</h3>`, when(p.at) + (p.mins ? ', ' + longText(p.mins) : ''), `<button data-safe class="btn" data-do="unpick" data-id="${esc(p.id)}" aria-label="Remove ${esc(p.name)} from ${when(p.at)}">Remove</button>`, '')).join('')}</ul>` : '<p>Nothing in this time.</p>');
}

/* ---------- Adding details: photo, reminder, times ---------- */
let E = null; // what's being edited, kept while the camera is open
function edit(f, name = '') { const g = f || { name, times: [], note: '', kind: '', place: '', paused: false }; E = { id: f?.id || '', name: g.name, times: [...g.times], note: g.note, kind: g.kind, place: g.place, paused: g.paused, calm: g.calm, calmNow: null, blob: null, url: f ? PICS.get(f.id) || '' : '', drop: false }; editSheet(); }
function keepForm() { const f = $('#editform'); if (!f || !E) return; const d = new FormData(f); Object.assign(E, { name: d.get('name'), note: d.get('note'), times: d.getAll('t').map(Number), other: d.get('other'), kind: d.get('kind') || '', place: d.get('place') || '', paused: !!d.get('paused'), calmNow: !!d.get('calm') }); }
// The form is drawn again after the camera or a photo. This tells Back which words were typed before that, so it still asks before they're lost.
function stillTyped() {
  const f = byId(E.id), was = { name: f?.name || '', note: f?.note || '', other: (f?.times || []).filter(n => !QUICK.includes(n)).join(', ') };
  for (const [k, old] of Object.entries(was)) { const i = $('#' + k, sheet), now = i.value; if (now === old) continue; i.value = old; i.dispatchEvent(new FocusEvent('focusin', { bubbles: true })); i.value = now; i.dispatchEvent(new Event('input', { bubbles: true })); }
}
function setPhoto(blob) { if (E.blob) URL.revokeObjectURL(E.url); E.blob = blob; E.url = blob ? URL.createObjectURL(blob) : ''; E.drop = !blob; }
function editSheet(problem = '') {
  const own = E.times.filter(n => !QUICK.includes(n)), more = E.id || E.kind, file = (id, text) => `<div class="snap"><input class="sr" type="file" id="${id}" accept="image/*"><label class="btn" for="${id}">${text}</label></div>`;
  open(E.id ? 'Edit ' + (byId(E.id)?.name || '') : 'Add something fun', `<form id="editform"><div><label for="name">Name</label><input id="name" name="name" maxlength="60" autocomplete="off" value="${esc(E.name)}" required></div>
  <fieldset class="photorow"><legend>Photo</legend><div><span class="thumb big">${E.url ? `<img src="${E.url}" alt="Your photo">` : icon('camera')}</span><div><button data-safe class="btn" type="button" data-do="camera">Take a photo</button>${file('photofile', 'Choose a photo')}${E.url ? '<button class="link" type="button" data-do="nophoto">Remove photo</button>' : ''}</div></div></fieldset>
  <fieldset><legend>How long?</legend>${chips('t', TIME_CHIPS, E.times.map(String))}${TIME_HINT}</fieldset>
  <div><label for="note">Reminder</label><textarea id="note" placeholder="Where it is, or who to ask" name="note" maxlength="300" rows="2">${esc(E.note)}</textarea></div>
  <details ${E.paused || own.length || E.other ? 'open' : ''}><summary>More choices</summary><div class="in"><div><label for="other">Other minutes</label><input id="other" name="other" inputmode="numeric" autocomplete="off" maxlength="30" placeholder="Like 25" value="${esc(E.other ?? own.join(', '))}"></div><fieldset><legend>What kind?</legend>${radios('kind', Object.fromEntries(Object.entries(KINDS).map(([k, v]) => [k, v[0]])), more ? E.kind : guessFun(E.name).kind)}</fieldset><fieldset><legend>Where?</legend>${seg('place', PLACES, E.place || (E.name ? guessFun(E.name).place : 'any'))}</fieldset><label class="check"><input type="checkbox" name="calm" ${E.calmNow ?? isCalm({ calm: E.calm, kind: more ? E.kind : guessFun(E.name).kind }) ? 'checked' : ''}><span>This one is calm<span class="hint">It comes up when you choose Something calm.</span></span></label>${E.id ? `<label class="check"><input type="checkbox" name="paused" ${E.paused ? 'checked' : ''}><span>Put away for now<span class="hint">Keeps it off the wheel until you bring it back.</span></span></label>` : ''}</div></details>
  <p class="error" role="alert">${esc(problem)}</p><button data-safe class="btn main big" type="submit">Save</button></form>`, async d => {
    const name = d.get('name').trim(), er = $('.error', sheet); if (!name) throw 'Type a name.';
    const other = d.get('other').trim(), extra = other ? other.split(/[\s,;]+/).filter(Boolean).map(Number) : []; if (extra.some(n => !Number.isInteger(n) || n < 1 || n > MAX)) throw `Other minutes need to be whole numbers from 1 to ${MAX}, like 25 or 25, 40.`;
    if (D.things.some(f => f.id !== E.id && same(f.name) === same(name))) throw `You already have ${name}. Use a different name.`;
    const now = { name, times: cleanTimes([...d.getAll('t'), ...extra]), note: d.get('note').trim(), kind: d.get('kind') || guessFun(name).kind, place: d.get('place') || 'any', paused: !!d.get('paused'), sample: false }, calm = !!d.get('calm') === (now.kind === 'relax') ? undefined : !!d.get('calm');
    let f = byId(E.id); const { blob, drop } = E;
    if (f) { D.picks.forEach(p => { if (p.thing === f.id) { p.name = name; p.sample = false; } }); Object.assign(f, now); } else f = add(name, now);
    if (calm === undefined) delete f.calm; else f.calm = calm; // Relax ones are calm already, so only a different answer is saved
    if (blob) try { await photos.put(f.id, blob); f.pic = true; } catch { save(); E.id = f.id; er.textContent = 'Everything but the photo is saved. This phone may be out of room, or this is a private window.'; draw(); return; }
    else if (drop && f.pic) { f.pic = false; photos.drop(f.id).catch(() => {}); }
    if (blob) URL.revokeObjectURL(E.url); E = null; landed = null; save(); draw(); close(); toast(name + ' saved.');
  }, 'Cancel');
  stillTyped();
}
let stream = null, camRun = 0;
function stopCamera() { camRun++; stream?.getTracks().forEach(t => t.stop()); stream = null; }
async function cameraSheet() {
  stopCamera(); const run = camRun;
  open('Take a photo', `<div id="cam"><video playsinline muted aria-label="Camera view"></video></div><p id="camsay" role="status">Starting the camera…</p><button data-safe class="btn main big" data-foot data-do="shutter" disabled>Take the photo</button><p class="small soft">The photo stays on this phone.</p>`, null, 'Go back');
  onClose = () => editSheet(); // going back never loses what was typed
  try {
    if (!navigator.mediaDevices?.getUserMedia) throw { name: 'None' };
    const cam = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 960 } } });
    if (run !== camRun || !sheet.open) { cam.getTracks().forEach(t => t.stop()); return; }
    stream = cam; const v = $('video', sheet); v.srcObject = cam; await v.play(); if (run !== camRun) return;
    $('[data-do=shutter]', sheet).disabled = false; $('#camsay').textContent = 'Fill the picture with the toy or the thing you need.';
  } catch (e) {
    if (run !== camRun) return;
    $('#cam')?.remove(); $('[data-do=shutter]', sheet)?.remove();
    $('#camsay').textContent = window.claude ? 'The camera can\'t be used in this preview. It works once the app is on its own web address. For now, go back and choose a photo.' : e.name === 'NotAllowedError' ? 'The camera is blocked for this app. Allow it in your browser\'s site settings, or go back and choose a photo.' : 'The camera didn\'t start. Go back and choose a photo instead.';
  }
}
async function shutter() { const v = $('video', sheet); if (!v || !stream) return; try { const b = await shrink(v); stopCamera(); onClose = null; setPhoto(b); editSheet(); say('Photo added'); } catch (e) { $('#camsay').textContent = String(e); } }

/* ---------- Spinning ---------- */
const calmPhone = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const motionNow = () => D.settings.motion === 'phone' ? (calmPhone() ? 'off' : 'full') : D.settings.motion;
function choose() {
  let list = wheelThings(), around = false;
  if (!list.length) return null;
  const unseen = list.filter(f => !seenNow.includes(f.id));
  if (unseen.length) list = unseen; else { around = seenNow.length > 1; const last = landed; seenNow = []; if (list.length > 1) list = list.filter(f => f !== last); }
  let r = Math.random() * list.reduce((t, f) => t + weight(f), 0);
  const f = list.find(x => (r -= weight(x)) < 0) || list[0];
  return { f, around };
}
function askMotion() {
  open('Want to see the wheel spin?', '<p>Your phone is set to show less motion, which Battery Saver can also do. You decide for this app, and you can change it in Settings.</p><button data-safe class="btn main big" data-do="motion" data-id="full">Yes, spin it</button><button data-safe class="btn big" data-do="motion" data-id="gentle">Yes, but gently</button><button data-safe class="btn big" data-do="motion" data-id="off">No, just show the answer</button>', null, 'Go back');
}
function spin() {
  if (spinning) return;
  if (D.settings.motion === 'phone' && calmPhone()) return askMotion();
  const c = choose();
  if (!c) { landed = null; draw('h1'); return; }
  hush(); landed = null; tab = 'spin'; spins++; const m = pickMins(c.f); $('#toast').textContent = ''; seenNow.push(c.f.id);
  slices = wheelThings().length; // land somewhere inside a slice, never on a line
  const size = 360 / slices, target = 360 - Math.floor(Math.random() * slices) * size + (Math.random() - .5) * size * .6, how = motionNow();
  const reveal = () => {
    if (!spinning) return;
    clearTimeout(spin.t);
    spinning = false; angle = target; landed = c.f; mins = m; draw('h1'); scrollTo(0, 0);
    say(`It's ${c.f.name}${m ? ', for ' + minText(m) : ''}. ${doneText(c.f.name)}`); if (c.around) toast('You\'ve seen them all, so it\'s starting over.');
  };
  spinning = true;
  if (how === 'off') { reveal(); return ding(); }
  angle = angle % 360; draw();
  // The big button stays put but does nothing, so a double tap can't skip the spin.
  app.querySelector('.hero').innerHTML = `${title('Spinning…')}${wheel()}<button data-safe class="btn main big" disabled>Here it goes…</button><p><button class="link" data-do="skipspin">Skip to the answer</button></p>`;
  app.querySelector('.hero').classList.add('going', how); app.querySelector('h1').focus({ preventScroll: true }); scrollTo(0, 0); say('Spinning');
  spin.reveal = () => { ding(); reveal(); };
  const turns = how === 'gentle' ? 1 : 7, time = how === 'gentle' ? 3500 : 4600, end = target + 360 * turns;
  $('#disc').animate([{ transform: `rotate(${angle}deg)` }, { transform: `rotate(${end}deg)` }], { duration: time, easing: how === 'gentle' ? 'cubic-bezier(.35,.1,.25,1)' : 'cubic-bezier(.12,.62,.12,1)', fill: 'forwards' });
  if (how === 'full') { $('#pointer').animate([0, 1, 0].map(k => ({ transform: `rotate(${k * -14}deg)` })), { duration: 170, iterations: 19 }); ticks(); }
  clearTimeout(spin.t);
  spin.t = setTimeout(() => { // stop on the slice for a moment, then show the answer
    if (!spinning) return;
    const hero = app.querySelector('.hero'); hero.classList.remove('going'); hero.classList.add('stopped');
    hero.querySelector('h1').textContent = 'And it\'s…'; hero.querySelector('.btn.main').textContent = 'Here it comes…'; ding();
    spin.t = setTimeout(reveal, 1100);
  }, time + 50);
}
let audio;
function ticks() {
  if (!D.settings.sound) return;
  try {
    audio ||= new AudioContext(); audio.resume();
    for (let k = 0; k < 34; k++) { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + .03 + 4.2 * (1 - (1 - k / 34) ** .36); o.type = 'square'; o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(500, t + .03); g.gain.setValueAtTime(.3, t); g.gain.exponentialRampToValueAtTime(.001, t + .045); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .05); }
  } catch { /* no sound on this phone */ }
}
const wakeAudio = () => { try { audio ||= new AudioContext(); audio.resume(); } catch { /* it will only show and buzz */ } };
function fanfare() {
  if (!D.settings.sound) return;
  try { audio ||= new AudioContext(); audio.resume(); [[523, 0], [523, .13], [523, .26], [784, .39], [659, .62], [784, .75]].forEach(([hz, at], i, l) => { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at, d = i === l.length - 1 ? .7 : .16; o.type = 'triangle'; o.frequency.value = hz; g.gain.setValueAtTime(.3, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + d); }); } catch { /* no sound on this phone */ }
}
function ding(always, soft = 1) {
  if (!always && !D.settings.sound) return;
  try {
    audio ||= new AudioContext(); audio.resume();
    [[880, 0], [1320, .12]].forEach(([hz, at]) => { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at; o.frequency.value = hz; g.gain.setValueAtTime(.32 * soft, t); g.gain.exponentialRampToValueAtTime(.001, t + .5); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .5); });
  } catch { /* no sound on this phone */ }
}

/* ---------- Doing it: the countdown keeps going when its screen is closed, and picks up if the app is closed ---------- */
let RUN = store.get('run'), beat = null, awake = null;
const left = () => RUN.total ? Math.max(0, RUN.left ?? Math.ceil((RUN.end - Date.now()) / 1000)) : 0;
const keepRun = () => store.set('run', RUN);
function beginSheet(f, m = mins) {
  if (RUN) return doingSheet();
  open(f.name + '?', `<form><p style="font-size:1.15rem"><b>${doneText(f.name)}</b></p><div><label for="m">How many minutes? <span class="hint">0 means no countdown.</span></label><div class="stepper"><button data-safe class="btn" type="button" data-do="less" data-id="m" aria-label="Less time">−</button><input id="m" name="m" inputmode="numeric" autocomplete="off" maxlength="3" value="${m}"><button data-safe class="btn" type="button" data-do="moretime" data-id="m" aria-label="More time">+</button></div></div><p class="error" role="alert"></p><button data-safe class="btn main big" type="submit">Start</button></form>`, d => {
    const n = d.get('m').trim() === '' ? 0 : +d.get('m'); if (!Number.isInteger(n) || n < 0 || n > MAX) throw `Use a whole number from 0 to ${MAX}.`;
    startIt(f, n);
  }, 'Go back');
}
function startIt(f, n, plan = false) {
  const p = { id: newId(), thing: f.id, name: f.name, at: new Date().toISOString(), mins: 0, like: 0, kind: f.kind, place: f.place, sample: false };
  D.picks.push(p); RUN = { pick: p.id, thing: f.id, name: f.name, total: n * 60, end: Date.now() + n * 6e4, left: null, began: Date.now(), rung: false, plan };
  keepRun(); save(); wakeAudio(); landed = null; spins = 0; seenNow = []; lastTap = 'h1'; draw(); startBeat(); doingSheet(); say(`${f.name} started${n ? ', ' + minText(n) : ''}`);
}
function dropRun(count) { if (!count && RUN) D.picks = D.picks.filter(p => p.id !== RUN.pick); RUN = null; store.set('run', null); sleep(); tick(); }

/* ---------- Plan my hour: a few activities that fill the time ---------- */
let PLAN = store.get('plan'), draft = [], planFor = 60; // PLAN is the one being done, draft is the one being looked at
const keepPlan = () => store.set('plan', PLAN);
const planPool = () => D.things.filter(f => !f.paused && f.times.length && suits(f) && !skipped().includes(f.id));
const total = l => l.reduce((a, x) => a + x.mins, 0);
const any = a => a[Math.floor(Math.random() * a.length)];
function makePlan() {
  const pool = planPool(); let best = [], score = Infinity;
  for (let k = 0; k < 400 && score > .5; k++) {
    const bag = [...pool], list = []; let room = planFor;
    while (bag.length && room >= 5 && list.length < 6) {
      const f = bag.splice(Math.floor(Math.random() * bag.length), 1)[0], t = f.times.filter(n => n <= room); if (!t.length || (f.kind === 'screen' && list.at(-1)?.kind === 'screen')) continue;
      const m = any(t); list.push({ id: f.id, name: f.name, kind: f.kind, mins: m }); room -= m;
    }
    const s = room + (list.length < 2 ? 20 : 0) + Math.max(0, list.filter(x => x.kind === 'screen').length - 1) * 10; if (list.length && s < score) { best = list; score = s; }
  }
  draft = best;
}
function planSheet() {
  if (PLAN) return nextUp();
  if (RUN) return doingSheet();
  let at = Date.now(); const clock = t => new Date(t).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }), sum = total(draft);
  open('Plan my hour', `<fieldset><legend>How much time do you have?</legend>${seg('plan-for', { 30: '30 min', 60: '1 hour', 90: '1½ hours', 120: '2 hours' }, planFor)}</fieldset>
  ${draft.length ? `<ol class="ledger rows plan">${draft.map((x, i) => { const f = byId(x.id), li = row(f, `<h3>${esc(x.name)}</h3>`, `${clock(at)}, ${minText(x.mins)}`, `<button data-safe class="btn" data-do="planswap" data-id="${i}" aria-label="Swap ${esc(x.name)}">Swap</button>`, ''); at += x.mins * 6e4; return li; }).join('')}</ol><p id="plansum">${draft.length} ${draft.length === 1 ? 'activity' : 'activities'}, ${longText(sum)}. ${sum < planFor ? `That leaves ${longText(planFor - sum)} free.` : ''}</p><button data-safe class="btn" data-do="plannew">Make a new plan</button><button data-safe class="btn main big" data-foot data-do="planstart">Start</button>`
    : `<p class="empty">Nothing fits. Add activities with times, or check what the wheel is set to choose from.</p>`}`);
}
function swapStep(list, i, room) { // a different activity that fits in the same time
  const used = new Set(list.map(x => x.id)), near = [list[i - 1]?.kind, list[i + 1]?.kind], c = planPool().filter(f => !used.has(f.id) && f.times.some(t => t <= room)), calm = c.filter(f => f.kind !== 'screen' || !near.includes('screen')), f = any(calm.length ? calm : c); if (!f) return false;
  const fit = f.times.filter(t => t <= room), top = Math.max(...fit); list[i] = { id: f.id, name: f.name, kind: f.kind, mins: top }; return true;
}
function nextUp() {
  while (PLAN && PLAN.i < PLAN.steps.length && !byId(PLAN.steps[PLAN.i].id)) PLAN.i++;
  if (!PLAN) return; if (RUN) return doingSheet(); keepPlan(); tick();
  if (PLAN.i >= PLAN.steps.length) {
    const p = PLAN; PLAN = null; keepPlan(); tick();
    if (!p.done.length) return toast('That\'s the end of the plan.');
    open('Huzzah! You did the whole plan', `<div class="party" aria-hidden="true"></div><p>${p.done.length} ${p.done.length === 1 ? 'activity' : 'activities'}${total(p.done) ? ', ' + longText(total(p.done)) + ' in all' : ''}:</p>${helpList(p.done.map(x => esc(x.name) + (x.mins ? ', ' + minText(x.mins) : '')))}`, null, 'Done'); confetti(); fanfare(); return;
  }
  const x = PLAN.steps[PLAN.i], f = byId(x.id), rest = PLAN.steps.slice(PLAN.i + 1);
  open(`${PLAN.i ? 'Next up' : 'First up'}: ${x.name}`, `<p class="soft">${PLAN.i + 1} of ${PLAN.steps.length}, for ${minText(x.mins)}</p><div class="top2"><span class="thumb big">${PICS.has(f.id) ? `<img src="${PICS.get(f.id)}" alt="Your photo of ${esc(f.name)}">` : icon(KINDS[f.kind][1])}</span><p>${esc(f.note)}</p></div>${rest.length ? `<p class="small soft">Then ${esc(orList(rest.map(r => r.name)).replace(/ or (?=[^,]*$)/, ' and '))}.</p>` : ''}<div class="pair"><button data-safe class="btn" data-do="stepswap">Swap it</button><button data-safe class="btn" data-do="stepskip">Skip it</button></div><button class="link" data-do="planend">End the plan</button><button data-safe class="btn main big" data-foot data-do="stepgo">Start</button>`, null, 'Not yet');
}
function doingSheet() {
  const f = byId(RUN.thing), pic = PICS.get(RUN.thing), n = left(), over = RUN.total && !n;
  open(over ? 'Time\'s up!' : RUN.name, `<div id="doing">${over ? '<div class="party" aria-hidden="true"></div>' : ''}${RUN.total ? `<div class="ring"><svg viewBox="0 0 200 200" aria-hidden="true"><circle r="88" cx="100" cy="100" class="track"/><circle r="88" cx="100" cy="100" class="go" pathLength="1000" id="arc"/></svg><div><b id="tbig"></b><span id="tnote"></span></div></div>` : `<div class="ring"><div><b class="free">Have fun</b><span>Started at ${new Date(RUN.began).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}. Take as long as you like.</span></div></div>`}
  ${over ? `<p class="center">Nice job with ${esc(RUN.name)}.</p>` : pic || f?.note ? `<div class="top2">${pic ? `<span class="thumb big"><img src="${pic}" alt="Your photo of ${esc(RUN.name)}"></span>` : ''}<p>${esc(f?.note || '')}</p></div>` : ''}
  ${RUN.plan && PLAN ? `<p class="soft center">${PLAN.i + 1} of ${PLAN.steps.length} in your plan. ${PLAN.steps[PLAN.i + 1] ? 'Next: ' + esc(PLAN.steps[PLAN.i + 1].name) + '.' : 'This is the last one.'}</p>` : ''}
  ${RUN.total ? `<div class="pair">${over ? '' : `<button data-safe class="btn" data-do="pause">${RUN.left === null ? 'Pause' : 'Keep going'}</button>`}<button data-safe class="btn" data-do="plusfive">5 more minutes</button></div>` : ''}${over ? '' : '<button class="link" data-do="nevermind">Never mind, don\'t count it</button>'}</div><button data-safe class="btn main big" data-foot data-do="finish">I'm done</button>`, null, 'Hide', 'tall');
  if (over) confetti(); tick();
}
function confetti() { const p = $('.party', sheet); if (!p || motionNow() === 'off') return; for (let i = 0; i < 36; i++) { const d = document.createElement('i'); d.style.left = Math.random() * 100 + '%'; d.style.animationDelay = Math.random() * .7 + 's'; d.style.background = LOOKS[D.settings.look][1][i % LOOKS[D.settings.look][1].length]; p.append(d); } }
function startBeat() { clearInterval(beat); beat = setInterval(tick, 250); tick(); stayAwake(); }
function stayAwake() { if (RUN?.total && RUN.left === null && !RUN.rung && !awake) navigator.wakeLock?.request('screen').then(w => { awake = w; w.addEventListener('release', () => { awake = null; }); if (!RUN) w.release(); }).catch(() => {}); }
const sleep = () => { awake?.release().catch(() => {}); awake = null; };
let warned = null;
function tick() {
  const bar = $('#timer'); if (!RUN) { clearInterval(beat); bar.innerHTML = PLAN?.steps[PLAN.i] ? `<span>Next in your plan: <b>${esc(PLAN.steps[PLAN.i].name)}</b></span><button data-safe class="btn" data-do="plan">Open</button>` : ''; bar.dataset.for = ''; return; }
  const n = left(), text = !RUN.total ? 'going now' : !n ? 'time\'s up!' : mmss(n) + (RUN.left === null ? ' left' : ' left, paused');
  if (bar.dataset.for !== RUN.pick) { bar.dataset.for = RUN.pick; bar.innerHTML = '<span><b></b>: <span id="tleft"></span></span><button data-safe class="btn" data-do="doing">Open</button>'; }
  $('b', bar).textContent = RUN.name; if ($('#tleft').textContent !== text) $('#tleft').textContent = text;
  if ($('#tbig')) { $('#tbig').textContent = mmss(n); $('#tnote').textContent = !n ? '' : RUN.left === null ? 'left' : 'paused'; $('#arc').style.strokeDashoffset = 1000 * (1 - n / RUN.total); }
  if (!RUN.total || RUN.left !== null) return;
  if (D.settings.warn) for (const [at, min] of [[300, 600], [60, 180]]) if (RUN.total >= min && n <= at && n > at - 3 && warned !== RUN.pick + at) { warned = RUN.pick + at; ding(true, .5); navigator.vibrate?.(150); toast(`${minText(at / 60)} left.`); say(`${minText(at / 60)} left for ${RUN.name}`); }
  if (n || RUN.rung) return;
  const late = Date.now() - RUN.end > 60000; RUN.rung = true; keepRun(); sleep(); say(`Time's up for ${RUN.name}`);
  if (!late) { navigator.vibrate?.([400, 200, 400, 200, 400]); [0, 900, 1800].forEach(t => setTimeout(() => ding(true), t)); }
  if ($('#doing') || (!sheet.open && !tour.open && !spinning)) doingSheet();
}
function finish(quiet) {
  const r = RUN, p = D.picks.find(x => x.id === r.pick), spent = r.total ? r.total - left() : (Date.now() - r.began) / 1000;
  if (p) p.mins = !r.total && spent > 10800 ? 0 : Math.round(spent / 60);
  if (r.plan && PLAN) { PLAN.done.push({ name: r.name, mins: p?.mins || 0 }); PLAN.i++; keepPlan(); }
  dropRun(true); save(); draw(); if (quiet || !p) return;
  const yay = spent >= 60 ? cheers(p) : [];
  open(yay.length ? 'Huzzah!' : 'Nice!', `${yay.length ? '<div class="party" aria-hidden="true"></div>' : ''}<p><b>${esc(r.name)}</b>${p.mins ? `: ${minText(p.mins)}.` : '.'} That's ${times(picksOf(r.name).length)} so far.</p>${yay.length ? `<ul class="yay">${yay.map(t => `<li>${icon('star')}<span>${t}</span></li>`).join('')}</ul>` : ''}<p>How was it?</p><div class="faces">${[[3, 'M8 14q4 5 8 0'], [2, 'M8.5 15.500h7'], [1, 'M8 16.500q4-4 8 0']].map(([v, m]) => `<button data-safe class="btn" data-do="like" data-id="${v}" data-pick="${p.id}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500a9.5 9.5 0 1 0 0 19a9.5 9.5 0 1 0 0-19M9 9.500v.6M15 9.500v.6${m}"/></svg>${LIKES[v]}</button>`).join('')}</div>`, null, 'Skip');
  if (yay.length) { confetti(); fanfare(); say('Huzzah! ' + yay.join(' ')); }
  if (r.plan && PLAN) onClose = nextUp;
}

/* ---------- Sheets ---------- */
// A picture for feedback covers every word and photo, except parts marked data-safe. Mark only words the app wrote itself, never anything people type.
// SAFE: pop-ups with nothing personal in them. PLAIN: only the title is safe to show.
const SAFE = new Set(['More', 'Choose from', 'Want to see the wheel spin?', 'Help', 'What\'s new', 'About this app', 'Put it on your phone', 'Share this app', 'Restore this backup?', 'Remove the examples?', 'Erase everything?', 'Pick from ideas']);
const PLAIN = new Set(['Plan my hour', 'Vote on ideas', 'Add something fun', 'Every time, newest first', 'Take a photo', 'Huzzah! You did the whole plan']);
const allSafe = () => sheet.setAttribute('data-safe', '');
let submit = null, onClose = null;
function open(t, html, onSubmit, closeText = 'Close', size = '') {
  hush(); onClose = null; sheet.className = size; sheet.toggleAttribute('data-safe', SAFE.has(t)); sheet.dataset.what = SAFE.has(t) || PLAIN.has(t) ? t : 'One activity';
  sheet.innerHTML = `<div class="shead"><h2 id="sheet-title" tabindex="-1" ${PLAIN.has(t) ? 'data-safe' : ''}>${esc(t)}</h2>${speakBtn()}${talkBtn()}</div>${html}<div class="foot" data-safe>${closeText ? `<button data-safe class="btn" type="button" data-do="close">${closeText}</button>` : ''}</div>`;
  const form = sheet.querySelector('form'), main = form?.querySelector('.btn.big[type=submit]') || sheet.querySelector(':scope > .btn[data-foot]');
  if (main) { if (form?.contains(main)) { form.id ||= 'sheetform'; main.setAttribute('form', form.id); } main.classList.remove('big'); sheet.querySelector('.foot').append(main); }
  submit = onSubmit || null;
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0; $('#sheet-title').focus({ preventScroll: true });
}
const close = () => { if (sheet.open) sheet.close(); };
Vote.host({ open: (t, html) => open(t, html), toast });
let lastTap = null;
sheet.addEventListener('close', () => { if (sheet.open) return; /* already showing the next thing */ hush(); stopCamera(); sheet.innerHTML = ''; submit = null; const f = onClose; onClose = null; f?.();
  if (lastTap && !tour.open && !sheet.open) (app.querySelector(lastTap) || app.querySelector('h1'))?.focus({ preventScroll: true }); });
const ask = (t, text, yes, go, cls = 'main', no = 'Go back') => open(t.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'), `<form><p>${text}</p><button data-safe class="btn ${cls} big" type="submit">${yes}</button></form>`, () => { close(); go(); }, no);

/* ---------- Read aloud, with the phone's own voices ---------- */
const voice = window.speechSynthesis; let reading = 0;
const talkBtn = () => `<button class="speak" type="button" data-do="feedback" aria-label="Feedback">${icon('feedback')}</button>`;
const speakBtn = () => voice ? `<button class="speak" type="button" data-do="aloud" aria-label="Read this aloud">${icon('aloud')}</button>` : '';
function hush() { reading++; try { voice?.cancel(); } catch { /* nothing to stop */ } document.querySelectorAll('.now-reading').forEach(x => x.classList.remove('now-reading')); const b = $('.speak.on'); if (b) { b.classList.remove('on'); b.innerHTML = icon('aloud'); b.setAttribute('aria-label', 'Read this aloud'); } }
function aloud(b) {
  if (b.classList.contains('on')) return hush();
  hush(); const run = reading, box = b.closest('dialog, #toast') || $('main');
  const parts = [...box.querySelectorAll('h1,h2,h3,p,li,summary,dt,dd,legend,label,.ln')].filter(x => x.offsetParent && !x.classList.contains('sr') && !x.closest('.foot,.tfoot,.tbar,[aria-hidden=true]') && !x.parentElement.closest('p,label,legend,summary') && !(x.tagName === 'LI' && x.querySelector('h2,h3')));
  b.classList.add('on'); b.innerHTML = icon('stop'); b.setAttribute('aria-label', 'Stop reading');
  let i = 0; const next = () => {
    if (run !== reading) return; parts[i - 1]?.classList.remove('now-reading'); const p = parts[i++]; if (!p) return hush();
    const t = p.innerText.trim(); if (!t) return next();
    p.classList.add('now-reading'); p.scrollIntoView({ block: 'nearest' });
    const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.onend = next; u.onerror = () => { if (run === reading) hush(); }; voice.speak(u);
  }; next();
}

/* ---------- Setup wizard ---------- */
const COMMON = ['Take a walk', 'Swing', 'Go to the park', 'Exercise', 'Coloring', 'Board game', 'Read a book', 'Massage', 'Gardening', 'Rake leaves', 'Minecraft', 'Halo', 'Xbox', 'Puzzle'];
let wiz = 0;
function wizard(n = 0) {
  wiz = n;
  const s = D.settings, end = 4, bar = `<p class="soft small">Step ${n + 1} of ${end + 1}${n ? ' <button class="link inline wback" type="button" data-do="wizback">Back</button>' : ''}</p><progress max="${end + 1}" value="${n + 1}" aria-hidden="true"></progress>`, mine = D.things.filter(f => !f.sample).map(f => same(f.name));
  const P = [
    ['Welcome to Fun Roulette', '<p>Bored, or can\'t decide? Tap Spin and the app picks one thing to do, and for how long.</p><ul class="tips"><li>Less deciding, more doing.</li><li>A short time makes it easier to start, like 10 minutes of raking.</li><li>You find out what you really like over time.</li></ul>', 'Set it up'],
    ['What do you like to do?', `<p>Tap any. You can add your own, with photos, after this.</p><fieldset><legend class="sr">Activities</legend>${chips('idea', COMMON.filter(c => !mine.includes(same(c))).map(c => [c, c]))}</fieldset>`, 'Next'],
    ['Countdown', `<p>When an activity has a time, a big countdown shows how much is left.</p><label class="check"><input type="checkbox" name="warn" ${s.warn ? 'checked' : ''}><span>Give me a heads-up<span class="hint">A soft ding with 5 minutes and 1 minute left, so stopping isn't a surprise.</span></span></label>`, 'Next'],
    ['Pick your colors', `<p>Tap one to see it. You can change it any time in Settings.</p>${themePick('set-')}`, 'Next'],
    ['Make it comfortable', `${textPick('set-')}<fieldset><legend>Wheel motion</legend>${radios('motion', MOTION, s.motion)}</fieldset><label class="check"><input type="checkbox" name="sound" ${s.sound ? 'checked' : ''}><span>Play sounds when the wheel spins</span></label>`, 'Finish']][n];
  open(P[0], `${bar}<form>${P[1]}<button data-safe class="btn main big" type="submit">${P[2]}</button></form>`, d => {
    if (n === 1) addIdeas(d.getAll('idea'));
    if (n === 2) s.warn = !!d.get('warn');
    if (n === 4) { s.motion = d.get('motion'); s.sound = !!d.get('sound'); }
    save(); if (n < end) return wizard(n + 1);
    close();
  }, n ? 'Finish later' : 'Skip setup');
  allSafe(); sheet.dataset.what = 'Setup';
  onClose = () => { D.seen.wizard = true; save(); tab = 'spin'; draw('h1'); maybeTour(); };
}

/* ---------- Walkthroughs ---------- */
const TOURS = {
  all: { name: 'The whole app', steps: [
    ['h1', 'Can\'t decide what to do?', 'Let the wheel decide. It only shows colors, one slice for each activity, so there\'s nothing to weigh up first.', 'spin'],
    ['.hero .btn.main', 'Tap Spin', 'The wheel lands on a color, then shows you one thing to do and for how long. Spin again as often as you like.', 'spin'],
    ['.chip', 'Only have 10 minutes?', 'Tell the wheel how much time you have, inside or outside, and whether screens are okay. It can check the weather too.', 'spin'],
    ['.chip[data-do=plan]', 'Have a whole hour?', 'Plan my hour lines up a few activities to fill the time, and takes you from one to the next.', 'spin'],
    ['nav [data-id=add]', 'Add what you like', 'Type anything, pick from ideas, or snap a photo of a toy. It goes on the wheel right away.', 'spin'],
    ['.ledger > :first-child, .empty', 'See everything', 'Tap Do it to start without spinning. The three dots have the photo, the reminder and Edit.', 'things'],
    ['#top > :first-child, .empty', 'See what you love', 'Everything you start is counted here, with how long you spent.', 'fun'],
    ['header .tools', 'Help is always here', 'The question mark has Help. The speech bubble is for feedback, and the music note turns sound on. More has a vote on new ideas.', 'spin']] },
  spin: { name: 'Spinning', steps: [
    ['h1', 'Let the wheel decide', 'There are only colors, so there\'s nothing to weigh up. Tap one button and you have an answer.'],
    ['.hero .btn.main', 'One big button', 'Tap Spin to land on something to do. Not today keeps it off the wheel until tomorrow.'],
    ['.chip', 'Only if you want to', 'Choose by time, place or kind. Leave it alone and everything has a chance.']] },
  things: { name: 'Your activities', steps: [
    ['h1', 'Everything you could do', 'If it\'s on this screen and not put away, it can come up on the wheel.'],
    ['.ledger > :first-child, .empty', 'Do it, or open the three dots', 'Add a photo, write a reminder, or put something away when a toy is lost or needs batteries.'],
    ['nav [data-id=add]', 'Add more', 'Pick more than one time for an activity, and the wheel will surprise you.']] },
  fun: { name: 'My fun', steps: [
    ['h1', 'See what you really like', 'Everything you start is counted here. Spins you skip aren\'t.'],
    ['#top > :first-child, .empty', 'Favorites rise to the top', 'After each one, say how it was. In Settings, you can make what you love come up more often.']] }
};
let T = null;
function tourTab(t) { if (tab !== t || landed) { tab = t; landed = null; draw(); } }
function startTour(k) { close(); if (spinning) return; tourTab(TOURS[k].steps[0][3] || k); T = { k, i: 0 }; showTour(); }
function maybeTour() { if (sheet.open || tour.open || !D.seen.wizard) return; if (!D.seen.all) startTour('all'); }
function showTour() {
  hush();
  const whole = T.k === 'all', list = whole ? TOURS.all.steps : TOURS[T.k].steps.filter(s => app.querySelector(s[0])), s = list[T.i];
  if (whole) tourTab(s[3]);
  document.querySelectorAll('.spot').forEach(e => e.classList.remove('spot'));
  const el = app.querySelector(s[0]) || app.querySelector('h1'); el.classList.add('spot');
  scrollTo(0, el.closest('nav, header') ? 0 : Math.max(0, el.getBoundingClientRect().top + scrollY - 90));
  tour.className = el.getBoundingClientRect().top > innerHeight * .45 ? 'up' : ''; // never cover what it's pointing at
  const last = T.i === list.length - 1;
  tour.innerHTML = `<div class="tbar" data-safe><h2>Walkthrough</h2>${speakBtn()}${talkBtn()}<button class="speak" type="button" data-do="tourend" aria-label="Close">${icon('close')}</button></div><progress max="${list.length}" value="${T.i + 1}" aria-hidden="true"></progress><div class="tstep"><h3 id="tour-title" tabindex="-1">${s[1]}</h3><p id="tour-text">${s[2]}</p></div><div class="tfoot" data-safe><button class="btn" type="button" data-do="tourback" ${T.i ? '' : 'disabled'}>Back</button><p>${T.i + 1} of ${list.length}</p><button class="btn main" type="button" data-do="tournext">${last ? 'Finish' : 'Next'}</button></div>`;
  if (!tour.open) tour.showModal(); $('#tour-title').focus(); T.last = last;
}
// A tap on a short message closes it, and never reaches what is behind it. So does Escape.
$('#toast').addEventListener('click', e => { if (!e.target.closest('button')) { e.stopPropagation(); toastOff(); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) toastOff(); });
// "Press back again to leave" finds its place the same way. back.js makes it the first time it is needed.
const noteWatch = new MutationObserver(() => { const note = $('#backnote'); if (!note) return; noteWatch.disconnect(); const put = () => { if (note.className) place(note); }; new MutationObserver(put).observe(note, { attributeFilter: ['class'] }); put(); });
noteWatch.observe(document.body, { childList: true });
tour.addEventListener('close', () => { hush(); const whole = T?.k === 'all'; if (T) { D.seen[T.k] = true; save(); T = null; } document.querySelectorAll('.spot').forEach(e => e.classList.remove('spot')); if (whole) tourTab('spin'); scrollTo(0, 0); app.querySelector('h1')?.focus({ preventScroll: true });
  if (whole && !D.seen.setup && !installed() && !window.claude) { D.seen.setup = true; save(); installSheet(); } });

/* ---------- Help ---------- */
const HELP = {
  spin: ['Spin', ['Tap <b>Spin</b> and the wheel lands on one thing to do.', 'If it has more than one time, the wheel picks the time too.', '<b>Let\'s do it</b> asks you to confirm and shows how many times you\'ve done it. You can change the minutes first.', '<b>Spin again</b> has no limit. You won\'t see the same thing twice until you\'ve seen them all.', '<b>Not today</b> takes something off the wheel until tomorrow.', 'The button under Spin narrows the wheel by how much time you have, inside or outside, and what kind. <b>No screens</b> leaves out video games and shows.', 'Having a hard day? Choose <b>Something calm</b> there. It starts with your Relax activities. To add another, tap its three dots, <b>Edit</b>, <b>More choices</b>, then <b>This one is calm</b>. The app doesn\'t save how you feel.', '<b>My usual</b> skips the wheel. It\'s what you do most, once you\'ve done it twice. To choose it yourself, open <b>Activities</b>, tap the three dots, then <b>Make this my usual</b>. It hides while that activity is put away, set to Not today or outside in bad weather.', 'The wheel has one even slice for each activity that can come up. Add something and it gets another slice. The colors don\'t mean anything, so no slice is better than another.', 'If the wheel doesn\'t turn, your phone may be set to less motion. Choose Full spin or Gentle spin in Settings, under Sound and motion.']],
  plan: ['Plan my hour', ['Tap <b>Plan my hour</b> under Spin and choose 30 minutes to 2 hours. It picks a few activities that fill the time.', '<b>Swap</b> changes one. <b>Make a new plan</b> changes them all.', 'It uses the same choices as the wheel, so No screens or Inside works here too. Two screens never come one after the other.', 'Only activities with a set time are used.', 'When one ends, the next comes up. You can swap it, skip it, wait a bit, or end the plan.']],
  weather: ['Weather check', ['Turn it on in Settings, or in the button under Spin. It\'s off until you do.', 'When it\'s raining, stormy, very windy, or feels like 95°F or more or 15°F or less, outside activities come off the wheel. <b>Show outside anyway</b> puts them back.', 'Snow is okay unless it\'s heavy. You can change that in Settings.', 'It looks at the weather now, not later today, and checks again after an hour. Look outside before you go.', 'If it can\'t get the weather, nothing is taken off the wheel.']],
  time: ['Countdown', ['Tap <b>Start</b> and a big countdown shows how much time is left.', '<b>Hide</b> closes it, but it keeps counting at the top of the screen.', 'You get a soft ding with 5 minutes and 1 minute left. You can turn that off in Settings, under Countdown.', 'Tap <b>5 more minutes</b> or <b>Pause</b> any time.', 'Keep the app open so it can ring. If the phone is locked or the app is closed, it can\'t make a sound, but it still knows when time is up.', '<b>I\'m done</b> asks how it was. You can skip that.', 'Started something by mistake? <b>Never mind</b> takes it back out of your count.']],
  things: ['Activities', ['Tap <b>Add</b> to type something, or <b>Pick from ideas</b> for a list to tap.', 'Pick one time, a few times, or none. For something else, like 25 minutes, open <b>Edit</b>.', 'Behind the <b>three dots</b>, add a photo of a toy or a place. It shows when the wheel lands on it.', 'A <b>reminder</b> can say where something is, who to ask, or how to start.', '<b>Put away for now</b> keeps something off the wheel, like a toy that needs batteries.', 'Search finds words in names and reminders.']],
  fun: ['My fun', ['Everything you start counts as one time.', 'Longer bars are things you do more. The time under the count is how long you\'ve spent.', 'You get a <b>Huzzah</b> when you try something new, do something you haven\'t done in two weeks, get moving, or take a break from screens.', '<b>Little goals</b> are for the week: try something new, get moving 3 times, and do 5 things off screen. They start fresh on Sunday, and nothing is lost if you miss one. You can hide them in Settings.', 'Getting moving counts exercise, plus playing or yard work outside.', '<b>See every time</b> lets you remove one.', 'To make what you love come up more often, open Settings, then <b>Favorites</b>.']],
  settings: ['Settings', ['Tap a setting to open it. The words beside it show how it\'s set now.', '<b>Colors</b> has six themes, light and dark, and high contrast. <b>System</b> follows your phone. <b>Text</b> has four sizes and three kinds of lettering.', 'The <b>letter A with sound waves</b> reads a screen aloud in your phone\'s own voice. Tap it again to stop.', '<b>Setup and walkthroughs</b> runs the setup wizard or any walkthrough again.', '<b>Backup and erase</b> saves everything, photos included, to a file. Clearing your browser\'s data erases what isn\'t backed up.']],
  vote: Vote.topic('Open <b>More</b>, then <b>Vote on ideas</b>.'),
  back: ['The Back button', ['Your phone\'s <b>Back</b> button closes what\'s open, or goes back one screen. If you typed something, it asks first. On the Spin screen, press it twice to leave.']],
  feedback: ['Feedback', ['Tap the <b>speech bubble</b> on any screen or pop-up. It opens on top, so you don\'t lose your place.', 'It can say which screen you were on, and include a picture of it. Tap the picture to see all of it first. Words and photos are covered, and it goes only if you tick its box.']],
  privacy: ['Privacy', ['Your activities, photos and history stay on this phone. There are no accounts, ads or tracking.', 'If you turn on the weather check, your general area, rounded to about 7 miles, is sent to Open-Meteo to get the weather. The app doesn\'t keep it.', 'If you send feedback, it includes your stars, your comment, the app\'s version and a random number that stays the same for this app on this phone. It also says which screen you were on and your colors, text and sound settings, unless you untick that. A picture of the screen goes only if you tick its box, with words and photos covered. Feedback doesn\'t include your name or email.', Vote.privacy]],
  updates: ['Installing and updates', ['Open <b>More</b>, then <b>Put it on your phone</b>. It then works without a signal.', 'When there\'s an update, a message shows your version, the new one and the main change. It installs when you tap <b>Update now</b>, and your activities stay as they are.']]
};
function helpSheet() {
  const first = HELP[tab] ? tab : 'spin', topics = [first, ...Object.keys(HELP).filter(x => x !== first)];
  const list = topics.map((x, i) => `<details name="help"><summary>${HELP[x][0]}${i ? '' : ' (this screen)'}</summary><div class="in">${helpList(HELP[x][1])}${TOURS[x] ? `<button data-safe class="btn" data-do="tour" data-id="${x}">Walk me through it</button>` : ''}</div></details>`).join('');
  open('Help', `<p class="soft">Version ${VERSION}</p><button data-safe class="btn main big" data-do="tour" data-id="all">Show me around</button><label class="sr" for="hs">Search Help</label><input id="hs" type="search" autocomplete="off" placeholder="Search Help"><div id="hl">${list}</div><div class="menu" id="hm"><button data-safe class="btn" data-do="news">What's new</button><button data-safe class="btn" data-do="setup">Put it on your phone</button><button data-safe class="btn" data-do="feedback">Feedback</button><button data-safe class="btn" data-do="credits">About this app</button></div>`);
  const plain = t => t.replace(/<[^>]+>/g, '').toLowerCase();
  $('#hs').oninput = e => {
    const q = same(e.target.value); $('#hm').hidden = !!q; if (!q) { $('#hl').innerHTML = list; return; }
    const hits = [...topics.map(x => [HELP[x][0], HELP[x][1].filter(t => plain(HELP[x][0] + ' ' + t).includes(q))]), ...APP.notes.map(n => ['Version ' + n.version, n.items.filter(t => plain(t).includes(q)).map(esc)])].filter(h => h[1].length);
    $('#hl').innerHTML = hits.map(h => `<h3>${h[0]}</h3>${helpList(h[1])}`).join('') || '<p>Nothing found. Try a different word.</p>'; say(hits.length ? 'Results shown' : 'Nothing found');
  };
}
const helpList = l => `<ul class="tips">${l.map(t => `<li>${t}</li>`).join('')}</ul>`;
const creditsSheet = () => open('About this app', `<p style="font-size:1.15rem"><b>Made by Jim Perry and Claude.</b></p><dl class="facts"><div><dt>Jim Perry</dt><dd>The idea, the decisions and the testing</dd></div><div><dt>Claude</dt><dd>The design, code and writing. Claude is an AI made by Anthropic.</dd></div></dl>
  <p class="small">With thanks to <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> for weather data, shared under CC BY 4.0, and the makers of the Atkinson Hyperlegible and Lexend fonts. Halo, Minecraft and Xbox are trademarks of Microsoft. This app isn't connected with Microsoft. Read aloud icon by Microsoft, from Fluent System Icons.</p>${APP.more ? `<p><a class="btn" href="${esc(APP.more)}" target="_blank" rel="noopener">See all our apps</a></p>` : ''}<p class="soft small">Fun Roulette, version ${VERSION}</p>`);

/* ---------- Feedback and ratings: kept on the phone until they have been received ---------- */
const phoneId = () => { let p = store.get('phone'); if (!p) store.set('phone', p = newId()); return p; };
const WORDS5 = ['', 'Not good', 'Could be better', 'It’s okay', 'Good', 'Love it'];
// It has a window of its own, on top of everything, so nothing half typed underneath is lost.
const feed = $('#kfeed'), LEFT_OUT = '#update, #toast, #say, #kfeed, #leave, #backnote, .working, .sr';
let about = '', shot = ''; // from the screen Feedback was opened on, and kept for Send another
// Words about the app, never about the person: no names and nothing people typed.
function whereText() {
  const s = D.settings, at = tour.open ? 'Walkthrough' : sheet.open ? sheet.dataset.what : tab === 'spin' && landed ? 'The answer' : { things: 'Activities', fun: 'My fun', settings: 'Settings' }[tab] || 'Spin';
  return `Screen: ${at}. Theme: ${LOOKS[s.look][0]}, ${{ phone: 'System', light: 'Light', dark: 'Dark' }[s.mode]}${s.contrast ? ', high contrast' : ''}. Text: ${TEXTS[s.text]}, ${{ plain: 'Standard', atkinson: 'Atkinson', lexend: 'Lexend' }[s.font]}. Wheel motion: ${MOTION[s.motion]}. Sound ${s.sound ? 'on' : 'off'}.`;
}
function fillFeed(html, closeText, extra = '') {
  feed.innerHTML = `<div class="shead"><h2 id="kfeed-title" tabindex="-1">Feedback</h2>${speakBtn()}</div>${html}<div class="foot"><button class="btn" type="button" data-do="feedclose">${closeText}</button>${extra}</div>`;
  if (!feed.open) feed.showModal(); feed.scrollTop = 0; $('#kfeed-title').focus({ preventScroll: true });
}
function feedbackSheet() {
  if (Working.on) return; hush();
  if (!feed.open) { about = whereText(); shot = Snapshot.take(LEFT_OUT) ? Snapshot.data() : ''; }
  const had = store.get('stars') || 0, waiting = (store.get('outbox') || []).length;
  fillFeed(`<form id="fb"><fieldset class="stars"><legend>How do you like it?</legend>${[1, 2, 3, 4, 5].map(n => `<label><input type="radio" name="stars" value="${n}" ${n === had ? 'checked' : ''}><span class="sr">${n} ${n === 1 ? 'star' : 'stars'}: ${WORDS5[n]}</span>${icon('star')}</label>`).join('')}<output>${had ? WORDS5[had] : 'Tap a star'}</output></fieldset>
    <fieldset><legend>What would you like to tell us?</legend>${seg('kind', { Idea: 'Idea', Problem: 'Problem', Question: 'Question', Comment: 'Comment' }, 'Idea')}</fieldset>
    <label>Comment <span class="soft">(optional)</span><textarea name="comment" rows="3" maxlength="1000"></textarea></label>
    <label class="check"><input type="checkbox" name="about" checked><span>Include where I was in the app<span class="hint">${esc(about)}</span></span></label>
    ${shot ? `<div class="snapped"><label class="check"><input type="checkbox" name="picture"><span>Add this picture of the screen<span class="hint">Tap the picture to see all of it. Words and photos are covered.</span></span></label><button class="peek" type="button" aria-label="Show the whole picture" aria-expanded="false"><img src="${shot}" alt="The screen you were on"></button></div><p class="soft small">Add the picture only if it helps show what you’re telling us about.</p>` : ''}
    <p class="error" role="alert"></p><p class="soft small">Sends your stars, comment, the app’s version and a random number for this phone. No name or email.${waiting ? ` ${waiting} waiting to be sent.` : ''}</p></form>`, 'Cancel', '<button class="btn main" type="submit" form="fb">Send</button>');
  const peek = $('.peek', feed); peek?.addEventListener('click', () => { const big = peek.classList.toggle('big'); feed.scrollTop = 0; peek.setAttribute('aria-expanded', big); peek.setAttribute('aria-label', big ? 'Make the picture small again' : 'Show the whole picture'); });
}
feed.addEventListener('close', () => { if (!feed.open) { hush(); feed.innerHTML = ''; } });
feed.addEventListener('input', e => { if (e.target.name === 'stars') $('output', feed).textContent = WORDS5[e.target.value]; });
feed.addEventListener('submit', async e => {
  e.preventDefault(); e.stopPropagation(); // the listener for the other forms isn't for this one
  const d = new FormData(e.target), tell = t => { const p = $('.error', feed); p.textContent = t; p.scrollIntoView({ block: 'nearest' }); }, had = store.get('stars') || 0, stars = +d.get('stars') || 0, comment = d.get('comment').trim();
  if (!comment && (!stars || stars === had)) return tell(stars ? 'Change your stars or add a comment.' : 'Tap a star or write a comment.');
  const m = { app: APP.id, id: newId(), phone: phoneId(), version: APP.version, stars: stars === had ? 0 : stars, kind: comment ? d.get('kind') : 'Rating', comment, admin: false, ...(d.get('about') ? { details: about } : {}) };
  const box = store.get('outbox') || [], keep = x => store.set('outbox', [...box, x].slice(-20)), wants = shot && d.get('picture'), whole = wants && keep({ ...m, picture: shot });
  if (!whole && !keep(m)) return tell('This phone wouldn’t save it. Check that private browsing is off.'); // when space is low, the words are kept without the picture
  if (stars) store.set('stars', stars);
  Working.show('Sending…'); const left = await sendBox();
  fillFeed('<p>Is there anything else you’d like to tell us?</p><button class="btn main big" type="button" data-do="feedback">Send another</button>', 'Done');
  Working.done(left ? 'Saved. It will be sent later, by itself.' : wants && !whole ? 'Sent, but without the picture. This phone is low on space.' : 'Sent. Thank you!');
});
let sending = null;
const sendBox = () => sending ||= (async () => {
  let box = store.get('outbox') || [];
  while (APP.inbox && box.length) {
    let ok = false, reply = null; try { const r = await fetch(APP.inbox, { method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(box[0]), signal: AbortSignal.timeout(20000) }); reply = await r.json(); ok = reply.ok === true; } catch { /* no signal */ }
    if (!ok && box[0].picture && /too long/i.test(reply?.error || '')) { delete box[0].picture; store.set('outbox', box); continue; } // the words matter more than the picture
    if (!ok) break; const id = box[0].id; box = (store.get('outbox') || []).filter(m => m.id !== id); store.set('outbox', box);
  }
  return box.length;
})().finally(() => { sending = null; });
addEventListener('online', () => sendBox());

/* ---------- Installing, sharing and backup ---------- */
let offerInstall = null;
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
function installHtml() {
  if (installed()) return '<p>It\'s already installed. You\'re using it now.</p>';
  if (window.claude) return '<p>Installing works once the app is on its own web address.</p>';
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), android = /Android/.test(ua);
  const W = [['Android phone', ['Open this page in Chrome.', 'Tap the three dots at the top right.', 'Tap <b>Add to Home screen</b> or <b>Install app</b>.', 'Tap <b>Install</b>.'], android], ['iPhone or iPad', ['Open this page in Safari.', 'Tap the Share button, the square with an arrow pointing up.', 'Scroll down and tap <b>Add to Home Screen</b>.', 'Tap <b>Add</b>.'], ios], ['Computer', ['Open this page in Chrome or Edge.', 'Click the install icon at the right end of the address bar.', 'Click <b>Install</b>.'], !ios && !android]];
  return `<p>It opens from its own icon and works without a signal.${ios ? ' Do this before you add your activities, because the installed app keeps its own list.' : ''}</p>${offerInstall ? '<button data-safe class="btn main big" data-do="install">Install now</button>' : ''}${W.sort((a, b) => b[2] - a[2]).map(w => `<h2>${w[0]}</h2><ol class="tips">${w[1].map(t => `<li>${t}</li>`).join('')}</ol>`).join('')}`;
}
async function install() { const o = offerInstall; if (!o) return; offerInstall = null; o.prompt(); try { await o.userChoice; } catch { /* closed */ } draw('h1'); }
addEventListener('beforeinstallprompt', e => { e.preventDefault(); offerInstall = e; });
addEventListener('appinstalled', () => { offerInstall = null; toast('Installed. Look for Fun Roulette on your Home Screen.'); });
function installSheet() { open('Put it on your phone', installHtml().replace(/<(\/?)h2>/g, '<$1h3>'), null, installed() ? 'Close' : 'Not now'); }
async function send(t, text) {
  if (navigator.share && !window.claude) { try { await navigator.share({ title: t, text, url: APP.url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text + ' ' + APP.url); toast('Copied. Paste it into a message.'); } catch { toast(APP.url); }
}
const shareSheet = () => open('Share this app', '<img class="qr" src="qr.svg" alt="QR code that opens Fun Roulette" width="230" height="230"><p class="center">Someone nearby can point their camera at this. Your activities and photos aren\'t shared.</p><button data-safe class="btn main big" data-foot data-do="sharelink">Send the link</button>');
const asData = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(b); });
async function backup() {
  if (window.claude) return toast('Backups work once the app is on its own web address.');
  const pics = {}; try { for (const [id, b] of await photos.all()) pics[id] = await asData(b); } catch { toast('The photos couldn\'t be read, so they\'re not in this backup.'); }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: APP.id, version: VERSION, data: D, photos: pics })], { type: 'application/json' })); a.download = `fun-roulette-backup-${iso()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); toast('Backup saved to your downloads.');
}
async function restore(file) {
  try {
    const x = JSON.parse(await file.text()); if (x?.app !== APP.id || !Array.isArray(x.data?.things)) throw 0;
    const d = tidy(x.data); ask('Restore this backup?', `It has ${d.things.length} activities and ${d.picks.length} times done. They replace what's on this phone now.`, 'Restore', () => Working.run('Bringing back your backup…', async () => {
      const old = D, pics = []; let lost = 0, kept = false; d.seen.samples = true;
      for (const f of d.things) if (f.pic) { try { const [, b64] = /^data:image\/jpeg;base64,([\w+/=]+)$/.exec(x.photos?.[f.id]) || []; if (!b64) throw 0; pics.push([f.id, new Blob([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], { type: 'image/jpeg' })]); } catch { f.pic = false; lost++; } }
      const keep = () => kept = store.set('data', d);
      let room = true; try { await photos.open(); } catch { room = false; } // some private windows can't keep photos at all
      if (!room) { lost += pics.length; for (const f of d.things) f.pic = false; keep(); }
      else try { await photos.replace(pics, keep); } catch { if (kept) store.set('data', old); kept = false; }
      if (!kept) return Working.fail('This backup couldn’t be brought back. The phone may be out of room. Nothing was changed.');
      PLAN = null; keepPlan(); if (RUN) dropRun(); else tick();
      D = d; canSave = true; landed = null; draw('h1'); toast(lost ? `Restored, but ${lost} ${lost === 1 ? 'photo' : 'photos'} couldn’t be.` : 'Restored.');
    }, 120));
  } catch { toast('That isn\'t a Fun Roulette backup file.'); }
}

/* ---------- Taps ---------- */
const later = f => { save(); draw(f); };
const toast2 = t => { let e = $('#shsay'); if (!e) { e = document.createElement('p'); e.id = 'shsay'; e.className = 'error'; e.setAttribute('role', 'alert'); $('.foot', sheet).before(e); } e.textContent = t; }; // a message inside an open sheet
const stepBy = (b, dir) => { const i = $('#' + b.dataset.id), n = Math.round(+i.value) || 0; i.value = clamp(dir < 0 ? (n <= 5 ? n - 1 : Math.ceil(n / 5) * 5 - 5) : n < 5 ? n + 1 : Math.floor(n / 5) * 5 + 5, 0, MAX); say(i.value + ' minutes'); };
const DO = {
  tab: b => go(b.dataset.id), spin, skipspin: () => spin.reveal?.(), motion: b => { D.settings.motion = b.dataset.id; save(); lastTap = null; onClose = spin; close(); },
  begin: b => { const f = byId(b.dataset.id); if (RUN) return ask(`Finish ${esc(RUN.name)}?`, 'It\'s still going. Finish it, then start this one.', 'Finish it', () => { finish(true); beginSheet(f, landed === f ? mins : pickAny(f)); }); beginSheet(f, landed === f ? mins : pickAny(f)); },
  doing: () => RUN && doingSheet(), finish: () => finish(), pause: () => { if (RUN.left === null) { RUN.left = left(); sleep(); } else { RUN.end = Date.now() + RUN.left * 1000; RUN.left = null; wakeAudio(); stayAwake(); } keepRun(); doingSheet(); },
  plusfive: () => { const n = left() + 300; RUN.total += 300; if (RUN.left === null) RUN.end = Date.now() + n * 1000; else RUN.left = n; RUN.rung = false; keepRun(); wakeAudio(); stayAwake(); doingSheet(); say('5 more minutes'); },
  nevermind: () => { const plan = RUN.plan && PLAN; if (plan) { PLAN.i++; keepPlan(); } dropRun(); save(); close(); draw('h1'); toast('OK. It wasn\'t counted.'); if (plan) nextUp(); },
  plan: () => { if (spinning) return; if (!PLAN && !RUN) makePlan(); planSheet(); }, plannew: () => { makePlan(); planSheet(); say('New plan'); },
  planswap: b => { const i = +b.dataset.id; if (swapStep(draft, i, draft[i].mins + planFor - total(draft))) { planSheet(); $(`[data-do=planswap][data-id="${i}"]`)?.focus(); say(draft[i].name + ' swapped in'); } else toast2('There\'s nothing else that fits there.'); },
  planstart: () => { PLAN = { steps: draft, i: 0, done: [] }; keepPlan(); const x = PLAN.steps[0]; startIt(byId(x.id), x.mins, true); },
  stepgo: () => { const x = PLAN.steps[PLAN.i]; startIt(byId(x.id), x.mins, true); }, stepskip: () => { PLAN.i++; if (PLAN.i >= PLAN.steps.length) close(); nextUp(); },
  stepswap: () => { if (swapStep(PLAN.steps, PLAN.i, PLAN.steps[PLAN.i].mins)) nextUp(); else toast2('There\'s nothing else that fits there.'); }, planend: () => { PLAN = null; keepPlan(); tick(); close(); draw('h1'); toast('The plan is over. What you did still counts.'); },
  skyok: () => { skyOk = !skyOk; showSky(); },
  like: b => { const p = D.picks.find(x => x.id === b.dataset.pick); if (p) p.like = +b.dataset.id; save(); draw(); close(); toast('Saved.'); },
  nottoday: b => { D.skip = { day: iso(), ids: [...skipped(), b.dataset.id] }; const n = byId(b.dataset.id).name; landed = null; save(); if (wheelThings().length) { spin(); toast(n + ' is off until tomorrow.'); } else draw('h1'); },
  unskip: () => { D.skip = { day: '', ids: [] }; close(); later('h1'); }, clearfilters: () => { filter = { time: 0, place: 'any', kind: 'any' }; if (badOut() && !wheelThings().length) skyOk = true; D.skip = { day: '', ids: [] }; later('h1'); },
  makeusual: b => setUsual(byId(b.dataset.id)), notusual: () => setUsual(null), menu: b => menuSheet(byId(b.dataset.id)), edit: b => edit(byId(b.dataset.id)), photofor: b => { edit(byId(b.dataset.id)); cameraSheet(); }, addphoto: () => edit(null, $('#have')?.value.trim() || ''), ideas: ideasSheet,
  camera: () => { keepForm(); cameraSheet(); }, shutter, nophoto: () => { keepForm(); setPhoto(null); editSheet(); },
  unpause: b => { const f = byId(b.dataset.id); f.paused = false; close(); later('h1'); toast(f.name + ' is back on the wheel.'); }, putaway: b => { const f = byId(b.dataset.id); f.paused = true; close(); landed = null; later('h1'); toast(f.name + ' is put away.'); },
  remove: b => { const f = byId(b.dataset.id); ask(`Remove ${esc(f.name)}?`, 'It comes off your list, with its photo. What you\'ve already done stays in My fun.', 'Remove', () => { D.things = D.things.filter(x => x !== f); photos.drop(f.id).catch(() => {}); landed = null; later('h1'); }, 'danger'); },
  unpick: b => { if (RUN?.pick === b.dataset.id) return toast('That one is still going.'); D.picks = D.picks.filter(p => p.id !== b.dataset.id); save(); draw(); historySheet(); },
  help: helpSheet, news: () => newsSheet(), setup: installSheet, credits: creditsSheet, apps: () => { const a = document.createElement('a'); a.href = APP.more; a.target = '_blank'; a.rel = 'noopener'; a.click(); }, feedback: feedbackSheet, feedclose: () => feed.close(), vote: () => Vote.show(), share: shareSheet, sharelink: () => send('Fun Roulette', 'Can\'t decide what to do? Spin for it:'),
  moresheet: moreSheet, addsheet: () => { if (!spinning) addSheet(); }, filtersheet: filterSheet, set: b => setSheet(b.dataset.id), history: historySheet, keepsamples: () => { D.seen.exnote = true; later('h1'); toast('You can remove them later in Settings.'); },
  tour: b => startTour(b.dataset.id), tournext: () => { if (T.last) tour.close(); else { T.i++; showTour(); } }, tourback: () => { T.i--; showTour(); }, tourend: () => tour.close(),
  loadsamples: () => { close(); loadSamples(); landed = null; later('h1'); toast('Examples added.'); },
  clearsamples: () => ask('Remove the examples?', 'Your own activities and history stay.', 'Remove the examples', () => { if (RUN && byId(RUN.thing)?.sample) dropRun(); clearSamples(); if (PLAN?.steps.some(x => !byId(x.id))) { PLAN = null; keepPlan(); } tick(); D.seen.exnote = true; landed = null; seenNow = []; later('h1'); toast('Examples removed.'); }),
  aloud, install,
  sound: () => { const s = D.settings; s.sound = !s.sound; save(); const y = scrollY; if (!spinning) { draw('#sound'); scrollTo(0, y); } if (s.sound) ding(); else $('#sound').classList.add('flash'); toast(s.sound ? 'Sound is on.' : 'Sound is off.'); },
  wizard: () => wizard(0), wizback: () => wizard(wiz - 1), close, backup: () => Working.run('Making the backup…', backup, 120), checkupdate: () => checkUpdate(true), update: applyUpdate, later: () => { $('#update').innerHTML = ''; },
  less: b => stepBy(b, -1), moretime: b => stepBy(b, 1),
  erase: () => ask('Erase everything?', 'Every activity, photo and all history on this phone will be gone. This can\'t be undone unless you saved a backup.', 'Erase everything', () => { photos.clear().catch(() => {}); PLAN = null; keepPlan(); dropRun(); SKY = null; store.set('sky', null); store.set('damaged', null); D = fresh(); D.seen.samples = true; landed = null; save(); tab = 'spin'; draw(); wizard(0); }, 'danger')
};
const pickAny = f => f.times.length ? f.times[Math.floor(Math.random() * f.times.length)] : 0;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-do]'); if (!b || b.disabled) return;
  if (app.contains(b)) lastTap = `[data-do="${b.dataset.do}"]` + (b.dataset.id ? `[data-id="${b.dataset.id}"]` : '');
  DO[b.dataset.do](b);
});
document.addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target, d = new FormData(f);
  if (f.id === 'quickform') {
    const n = d.get('have').trim(), t = cleanTimes(d.getAll('t')); if (!n) return;
    const twin = D.things.find(x => same(x.name) === same(n));
    if (twin) { twin.paused = false; twin.sample = false; if (t.length) twin.times = t; } else add(n, { times: t });
    landed = null; save(); draw(); addSheet(`${n} is on the wheel.`); say(n + ' is on the wheel'); $('#have').focus(); return;
  }
  if (!submit) return;
  const er = $('.error', f); if (er) er.textContent = '';
  try { await Working.run('Saving…', () => submit(d, f), 120); } catch (x) { if (typeof x !== 'string') throw x; er.textContent = x; }
});
// The calm box follows the kind, until someone sets it.
const guessCalm = () => { const box = $('#editform [name=calm]'); if (box && E && !E.calmSet && E.calm === undefined) box.checked = $('#editform [name=kind]:checked')?.value === 'relax'; };
document.addEventListener('change', async e => {
  const t = e.target, s = D.settings;
  if (/^f-/.test(t.name)) { filter[t.name.slice(2)] = t.name === 'f-time' ? +t.value : t.value; landed = null; draw(); $('#fits').textContent = fitText(); }
  else if (/^set-/.test(t.name)) { s[t.name.slice(4)] = t.value; save(); applyLook(); if (sheet.open) draw(); }
  else if (t.name === 'plan-for') { planFor = +t.value; makePlan(); planSheet(); $('[name=plan-for]:checked')?.focus(); }
  else if (t.name === 'kind') { if (E) E.kindSet = true; guessCalm(); }
  else if (t.name === 'calm') E && (E.calmSet = true);
  else if (t.id === 'name' && E && !E.id && !E.kindSet) { const g = guessFun(t.value); for (const [k, v] of Object.entries(g)) { const r = $(`#editform [name=${k}][value=${v}]`); if (r) r.checked = true; } guessCalm(); }
  else if (t.dataset.set) { s[t.dataset.set] = t.checked; save(); draw(); if (t.dataset.set === 'sound') ding(); if (t.dataset.set === 'weather') { skySay = ''; t.checked ? checkSky(true) : showSky(); } if (t.dataset.set === 'snow') showSky(); }
  else if (t.id === 'photofile' && t.files[0]) { keepForm(); try { setPhoto(await Working.run('Adding the photo…', () => shrink(t.files[0]), 120)); editSheet(); say('Photo added'); } catch (x) { editSheet(String(x)); } }
  else if (t.id === 'show') { show = t.value; draw('#show'); } else if (t.id === 'period') { period = t.value; draw('#period'); }
  else if (t.id === 'restore' && t.files[0]) { restore(t.files[0]); t.value = ''; }
});
document.addEventListener('input', e => { if (e.target.id !== 'seek') return; seek = e.target.value; const at = e.target.selectionStart; draw('#seek'); try { $('#seek').setSelectionRange(at, at); } catch { /* fine */ } });
// Another tab changed something, or the app was left open overnight.
addEventListener('storage', e => { if (sheet.open || spinning) return; if (e.key === APP.id + '.data') { D = read(); landed = null; draw(); } if (e.key === APP.id + '.plan') { PLAN = store.get('plan'); tick(); } if (e.key === APP.id + '.run') { RUN = store.get('run'); RUN ? startBeat() : tick(); } });
let shownDay = iso();
document.addEventListener('visibilitychange', () => { if (document.hidden) return; if (RUN) { tick(); stayAwake(); } checkSky(); if (shownDay !== iso()) { shownDay = iso(); if (!sheet.open && !spinning && !tour.open) { landed = null; draw(); } } checkUpdate(); });

/* ---------- App updates: a new version downloads quietly, then waits for a yes ---------- */
const SW = navigator.serviceWorker;
let reg = null, checkedAt = 0, updating = false, waiting = null, cameFrom = null;
const newer = (a, b) => { const x = String(a).split('.'), y = String(b).split('.'); for (let i = 0; i < 3; i++) if ((+x[i] || 0) !== (+y[i] || 0)) return (+x[i] || 0) > (+y[i] || 0); return false; };
const notesHtml = (list, from) => list.map(n => `<details ${n === list[0] || (from && newer(n.version, from)) ? 'open' : ''}><summary>Version ${esc(n.version)}, ${esc(n.date)}${from && newer(n.version, from) ? ' <span class="tag soon">New</span>' : ''}</summary><div class="in">${helpList(n.items.map(esc))}</div></details>`).join('');
function newsSheet() {
  const next = waiting ? waiting.notes.filter(n => newer(n.version, VERSION)) : [];
  open('What\'s new', `<p>You have version ${VERSION}.</p>${waiting ? `<h3>Ready to install</h3><div>${notesHtml(next, VERSION)}</div><h3>Already installed</h3>` : ''}<div>${notesHtml(APP.notes, cameFrom)}</div><button data-safe class="btn main big" data-foot data-do="${waiting ? 'update' : 'checkupdate'}">${waiting ? 'Update now' : 'Check for updates'}</button>`);
}
const banner = (html, btns) => { $('#update').innerHTML = `<p>${html}</p><div class="row">${btns}<button data-safe class="btn" data-do="news">What's new</button><button data-safe class="btn" data-do="later">${waiting ? 'Later' : 'OK'}</button></div>`; };
async function offerUpdate() {
  const w = reg?.waiting; if (!w || !SW.controller || waiting?.w === w) return;
  const about = await new Promise(ok => { const c = new MessageChannel(); c.port1.onmessage = e => ok(e.data); w.postMessage('about', [c.port2]); setTimeout(() => ok(null), 3000); });
  if (!about) return; if (about.version === VERSION) { w.postMessage('update'); return; }
  waiting = { w, version: about.version, notes: about.notes || [] };
  banner(`<b>Update ready: ${VERSION} to ${esc(about.version)}</b><br>${esc(waiting.notes[0]?.main || 'Small fixes.')}`, '<button data-safe class="btn" data-do="update">Update now</button>');
}
async function startUpdates() {
  const last = store.get('version'); if (last && newer(VERSION, last)) { cameFrom = last; banner(`<b>Updated to version ${VERSION}</b>`, ''); }
  store.set('version', VERSION); sendBox();
  if (!SW || window.claude) return;
  SW.addEventListener('controllerchange', () => { if (updating) location.reload(); });
  try {
    reg = await SW.register('sw.js', { updateViaCache: 'none' }); checkedAt = Date.now(); offerUpdate();
    const watch = w => w?.addEventListener('statechange', () => { if (w.state === 'installed') offerUpdate(); });
    watch(reg.installing); reg.addEventListener('updatefound', () => watch(reg.installing));
  } catch { /* the app still works without a saved copy */ }
}
async function checkUpdate(asked) {
  if (!reg) { if (asked) toast('Updates work once the app is on its own web address.'); return; }
  if (!asked && Date.now() - checkedAt < 60000) return;
  checkedAt = Date.now(); sendBox();
  if (asked) Working.show('Checking for updates…');
  try { await reg.update(); if (asked) Working.done(reg.installing || reg.waiting ? 'An update is on its way. Watch for the message at the top.' : 'You have the newest version.'); offerUpdate(); }
  catch { if (asked) Working.fail('Can\'t check right now. Try again when you\'re online.'); }
}
function applyUpdate(b) { updating = true; b.disabled = true; Working.show('Updating…'); if (reg?.waiting) reg.waiting.postMessage('update'); else location.reload(); setTimeout(() => location.reload(), 6000); }

/* ---------- Start ---------- */
navigator.storage?.persist?.().catch(() => {});
if (!D.seen.samples) { loadSamples(); save(); }
if (RUN && !(RUN.pick && RUN.name && Number.isFinite(RUN.total) && D.picks.some(p => p.id === RUN.pick))) { RUN = null; store.set('run', null); }
if (PLAN && !(Array.isArray(PLAN.steps) && Array.isArray(PLAN.done) && PLAN.steps.every(x => x?.id && x.name && x.mins > 0) && PLAN.i >= 0)) { PLAN = null; keepPlan(); }
draw(); loadPhotos(); startUpdates();
if (!D.seen.wizard) wizard(0); else if (RUN) doingSheet(); else if (PLAN) nextUp(); else if (location.hash === '#add') addSheet(); else maybeTour();
if (RUN) startBeat();
checkSky();
if (location.hash) try { history.replaceState(history.state, '', location.pathname); } catch { /* fine */ }
Back.start({ back: goBack, depth });
})();
