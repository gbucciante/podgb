/* PodGB — podcast player PWA. Nessuna dipendenza esterna. */
'use strict';

/* ---------- Icone ---------- */
const ICONS = {
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  list: '<path d="M3 6h13M3 12h13M3 18h9"/><path d="m17 15 4 3-4 3z" fill="currentColor"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  downloaded: '<path d="M20 6 9 17l-5-5"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  play: '<path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/>',
  pause: '<rect x="6" y="4" width="4.5" height="16" rx="1.2"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.2"/>',
  rew: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 3v6h6"/>',
  fwd: '<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/>',
  refresh: '<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5M3 21v-5h5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  queueAdd: '<path d="M3 6h12M3 12h12M3 18h7"/><path d="M18 14v7M14.5 17.5h7"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  chart: '<path d="M3 21h18"/><path d="M6 17v-5M11 17V6M16 17v-8M20 17v-3"/>',
  volume: '<path d="M11 5 6 9H2v6h4l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/>',
  up: '<path d="m18 15-6-6-6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  mix: '<path d="M3 17c6 0 12-10 18-10"/><path d="M3 7c6 0 12 10 18 10"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  more: '<circle cx="12" cy="5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="19" r="1.3" fill="currentColor"/>',
  rss: '<path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1.5" fill="currentColor"/>',
  eq: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3"/><path d="M1 14h6M9 8h6M17 16h6"/>',
  split: '<path d="M12 3v6"/><path d="M12 9 5 16v5"/><path d="m12 9 7 7v5"/><path d="m2 19 3 2 3-2"/><path d="m16 19 3 2 3-2"/>',
  merge: '<path d="M5 3v5l7 7v6"/><path d="M19 3v5l-7 7"/><path d="m9 18 3 3 3-3"/>',
  shuffle: '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4"/><path d="m15.4 6.5-6.8 4"/>',
  upload: '<path d="M12 21V9"/><path d="m7 14 5-5 5 5"/><path d="M5 3h14"/>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  install: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3"/>',
  headphones: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2zM3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"/>',
  next: '<path d="m5 4 10 8-10 8z" fill="currentColor"/><path d="M19 5v14"/>',
  grip: '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="3.2"/>',
  sort: '<path d="M3 6h11M3 12h8M3 18h5"/><path d="M18 5v14M15 16l3 3 3-3"/>',
  prevT: '<path d="M6 5v14"/><path d="M19 5 9 12l10 7z"/>',
  nextT: '<path d="M18 5v14"/><path d="m5 5 10 7-10 7z"/>',
  moveTo: '<path d="M4 6h10M4 12h7M4 18h7"/><path d="M14 15h7M18 11.5l3.5 3.5-3.5 3.5"/>',
  pin: '<path d="M12 17v5"/><path d="M9 3h6l-1 7 4 4H6l4-4z"/>',
  video: '<rect x="2" y="5" width="15" height="14" rx="2.5"/><path d="m17 10 5-3v10l-5-3z"/>',
  external: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
  chapters: '<path d="M4 6h2M4 12h2M4 18h2"/><path d="M9 6h11M9 12h11M9 18h7"/>',
  text: '<path d="M4 5h16M4 10h16M4 15h10M4 20h7"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  bellOff: '<path d="M6 8a6 6 0 0 1 9.3-5M18 8c0 7 3 9 3 9H9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><path d="m2 2 20 20"/>',
  save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
  speed: '<path d="M12 14l4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};
const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

/* ---------- Utility ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/* Testo per le ricerche: minuscolo, senza accenti né punteggiatura */
const norm = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

function fmtTime(sec) {
  sec = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`;
}
function fmtDur(sec) {
  if (!sec) return '';
  const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60);
  return h ? `${h} h ${m} min` : `${Math.max(1, m)} min`;
}
const dateFmt = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'short' });
const dateFmtY = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'short', year: 'numeric' });
function fmtDate(ms) {
  if (!ms) return '';
  const d = new Date(ms), now = new Date();
  const diff = (now - d) / 86400000;
  if (diff < 1 && d.getDate() === now.getDate()) return 'Oggi';
  if (diff < 2 && new Date(now - 86400000).getDate() === d.getDate()) return 'Ieri';
  return d.getFullYear() === now.getFullYear() ? dateFmt.format(d) : dateFmtY.format(d);
}
function fmtBytes(b) {
  if (!b) return '0 MB';
  return b > 1e9 ? (b / 1e9).toFixed(2).replace('.', ',') + ' GB' : Math.round(b / 1e6) + ' MB';
}
function parseDuration(v) {
  if (!v) return 0;
  v = String(v).trim();
  if (/^\d+$/.test(v)) return +v;
  const p = v.split(':').map(Number);
  if (p.some(isNaN)) return 0;
  return p.reduce((a, n) => a * 60 + n, 0);
}
function hashHue(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h) % 360; }

function artImg(src, title, cls) {
  if (!src) return phArt(title, cls);
  return `<img class="art ${cls}" src="${esc(src)}" alt="" loading="lazy" data-title="${esc(title)}" referrerpolicy="no-referrer">`;
}
function phArt(title, cls) {
  const initials = String(title || '?').replace(/[^\p{L}\p{N} ]/gu, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '?';
  return `<span class="art ph ${cls}" style="background:hsl(${hashHue(title)} 45% 38%)" aria-hidden="true">${esc(initials)}</span>`;
}
document.addEventListener('error', (e) => {
  const img = e.target;
  if (img.tagName === 'IMG' && img.classList.contains('art') && !img.dataset.failed) {
    img.dataset.failed = '1';
    const cls = [...img.classList].filter((c) => c !== 'art').join(' ');
    const tpl = document.createElement('template');
    tpl.innerHTML = phArt(img.dataset.title || '', cls);
    if (img.id) { img.removeAttribute('src'); img.style.visibility = 'hidden'; } else img.replaceWith(tpl.content);
  }
}, true);

function cleanHTML(html) {
  html = String(html || '');
  if (!/<[a-z][\s\S]*>/i.test(html)) return esc(html).replace(/\n/g, '<br>');
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const ok = new Set(['P', 'BR', 'A', 'B', 'I', 'STRONG', 'EM', 'UL', 'OL', 'LI', 'H1', 'H2', 'H3', 'H4', 'BLOCKQUOTE', 'SPAN', 'DIV', 'IMG']);
  const drop = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'FORM', 'INPUT', 'BUTTON', 'svg', 'SVG', 'NOSCRIPT']);
  const walk = (el) => {
    for (const c of [...el.children]) {
      if (drop.has(c.tagName)) { c.remove(); continue; }
      walk(c);
      if (!ok.has(c.tagName)) { c.replaceWith(...c.childNodes); continue; }
      for (const a of [...c.attributes]) {
        const keep = (c.tagName === 'A' && a.name === 'href') || (c.tagName === 'IMG' && a.name === 'src');
        if (!keep || !/^https?:/i.test(a.value)) c.removeAttribute(a.name);
      }
      if (c.tagName === 'A') { c.target = '_blank'; c.rel = 'noopener noreferrer'; }
      if (c.tagName === 'IMG') { if (!c.getAttribute('src')) c.remove(); else c.loading = 'lazy'; }
    }
  };
  walk(doc.body);
  return doc.body.innerHTML;
}
function plainText(html) {
  const d = new DOMParser().parseFromString(String(html || ''), 'text/html');
  return (d.body.textContent || '').replace(/\s+/g, ' ').trim();
}

let toastTimer;
function toast(msg, ms = 2800) {
  const t = $('#toast');
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, ms);
}

/* ---------- Rete (con proxy CORS di riserva) ---------- */
const IS_APP = !!window.PodGBAndroid; // dentro l'APK Android
const YT_NATIVE = IS_APP && (() => { try { return !!window.PodGBAndroid.hasYouTube(); } catch (e) { return false; } })(); // NewPipe Extractor nell'APK
const NATIVE = (u) => '/__proxy?url=' + encodeURIComponent(u);
const PROXIES = [
  (u) => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u),
  (u) => 'https://corsproxy.io/?url=' + encodeURIComponent(u),
  (u) => 'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(u)
];
async function fetchTimeout(url, ms = 15000, opts = {}) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try { return await fetch(url, { ...opts, signal: ctl.signal }); } finally { clearTimeout(t); }
}
async function fetchText(url) {
  const tries = IS_APP ? [NATIVE(url), ...PROXIES.map((p) => p(url))] : [url, ...PROXIES.map((p) => p(url))];
  let lastErr;
  for (const u of tries) {
    try {
      const r = await fetchTimeout(u);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const txt = await r.text();
      if (txt && txt.length > 20) return txt;
      throw new Error('Risposta vuota');
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error('Rete non disponibile');
}
async function fetchJSON(url) {
  try {
    const r = await fetchTimeout(url);
    if (r.ok) return await r.json();
  } catch (e) { /* prova il proxy */ }
  return JSON.parse(await fetchText(url));
}
function jsonp(url) {
  return new Promise((res, rej) => {
    const cb = '__pgb' + Math.random().toString(36).slice(2);
    const s = document.createElement('script');
    const done = () => { delete window[cb]; s.remove(); };
    window[cb] = (d) => { done(); res(d); };
    s.onerror = () => { done(); rej(new Error('Ricerca non disponibile')); };
    s.src = url + '&callback=' + cb;
    document.head.appendChild(s);
    setTimeout(() => { if (window[cb]) { done(); rej(new Error('Timeout')); } }, 15000);
  });
}
async function itunes(path) {
  const url = 'https://itunes.apple.com/' + path;
  try { return await fetchJSON(url); } catch (e) { return jsonp(url); }
}

/* ---------- Archivio (IndexedDB) ---------- */
const DB = (() => {
  let p;
  const open = () => p || (p = new Promise((res, rej) => {
    const r = indexedDB.open('podgb', 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('kv'); r.result.createObjectStore('blobs'); };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  }));
  const tx = async (store, mode, fn) => {
    const d = await open();
    return new Promise((res, rej) => {
      const t = d.transaction(store, mode);
      const req = fn(t.objectStore(store));
      t.oncomplete = () => res(req && req.result);
      t.onerror = t.onabort = () => rej(t.error);
    });
  };
  return {
    get: (k, s = 'kv') => tx(s, 'readonly', (o) => o.get(k)).catch(() => undefined),
    set: (k, v, s = 'kv') => tx(s, 'readwrite', (o) => o.put(v, k)),
    del: (k, s = 'kv') => tx(s, 'readwrite', (o) => o.delete(k))
  };
})();

const S = {
  subs: [],          // {feedUrl,title,author,artwork,desc,lastFetched,seen}
  eps: {},           // feedUrl -> [episode]
  prog: {},          // episodeId -> {pos,dur,done}
  queue: [],         // [episode]
  dl: {},            // episodeId -> {size,at,ep}
  cur: null,         // episode
  settings: { speed: 1, back: 15, fwd: 30, keepDl: false },
  removed: {},       // feedUrl -> quando è stata annullata l'iscrizione (per la sincronizzazione)
  queueT: 0,         // ultima modifica della coda
  playlists: [],     // [{id,name,items:[episode],t}]
  hist: [],          // brani ascoltati prima (per il tasto "precedente")
  qdone: [],         // vecchia sezione "già ascoltati" (v1.18-1.19), migrata in coda all'avvio
  plRemoved: {},     // id playlist -> quando è stata eliminata (per la sincronizzazione)
  stats: { days: {}, pods: {}, saved: 0, t: 0 }, // ascolto in questo browser (nell'app lo conta il player nativo)
  statsAll: {},      // statistiche degli altri dispositivi, arrivate con la sincronizzazione
  sync: { token: '', gistId: '', last: 0, error: '' }
};
const KEYS = ['subs', 'eps', 'prog', 'queue', 'dl', 'cur', 'settings', 'removed', 'queueT', 'sync', 'playlists', 'qdone', 'hist', 'plRemoved', 'stats', 'statsAll'];
let applyingRemote = false, syncDirty = false;
const dirty = new Set();
let saveTimer;
function persist(...keys) {
  keys.forEach((k) => dirty.add(k));
  if (!applyingRemote) {
    if (keys.includes('queue')) { S.queueT = Date.now(); dirty.add('queueT'); }
    if (keys.includes('playlists')) touchPlaylists();
    if (keys.some((k) => ['subs', 'prog', 'queue', 'removed', 'playlists'].includes(k))) { syncDirty = true; scheduleSync(20000); }
  }
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 400);
}
async function flush() {
  if (dirty.has('prog')) cleanupListened();
  if (S.cur && S.queue.some((e) => e.id === S.cur.id)) { S.queue = S.queue.filter((e) => e.id !== S.cur.id); dirty.add('queue'); setTimeout(render, 0); } // il brano in ascolto non sta anche in coda
  const ks = [...dirty]; dirty.clear();
  if (IS_APP && ks.some((k) => k !== 'settings')) syncNative();
  for (const k of ks) { try { await DB.set(k, S[k]); } catch (e) { console.warn('save', k, e); } }
}
/* Playlist: data di modifica per playlist e playlist eliminate, così la sincronizzazione sa quale versione tenere */
const plSig = {};
const plSigOf = (pl) => pl.name + '\n' + pl.items.map((e) => e.id).join('\n');
function touchPlaylists(init) {
  const now = Date.now(), seen = new Set();
  for (const pl of S.playlists) {
    seen.add(pl.id);
    const sig = plSigOf(pl);
    if (!init && plSig[pl.id] !== sig) { pl.t = now; if (S.plRemoved[pl.id]) delete S.plRemoved[pl.id]; }
    plSig[pl.id] = sig;
  }
  for (const id of Object.keys(plSig)) if (!seen.has(id)) { delete plSig[id]; if (!init) { S.plRemoved[id] = now; dirty.add('plRemoved'); } }
}
function migrateQueue() {
  if (!S.settings.devId) { S.settings.devId = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); dirty.add('settings'); }
  touchPlaylists(true);
  if (S.settings.speed > 2) { S.settings.speed = 2; dirty.add('settings'); } // 2,5× e 3× tolte (v1.23)
  if (S.settings.keepQueue !== undefined) { delete S.settings.keepQueue; dirty.add('settings'); }
  if (S.qdone.length) { for (const e of S.qdone) if (qKept(e.id) && !S.queue.some((q) => q.id === e.id)) S.queue.push(e); S.qdone = []; dirty.add('qdone'); dirty.add('queue'); }
}
async function load() {
  for (const k of KEYS) {
    try { const v = await DB.get(k); if (v !== undefined && v !== null) S[k] = k === 'settings' ? { ...S.settings, ...v } : v; } catch (e) { /* primo avvio */ }
  }
}

/* ---------- Feed RSS ---------- */
const NS_IT = 'http://www.itunes.com/dtds/podcast-1.0.dtd';
function kid(el, name, ns) {
  for (const c of el.children) if (c.localName === name && (ns ? c.namespaceURI === ns : !c.namespaceURI || c.namespaceURI === el.namespaceURI)) return c;
  return null;
}
const txt = (el) => (el ? el.textContent.trim() : '');

/* Feed Atom dei canali YouTube (youtube.com/feeds/videos.xml?channel_id=…) */
const NS_YT = 'http://www.youtube.com/xml/schemas/2015';
const NS_MEDIA = 'http://search.yahoo.com/mrss/';
function parseAtom(doc, feedUrl) {
  const root = doc.documentElement;
  const info = {
    feedUrl,
    title: txt(kid(root, 'title')) || 'Canale YouTube',
    author: txt(kid(kid(root, 'author') || root, 'name')),
    artwork: '',
    desc: 'Canale YouTube',
    link: kid(root, 'link')?.getAttribute('href') || '',
    yt: true
  };
  const eps = [];
  for (const en of root.getElementsByTagName('entry')) {
    const vid = txt(en.getElementsByTagNameNS(NS_YT, 'videoId')[0]);
    if (!vid) continue;
    const thumb = en.getElementsByTagNameNS(NS_MEDIA, 'thumbnail')[0]?.getAttribute('url') || `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`;
    eps.push({
      id: feedUrl + '#yt:' + vid,
      feed: feedUrl,
      podTitle: info.title,
      title: txt(kid(en, 'title')) || 'Video',
      date: Date.parse(txt(kid(en, 'published'))) || 0,
      dur: 0,
      url: 'https://www.youtube.com/watch?v=' + vid,
      type: 'video/youtube',
      yt: vid,
      size: 0,
      image: thumb,
      desc: txt(en.getElementsByTagNameNS(NS_MEDIA, 'description')[0]),
      link: 'https://www.youtube.com/watch?v=' + vid
    });
  }
  eps.sort((a, b) => b.date - a.date);
  return { info, eps };
}
const isYt = (ep) => !!ep.yt;
const isVideo = (ep) => isYt(ep) || /^video\//i.test(ep.type || '') || /\.(mp4|m4v|mov|webm)(\?|$)/i.test(ep.url || '');

/* Capitoli e trascrizioni (Podcasting 2.0 podcast:chapters / podcast:transcript, capitoli Podlove psc:chapters) */
const isPodNs = (el) => /podcastindex\.org|podcast-namespace/i.test(el.namespaceURI || '');
function podExtras(it) {
  const out = {};
  const tr = [];
  for (const c of it.children) {
    if (c.localName === 'chapters' && isPodNs(c) && c.getAttribute('url')) out.chaptersUrl = c.getAttribute('url');
    else if (c.localName === 'transcript' && isPodNs(c) && c.getAttribute('url')) tr.push({ url: c.getAttribute('url'), type: (c.getAttribute('type') || '').toLowerCase(), lang: c.getAttribute('language') || '' });
    else if (c.localName === 'chapters' && /podlove\.org\/simple-chapters/.test(c.namespaceURI || '')) {
      const ch = [...c.children].filter((x) => x.localName === 'chapter').map((x) => ({ t: parseDuration((x.getAttribute('start') || '').split('.')[0]), title: x.getAttribute('title') || '' })).filter((x) => x.title);
      if (ch.length > 1) out.chap = ch;
    }
  }
  if (tr.length) out.transcripts = tr;
  return out;
}
function parseFeed(xml, feedUrl) {
  const doc = new DOMParser().parseFromString(xml, 'text/xml');
  if (doc.documentElement && doc.documentElement.localName === 'feed' && !doc.getElementsByTagName('parsererror').length) return parseAtom(doc, feedUrl);
  const ch = doc.getElementsByTagName('channel')[0];
  if (!ch || doc.getElementsByTagName('parsererror').length) throw new Error('Questo indirizzo non è un feed podcast valido');
  const chImg = kid(ch, 'image', NS_IT)?.getAttribute('href') || txt(kid(kid(ch, 'image') || ch, 'url'));
  const info = {
    feedUrl,
    title: txt(kid(ch, 'title')) || feedUrl,
    author: txt(kid(ch, 'author', NS_IT)) || txt(kid(ch, 'managingEditor')),
    artwork: chImg,
    desc: txt(kid(ch, 'summary', NS_IT)) || txt(kid(ch, 'description')),
    link: txt(kid(ch, 'link'))
  };
  const eps = [];
  for (const it of ch.getElementsByTagName('item')) {
    const enc = kid(it, 'enclosure');
    const url = enc?.getAttribute('url');
    if (!url) continue;
    const guid = txt(kid(it, 'guid')) || url;
    const content = it.getElementsByTagNameNS('http://purl.org/rss/1.0/modules/content/', 'encoded')[0];
    eps.push({
      id: feedUrl + '#' + guid,
      feed: feedUrl,
      podTitle: info.title,
      title: txt(kid(it, 'title')) || txt(kid(it, 'title', NS_IT)) || 'Episodio',
      date: Date.parse(txt(kid(it, 'pubDate'))) || 0,
      dur: parseDuration(txt(kid(it, 'duration', NS_IT))),
      url,
      type: enc.getAttribute('type') || 'audio/mpeg',
      size: +enc.getAttribute('length') || 0,
      image: kid(it, 'image', NS_IT)?.getAttribute('href') || '',
      desc: (content ? content.textContent : '') || txt(kid(it, 'description')) || txt(kid(it, 'summary', NS_IT)),
      link: txt(kid(it, 'link')),
      ...podExtras(it)
    });
  }
  eps.sort((a, b) => b.date - a.date);
  return { info, eps };
}
async function loadFeed(feedUrl) {
  const xml = await fetchText(feedUrl);
  return parseFeed(xml, feedUrl);
}
const subOf = (feedUrl) => S.subs.find((s) => s.feedUrl === feedUrl);
const artFor = (ep) => ep.image || subOf(ep.feed)?.artwork || ep.podArt || '';

async function refreshSub(sub) {
  const { info, eps } = await loadFeed(sub.feedUrl);
  const old = new Set((S.eps[sub.feedUrl] || []).map((e) => e.id));
  const fresh = eps.filter((e) => !old.has(e.id)).length;
  Object.assign(sub, { title: info.title, author: info.author || sub.author, artwork: info.artwork || sub.artwork, desc: info.desc, lastFetched: Date.now() });
  S.eps[sub.feedUrl] = eps.slice(0, 400);
  return old.size ? fresh : 0;
}
let refreshing = false;
async function refreshAll(silent) {
  if (refreshing || !S.subs.length) return;
  refreshing = true; render();
  let fresh = 0, failed = 0;
  const list = [...S.subs];
  const worker = async () => { while (list.length) { const s = list.shift(); try { fresh += await refreshSub(s); } catch (e) { failed++; } } };
  await Promise.all([worker(), worker(), worker()]);
  refreshing = false;
  persist('subs', 'eps');
  render();
  autoDownload();
  if (!silent || fresh) toast(fresh ? `${fresh} ${fresh === 1 ? 'nuovo episodio' : 'nuovi episodi'}` : failed ? `Aggiornato, ${failed} feed non raggiungibili` : 'Tutto aggiornato');
}

async function subscribe(info, eps) {
  if (subOf(info.feedUrl)) return;
  S.subs.push({ feedUrl: info.feedUrl, title: info.title, author: info.author, artwork: info.artwork, desc: info.desc, lastFetched: Date.now(), added: Date.now() });
  S.subs.sort((a, b) => a.title.localeCompare(b.title, 'it'));
  if (eps) S.eps[info.feedUrl] = eps.slice(0, 400);
  persist('subs', 'eps');
  toast(`Iscritto a ${info.title}`);
}
function unsubscribe(feedUrl) {
  S.removed[feedUrl] = Date.now(); persist('removed');
  const s = subOf(feedUrl);
  S.subs = S.subs.filter((x) => x.feedUrl !== feedUrl);
  delete S.eps[feedUrl];
  persist('subs', 'eps');
  if (s) toast(`Iscrizione a ${s.title} annullata`);
}

/* ---------- Player ---------- */
/* Nell'APK l'audio lo suona Android (serve per Android Auto e per l'ascolto a schermo spento):
   questo oggetto imita <audio> e passa i comandi al player nativo. */
function nativeAudio() {
  const A = window.PodGBAndroid;
  const bus = new EventTarget();
  const st = { paused: true, pos: 0, at: Date.now(), dur: NaN, rate: 1 };
  return {
    preload: 'metadata', src: '',
    get paused() { return st.paused; },
    get currentTime() { return st.paused ? st.pos : st.pos + ((Date.now() - st.at) / 1000) * st.rate; },
    set currentTime(v) { st.pos = v; st.at = Date.now(); A.seek(v); },
    get duration() { return st.dur; },
    get playbackRate() { return st.rate; },
    set playbackRate(v) { st.rate = v; A.rate(v); },
    get defaultPlaybackRate() { return st.rate; },
    set defaultPlaybackRate(v) { /* uguale a playbackRate */ },
    loadEp(ep, start, rate) {
      Object.assign(st, { paused: true, pos: start, at: Date.now(), dur: ep.dur || NaN, rate });
      this.src = ep.url;
      A.load(JSON.stringify(slimEp(ep)), start, rate);
    },
    play() { A.play(); return Promise.resolve(); },
    pause() { A.pause(); },
    addEventListener: bus.addEventListener.bind(bus),
    removeEventListener: bus.removeEventListener.bind(bus),
    restore(d) { Object.assign(st, { paused: d.paused !== false, pos: d.pos || 0, at: Date.now() }); if (d.dur > 0) st.dur = d.dur; },
    _event(type, d) {
      if (d && typeof d.pos === 'number') { st.pos = d.pos; st.at = Date.now(); }
      if (d && d.dur > 0) st.dur = d.dur;
      if (type === 'play') st.paused = false;
      if (type === 'pause' || type === 'ended' || type === 'error') st.paused = true;
      if (type === 'error' && d && d.message) toast(d.message, 5000);
      if (d && typeof d.paused === 'boolean' && type === 'timeupdate') st.paused = d.paused;
      bus.dispatchEvent(new Event(type));
    }
  };
}
function slimEp(e) {
  return { id: e.id, title: e.title, url: e.url, podTitle: e.podTitle, feed: e.feed, art: artFor(e), dur: e.dur || 0, date: e.date || 0, when: fmtDate(e.date), type: e.type, yt: e.yt || undefined, qmode: e.qmode || undefined, qAt: e.qAt || undefined };
}
const audio = IS_APP ? nativeAudio() : new Audio();
audio.preload = 'metadata';
let curBlobUrl = null;
let loadedId = null;
let sleepAt = 0;        // timestamp ms, 0 = off, -1 = fine episodio
let sleepTimer = null;

/* Notifiche dei nuovi episodi (solo nell'app): per tutti i podcast, con eccezioni per singolo podcast */
const HAS_NOTIF = IS_APP && !!window.PodGBAndroid.notifyNew;
function notifOn(feed) { const n = S.settings.notif || {}; const o = n.pods?.[feed]; return o === undefined ? !!n.on : !!o; }
const anyNotif = () => { const n = S.settings.notif || {}; return !!n.on || Object.values(n.pods || {}).some(Boolean); };
function setNotif(feed) {
  const n = S.settings.notif = { on: false, pods: {}, ...(S.settings.notif || {}) };
  n.pods = { ...(n.pods || {}) };
  if (feed) { const v = !notifOn(feed); if (v === !!n.on) delete n.pods[feed]; else n.pods[feed] = v ? 1 : 0; }
  else { n.on = !n.on; n.pods = {}; }
  persist('settings'); syncNative();
  window.PodGBAndroid.notifyNew(anyNotif());
  if (anyNotif() && window.PodGBAndroid.notifPermission) window.PodGBAndroid.notifPermission();
  const t = feed ? (notifOn(feed) ? `Ti avviso quando esce un episodio di ${subOf(feed)?.title || 'questo podcast'}` : 'Niente notifiche per questo podcast') : (n.on ? 'Ti avviso dei nuovi episodi di tutti i podcast (dalle notifiche puoi metterli in coda)' : 'Notifiche dei nuovi episodi spente');
  toast(t, 4000);
  renderSheet();
}
/* Episodi messi in coda dalla notifica mentre l'app era chiusa */
function takePendingQueue() {
  if (!IS_APP || !window.PodGBAndroid.takeQueued) return;
  let items = [];
  try { items = JSON.parse(window.PodGBAndroid.takeQueued() || '[]'); } catch (e) { items = []; }
  let n = 0;
  for (const it of items) {
    if (!it || !it.id || S.queue.some((q) => q.id === it.id) || S.cur?.id === it.id) continue;
    const ep = findEp(it.id) || { ...it, podArt: it.art, image: it.art || '' };
    S.queue.push({ ...ep, podArt: artFor(ep) || it.art, qAt: nextQAt() });
    if (S.prog[ep.id]?.done) S.prog[ep.id] = { ...S.prog[ep.id], done: false, pos: 0, t: Date.now() };
    n++;
  }
  if (n) { persist('queue', 'prog'); render(); toast(n === 1 ? 'Aggiunto in coda dalla notifica' : `${n} episodi aggiunti in coda dalle notifiche`); }
}
/* Impostazioni per podcast: velocità, secondi da saltare all'inizio (sigla) e alla fine */
const podOpt = (ep) => (ep && ep.feed && S.settings.podOpts?.[ep.feed]) || {};
const speedFor = (ep) => podOpt(ep).speed || S.settings.speed;
const curSpeed = () => speedFor(S.cur);
const fmtSpeed = (v) => String(v).replace('.', ',') + '×';
function setPodOpt(feed, k, v) {
  const all = S.settings.podOpts = { ...(S.settings.podOpts || {}) };
  const o = all[feed] = { ...(all[feed] || {}) };
  if (!v) delete o[k]; else o[k] = v;
  if (!Object.keys(o).length) delete all[feed];
  persist('settings'); syncNative();
  if (k === 'speed' && S.cur && S.cur.feed === feed) { audio.playbackRate = curSpeed(); audio.defaultPlaybackRate = curSpeed(); updateMini(); }
}
/* Da dove partire: la posizione salvata, ma dopo la sigla iniziale se il podcast ne ha una da saltare */
function startFor(ep) {
  const p = S.prog[ep.id];
  let start = p && !p.done ? p.pos || 0 : 0;
  const intro = podOpt(ep).intro || 0;
  if (intro && start < intro && !previewing()) start = intro;
  return start;
}
let outroFor = '';
function checkOutro() {
  if (IS_APP || !S.cur || previewing() || loadedId !== S.cur.id || outroFor === S.cur.id) return;
  const outro = podOpt(S.cur).outro || 0;
  if (!outro || !audio.duration || audio.paused) return;
  if (audio.currentTime >= audio.duration - outro && audio.currentTime > (podOpt(S.cur).intro || 0) + 10) {
    outroFor = S.cur.id;
    audio.pause();
    audio.dispatchEvent(new Event('ended'));
  }
}
function progOf(ep) { return S.prog[ep.id] || { pos: 0, dur: ep.dur || 0, done: false }; }
function savePos() {
  if (previewing()) return; // l'anteprima non sposta il punto di ascolto
  if (!S.cur || loadedId !== S.cur.id || !audio.duration) return;
  const p = S.prog[S.cur.id] || (S.prog[S.cur.id] = {});
  p.pos = audio.currentTime; p.dur = audio.duration; p.t = Date.now();
  if (audio.duration - audio.currentTime < 30 && audio.currentTime > 60) p.done = true;
  persist('prog');
}
async function srcFor(ep) {
  if (S.dl[ep.id]) {
    try {
      const blob = await DB.get(ep.id, 'blobs');
      if (blob) { if (curBlobUrl) URL.revokeObjectURL(curBlobUrl); curBlobUrl = URL.createObjectURL(blob); return curBlobUrl; }
    } catch (e) { /* usa lo streaming */ }
  }
  return ep.url;
}
async function loadIntoAudio(ep) {
  savePos();
  if (IS_APP) {
    loadedId = ep.id;
    audio.loadEp(ep, startFor(ep), speedFor(ep));
    return;
  }
  const src = await srcFor(ep);
  loadedId = ep.id;
  audio.src = src;
  audio.defaultPlaybackRate = audio.playbackRate = speedFor(ep);
  const start = startFor(ep);
  if (outroFor === ep.id) outroFor = '';
  await new Promise((res) => {
    const ok = () => { cleanup(); res(); };
    const cleanup = () => { audio.removeEventListener('loadedmetadata', ok); audio.removeEventListener('error', ok); };
    audio.addEventListener('loadedmetadata', ok); audio.addEventListener('error', ok);
    setTimeout(ok, 8000);
  });
  if (previewing()) { audio.currentTime = Math.min(previewFrom(), Math.max(0, (audio.duration || 1e9) - 5)); audio.volume = 0; prevFrom = -1; }
  else if (start > 3 && (!audio.duration || start < audio.duration - 3)) audio.currentTime = start;
  audio.playbackRate = speedFor(ep);
}
async function playEp(ep) {
  if (pv.full && pv.full !== ep.id) pv.full = '';
  if (S.cur && S.cur.id === ep.id && loadedId === ep.id) { togglePlay(); return; }
  if (S.cur && S.cur.id !== ep.id) { savePos(); pushHist(S.cur); }
  S.cur = { ...ep, podArt: artFor(ep) };
  const at = S.queue.findIndex((e) => e.id === ep.id);
  S.queue = S.queue.filter((e) => e.id !== ep.id);
  // "dal brano scelto in giù": dopo il brano scelto vengono quelli sotto, poi quelli che erano sopra
  if (at > 0 && S.settings.qflow === 'down') S.queue = [...S.queue.slice(at), ...S.queue.slice(0, at)];
  if (S.prog[ep.id]?.done) S.prog[ep.id].done = false;
  persist('cur', 'queue', 'prog');
  updateMini(); render();
  if (sheet?.type === 'player') renderSheet();
  const myId = ep.id;
  audio.pause();
  await loadIntoAudio(ep);
  if (!S.cur || S.cur.id !== myId) return;
  try { await audio.play(); } catch (e) { if (e.name !== 'AbortError') toast('Non riesco a riprodurre questo episodio'); }
  setMediaSession();
}
async function togglePlay() {
  if (!S.cur) return;
  if (loadedId !== S.cur.id) { await loadIntoAudio(S.cur); }
  if (audio.paused) { try { await audio.play(); } catch (e) { toast('Riproduzione non riuscita'); } setMediaSession(); }
  else audio.pause();
}
function skip(sec) {
  if (!S.cur || loadedId !== S.cur.id) return;
  audio.currentTime = Math.max(0, Math.min((audio.duration || 1e9) - 1, audio.currentTime + sec));
  savePos();
}
/* Timer impostato nel player nativo (anche dall'avvio precedente) */
function readNativeSleep() {
  if (!IS_APP || !window.PodGBAndroid.sleepLeft || Date.now() - sleepSetAt < 3000) return;
  const l = +window.PodGBAndroid.sleepLeft() || 0;
  sleepAt = l > 0 ? Date.now() + l : l === -1 ? -1 : 0;
}
/* Salta i silenzi e voci più forti (solo nell'app Android) */
const HAS_FX = IS_APP && !!window.PodGBAndroid.setAudioOpts;
function setAudioOpt(k) {
  S.settings[k] = !S.settings[k];
  persist('settings');
  window.PodGBAndroid.setAudioOpts(!!S.settings.boost, !!S.settings.skipSil);
  toast(k === 'boost' ? (S.settings.boost ? 'Voci più forti: attivo' : 'Voci più forti: spento') : (S.settings.skipSil ? 'Salto i silenzi' : 'Non salto più i silenzi'));
  renderSheet();
}
/* Volume costante (compressore sull'uscita) ed equalizzatore: solo nell'app Android */
const HAS_EQ = IS_APP && !!window.PodGBAndroid.eqInfo;
let eqState = null;
function eqRead(preset = -1) { try { return JSON.parse(window.PodGBAndroid.eqInfo(preset)); } catch (e) { return { error: true }; } }
function toggleLevel() {
  const info = eqRead();
  if (info.levelOk === false) { toast('Il volume costante serve Android 9 o più recente', 4000); return; }
  S.settings.level = !S.settings.level; persist('settings');
  window.PodGBAndroid.setLevel(!!S.settings.level);
  toast(S.settings.level ? 'Volume costante: brani forti e deboli suonano simili' : 'Volume costante: spento', 3500);
  render(); renderSheet();
}
function eqCsv() { return (eqState?.bands || []).map((b) => b.v).join(','); }
function eqApply() { S.settings.eqLv = eqCsv(); persist('settings'); window.PodGBAndroid.setEq(!!S.settings.eqOn, S.settings.eqLv); }
const fmtHz = (hz) => (hz >= 1000 ? String(+(hz / 1000).toFixed(1)).replace('.', ',') + ' kHz' : hz + ' Hz');
const fmtDb = (mb) => (mb > 0 ? '+' : '') + String(+(mb / 100).toFixed(1)).replace('.', ',') + ' dB';
const soundChips = () => (HAS_EQ ? `<div class="chips q-sound"><button class="chip ${S.settings.level ? 'on' : ''}" data-action="level">${icon(S.settings.level ? 'check' : 'volume')}Volume costante</button><button class="chip ${S.settings.eqOn ? 'on' : ''}" data-action="eq-open">${icon('eq')}Equalizzatore${S.settings.eqOn ? ' · attivo' : ''}</button></div>` : '');
function eqHtml() {
  const st = eqState || {};
  if (st.error || !st.bands) return `<div class="grabber"></div><h3>Equalizzatore</h3><p class="hint">Questo telefono non offre un equalizzatore alle app.</p>${st.sys ? `<div class="menu"><button data-action="eq-sys">${icon('eq')}Apri l'equalizzatore del telefono</button></div>` : ''}`;
  return `<div class="grabber"></div><h3>Equalizzatore</h3>
    <div class="chips"><button class="chip ${S.settings.eqOn ? 'on' : ''}" data-action="eq-on">${icon(S.settings.eqOn ? 'check' : 'eq')}${S.settings.eqOn ? 'Attivo' : 'Spento: tocca per attivare'}</button><button class="chip ${S.settings.level ? 'on' : ''}" data-action="level">${icon(S.settings.level ? 'check' : 'volume')}Volume costante</button></div>
    <div class="opt-row" style="margin-top:12px"><span class="lbl">Preset</span><div class="chips"><button class="chip" data-action="eq-flat">Piatto</button>${(st.presets || []).map((n, i) => `<button class="chip" data-action="eq-preset" data-i="${i}">${esc(n)}</button>`).join('')}</div></div>
    <div class="eq-bands ${S.settings.eqOn ? '' : 'off'}">${st.bands.map((b, i) => `<label class="eq-band"><span class="eq-hz">${fmtHz(b.hz)}</span><input type="range" class="eq-r" data-band="${i}" min="${b.min}" max="${b.max}" step="50" value="${b.v}" aria-label="${fmtHz(b.hz)}"><span class="eq-db" id="eqDb${i}">${fmtDb(b.v)}</span></label>`).join('')}</div>
    ${st.sys ? `<div class="menu"><button data-action="eq-sys">${icon('eq')}Apri l'equalizzatore del telefono</button></div>` : ''}
    <p class="hint">Valgono per tutto quello che PodGB riproduce, anche in Android Auto. Volume costante abbassa i brani forti e alza quelli deboli.</p>`;
}
function setSpeed(v) {
  if (S.cur && podOpt(S.cur).speed) setPodOpt(S.cur.feed, 'speed', v);
  else { S.settings.speed = v; persist('settings'); syncNative(); }
  audio.playbackRate = curSpeed(); audio.defaultPlaybackRate = curSpeed();
  renderSheet(); updateMini();
}
/* "Solo per questo podcast": la velocità attuale diventa quella del podcast, oppure torna quella generale */
function togglePodSpeed() {
  if (!S.cur?.feed) return;
  const has = !!podOpt(S.cur).speed;
  setPodOpt(S.cur.feed, 'speed', has ? 0 : curSpeed());
  audio.playbackRate = curSpeed(); audio.defaultPlaybackRate = curSpeed();
  toast(has ? `Velocità generale: ${fmtSpeed(curSpeed())}` : `${S.cur.podTitle}: sempre a ${fmtSpeed(curSpeed())}`);
  renderSheet(); updateMini();
}
let sleepSetAt = 0;
function setSleep(mins) {
  clearTimeout(sleepTimer); sleepAt = 0; sleepSetAt = Date.now();
  if (IS_APP) {
    // nell'app il timer lo tiene il player di Android: funziona anche a schermo spento e abbassa piano il volume alla fine
    if (window.PodGBAndroid.sleep) window.PodGBAndroid.sleep(mins); else window.PodGBAndroid.stopAfter(mins === -1);
    if (mins > 0) { sleepAt = Date.now() + mins * 60000; toast(`Si ferma tra ${mins} minuti`); }
    else if (mins === -1) { sleepAt = -1; toast('Si ferma alla fine dell\'episodio'); }
    else toast('Timer disattivato');
    renderSheet();
    return;
  }
  if (mins === -1) { sleepAt = -1; toast('Si ferma alla fine dell\'episodio'); }
  else if (mins > 0) {
    sleepAt = Date.now() + mins * 60000;
    sleepTimer = setTimeout(() => { audio.pause(); sleepAt = 0; toast('Timer scaduto: riproduzione in pausa'); renderSheet(); }, mins * 60000);
    toast(`Si ferma tra ${mins} minuti`);
  } else toast('Timer disattivato');
  renderSheet();
}
let goingBack = false;
function pushHist(ep) {
  if (goingBack || !ep) return;
  S.hist = [...S.hist.filter((e) => e.id !== ep.id), slimEp(ep)].slice(-30);
  dirty.add('hist');
}
/* Brano precedente: quello in ascolto torna in cima alla coda */
function playPrev() {
  const prev = S.hist.pop();
  if (!prev) { toast('Nessun brano precedente'); return; }
  dirty.add('hist');
  const ep = findEp(prev.id) || { ...prev, podArt: prev.art };
  if (S.cur) { savePos(); S.queue = [S.cur, ...S.queue.filter((e) => e.id !== S.cur.id && e.id !== ep.id)]; }
  goingBack = true;
  playEp(ep).finally(() => { goingBack = false; });
  goingBack = false;
}
/* Toglie il brano in ascolto dal player (coda svuotata o brano eliminato) */
function unloadCurrent() {
  if (!S.cur) return;
  savePos();
  audio.pause();
  if (IS_APP && window.PodGBAndroid.unload) window.PodGBAndroid.unload(); else if (!IS_APP) { audio.removeAttribute('src'); audio.load(); }
  S.cur = null; loadedId = null;
  persist('cur'); updateMini();
}
/* Elimina il brano in ascolto: via dal player, dalla coda e dai download; parte il prossimo se stava suonando */
function deleteCurrent() {
  const ep = S.cur;
  if (!ep) return;
  const wasPlaying = !audio.paused;
  if (S.dl[ep.id]) { delete S.dl[ep.id]; if (IS_APP) window.PodGBAndroid.deleteDownload(ep.id); DB.del(ep.id, 'blobs').catch(() => {}); persist('dl'); }
  if (S.settings.qkeep?.[ep.id]) { delete S.settings.qkeep[ep.id]; persist('settings'); }
  S.queue = S.queue.filter((e) => e.id !== ep.id);
  pushHist(ep);
  unloadCurrent();
  persist('queue');
  closeSheet();
  const next = nextInQueue();
  if (wasPlaying && next) { goingBack = true; playQueueItem(next); goingBack = false; }
  render();
  toast(`Eliminato: ${ep.title}`);
}
function playNext() {
  const next = nextInQueue();
  if (next) playQueueItem(next);
  else finishCurrent();
}
/* Episodio finito e niente in coda: sparisce dal player e dalla coda. */
function finishCurrent() {
  S.cur = null; loadedId = null;
  persist('cur'); updateMini(); render();
}
audio.addEventListener('ended', () => {
  if (!IS_APP && S.cur) {
    if (repFor !== S.cur.id) { repFor = S.cur.id; repDone = 0; }
    const n = qRep(S.cur.id);
    if (sleepAt !== -1 && (n === 0 || repDone + 1 < n)) { repDone++; audio.currentTime = 0; audio.play().catch(() => {}); return; }
    repFor = null; repDone = 0;
  }
  if (S.cur && S.settings.qrep?.[S.cur.id] > 1) { delete S.settings.qrep[S.cur.id]; persist('settings'); } // ripetizioni finite: torna normale
  if (S.cur) { const p = S.prog[S.cur.id] || (S.prog[S.cur.id] = {}); p.done = true; p.pos = 0; p.t = Date.now(); persist('prog'); finishedItem(S.cur); }
  if (IS_APP) { if (sleepAt === -1) sleepAt = 0; if (!nextInQueue()) finishCurrent(); else render(); return; } // il player nativo passa da solo al prossimo in coda
  if (sleepAt === -1) { sleepAt = 0; toast('Fine episodio: riproduzione in pausa'); finishCurrent(); return; }
  playNext();
});
let lastSave = 0, lastUi = 0, lastStat = 0, statDirtyAt = 0;
/* Statistiche nel browser: tempo reale di ascolto (nell'app le conta Android, anche a schermo spento) */
function statTick() {
  if (IS_APP) return;
  const now = Date.now();
  if (lastStat && !audio.paused && S.cur) addListen(S.cur, Math.min(now - lastStat, 5000) / 1000);
  lastStat = audio.paused ? 0 : now;
  if (statDirtyAt && now - statDirtyAt > 30000) { statDirtyAt = 0; persist('stats'); }
}
function addListen(ep, sec) {
  const st = S.stats, day = dayKey(new Date());
  st.days[day] = (st.days[day] || 0) + sec;
  const k = ep.feed || 't:' + (ep.podTitle || '');
  const p = st.pods[k] || (st.pods[k] = { n: ep.podTitle || '', s: 0 });
  p.s += sec; p.n = ep.podTitle || p.n;
  st.t = Date.now();
  if (!statDirtyAt) statDirtyAt = Date.now();
}
const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
audio.addEventListener('timeupdate', () => {
  statTick();
  const now = Date.now();
  if (now - lastSave > 5000) { lastSave = now; savePos(); }
  if (now - lastUi > 400) { lastUi = now; updateProgressUi(); }
  checkOutro();
});
['play', 'pause'].forEach((ev) => audio.addEventListener(ev, () => { statTick(); if (ev === 'pause' && statDirtyAt) { statDirtyAt = 0; persist('stats'); } savePos(); updateMini(); updatePlayIcons();
  if (!IS_APP && 'mediaSession' in navigator) navigator.mediaSession.playbackState = audio.paused ? 'paused' : 'playing'; }));
audio.addEventListener('loadedmetadata', updateProgressUi);
audio.addEventListener('error', () => { if (!audio.src) return; if (previewing() && !IS_APP) previewSkipBad(); else toast('Audio non disponibile: controlla la connessione'); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { savePos(); flush(); } });
window.addEventListener('pagehide', () => { savePos(); flush(); });

function setMediaSession() {
  if (IS_APP || !('mediaSession' in navigator) || !S.cur) return;
  const art = artFor(S.cur);
  try {
    navigator.mediaSession.metadata = new MediaMetadata({ title: S.cur.title, artist: S.cur.podTitle, album: 'PodGB', artwork: art ? [{ src: art, sizes: '512x512' }] : [] });
    const ms = navigator.mediaSession;
    ms.setActionHandler('play', () => togglePlay());
    ms.setActionHandler('pause', () => audio.pause());
    ms.setActionHandler('seekbackward', () => skip(-S.settings.back));
    ms.setActionHandler('seekforward', () => skip(S.settings.fwd));
    ms.setActionHandler('previoustrack', () => skip(-S.settings.back));
    ms.setActionHandler('nexttrack', S.queue.length ? () => playNext() : () => skip(S.settings.fwd));
    ms.setActionHandler('seekto', (d) => { audio.currentTime = d.seekTime; });
  } catch (e) { /* supporto parziale */ }
}

/* ---------- Capitoli e trascrizioni ---------- */
/* I dati arrivano dal feed; per gli episodi della coda o della sincronizzazione li ripesco dalla lista del podcast */
function epExtras(ep) {
  if (!ep) return {};
  if (ep.chaptersUrl || ep.chap || ep.transcripts) return ep;
  const full = (S.eps[ep.feed] || []).find((e) => e.id === ep.id) || Object.values(preview).flatMap((p) => p.eps || []).find((e) => e.id === ep.id);
  return full || ep;
}
/* Capitoli scritti nelle note: righe come "12:34 Titolo" o "(1:02:03) Titolo" (servono almeno 3 orari crescenti) */
function chaptersFromText(html) {
  const lines = String(html || '').replace(/<br\s*\/?>|<\/p>|<\/li>|<\/div>|<\/h\d>/gi, '\n').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').split(/\n/);
  const out = [];
  for (const l of lines) {
    const m = l.match(/^\s*[-•*▶►]?\s*[([]?((?:\d{1,2}:)?\d{1,2}:\d{2})[)\]]?\s*[-–—:|.]?\s*(.{2,140}?)\s*$/);
    if (!m) continue;
    const t = parseDuration(m[1]);
    if (out.length && t <= out[out.length - 1].t) continue;
    out.push({ t, title: m[2].replace(/\s+/g, ' ').trim() });
  }
  return out.length >= 3 && out[0].t <= 120 ? out : [];
}
const chapCache = {}; // id -> [{t,title,img,url}] oppure promessa
async function chaptersFor(ep) {
  if (!ep) return [];
  const x = epExtras(ep);
  if (chapCache[ep.id] && !chapCache[ep.id].then) return chapCache[ep.id];
  if (chapCache[ep.id]) return chapCache[ep.id];
  const job = (async () => {
    let list = [];
    if (x.chaptersUrl) {
      try {
        const d = await fetchJSON(x.chaptersUrl);
        list = (d.chapters || []).filter((c) => c && c.toc !== false && typeof c.startTime === 'number').map((c) => ({ t: c.startTime, title: String(c.title || '').trim() || 'Capitolo', img: /^https?:/.test(c.img || '') ? c.img : '', url: /^https?:/.test(c.url || '') ? c.url : '' }));
      } catch (e) { list = []; }
    }
    if (!list.length && x.chap) list = x.chap;
    if (!list.length) list = chaptersFromText(x.desc || ep.desc);
    list.sort((a, b) => a.t - b.t);
    chapCache[ep.id] = list;
    return list;
  })();
  chapCache[ep.id] = job;
  return job;
}
const chapIndex = (list, pos) => { let k = -1; for (let i = 0; i < list.length; i++) if (list[i].t <= pos + 0.5) k = i; return k; };
const curPos = () => (S.cur && loadedId === S.cur.id ? audio.currentTime : progOf(S.cur || {}).pos || 0);
/* Salta a un punto: se l'episodio non è quello in ascolto lo fa partire da lì */
async function playAt(ep, t) {
  if (!ep) return;
  if (S.cur && S.cur.id === ep.id) {
    if (loadedId !== ep.id) await loadIntoAudio(S.cur);
    audio.currentTime = Math.max(0, t); savePos(); updateProgressUi();
    if (audio.paused) { try { await audio.play(); } catch (e) { /* ignora */ } }
    return;
  }
  S.prog[ep.id] = { ...(S.prog[ep.id] || {}), pos: Math.max(0, t), done: false, t: Date.now() };
  persist('prog');
  await playEp(ep);
}
function chapterJump(dir) {
  const list = chapCache[S.cur?.id];
  if (!Array.isArray(list) || !list.length) return;
  const pos = curPos(), k = chapIndex(list, pos);
  let to = dir > 0 ? k + 1 : (k >= 0 && pos - list[k].t > 4 ? k : k - 1);
  if (to < 0) to = 0;
  if (to >= list.length) { toast('È l\'ultimo capitolo'); return; }
  playAt(S.cur, list[to].t);
}
/* Riquadro nel player: capitolo in corso, precedente/successivo, elenco e trascrizione */
function paintChapterBox() {
  const box = $('#chapBox');
  if (!box || !S.cur) return;
  const ep = S.cur, x = epExtras(ep), list = chapCache[ep.id];
  const hasTr = !!(x.transcripts && x.transcripts.length);
  if (!Array.isArray(list)) { chaptersFor(ep).then(() => { if (sheet?.type === 'player') paintChapterBox(); }); }
  const ch = Array.isArray(list) ? list : [];
  if (!ch.length && !hasTr) { box.innerHTML = ''; box.hidden = true; return; }
  box.hidden = false;
  const k = chapIndex(ch, curPos());
  box.dataset.k = k;
  box.innerHTML = `${ch.length ? `<div class="chap-now"><span class="lbl">Capitolo ${k + 1 > 0 ? k + 1 : 1} di ${ch.length}</span><span class="t" id="chapTitle">${esc(ch[Math.max(0, k)].title)}</span></div>
    <div class="chips"><button class="chip" data-action="chap-prev">${icon('prevT')}Capitolo</button><button class="chip" data-action="chap-next">Capitolo${icon('nextT')}</button><button class="chip" data-action="chap-list">${icon('chapters')}Tutti i capitoli · ${ch.length}</button>${hasTr ? `<button class="chip" data-action="tr-open">${icon('text')}Trascrizione</button>` : ''}</div>`
    : `<div class="chips"><button class="chip" data-action="tr-open">${icon('text')}Trascrizione</button></div>`}`;
}
function tickChapters() {
  const box = $('#chapBox');
  if (box && S.cur) { const list = chapCache[S.cur.id]; if (Array.isArray(list) && list.length && String(chapIndex(list, curPos())) !== box.dataset.k) paintChapterBox(); }
  if (sheet?.type === 'chapters' && sheet.ep?.id === S.cur?.id) markCurrent('.chap-row', chapCache[S.cur.id] || [], (c) => c.t);
  if (sheet?.type === 'transcript' && sheet.ep?.id === S.cur?.id && sheet.tr?.segs) markCurrent('.tr-seg', sheet.tr.segs, (c) => c.t, !!sheet.follow);
}
function markCurrent(sel, list, tOf, scroll) {
  const k = chapIndex(list.map((c) => ({ t: tOf(c) })), curPos());
  const rows = document.querySelectorAll(sel);
  rows.forEach((r) => r.classList.toggle('on', +r.dataset.i === k));
  if (scroll && k >= 0) { const r = document.querySelector(`${sel}[data-i="${k}"]`); if (r && r.dataset.seen !== '1') { rows.forEach((x) => { x.dataset.seen = ''; }); r.dataset.seen = '1'; r.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }
}
function chaptersHtml(ep) {
  const list = chapCache[ep.id];
  const head = `<div class="grabber"></div>${S.cur?.id === ep.id ? `<button class="link-btn" data-action="open-player">${icon('back')}Torna al player</button>` : ''}<h3>Capitoli</h3><div class="sub">${esc(ep.title)}</div>`;
  if (!Array.isArray(list)) { chaptersFor(ep).then(() => { if (sheet?.type === 'chapters') renderSheet(); }); return head + '<div class="spinner"></div>'; }
  if (!list.length) return head + '<p class="hint">Questo episodio non ha capitoli.</p>';
  const k = S.cur?.id === ep.id ? chapIndex(list, curPos()) : -1;
  return head + `<ul class="list chap-list">${list.map((c, i) => `<li><button class="chap-row ${i === k ? 'on' : ''}" data-i="${i}" data-action="chap-go" data-t="${c.t}">${c.img ? `<img class="art s48" src="${esc(c.img)}" alt="" loading="lazy">` : ''}<span class="tm">${fmtTime(c.t)}</span><span class="t">${esc(c.title)}</span></button></li>`).join('')}</ul>
    <p class="hint">Tocca un capitolo per ascoltarlo da lì.</p>`;
}
/* Trascrizioni: WebVTT, SRT, JSON Podcasting 2.0, HTML o testo */
const TR_PREF = ['text/vtt', 'application/x-subrip', 'application/srt', 'text/srt', 'application/json', 'text/html', 'text/plain'];
function pickTranscript(list) {
  const rank = (t) => { const i = TR_PREF.findIndex((p) => (t.type || '').includes(p.split('/')[1])); return i < 0 ? 99 : i; };
  const it = (t) => (/^it/i.test(t.lang) ? 0 : t.lang ? 1 : 0);
  return [...list].sort((a, b) => it(a) - it(b) || rank(a) - rank(b))[0];
}
const tsSec = (s) => { const p = s.trim().replace(',', '.').split(':').map(Number); return p.reduce((a, n) => a * 60 + n, 0); };
function parseCues(txt) {
  const out = [];
  const blocks = txt.replace(/\r/g, '').split(/\n\s*\n/);
  for (const b of blocks) {
    const lines = b.split('\n');
    const i = lines.findIndex((l) => l.includes('-->'));
    if (i < 0) continue;
    const t = tsSec(lines[i].split('-->')[0]);
    let body = lines.slice(i + 1).join(' ');
    let who = '';
    const v = body.match(/<v(?:\.[^ >]*)?\s+([^>]+)>/);
    if (v) who = v[1].trim();
    body = body.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
    if (!who) { const m = body.match(/^([A-ZÀ-Ü][\p{L} .'-]{1,30}):\s+(.*)$/u); if (m) { who = m[1]; body = m[2]; } }
    if (body) out.push({ t, who, text: body });
  }
  return out;
}
/* Unisce i pezzi corti (spesso una parola per riga) in frasi leggibili */
function mergeSegs(segs) {
  const out = [];
  for (const s of segs) {
    const last = out[out.length - 1];
    if (last && last.who === s.who && (last.text.length < 160 && !/[.?!…]["»”]?$/.test(last.text) || s.t - last.t < 2) && s.t - last.t < 25) last.text += ' ' + s.text;
    else out.push({ ...s });
  }
  return out;
}
async function loadTranscript(ep) {
  const x = epExtras(ep);
  const tr = pickTranscript(x.transcripts || []);
  if (!tr) throw new Error('Questo episodio non ha la trascrizione.');
  const raw = await fetchText(tr.url);
  let segs = [], plain = '';
  const head = raw.trimStart().slice(0, 30);
  if (/json/.test(tr.type) || head.startsWith('{')) {
    const d = JSON.parse(raw);
    segs = (d.segments || []).filter((s) => s && s.body).map((s) => ({ t: +s.startTime || 0, who: String(s.speaker || ''), text: String(s.body).trim() }));
  } else if (/vtt|srt|subrip/.test(tr.type) || /^WEBVTT/.test(head) || /-->/.test(raw.slice(0, 400))) segs = parseCues(raw);
  else plain = /html/.test(tr.type) || /<[a-z]/i.test(head) ? plainText(raw.replace(/<\/p>|<br\s*\/?>/gi, '\n§\n')) : raw;
  if (segs.length) return { segs: mergeSegs(segs) };
  const paras = String(plain).split(/\s*§\s*|\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return { paras };
}
function transcriptHtml() {
  const sh = sheet, ep = sh.ep;
  const head = `<div class="grabber"></div>${S.cur?.id === ep.id ? `<button class="link-btn" data-action="open-player">${icon('back')}Torna al player</button>` : ''}<h3>Trascrizione</h3><div class="sub">${esc(ep.title)}</div>`;
  if (!sh.tr && !sh.err) {
    loadTranscript(ep).then((r) => { if (sheet === sh) { sh.tr = r; renderSheet(); } }).catch((e) => { if (sheet === sh) { sh.err = e.message || 'Trascrizione non disponibile'; renderSheet(); } });
    return head + '<div class="spinner"></div>';
  }
  if (sh.err) return head + `<p class="err">${esc(sh.err)}</p>`;
  const q = norm(sh.q || '');
  const hl = (t) => { if (!q) return esc(t); const words = q.split(' ').filter(Boolean); let h = esc(t); for (const w of words) h = h.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>'); return h; };
  const hit = (t) => !q || norm(t).includes(q);
  let body;
  if (sh.tr.segs) {
    const k = S.cur?.id === ep.id ? chapIndex(sh.tr.segs, curPos()) : -1;
    const rows = sh.tr.segs.map((s, i) => (hit(s.text) || hit(s.who) ? `<button class="tr-seg ${i === k ? 'on' : ''}" data-i="${i}" data-action="tr-go" data-t="${s.t}"><span class="tm">${fmtTime(s.t)}${s.who ? ' · ' + esc(s.who) : ''}</span><span class="tx">${hl(s.text)}</span></button>` : '')).join('');
    body = rows || '<p class="hint">Nessuna frase con queste parole.</p>';
  } else body = sh.tr.paras.filter(hit).map((p) => `<p class="tr-p">${hl(p)}</p>`).join('') || '<p class="hint">Nessun paragrafo con queste parole.</p>';
  return head + `<form class="searchbox" id="trForm"><input id="trQ" type="search" placeholder="Cerca nella trascrizione" value="${esc(sh.q || '')}" autocomplete="off" aria-label="Cerca nella trascrizione"></form>
    ${sh.tr.segs && S.cur?.id === ep.id ? `<div class="chips"><button class="chip ${sh.follow ? 'on' : ''}" data-action="tr-follow">${icon(sh.follow ? 'check' : 'play')}Segui l'audio</button></div>` : ''}
    <div class="tr-box">${body}</div>${sh.tr.segs ? '<p class="hint">Tocca una frase per ascoltarla da lì.</p>' : ''}`;
}

/* ---------- Download per l'ascolto offline ---------- */
const dlActive = {}; // id -> percentuale
async function downloadEp(ep) {
  if (S.dl[ep.id] || ep.id in dlActive) return;
  dlActive[ep.id] = 0; render();
  if (IS_APP) { dlEp[ep.id] = ep; window.PodGBAndroid.download(ep.id, ep.url); return; }
  try { navigator.storage?.persist?.(); } catch (e) { /* opzionale */ }
  const tries = IS_APP ? [NATIVE(ep.url)] : [ep.url, ...PROXIES.slice(0, 2).map((p) => p(ep.url))];
  for (const u of tries) {
    try {
      const r = await fetchTimeout(u, 600000);
      if (!r.ok || !r.body) throw new Error('HTTP ' + r.status);
      const ctype = r.headers.get('content-type') || '';
      if (/text\/html|json/.test(ctype)) throw new Error('Non è audio');
      const total = +r.headers.get('content-length') || ep.size || 0;
      const reader = r.body.getReader();
      const chunks = []; let got = 0, lastPaint = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value); got += value.length;
        if (total && Date.now() - lastPaint > 500) { lastPaint = Date.now(); dlActive[ep.id] = Math.min(99, Math.round((got / total) * 100)); paintDl(ep.id); }
      }
      if (got < 50000) throw new Error('File troppo piccolo');
      const blob = new Blob(chunks, { type: ep.type || 'audio/mpeg' });
      await DB.set(ep.id, blob, 'blobs');
      S.dl[ep.id] = { size: blob.size, at: Date.now(), ep: { ...ep, podArt: artFor(ep) } };
      delete dlActive[ep.id];
      persist('dl'); render();
      toast('Scaricato: disponibile offline');
      return;
    } catch (e) { /* prova la via successiva */ }
  }
  delete dlActive[ep.id]; render();
  toast('Download non riuscito: questo podcast non permette il download dal browser. Puoi comunque ascoltarlo in streaming.', 5000);
}
/* Download automatico dei nuovi episodi, solo con Wi-Fi. Nell'app lo fa Android (anche ad app chiusa, ogni 3 ore). */
const autoOn = (feed) => !!(S.settings.autoDl && S.settings.autoDl[feed]);
function toggleAutoDl(feed) {
  const a = S.settings.autoDl = { ...(S.settings.autoDl || {}) };
  if (a[feed]) delete a[feed]; else a[feed] = Date.now() - 3600000; // da ora in poi (con un'ora di margine)
  persist('settings');
  toast(a[feed] ? 'I nuovi episodi si scaricheranno da soli, solo con il Wi-Fi' : 'Download automatico spento');
  if (IS_APP) { syncNative(); if (window.PodGBAndroid.autoDl) window.PodGBAndroid.autoDl(Object.keys(a).length > 0); if (a[feed]) autoDownload(); }
  render();
}
let autoBusy = false;
async function autoDownload() {
  const auto = S.settings.autoDl || {};
  if (!Object.keys(auto).length) return;
  if (IS_APP) { if (window.PodGBAndroid.autoDlNow) setTimeout(() => window.PodGBAndroid.autoDlNow(), 2500); return; }
  const c = navigator.connection;
  if (autoBusy || navigator.onLine === false || (c && (c.type === 'cellular' || c.saveData))) return;
  autoBusy = true;
  const tried = S.settings.autoTried = S.settings.autoTried || {};
  for (const [feed, since] of Object.entries(auto)) {
    const eps = (S.eps[feed] || []).filter((e) => e.date > since && !isVideo(e) && !S.dl[e.id] && !tried[e.id] && !S.prog[e.id]?.done).slice(0, 2);
    for (const e of eps) { tried[e.id] = Date.now(); persist('settings'); await downloadEp(e); }
  }
  const ids = Object.keys(tried);
  if (ids.length > 300) { for (const id of ids.slice(0, ids.length - 200)) delete tried[id]; persist('settings'); }
  autoBusy = false;
}
/* Episodi scaricati da Android in sottofondo: li aggiungo a "Scaricati" */
function mergeAutoDownloads(items) {
  if (!items) { try { items = JSON.parse(window.PodGBAndroid.autoDownloads ? window.PodGBAndroid.autoDownloads() : '[]'); } catch (e) { items = []; } }
  let n = 0;
  for (const it of items) {
    if (!it || !it.id || S.dl[it.id]) continue;
    const ep = findEp(it.id) || { id: it.id, feed: it.feed, podTitle: it.podTitle, title: it.title, url: it.url, type: it.type || 'audio/mpeg', date: it.date || 0, dur: it.dur || 0, image: it.image || '', desc: '', link: '' };
    S.dl[it.id] = { size: it.size || 0, at: Date.now(), auto: 1, ep: { ...ep, podArt: artFor(ep) || it.art } };
    n++;
  }
  if (n) { persist('dl'); render(); }
  return n;
}
/* Cancella i download degli episodi già ascoltati, salvo quelli da tenere. */
function cleanupListened() {
  const before = S.queue.length;
  S.queue = S.queue.filter((e) => !S.prog[e.id]?.done || qKept(e.id));
  if (S.queue.length !== before) {
    dirty.add('queue');
    if (!applyingRemote) { S.queueT = Date.now(); dirty.add('queueT'); syncDirty = true; scheduleSync(20000); }
    setTimeout(render, 0);
  }
  if (S.settings.keepDl) return;
  const gone = [];
  for (const [id, d] of Object.entries(S.dl)) {
    if (d.keep || !S.prog[id]?.done) continue;
    if (S.cur?.id === id && !audio.paused) continue;
    gone.push(d.ep?.title || '');
    delete S.dl[id];
    if (IS_APP) window.PodGBAndroid.deleteDownload(id);
    DB.del(id, 'blobs').catch(() => {});
  }
  if (gone.length) {
    dirty.add('dl');
    toast(gone.length === 1 ? `Ascoltato: download di "${gone[0]}" eliminato` : `${gone.length} download ascoltati eliminati`);
    setTimeout(render, 0);
  }
}
async function deleteDl(id) {
  delete S.dl[id];
  if (IS_APP) window.PodGBAndroid.deleteDownload(id);
  try { await DB.del(id, 'blobs'); } catch (e) { /* già rimosso */ }
  persist('dl'); render(); toast('Download eliminato');
}
function paintDl(id) {
  document.querySelectorAll(`[data-dl-for="${CSS.escape(id)}"]`).forEach((el) => { el.textContent = `Scarico ${dlActive[id]}%`; });
}

/* ---------- Coda ---------- */
function enqueue(ep, next, mode) {
  if (S.cur && S.cur.id === ep.id) { toast('È già in riproduzione'); return; }
  S.queue = S.queue.filter((e) => e.id !== ep.id);
  dropDone(ep.id);
  if (S.prog[ep.id]?.done) { S.prog[ep.id] = { ...S.prog[ep.id], done: false, pos: 0, t: Date.now() }; persist('prog'); }
  const item = { ...ep, podArt: artFor(ep), qAt: nextQAt() };
  if (isYt(ep)) item.qmode = mode === 'video' || (!mode && !YT_NATIVE) ? 'video' : 'audio'; else delete item.qmode;
  if (next) S.queue.unshift(item); else S.queue.push(item);
  persist('queue'); setMediaSession();
  toast((next ? 'Riprodotto subito dopo' : 'Aggiunto in coda') + (item.qmode === 'video' ? ' (video)' : ''));
  render();
}
/* Ordine di inserimento: sempre crescente, anche per più aggiunte nello stesso istante */
let lastQAt = 0;
/* Ripetizioni per brano: 1 (normale) … 9 volte, oppure 0 = all'infinito */
const qRep = (id) => { const v = S.settings.qrep?.[id]; return v === 0 ? 0 : v > 1 ? v : 1; };
const repLabel = (n) => (n === 0 ? '∞' : '×' + n);
function setRep(id, n) {
  const r = S.settings.qrep = { ...(S.settings.qrep || {}) };
  if (n === 1) delete r[id]; else r[id] = n;
  persist('settings'); syncNative(); render(); renderSheet();
  toast(n === 1 ? 'Si ascolta una volta' : n === 0 ? 'Si ripete all\'infinito (usa ⏭ per passare al prossimo)' : `Si ascolta ${n} volte di fila`);
}
const repChips = (id) => `<div class="chips rep-chips">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => `<button class="chip ${qRep(id) === n ? 'on' : ''}" data-action="q-rep" data-id="${esc(id)}" data-n="${n}">${n === 1 ? '1 volta' : repLabel(n)}</button>`).join('')}</div>`;
let repDone = 0, repFor = null; // ripetizioni già fatte del brano in ascolto (versione browser)
function nextQAt() { lastQAt = Math.max(Date.now(), lastQAt + 1, ...S.queue.map((e) => (e.qAt || 0) + 1)); return lastQAt; }
/* Tipo in coda: Audio (YouTube solo audio), Video (YouTube da guardare), Podcast */
const qType = (e) => (isYt(e) ? (e.qmode === 'video' ? 'video' : 'audio') : 'podcast');
const Q_TYPES = { audio: ['Audio', 'headphones'], video: ['Video', 'video'], podcast: ['Podcast', 'rss'] };
/* Fine di un brano o di un video: sparisce dalla coda, salvo l'opzione "mantieni in coda" */
function finishedItem(ep) {
  // ascoltato = tolto dalla coda; con la puntina torna in fondo alla coda (segnato come ascoltato, si salta)
  if (!ep || !qKept(ep.id) || S.queue.some((e) => e.id === ep.id)) return;
  S.queue.push({ ...ep, podArt: artFor(ep) });
  persist('queue'); setTimeout(render, 0);
}
const nextInQueue = () => S.queue.find((e) => !S.prog[e.id]?.done);
/* Brani da lasciare in coda anche dopo l'ascolto (tenendo premuto sul nome) */
const qKept = (id) => !!(S.settings.qkeep && S.settings.qkeep[id]);
function toggleKeep(id) {
  const k = S.settings.qkeep = { ...(S.settings.qkeep || {}) };
  if (k[id]) delete k[id]; else k[id] = 1;
  if (!k[id] && S.prog[id]?.done) { S.queue = S.queue.filter((e) => e.id !== id); persist('queue'); }
  persist('settings'); render();
  toast(k[id] ? 'Resterà in coda anche dopo l\'ascolto' : 'Sparirà dalla coda dopo l\'ascolto');
}
/* Azzera: coda, già ascoltati (tornano da ascoltare) o tutto */
function resetQueue(what) {
  if (what === 'queue' || what === 'all') { S.queue = []; persist('queue'); unloadCurrent(); }
  if (what === 'done' || what === 'all') {
    const now = Date.now();
    for (const e of [...S.queue, ...S.qdone]) if (S.prog[e.id]?.done) S.prog[e.id] = { ...S.prog[e.id], done: false, pos: 0, t: now };
    S.qdone = []; persist('qdone', 'prog', 'queue');
  }
  if (what === 'all') { S.settings.qkeep = {}; persist('settings'); }
  closeSheet(); render();
  toast({ queue: 'Coda svuotata', done: 'Brani ascoltati azzerati: tornano da ascoltare', all: 'Coda e brani ascoltati azzerati' }[what]);
}
function dropDone(id) {
  const n = S.qdone.length;
  S.qdone = S.qdone.filter((e) => e.id !== id);
  if (S.qdone.length !== n) dirty.add('qdone');
}
/* Avvia un elemento della coda: i video si aprono nel player video, il resto nel player audio */
let videoFromQueue = null;
function playQueueItem(e) {
  if (qType(e) === 'video') {
    if (S.cur) { savePos(); if (!audio.paused) audio.pause(); }
    S.queue = S.queue.filter((q) => q.id !== e.id);
    S.cur = null; loadedId = null;
    persist('queue', 'cur'); updateMini(); render();
    videoFromQueue = e.id;
    openVideo(e);
    return;
  }
  playEp(e);
}
/* Video della coda finito: segnato come visto e si passa al prossimo */
function videoEnded(ep) {
  const q = S.prog[ep.id] || (S.prog[ep.id] = {});
  q.done = true; q.pos = 0; q.t = Date.now(); persist('prog');
  finishedItem(ep);
  if (videoFromQueue !== ep.id) return;
  videoFromQueue = null;
  if (nextInQueue()) { closeSheet(); toast('Video finito: parte il prossimo della coda'); playNext(); }
}
let qSortDir = {}, qSortLast = '';
function sortQueue(by) {
  const dir = qSortDir[by] = qSortLast === by && qSortDir[by] === 1 ? -1 : 1;
  qSortLast = by;
  const order = { audio: 0, video: 1, podcast: 2 };
  const idx = new Map(S.queue.map((e, i) => [e.id, i]));
  const cmp = {
    type: (a, b) => order[qType(a)] - order[qType(b)],
    name: (a, b) => (a.title || '').localeCompare(b.title || '', 'it', { sensitivity: 'base', numeric: true }),
    date: (a, b) => (a.date || 0) - (b.date || 0),
    added: (a, b) => (a.qAt || 0) - (b.qAt || 0)
  }[by];
  S.queue.sort((a, b) => dir * cmp(a, b) || idx.get(a.id) - idx.get(b.id));
  persist('queue'); render();
  const lbl = { type: dir > 0 ? 'per tipo: Audio, Video, Podcast' : 'per tipo: Podcast, Video, Audio', name: dir > 0 ? 'per nome A→Z' : 'per nome Z→A', date: dir > 0 ? 'per data, dal più vecchio' : 'per data, dal più recente', added: dir > 0 ? 'come inseriti, dal primo' : 'come inseriti, dall\'ultimo' }[by];
  toast('Coda ordinata ' + lbl);
}
const shuffled = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function shuffleQueue() {
  if (S.queue.length < 2) return;
  S.queue = shuffled(S.queue); qSortLast = '';
  persist('queue'); render();
  toast('Coda mescolata in ordine casuale');
}
/* Trascina con la maniglia per riordinare la coda (dito o mouse) */
function initQueueDrag() { initDrag('#qList', () => S.queue, () => persist('queue')); }
/* Stesso trascinamento, riusato anche nelle playlist */
function initDrag(sel, arrOf, save) {
  const list = $(sel);
  if (!list) return;
  list.querySelectorAll('.q-grip').forEach((g) => g.addEventListener('pointerdown', (ev) => {
    const li = g.closest('li');
    const items = [...list.children];
    const from = items.indexOf(li);
    if (from < 0) return;
    ev.preventDefault();
    g.setPointerCapture(ev.pointerId);
    const rects = items.map((x) => x.getBoundingClientRect());
    const startY = ev.clientY, startScroll = window.scrollY;
    let to = from;
    li.classList.add('dragging');
    const move = (e) => {
      const dy = e.clientY - startY + (window.scrollY - startScroll);
      li.style.transform = `translateY(${dy}px)`;
      const mid = rects[from].top + rects[from].height / 2 + dy;
      to = from;
      for (let i = 0; i < rects.length; i++) {
        const c = rects[i].top + rects[i].height / 2;
        if (i < from && mid < c) { to = i; break; }
        if (i > from && mid > c) to = i;
      }
      const h = rects[from].height;
      items.forEach((x, i) => {
        if (x === li) return;
        x.style.transform = i >= to && i < from ? `translateY(${h}px)` : i <= to && i > from ? `translateY(${-h}px)` : '';
      });
      // scorrimento automatico vicino ai bordi
      if (e.clientY < 80) window.scrollBy(0, -12); else if (e.clientY > innerHeight - 140) window.scrollBy(0, 12);
    };
    const up = () => {
      g.removeEventListener('pointermove', move); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up);
      items.forEach((x) => { x.style.transform = ''; });
      li.classList.remove('dragging');
      if (to !== from) {
        const arr = arrOf();
        const [it] = arr.splice(from, 1);
        arr.splice(to, 0, it);
        save();
      }
      render();
    };
    g.addEventListener('pointermove', move); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
  }));
}
function moveQ(i, d) {
  const j = i + d;
  if (j < 0 || j >= S.queue.length) return;
  [S.queue[i], S.queue[j]] = [S.queue[j], S.queue[i]];
  persist('queue'); render();
}

/* ---------- Navigazione ---------- */
const nav = { tab: 'new', stack: [] }; // stack: [{view:'pod', feedUrl, preview}]
const view = $('#view');
const epIndex = new Map(); // id -> episode, per i pulsanti

function go(tab) {
  nav.tab = tab; nav.stack = [];
  render(); window.scrollTo(0, 0);
}
function push(v) { nav.stack.push(v); render(); window.scrollTo(0, 0); }
function back() { nav.stack.pop(); render(); }

function setTop(title, actions = '') {
  $('#title').textContent = title;
  $('#topActions').innerHTML = actions;
  $('#backBtn').hidden = !nav.stack.length;
}

function render() {
  epIndex.clear();
  document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('on', t.dataset.tab === nav.tab));
  const top = nav.stack[nav.stack.length - 1];
  if (top?.view === 'pod') return renderPod(top);
  if (top?.view === 'pl') return renderPlaylist(top);
  ({ new: renderNew, subs: renderSubs, search: renderSearch, queue: renderQueue, dl: renderDl })[nav.tab]();
}

/* Riga episodio */
function epRow(ep, { showPod = false, snip = '' } = {}) {
  epIndex.set(ep.id, ep);
  const p = progOf(ep);
  const isCur = S.cur && S.cur.id === ep.id;
  const playing = isCur && !audio.paused;
  const dur = p.dur || ep.dur;
  const left = p.pos && !p.done && dur ? `Mancano ${fmtDur(dur - p.pos)}` : fmtDur(dur);
  const pct = p.pos && dur && !p.done ? Math.round((p.pos / dur) * 100) : 0;
  const dl = S.dl[ep.id] ? `<span class="tag">${icon('downloaded')}Offline</span>` : ep.id in dlActive ? `<span class="tag" data-dl-for="${esc(ep.id)}">Scarico ${dlActive[ep.id]}%</span>` : '';
  const inQ = S.queue.some((q) => q.id === ep.id) ? `<span class="tag">${icon('list')}In coda</span>` : '';
  const vid = isVideo(ep) ? `<span class="tag">${icon('video')}${isYt(ep) ? 'YouTube' : 'Video'}</span>` : '';
  return `<li class="ep ${p.done ? 'done' : ''} ${isCur ? 'now' : ''}">
    ${showPod ? artImg(artFor(ep), ep.podTitle, 's48') : ''}
    <button class="body" data-action="ep-sheet" data-id="${esc(ep.id)}" ${showPod ? '' : 'style="grid-column:1 / 3"'}>
      ${showPod ? `<span class="pod">${esc(ep.podTitle)}</span>` : ''}
      <span class="t">${esc(ep.title)}</span>
      <span class="info"><span>${fmtDate(ep.date)}</span>${left ? `<span>${left}</span>` : ''}${p.done ? '<span>Ascoltato</span>' : ''}${vid}${dl}${inQ}</span>
      ${snip}${pct ? `<span class="bar"><span style="width:${pct}%"></span></span>` : ''}
    </button>
    <button class="ep-play ${playing ? 'playing' : ''}" data-action="${isYt(ep) && !YT_NATIVE ? 'watch' : 'play'}" data-id="${esc(ep.id)}" aria-label="${playing ? 'Pausa' : 'Riproduci'} ${esc(ep.title)}">${icon(playing ? 'pause' : 'play')}</button>
  </li>`;
}

/* Novità */
function renderNew() {
  setTop('Novità', S.subs.length ? `<button class="icon-btn" data-action="refresh" aria-label="Aggiorna" ${refreshing ? 'disabled' : ''}>${icon('refresh')}</button>` : '');
  if (!S.subs.length) {
    view.innerHTML = `<div class="empty">${icon('headphones')}<h2>Qui arrivano i nuovi episodi</h2><p>Iscriviti a qualche podcast e troverai qui le ultime puntate, in ordine di uscita.</p><button class="btn" data-action="tab" data-tab="search">${icon('search')}Cerca podcast</button></div>`;
    return;
  }
  const all = Object.values(S.eps).flat().sort((a, b) => b.date - a.date);
  const fresh = all.filter((e) => !progOf(e).done).slice(0, 80);
  const inProgress = all.filter((e) => { const p = S.prog[e.id]; return p && p.pos > 10 && !p.done; }).slice(0, 5);
  let html = refreshing ? '<div class="spinner" aria-label="Aggiornamento"></div>' : '';
  if (inProgress.length) html += `<div class="section-label">Da finire</div><ul class="list">${inProgress.map((e) => epRow(e, { showPod: true })).join('')}</ul>`;
  html += `<div class="section-label">Ultime uscite</div>`;
  html += fresh.length ? `<ul class="list">${fresh.map((e) => epRow(e, { showPod: true })).join('')}</ul>` : `<div class="empty"><h2>Sei in pari</h2><p>Hai ascoltato tutto. Tira giù per aggiornare o tocca il pulsante in alto.</p></div>`;
  view.innerHTML = html;
}

/* Iscrizioni */
function renderSubs() {
  setTop('Iscrizioni', `<button class="icon-btn" data-action="subs-menu" aria-label="Altre opzioni">${icon('more')}</button>`);
  if (!S.subs.length) {
    view.innerHTML = `<div class="empty">${icon('grid')}<h2>Nessuna iscrizione</h2><p>Cerca un podcast per nome, incolla un feed RSS o importa un file OPML da un'altra app.</p><div class="row-actions" style="justify-content:center"><button class="btn" data-action="tab" data-tab="search">${icon('search')}Cerca</button><button class="btn ghost" data-action="add-rss">${icon('rss')}Feed RSS</button></div></div>`;
    return;
  }
  const unplayed = (s) => (S.eps[s.feedUrl] || []).filter((e) => e.date > (s.seen || 0) && !progOf(e).done).length;
  view.innerHTML = `<div class="stat"><span>${S.subs.length} podcast</span></div><div class="grid">${S.subs.map((s) => {
    const n = unplayed(s);
    return `<button class="tile" data-action="open-pod" data-feed="${esc(s.feedUrl)}">${artImg(s.artwork, s.title, '')}${n ? `<span class="badge">${n > 99 ? '99+' : n}</span>` : ''}<span class="t">${esc(s.title)}</span></button>`;
  }).join('')}</div>`;
}

/* Cerca */
let searchState = { q: '', results: null, loading: false, error: '', top: null, src: 'pod', yt: null };
function renderSearch() {
  setTop('Cerca');
  const s = searchState;
  const ytMode = YT_NATIVE && s.src === 'yt';
  const libMode = s.src === 'lib';
  const srcChips = `<div class="chips src-chips"><button class="chip ${!ytMode && !libMode ? 'on' : ''}" data-action="search-src" data-src="pod">${icon('headphones')}Podcast</button>${YT_NATIVE ? `<button class="chip ${ytMode ? 'on' : ''}" data-action="search-src" data-src="yt">${icon('video')}YouTube</button>` : ''}<button class="chip ${libMode ? 'on' : ''}" data-action="search-src" data-src="lib">${icon('search')}Nei miei episodi</button></div>`;
  if (libMode) { view.innerHTML = srcChips + libSearchHtml(); return; }
  let html = `${srcChips}<form class="searchbox" id="searchForm" role="search"><input id="q" type="search" placeholder="${ytMode ? 'Canale o video YouTube' : 'Nome del podcast o argomento'}" value="${esc(s.q)}" autocomplete="off" enterkeyhint="search" aria-label="Cerca podcast"><button class="btn" type="submit" aria-label="Cerca">${icon('search')}</button></form>
  <p class="hint">Oppure <button class="link-btn" data-action="add-rss">aggiungi un feed RSS o un canale YouTube</button> incollando il link.</p>`;
  if (s.loading) html += '<div class="spinner" aria-label="Ricerca in corso"></div>';
  else if (s.error) html += `<p class="err">${esc(s.error)}</p>`;
  else if (ytMode) html += renderYtResults(s.yt);
  else if (s.results) {
    html += `<div class="section-label">${s.results.length} risultati per "${esc(s.q)}"</div>`;
    html += s.results.length ? `<ul class="list">${s.results.map((r) => podRow(r)).join('')}</ul>` : '<p class="hint">Nessun podcast trovato. Prova con altre parole.</p>';
  } else if (s.top) {
    html += `<div class="section-label">I più ascoltati in Italia</div><ul class="list">${s.top.map((r, i) => podRow(r, i + 1)).join('')}</ul>`;
  } else html += '<div class="spinner" aria-label="Caricamento"></div>';
  view.innerHTML = html;
  if (!ytMode && !s.top && !s.results && !s.loading) loadTop();
}
/* ---------- Ricerca nei propri episodi: titoli e note di iscrizioni, coda, playlist e scaricati ---------- */
const libText = new WeakMap();
function textOf(e) {
  let t = libText.get(e);
  if (t === undefined) { t = { title: norm(e.title), pod: norm(e.podTitle), desc: norm(String(e.desc || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ')) }; libText.set(e, t); }
  return t;
}
function libPool() {
  const seen = new Set(), out = [];
  const add = (e) => { if (e && e.id && !seen.has(e.id)) { seen.add(e.id); out.push(e); } };
  for (const list of Object.values(S.eps)) list.forEach(add);
  if (S.cur) add(S.cur);
  S.queue.forEach(add);
  S.playlists.forEach((pl) => pl.items.forEach(add));
  Object.values(S.dl).forEach((d) => add(d.ep));
  return out;
}
const LIB_DUR = { s: [0, 20 * 60, 'Fino a 20 min'], m: [20 * 60, 60 * 60, '20–60 min'], l: [60 * 60, 1e9, 'Più di 1 ora'] };
const LIB_STATE = { all: 'Tutti', new: 'Non ascoltati', prog: 'Iniziati', done: 'Ascoltati' };
function libSearch(q, f) {
  const words = norm(q).split(' ').filter(Boolean);
  const res = [];
  for (const e of libPool()) {
    const p = progOf(e);
    if (f.state === 'new' && (p.done || p.pos > 10)) continue;
    if (f.state === 'prog' && !(p.pos > 10 && !p.done)) continue;
    if (f.state === 'done' && !p.done) continue;
    if (f.dl && !S.dl[e.id]) continue;
    if (f.video && !isVideo(e)) continue;
    if (f.dur) { const d = p.dur || e.dur || 0, r = LIB_DUR[f.dur]; if (!d || d < r[0] || d >= r[1]) continue; }
    if (f.pod && e.feed !== f.pod) continue;
    let score = 0;
    if (words.length) {
      const t = textOf(e);
      let ok = true;
      for (const w of words) {
        const s = (t.title.includes(w) ? 6 : 0) + (t.pod.includes(w) ? 3 : 0) + (t.desc.includes(w) ? 1 : 0);
        if (!s) { ok = false; break; }
        score += s;
      }
      if (!ok) continue;
      if (t.title.includes(words.join(' '))) score += 5;
    }
    res.push({ e, score });
  }
  res.sort((a, b) => b.score - a.score || (b.e.date || 0) - (a.e.date || 0));
  return res.map((r) => r.e);
}
function snippet(e, q) {
  const words = norm(q).split(' ').filter((w) => w.length > 2);
  if (!words.length) return '';
  const raw = String(e.desc || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const low = raw.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let at = -1;
  for (const w of words) { at = low.indexOf(w); if (at >= 0) break; }
  if (at < 0 || textOf(e).title.includes(words[0])) return '';
  const from = Math.max(0, at - 50), piece = (from ? '…' : '') + raw.slice(from, at + 110) + '…';
  let h = esc(piece);
  for (const w of words) h = h.replace(new RegExp('(' + w + ')', 'gi'), '<mark>$1</mark>');
  return `<span class="snip">${h}</span>`;
}
function libSearchHtml() {
  const s = searchState, f = s.f || (s.f = { state: 'all' });
  setTop('Cerca');
  const chip = (on, act, val, label) => `<button class="chip ${on ? 'on' : ''}" data-action="${act}" data-v="${val}">${label}</button>`;
  let html = `<form class="searchbox" id="libForm" role="search"><input id="libQ" type="search" placeholder="Parole nei titoli e nelle note" value="${esc(s.lq || '')}" autocomplete="off" enterkeyhint="search" aria-label="Cerca nei miei episodi"></form>
    <div class="lib-filters">
      <div class="chips">${Object.entries(LIB_STATE).map(([k, l]) => chip(f.state === k, 'lib-state', k, l)).join('')}</div>
      <div class="chips">${chip(!!f.dl, 'lib-dl', 1, icon('downloaded') + 'Scaricati')}${chip(!!f.video, 'lib-video', 1, icon('video') + 'Video')}${Object.entries(LIB_DUR).map(([k, r]) => chip(f.dur === k, 'lib-dur', k, icon('clock') + r[2])).join('')}</div>
      ${S.subs.length > 1 ? `<select id="libPod" class="split-at" aria-label="Solo un podcast"><option value="">Tutti i podcast</option>${S.subs.map((x) => `<option value="${esc(x.feedUrl)}" ${f.pod === x.feedUrl ? 'selected' : ''}>${esc(x.title)}</option>`).join('')}</select>` : ''}
    </div>`;
  const active = (s.lq || '').trim() || f.state !== 'all' || f.dl || f.video || f.dur || f.pod;
  if (!active) return html + `<p class="hint">Cerca una parola nei titoli e nelle note di tutti i tuoi episodi (iscrizioni, coda, playlist, scaricati), oppure usa i filtri: per esempio "Non ascoltati" + "Fino a 20 min" per qualcosa di breve.</p>`;
  const res = libSearch(s.lq || '', f);
  const lim = s.lim || 60;
  html += `<div class="section-label">${res.length} ${res.length === 1 ? 'episodio' : 'episodi'}</div>`;
  html += res.length ? `<ul class="list">${res.slice(0, lim).map((e) => epRow(e, { showPod: true, snip: snippet(e, s.lq || '') })).join('')}</ul>` : '<p class="hint">Nessun episodio trovato. Prova con meno parole o togli qualche filtro.</p>';
  if (res.length > lim) html += `<div style="text-align:center;margin:16px 0"><button class="btn ghost" data-action="lib-more">Mostra altri</button></div>`;
  return html;
}
function podRow(r, rank) {
  const sub = subOf(r.feedUrl);
  return `<li><button class="pod-row" data-action="${r.feedUrl ? 'open-pod' : 'open-itunes'}" data-feed="${esc(r.feedUrl || '')}" data-itid="${esc(r.id || '')}" data-title="${esc(r.title)}" data-art="${esc(r.artwork)}" data-author="${esc(r.author)}">
    ${rank ? `<span class="rank">${rank}</span>` : ''}${artImg(r.artwork, r.title, 's56')}
    <span class="meta"><span class="t">${esc(r.title)}</span><span class="s">${esc(r.author)}${r.genre ? ' · ' + esc(r.genre) : ''}${sub ? ' · Iscritto' : ''}</span></span>
  </button></li>`;
}
let topLoading = false;
async function loadTop() {
  if (topLoading) return; topLoading = true;
  try {
    const d = await fetchJSON('https://rss.marketingtools.apple.com/api/v2/it/podcasts/top/25/podcasts.json');
    searchState.top = (d.feed?.results || []).map((r) => ({ id: r.id, title: r.name, author: r.artistName, artwork: (r.artworkUrl100 || '').replace('100x100', '300x300'), genre: r.genres?.[0]?.name }));
  } catch (e) {
    try {
      const d = await itunes('search?media=podcast&entity=podcast&country=IT&limit=25&term=podcast');
      searchState.top = mapItunes(d);
    } catch (e2) { searchState.top = []; }
  }
  topLoading = false;
  if (nav.tab === 'search' && !nav.stack.length) render();
}
function mapItunes(d) {
  return (d.results || []).filter((r) => r.feedUrl).map((r) => ({ id: r.collectionId, feedUrl: r.feedUrl, title: r.collectionName, author: r.artistName, artwork: r.artworkUrl600 || r.artworkUrl100, genre: r.primaryGenreName }));
}
async function doSearch(q) {
  q = q.trim();
  if (!q) return;
  if (/^https?:\/\//i.test(q) || /^@[\w.-]+$/.test(q)) { addByUrl(q); return; }
  if (YT_NATIVE && searchState.src === 'yt') { doYtSearch(q); return; }
  searchState = { ...searchState, q, loading: true, error: '', results: null };
  render();
  try {
    const d = await itunes(`search?media=podcast&entity=podcast&country=IT&limit=40&term=${encodeURIComponent(q)}`);
    searchState.results = mapItunes(d);
  } catch (e) { searchState.error = 'La ricerca non risponde. Controlla la connessione e riprova.'; }
  searchState.loading = false;
  if (nav.tab === 'search') render();
}

/* Ricerca YouTube (NewPipe Extractor, solo nell'APK) */
const ytEp = {}; // id -> episodio "volante" creato da un risultato di ricerca
const ytCalls = {};
let ytSeq = 0;
function ytSearchNative(q) {
  return new Promise((resolve, reject) => {
    const cb = 'y' + (++ytSeq);
    const t = setTimeout(() => { delete ytCalls[cb]; reject(new Error('YouTube non risponde. Riprova tra poco.')); }, 45000);
    ytCalls[cb] = (d) => { clearTimeout(t); delete ytCalls[cb]; d.error ? reject(new Error('Ricerca YouTube non riuscita: ' + d.error)) : resolve(d.items || []); };
    window.PodGBAndroid.ytSearch(q, cb);
  });
}
async function doYtSearch(q) {
  searchState = { ...searchState, q, loading: true, error: '', yt: null };
  render();
  try { searchState.yt = await ytSearchNative(q); } catch (e) { searchState.error = e.message; }
  searchState.loading = false;
  if (nav.tab === 'search') render();
}
const fmtCount = (n) => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',') + ' Mln' : n >= 1e3 ? Math.round(n / 1e3) + 'k' : String(n);
function ytToEp(r) {
  const feed = r.channelId ? YT_FEED(r.channelId) : '';
  return {
    id: (feed || 'yt') + '#yt:' + r.videoId, feed, podTitle: r.uploader || 'YouTube', title: r.name,
    date: r.date || 0, dur: r.duration > 0 ? r.duration : 0, url: 'https://www.youtube.com/watch?v=' + r.videoId,
    type: 'video/youtube', yt: r.videoId, image: r.thumb || `https://i.ytimg.com/vi/${r.videoId}/hqdefault.jpg`,
    link: 'https://www.youtube.com/watch?v=' + r.videoId, desc: ''
  };
}
function renderYtResults(items) {
  if (!items) return '<p class="hint">Cerca un canale per iscriverti come a un podcast, oppure un video da ascoltare subito. L\'audio arriva da YouTube in streaming.</p>';
  const ch = items.filter((r) => r.kind === 'channel');
  const vids = items.filter((r) => r.kind === 'video');
  let html = '';
  if (ch.length) html += `<div class="section-label">Canali</div><ul class="list">${ch.map((r) => {
    const sub = subOf(YT_FEED(r.channelId));
    return `<li><button class="pod-row" data-action="open-pod" data-feed="${esc(YT_FEED(r.channelId))}" data-title="${esc(r.name)}" data-art="${esc(r.thumb)}" data-author="YouTube">
      ${artImg(r.thumb, r.name, 's56')}<span class="meta"><span class="t">${esc(r.name)}</span><span class="s">Canale YouTube${r.subs > 0 ? ' · ' + fmtCount(r.subs) + ' iscritti' : ''}${sub ? ' · Iscritto' : ''}</span></span></button></li>`;
  }).join('')}</ul>`;
  if (vids.length) html += `<div class="section-label">Video</div><ul class="list">${vids.map((r) => {
    const ep = ytToEp(r); ytEp[ep.id] = ep; epIndex.set(ep.id, ep);
    const playing = S.cur && S.cur.id === ep.id && !audio.paused;
    return `<li class="ep yt-hit">${artImg(ep.image, r.name, 's48')}
      <button class="body" data-action="ep-sheet" data-id="${esc(ep.id)}">
        <span class="pod">${esc(r.uploader)}</span><span class="t">${esc(r.name)}</span>
        <span class="info">${r.date ? `<span>${fmtDate(r.date)}</span>` : r.dateText ? `<span>${esc(r.dateText)}</span>` : ''}${ep.dur ? `<span>${fmtDur(ep.dur)}</span>` : ''}</span>
      </button>
      <button class="ep-play ${playing ? 'playing' : ''}" data-action="play" data-id="${esc(ep.id)}" aria-label="Ascolta ${esc(r.name)}">${icon(playing ? 'pause' : 'play')}</button></li>`;
  }).join('')}</ul>`;
  return html || '<p class="hint">Nessun risultato su YouTube. Prova con altre parole.</p>';
}

/* Telecomando del passeggero (Bluetooth, solo nell'APK) */
let remote = { state: 'off' };       // lato passeggero
const remotePeers = new Set();       // lato auto: telecomandi collegati
let remoteHostLive = true;           // lato auto: false = in attesa del Bluetooth
const btHasPerm = () => !window.PodGBAndroid.btHasPerm || window.PodGBAndroid.btHasPerm();
const remoteOn = () => remote.state === 'on';
function remoteCmd(cmd, ep, next, quiet) {
  const msg = { cmd };
  if (ep) msg.ep = slimEp(ep);
  if (cmd === 'queue') msg.next = !!next;
  if (!window.PodGBAndroid.remoteSend(JSON.stringify(msg))) { toast('Telecomando scollegato'); remote = { state: 'off' }; paintRemote(); return; }
  if (!quiet && ep) toast(cmd === 'play' ? `Inviato a ${remote.name}: parte in auto` : `Messo in coda su ${remote.name}`);
}
function remoteHostToggle() {
  if (!S.settings.remoteHost && !window.PodGBAndroid.btPermission()) { toast('Concedi il permesso "Dispositivi nelle vicinanze" e riprova', 4000); return; }
  S.settings.remoteHost = !S.settings.remoteHost; persist('settings');
  window.PodGBAndroid.remoteHost(S.settings.remoteHost);
  renderSheet();
}
function paintRemote() {
  let bar = $('#remoteBar');
  document.body.classList.toggle('has-remote', remoteOn() || remote.state === 'connecting');
  if (!remoteOn() && remote.state !== 'connecting') { if (bar) bar.remove(); return; }
  if (!bar) { bar = document.createElement('div'); bar.id = 'remoteBar'; bar.className = 'remote-bar'; document.body.appendChild(bar); }
  const st = remote.status || {};
  bar.innerHTML = remote.state === 'connecting' ? `<span class="rb-t">Collegamento a ${esc(remote.name)}…</span>`
    : `<button class="rb-info" data-action="remote-sheet"><span class="rb-t">Telecomando · ${esc(remote.name)}</span><span class="rb-s">${st.title ? esc(st.title) : 'Niente in riproduzione'}${st.queue ? ' · ' + st.queue + ' in coda' : ''}</span></button>
      <button class="icon-btn" data-action="remote-btn" data-cmd="rew" aria-label="Indietro 15 secondi">${icon('rew')}</button>
      <button class="icon-btn" data-action="remote-btn" data-cmd="toggle" aria-label="${st.playing ? 'Pausa' : 'Riproduci'}">${icon(st.playing ? 'pause' : 'play')}</button>
      <button class="icon-btn" data-action="remote-btn" data-cmd="next" aria-label="Prossimo in coda">${icon('next')}</button>`;
}
function remoteEvent(type, d) {
  if (type === 'remote') {
    if (d.state === 'connected') { remote = { state: 'on', name: d.name }; toast(`Collegato a ${d.name}: ora scegli cosa ascoltare`); }
    else if (d.state === 'status') { if (remote.state === 'on') remote.status = d; }
    else if (d.state === 'error') { remote = { state: 'off' }; toast(d.message, 6000); }
    else if (d.state === 'closed') { if (remote.state === 'on') toast(`Scollegato da ${d.name}`); remote = { state: 'off' }; }
    paintRemote(); if (sheet?.type === 'remote') renderSheet();
    return true;
  }
  if (type === 'remotehost') {
    remoteHostLive = !!d.on;
    if (d.error && S.settings.remoteHost) { S.settings.remoteHost = false; persist('settings'); toast('Telecomando: ' + d.error, 4500); }
    else if (d.waiting && S.settings.remoteHost) toast('Acceso: riceverai i comandi appena accendi il Bluetooth', 4000);
    else if (d.wanted === undefined && !d.on && S.settings.remoteHost) { S.settings.remoteHost = false; persist('settings'); }
    if (sheet?.type === 'remote') renderSheet(); return true;
  }
  if (type === 'btperm') { if (!d.ok) toast('Senza il permesso "Dispositivi nelle vicinanze" il telecomando non funziona', 4500); if (sheet?.type === 'remote') renderSheet(); return true; }
  if (type === 'remotepeer') { if (d.on) { remotePeers.add(d.name); toast(`${d.name} è collegato come telecomando`); } else remotePeers.delete(d.name); if (sheet?.type === 'remote') renderSheet(); return true; }
  if (type === 'remotequeue') { enqueue(d.ep, !!d.next); toast(`${d.from} ha messo in coda: ${d.ep.title}`, 3500); return true; }
  if (type === 'toast') { toast(d.text, 3500); return true; }
  return false;
}

/* Pagina podcast */
const preview = {}; // feedUrl -> {info, eps, error}
async function openPod(feedUrl, hint) {
  push({ view: 'pod', feedUrl, hint, filter: 'all' });
  const sub = subOf(feedUrl);
  if (sub) { sub.seen = Date.now(); persist('subs'); if (!S.eps[feedUrl]?.length) { try { await refreshSub(sub); persist('eps', 'subs'); } catch (e) { /* offline */ } render(); } return; }
  if (preview[feedUrl]?.eps) return;
  try {
    preview[feedUrl] = await loadFeed(feedUrl);
    if (hint?.artwork && !preview[feedUrl].info.artwork) preview[feedUrl].info.artwork = hint.artwork;
  }
  catch (e) { preview[feedUrl] = { error: e.message || 'Feed non raggiungibile' }; }
  render();
}
async function openItunes(btn) {
  toast('Apro il podcast…', 1500);
  try {
    const d = await itunes('lookup?id=' + encodeURIComponent(btn.dataset.itid));
    const r = mapItunes(d)[0];
    if (!r) throw new Error();
    openPod(r.feedUrl, { title: r.title, artwork: btn.dataset.art || r.artwork, author: r.author });
  } catch (e) { toast('Non riesco ad aprire questo podcast'); }
}
function renderPod(v) {
  const sub = subOf(v.feedUrl);
  const pv = preview[v.feedUrl];
  const info = sub || pv?.info || v.hint || { title: 'Podcast' };
  const eps = sub ? S.eps[v.feedUrl] : pv?.eps;
  setTop('', sub ? `<button class="icon-btn" data-action="pod-menu" data-feed="${esc(v.feedUrl)}" aria-label="Opzioni podcast">${icon('more')}</button>` : '');
  let html = `<div class="pod-head">${artImg(info.artwork, info.title, '')}<div><h2>${esc(info.title)}</h2><div class="by">${esc(info.author || '')}</div>
    ${sub ? `<button class="btn ghost" data-action="unsub" data-feed="${esc(v.feedUrl)}">${icon('check')}Iscritto</button>` : `<button class="btn" data-action="sub" data-feed="${esc(v.feedUrl)}" ${eps ? '' : 'disabled'}>${icon('plus')}Iscriviti</button>`}</div></div>`;
  if (info.desc) html += `<p class="pod-desc" id="podDesc">${esc(plainText(info.desc))}</p><button class="link-btn" data-action="more-desc">Mostra tutto</button>`;
  if (pv?.error && !eps) { html += `<p class="err">${esc(pv.error)}</p>`; view.innerHTML = html; return; }
  if (!eps) { view.innerHTML = html + '<div class="spinner" aria-label="Caricamento episodi"></div>'; return; }
  const unplayed = eps.filter((e) => !progOf(e).done);
  const shown = (v.filter === 'new' ? unplayed : eps).slice(0, v.limit || 60);
  html += `<div class="filters">
    <button class="chip ${v.filter === 'all' ? 'on' : ''}" data-action="filter" data-f="all">Tutti · ${eps.length}</button>
    <button class="chip ${v.filter === 'new' ? 'on' : ''}" data-action="filter" data-f="new">Da ascoltare · ${unplayed.length}</button>
  </div>
  <div class="filters">
    <button class="chip" data-action="all-done" data-feed="${esc(v.feedUrl)}" ${unplayed.length ? '' : 'disabled'}>${icon('check')}Segna tutti ascoltati</button>
    <button class="chip" data-action="none-done" data-feed="${esc(v.feedUrl)}" ${unplayed.length < eps.length ? '' : 'disabled'}>${icon('refresh')}Segna tutti da ascoltare</button>
  </div>`;
  html += `<ul class="list">${shown.map((e) => epRow(e)).join('')}</ul>`;
  const total = v.filter === 'new' ? unplayed.length : eps.length;
  if (shown.length < total) html += `<div style="text-align:center;margin:16px 0"><button class="btn ghost" data-action="more-eps">Mostra altri episodi</button></div>`;
  view.innerHTML = html;
}

/* Coda */
let qView = 'q';
const qChips = () => `<div class="chips src-chips"><button class="chip ${qView === 'q' ? 'on' : ''}" data-action="q-view" data-v="q">${icon('list')}Coda</button><button class="chip ${qView === 'pl' ? 'on' : ''}" data-action="q-view" data-v="pl">${icon('grid')}Playlist${S.playlists.length ? ' · ' + S.playlists.length : ''}</button></div>`;
function renderQueue() {
  if (qView === 'pl') return renderPlaylists();
  setTop('Coda', S.queue.length || S.cur ? `<button class="icon-btn" data-action="q-reset" aria-label="Azzera coda e brani ascoltati">${icon('trash')}</button>` : '');
  let html = qChips();
  if (S.cur) html += `<div class="section-label">In riproduzione</div><ul class="list">${epRow(S.cur, { showPod: true })}</ul>`;
  warmEps(S.queue.slice(0, 3));
  if (!S.queue.length) html += `<div class="section-label">A seguire</div><div class="empty">${icon('list')}<h2>La coda è vuota</h2><p>Da YouTube, da una playlist o da un podcast apri il menu di un elemento e scegli "Aggiungi in coda". Poi qui premi Play: partono uno dopo l'altro e quelli finiti spariscono dalla coda, a meno che tu non li abbia segnati da tenere (tieni premuto sul nome).</p></div>`;
  else {
    const tot = S.queue.reduce((a, e) => a + Math.max(0, (progOf(e).dur || e.dur || 0) - (progOf(e).pos || 0)), 0);
    const counts = { audio: 0, video: 0, podcast: 0 };
    S.queue.forEach((e) => counts[qType(e)]++);
    const mix = Object.entries(counts).filter(([, n]) => n).map(([k, n]) => `${n} ${Q_TYPES[k][0].toLowerCase()}`).join(' · ');
    const arrow = (k) => (qSortLast === k ? (qSortDir[k] > 0 ? ' ↑' : ' ↓') : '');
    html += `<div class="row-actions q-head">${!S.cur || audio.paused ? `<button class="btn" data-action="q-play">${icon('play')}${S.cur ? 'Riprendi' : 'Play'}</button>` : `<button class="btn ghost" data-action="q-skip">${icon('next')}Passa al prossimo</button>`}${S.queue.length > 1 ? `<button class="btn ghost" data-action="q-shuffle">${icon('shuffle')}Mescola</button>` : ''}</div>
    <div class="chips q-sort"><span class="q-sort-l">${icon('sort')}Ordina</span><button class="chip" data-action="q-sort" data-by="type">Tipo${arrow('type')}</button><button class="chip" data-action="q-sort" data-by="name">Nome${arrow('name')}</button><button class="chip" data-action="q-sort" data-by="date">Data${arrow('date')}</button><button class="chip" data-action="q-sort" data-by="added">Come inseriti${arrow('added')}</button></div>
    ${previewChips(null)}${soundChips()}
    <div class="chips q-flow"><span class="q-sort-l">${icon('list')}Quando scegli un brano</span><button class="chip ${S.settings.qflow === 'down' ? 'on' : ''}" data-action="q-flow" data-v="down">Continua dal brano scelto in giù</button><button class="chip ${S.settings.qflow !== 'down' ? 'on' : ''}" data-action="q-flow" data-v="top">Riparte dall'inizio della coda</button></div>
    <div class="section-label">A seguire</div>
    <div class="stat"><span>${S.queue.length} in coda · ${mix}</span><span>${tot ? 'Circa ' + fmtDur(tot) : ''}</span></div><ul class="list" id="qList">` + S.queue.map((e, i) => {
      epIndex.set(e.id, e);
      const t = qType(e);
      const badge = t === 'podcast' ? `<span class="q-type t-podcast">${icon('rss')}Podcast</span>`
        : `<button class="q-type t-${t}" data-action="q-mode" data-i="${i}" aria-label="Cambia tra audio e video">${icon(Q_TYPES[t][1])}${Q_TYPES[t][0]}</button>`;
      const dn = !!S.prog[e.id]?.done;
      return `<li class="q-item q-drag ${dn ? 'done' : ''}"><span class="q-grip" aria-label="Trascina per spostare" title="Trascina per spostare">${icon('grip')}</span>${artImg(artFor(e), e.podTitle, 's48')}<button class="body q-press" style="text-align:left" data-action="ep-sheet" data-id="${esc(e.id)}" data-i="${i}"><span class="t">${qRep(e.id) !== 1 ? `<span class="q-rep">${repLabel(qRep(e.id))}</span>` : ''}${qKept(e.id) ? `<span class="q-kept" title="Resta in coda dopo l'ascolto">${icon('pin')}</span>` : ''}${esc(e.title)}</span><span class="s">${dn ? 'Ascoltato · ' : ''}${esc(e.podTitle)}${e.dur ? ' · ' + fmtDur(e.dur) : ''}${e.date ? ' · ' + fmtDate(e.date) : ''}</span></button>
      <span class="q-tools">${badge}<button class="icon-btn" data-action="q-del" data-i="${i}" aria-label="Togli dalla coda">${icon('close')}</button></span></li>`;
    }).join('') + '</ul><p class="hint">Tieni premuto ⠿ e trascina per spostare. Finito un brano sparisce dalla coda; tieni premuto sul nome per tenerlo (resta in fondo, segnato come ascoltato) o per scegliere quante volte ripeterlo. Tocca Audio/Video per scegliere se un video YouTube si ascolta o si guarda.</p>';
  }
  view.innerHTML = html;
  initQueueDrag();
  initLongPress();
}
/* Tenendo premuto sul nome di un brano in coda si aprono le sue opzioni di coda */
let lpFired = 0;
function initLongPress() {
  document.querySelectorAll('#qList .q-press').forEach((el) => {
    let t = 0, x0 = 0, y0 = 0;
    const cancel = () => { clearTimeout(t); t = 0; };
    el.addEventListener('pointerdown', (ev) => {
      x0 = ev.clientX; y0 = ev.clientY;
      t = setTimeout(() => { t = 0; lpFired = Date.now(); if (navigator.vibrate) try { navigator.vibrate(20); } catch (e) { /* ignora */ } openSheet({ type: 'q-item', i: +el.dataset.i, id: S.queue[+el.dataset.i]?.id }); }, 550);
    });
    el.addEventListener('pointermove', (ev) => { if (t && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 10) cancel(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => el.addEventListener(n, cancel));
    el.addEventListener('contextmenu', (ev) => ev.preventDefault());
  });
}

/* Precarico: il telefono prepara in anticipo i link dei prossimi brani */
const warmed = new Map();
function warmEps(list) {
  if (!IS_APP || !window.PodGBAndroid.prefetch) return;
  const now = Date.now();
  const todo = list.filter((e) => e && !S.dl[e.id] && !(warmed.get(e.id) > now)).slice(0, 4);
  if (!todo.length) return;
  todo.forEach((e) => warmed.set(e.id, now + 20 * 60000));
  setTimeout(() => { try { window.PodGBAndroid.prefetch(JSON.stringify(todo.map(slimEp))); } catch (e) { /* ignora */ } }, 300);
}

/* Playlist */
const plOf = (id) => S.playlists.find((p) => p.id === id);
function plTotal(pl) { return pl.items.reduce((a, e) => a + (progOf(e).dur || e.dur || 0), 0); }
function renderPlaylists() {
  setTop('Coda', `<button class="icon-btn" data-action="pl-new" aria-label="Nuova playlist">${icon('plus')}</button>`);
  let html = qChips();
  if (!S.playlists.length) html += `<div class="empty">${icon('grid')}<h2>Nessuna playlist</h2><p>Crea una playlist e aggiungi video ed episodi dal loro menu con "Aggiungi a playlist".</p><div class="row-actions" style="justify-content:center"><button class="btn" data-action="pl-new">${icon('plus')}Nuova playlist</button>${plImportBtn()}</div></div>`;
  else html += `<ul class="list">${S.playlists.map((pl) => {
    const first = pl.items[0];
    return `<li><button class="pod-row" data-action="pl-open" data-pl="${esc(pl.id)}">${artImg(first ? artFor(first) : '', pl.name, 's56')}<span class="meta"><span class="t">${esc(pl.name)}</span><span class="s">${pl.items.length} elementi${plTotal(pl) ? ' · ' + fmtDur(plTotal(pl)) : ''}</span></span></button></li>`;
  }).join('')}</ul><div class="row-actions" style="margin:14px 0">${S.playlists.length > 1 ? `<button class="btn ghost" data-action="pl-merge">${icon('merge')}Unisci playlist</button>` : ''}${plImportBtn()}</div>`;
  view.innerHTML = html;
}
const plImportBtn = () => `<label class="btn ghost" for="plFile">${icon('upload')}Importa playlist</label><input type="file" id="plFile" accept=".txt,.json,.podgb,text/plain,application/json" hidden>`;
function renderPlaylist(v) {
  const pl = plOf(v.id);
  if (!pl) { back(); return; }
  setTop(pl.name, `<button class="icon-btn" data-action="pl-menu" data-pl="${esc(pl.id)}" aria-label="Opzioni playlist">${icon('more')}</button>`);
  let html = `<div class="stat"><span>${pl.items.length} elementi</span><span>${plTotal(pl) ? 'Circa ' + fmtDur(plTotal(pl)) : ''}</span></div>`;
  warmEps(pl.items.slice(0, 3));
  if (!pl.items.length) { view.innerHTML = html + `<div class="empty">${icon('list')}<h2>Playlist vuota</h2><p>Apri il menu di un video o di un episodio e scegli "Aggiungi a playlist".</p></div>`; return; }
  html += `<div class="row-actions" style="margin:4px 0 12px"><button class="btn" data-action="pl-play" data-pl="${esc(pl.id)}" data-i="0">${icon('play')}Riproduci tutto</button>${pl.items.length > 1 ? `<button class="btn ghost" data-action="pl-shuffle" data-pl="${esc(pl.id)}">${icon('shuffle')}Casuale</button>` : ''}<button class="btn ghost" data-action="pl-queue" data-pl="${esc(pl.id)}">${icon('queueAdd')}Aggiungi in coda</button></div>${previewChips(pl)}${soundChips()}`;
  html += `<ul class="list" id="plList">${pl.items.map((e, i) => {
    epIndex.set(e.id, e);
    const p = progOf(e);
    return `<li class="q-item q-drag ${p.done ? 'done' : ''}"><span class="q-grip" aria-label="Trascina per spostare" title="Trascina per spostare">${icon('grip')}</span>${artImg(artFor(e), e.podTitle, 's48')}<button class="body" style="text-align:left" data-action="pl-play" data-pl="${esc(pl.id)}" data-i="${i}"><span class="t">${esc(e.title)}</span><span class="s">${esc(e.podTitle)}${e.dur ? ' · ' + fmtDur(e.dur) : ''}${isYt(e) ? ' · YouTube' : ''}</span></button>
      <span class="q-tools"><button class="icon-btn" data-action="pl-item-q" data-pl="${esc(pl.id)}" data-i="${i}" aria-label="Aggiungi in coda">${icon('queueAdd')}</button><button class="icon-btn" data-action="pl-move" data-pl="${esc(pl.id)}" data-i="${i}" aria-label="Sposta in un'altra playlist">${icon('moveTo')}</button><button class="icon-btn" data-action="pl-del" data-pl="${esc(pl.id)}" data-i="${i}" aria-label="Togli dalla playlist">${icon('close')}</button></span></li>`;
  }).join('')}</ul>`;
  view.innerHTML = html;
  initDrag('#plList', () => pl.items, () => { pl.t = Date.now(); persist('playlists'); });
}
function plCreate(name, ep) {
  name = (name || '').trim();
  if (!name) { toast('Scrivi un nome per la playlist'); return null; }
  const pl = { id: newPlId(), name, items: [], t: Date.now() };
  S.playlists.push(pl);
  if (ep) pl.items.push({ ...ep, podArt: artFor(ep) });
  persist('playlists');
  toast(ep ? `Aggiunto a "${name}"` : `Playlist "${name}" creata`);
  return pl;
}
function plAdd(pl, ep) {
  if (pl.items.some((e) => e.id === ep.id)) { toast(`È già in "${pl.name}"`); return; }
  pl.items.push({ ...ep, podArt: artFor(ep) }); pl.t = Date.now();
  persist('playlists'); toast(`Aggiunto a "${pl.name}"`);
}
/* Elemento di playlist pronto per la coda: torna "da ascoltare", con ordine di inserimento e tipo audio/video */
function plQueueItem(e) {
  if (S.prog[e.id]?.done) S.prog[e.id] = { ...S.prog[e.id], done: false, pos: 0, t: Date.now() };
  dropDone(e.id);
  const item = { ...e, podArt: artFor(e), qAt: nextQAt() };
  if (isYt(e)) item.qmode = e.qmode || (YT_NATIVE ? 'audio' : 'video'); else delete item.qmode;
  return item;
}
/* Rimanda una playlist in coda: tutti i suoi brani, nell'ordine della playlist, in fondo alla coda (anche quelli già ascoltati o già in coda) */
function plToQueue(pl) {
  const ids = new Set(pl.items.map((e) => e.id));
  S.queue = S.queue.filter((e) => !ids.has(e.id));
  for (const e of pl.items) if (e.id !== S.cur?.id) S.queue.push(plQueueItem(e));
  persist('queue', 'prog'); render();
  toast(`Playlist "${pl.name}" in coda: ${pl.items.filter((e) => e.id !== S.cur?.id).length} brani`);
}
/* Sposta un brano da una playlist a un'altra (in fondo); se c'è già, lo toglie solo dalla prima */
/* ---------- Aggiornamenti dell'app (APK sul sito GitHub Pages) ---------- */
let updInfo = null;
function autoCheckUpdate() {
  if (!IS_APP || !window.PodGBAndroid.checkUpdate) return;
  if (Date.now() - (S.settings.updAt || 0) < 6 * 3600 * 1000) return; // al massimo ogni 6 ore
  S.settings.updAt = Date.now(); persist('settings');
  window.PodGBAndroid.checkUpdate(false);
}
function onUpdateInfo(d) {
  if (d.error) { if (d.manual) toast('Non riesco a controllare gli aggiornamenti: verifica la connessione', 4000); return; }
  const newer = (d.versionCode || 0) > (d.current || 0) && d.apk;
  if (!newer) { if (d.manual) toast(`Hai già l'ultima versione (${window.PodGBAndroid.version()})`); return; }
  if (!d.manual && S.settings.updSkip === d.versionCode) return;
  updInfo = d;
  openSheet({ type: 'update' });
}
/* ---------- Anteprima: tot secondi di ogni brano della coda (da 0:10, fade in 3 s, fade out 2 s) ---------- */
const PREVIEW_SECS = [10, 15, 20, 30, 40, 60, 90, 120];
const PREVIEW_FROM = [0, 10, 15, 20, 30, 40, 60];
const PREVIEW_MIX = ['fade', 'cross'];
function previewMix() { return PREVIEW_MIX.includes(S.settings.previewMix) ? S.settings.previewMix : 'fade'; }
const mixLabel = (m) => (m === 'cross' ? 'Dissolvenza' : 'Fade in / out');
function previewFrom() { return PREVIEW_FROM.includes(S.settings.previewFrom) ? S.settings.previewFrom : 10; }
const pv = { sec: 0, full: '' };
let prevFrom = -1, prevTimer = 0;
const previewing = () => pv.sec > 0 && !!S.cur && S.cur.id !== pv.full;
function previewSec() { return PREVIEW_SECS.includes(S.settings.previewSec) ? S.settings.previewSec : 15; }
function startPreview(pl) {
  pv.sec = previewSec(); pv.full = '';
  if (IS_APP) { if (window.PodGBAndroid.previewFrom) window.PodGBAndroid.previewFrom(previewFrom()); if (window.PodGBAndroid.previewMix) window.PodGBAndroid.previewMix(previewMix()); window.PodGBAndroid.preview(pv.sec); }
  if (pl) { plPlay(pl, 0); }
  else {
    const first = nextInQueue();
    if (!first) { pv.sec = 0; if (IS_APP) window.PodGBAndroid.preview(0); toast('La coda è vuota'); return; }
    playQueueItem(first);
  }
  toast(`Anteprima: ${pv.sec} secondi per brano. Tocca "Ascolta tutto" per sentire un brano intero.`, 4500);
  render(); renderSheet();
}
function stopPreview(silent) {
  pv.sec = 0; pv.full = ''; killFade();
  if (IS_APP) window.PodGBAndroid.preview(0); else audio.volume = 1;
  render(); renderSheet(); updateMini();
  if (!silent) toast('Anteprima finita: si ascoltano i brani interi');
}
function listenFull() {
  if (!S.cur) return;
  pv.full = S.cur.id;
  if (IS_APP) window.PodGBAndroid.previewFull(); else audio.volume = 1;
  if (audio.paused) togglePlay();
  render(); renderSheet(); updateMini();
  toast('Ascolti tutto questo brano, poi riparte l\'anteprima');
}
/* Anteprima: un brano che non parte (errore, file difettoso, non trovato) si salta */
let pvBadId = '', stuckSince = 0, stuckId = '';
function previewSkipBad() {
  if (!previewing() || !S.cur || pvBadId === S.cur.id) return;
  pvBadId = S.cur.id; prevFrom = -1; stuckSince = 0;
  const bad = S.cur?.title || 'brano';
  const next = nextInQueue();
  if (next) { toast('Anteprima: "' + bad + '" non parte, passo al successivo'); playQueueItem(next); }
  else { audio.pause(); stopPreview(true); toast('Anteprima finita: "' + bad + '" non parte ed era l\'ultimo'); }
}
/* versione browser, dissolvenza incrociata: il brano vecchio continua su un secondo <audio> e sfuma in 4 s */
let fadeEl = null, fadeT0 = 0, fadeV0 = 1;
function killFade() { if (fadeEl) { try { fadeEl.pause(); fadeEl.removeAttribute('src'); fadeEl.load(); } catch (e) { /* ignora */ } fadeEl = null; } }
function crossOut() {
  if (IS_APP || !audio.src) return;
  killFade();
  fadeEl = new Audio(audio.src); fadeEl.currentTime = audio.currentTime; fadeEl.volume = audio.volume; fadeEl.playbackRate = audio.playbackRate;
  fadeV0 = audio.volume; fadeT0 = Date.now();
  fadeEl.play().catch(() => killFade());
}
if (!IS_APP) setInterval(() => {
  if (!fadeEl) return;
  const v = fadeV0 * (1 - (Date.now() - fadeT0) / 4000);
  if (v <= 0) killFade(); else fadeEl.volume = v;
}, 80);
/* versione browser: il player è <audio>, il tempo e il volume li gestisce questo timer */
if (!IS_APP) prevTimer = setInterval(() => {
  if (previewing() && S.cur) {
    // bloccato in caricamento per più di 15 s: lo considero non raggiungibile
    if (audio.readyState >= 3 || stuckId !== S.cur.id) { stuckSince = audio.readyState >= 3 ? 0 : Date.now(); stuckId = S.cur.id; }
    else if (!stuckSince) stuckSince = Date.now();
    else if (Date.now() - stuckSince > 15000) previewSkipBad();
  }
  if (!previewing() || audio.paused || loadedId !== S.cur.id) return;
  if (prevFrom < 0) prevFrom = audio.currentTime;
  const rel = audio.currentTime - prevFrom, len = pv.sec;
  let v = 1;
  const fin = previewMix() === 'cross' ? 4 : 3;
  if (rel < fin) v = Math.max(0, rel / fin);
  if (rel >= len) {
    prevFrom = -1;
    const next = nextInQueue();
    if (next && previewMix() === 'cross' && !(next.qmode === 'video')) { audio.volume = v; crossOut(); }
    if (next) playQueueItem(next); else { audio.pause(); stopPreview(true); toast('Anteprima finita: fine della coda'); }
    return;
  }
  const fout = !nextInQueue() ? 6 : (previewMix() === 'cross' ? 0 : 2); // ultimo brano: fade out di 6 s
  if (fout && len - rel < fout) v = Math.min(v, Math.max(0, (len - rel) / fout));
  audio.volume = v;
}, 100);
const fromLabel = (n) => (n === 60 ? '1:00' : n ? '0:' + String(n).padStart(2, '0') : 'inizio');
let ddOpen = null; // menu a discesa aperto: 'sec' | 'from' | null
const ddMenu = (key, label, ic, cur, opts, action, fmt) => `<div class="dd ${ddOpen === key ? 'open' : ''}"><span class="q-sort-l">${icon(ic)}${label}</span><span class="dd-wrap"><button class="dd-btn" data-action="dd" data-dd="${key}" aria-haspopup="listbox" aria-expanded="${ddOpen === key}">${fmt(cur)}${icon('down')}</button>${ddOpen === key ? `<div class="dd-list" role="listbox">${opts.map((n) => `<button class="dd-opt ${n === cur ? 'on' : ''}" role="option" aria-selected="${n === cur}" data-action="${action}" data-n="${n}">${fmt(n)}</button>`).join('')}</div>` : ''}</span></div>`;
const previewChips = (pl) => `<div class="chips q-prev">${ddMenu('sec', 'Anteprima', 'headphones', previewSec(), PREVIEW_SECS, 'prev-sec', (n) => n + ' s')}${ddMenu('from', 'Parti da', 'fwd', previewFrom(), PREVIEW_FROM, 'prev-from', fromLabel)}${ddMenu('mix', 'Transizione', 'mix', previewMix(), PREVIEW_MIX, 'prev-mix', mixLabel)}
  ${pv.sec ? `<button class="chip on prev-stop" data-action="prev-stop">${icon('close')}Stop anteprima</button>` : `<button class="chip prev-go" data-action="prev-go" ${pl ? `data-pl="${esc(pl.id)}"` : ''}>${icon('play')}Avvia anteprima</button>`}</div>`;
function plMove(fromId, epId, toId) {
  const from = plOf(fromId), to = plOf(toId);
  const i = from ? from.items.findIndex((e) => e.id === epId) : -1;
  if (i < 0 || !to || from === to) return;
  const [ep] = from.items.splice(i, 1);
  if (!to.items.some((e) => e.id === epId)) to.items.push(ep);
  from.t = to.t = Date.now();
  persist('playlists'); render();
  toast(`Spostato in "${to.name}"`);
}
function plPlay(pl, i) {
  const items = pl.items;
  if (!items[i]) return;
  S.queue = [];
  S.queue = items.slice(i + 1).map(plQueueItem);
  plQueueItem(items[i]);
  persist('queue', 'prog');
  playEp(items[i]);
  if (S.queue.length) toast(`Playlist "${pl.name}": ${S.queue.length} in coda dopo questo`);
}

/* Scaricati */
function renderDl() {
  setTop('Scaricati');
  const items = Object.entries(S.dl).sort((a, b) => b[1].at - a[1].at);
  const active = Object.keys(dlActive);
  if (!items.length && !active.length) {
    view.innerHTML = `<div class="empty">${icon('download')}<h2>Niente di scaricato</h2><p>Scarica un episodio dal suo menu per ascoltarlo senza connessione, per esempio in metro o in aereo.</p></div>`;
    return;
  }
  const used = items.reduce((a, [, d]) => a + d.size, 0);
  let html = `<div class="stat"><span>${items.length} episodi</span><span>${fmtBytes(used)} usati</span></div>`;
  html += `<ul class="list">${items.map(([, d]) => epRow(d.ep, { showPod: true })).join('')}</ul>`;
  if (active.length) html += `<div class="section-label">In corso</div><p class="hint">${active.length} download in corso…</p>`;
  view.innerHTML = html;
}

/* ---------- Fogli (bottom sheet) ---------- */
let sheet = null; // {type, id}
function openSheet(s) { sheet = s; renderSheet(); $('#sheetWrap').hidden = false; document.body.style.overflow = 'hidden'; }
function closeSheet() {
  if (sheet?.type === 'video') { sheet.saveVideo?.(); $('#sheet').innerHTML = ''; render(); }
  sheet = null; $('#sheetWrap').hidden = true; document.body.style.overflow = ''; }
function renderSheet() {
  if (!sheet) return;
  const el = $('#sheet');
  if (sheet.type === 'player') { el.innerHTML = playerHtml(); updateProgressUi(); paintChapterBox(); return; }
  if (sheet.type === 'ep') {
    const ep = sheet.ep;
    const p = progOf(ep);
    const inQ = S.queue.some((q) => q.id === ep.id);
    const head = `<div class="grabber"></div><h3>${esc(ep.title)}</h3><div class="sub">${esc(ep.podTitle)} · ${fmtDate(ep.date)}${ep.dur ? ' · ' + fmtDur(ep.dur) : ''}</div>`;
    if (isYt(ep)) {
      el.innerHTML = `${head}
      <div class="row-actions">${YT_NATIVE ? `<button class="btn" data-action="play" data-id="${esc(ep.id)}" data-close="1">${icon('headphones')}${p.pos && !p.done ? 'Riprendi da ' + fmtTime(p.pos) : 'Ascolta'}</button>` : ''}<button class="btn ${YT_NATIVE ? 'ghost' : ''}" data-action="watch" data-id="${esc(ep.id)}">${icon('play')}Guarda</button><a class="btn ghost" href="${esc(ep.url)}" target="_blank" rel="noopener">${icon('external')}Apri in YouTube</a>${IS_APP ? `<button class="btn ghost" data-action="newpipe" data-url="${esc(ep.url)}">${icon('headphones')}Apri in NewPipe</button>` : ''}</div>
      <div class="menu"><button data-action="q-next" data-close="1">${icon('next')}Riproduci dopo questo</button>
        <button data-action="q-add" data-close="1" ${inQ ? 'disabled' : ''}>${icon(YT_NATIVE ? 'headphones' : 'queueAdd')}${inQ ? 'Già in coda' : YT_NATIVE ? 'Aggiungi in coda (solo audio)' : 'Aggiungi in coda'}</button>
        ${YT_NATIVE && !inQ ? `<button data-action="q-add-video" data-close="1">${icon('video')}Aggiungi in coda (da guardare)</button>` : ''}
        <button data-action="pl-pick">${icon('plus')}Aggiungi a playlist</button>
        ${YT_NATIVE ? `<button data-action="chap-list">${icon('chapters')}Capitoli</button>` : ''}
        <button data-action="toggle-done" data-close="1">${icon('check')}${p.done ? 'Segna come da vedere' : 'Segna come visto'}</button>
      ${!ep.feed ? '' : `<button data-action="open-pod" data-feed="${esc(ep.feed)}" data-title="${esc(ep.podTitle)}" data-author="YouTube" data-close="1">${icon('grid')}Vai al canale</button>`}</div>
      ${ep.desc ? `<div class="notes">${cleanHTML(ep.desc)}</div>` : ''}`;
      return;
    }
    el.innerHTML = `${head}
      <div class="row-actions">${isVideo(ep) ? `<button class="btn" data-action="watch" data-id="${esc(ep.id)}">${icon('video')}Guarda il video</button>` : ''}<button class="btn ${isVideo(ep) ? 'ghost' : ''}" data-action="play" data-id="${esc(ep.id)}" data-close="1">${icon('play')}${p.pos && !p.done ? 'Riprendi da ' + fmtTime(p.pos) : isVideo(ep) ? 'Solo audio' : 'Ascolta'}</button></div>
      <div class="menu">
        <button data-action="q-next" data-close="1">${icon('next')}Riproduci dopo questo</button>
        <button data-action="q-add" data-close="1" ${inQ ? 'disabled' : ''}>${icon('queueAdd')}${inQ ? 'Già in coda' : 'Aggiungi in coda'}</button>
        <button data-action="pl-pick">${icon('plus')}Aggiungi a playlist</button>
        <button data-action="chap-list">${icon('chapters')}Capitoli</button>
        ${epExtras(ep).transcripts?.length ? `<button data-action="tr-open">${icon('text')}Trascrizione</button>` : ''}
        ${S.dl[ep.id] && !S.settings.keepDl ? `<button data-action="dl-keep" data-close="1">${icon('check')}${S.dl[ep.id].keep ? 'Non tenere più dopo l\'ascolto' : 'Tieni il download anche dopo l\'ascolto'}</button>` : ''}
        ${S.dl[ep.id] ? `<button data-action="dl-del" data-close="1" class="danger">${icon('trash')}Elimina download (${fmtBytes(S.dl[ep.id].size)})</button>` : ep.id in dlActive ? `<button disabled>${icon('download')}Download in corso</button>` : `<button data-action="dl" data-close="1">${icon('download')}Scarica per l'ascolto offline${ep.size ? ` (${fmtBytes(ep.size)})` : ''}</button>`}
        <button data-action="toggle-done" data-close="1">${icon('check')}${p.done ? 'Segna come da ascoltare' : 'Segna come ascoltato'}</button>
        ${!subOf(ep.feed) ? '' : `<button data-action="open-pod" data-feed="${esc(ep.feed)}" data-close="1">${icon('grid')}Vai al podcast</button>`}
      </div>
      ${ep.desc ? `<div class="notes">${cleanHTML(ep.desc)}</div>` : ''}`;
    return;
  }
  if (sheet.type === 'video') {
    const ep = sheet.ep;
    const p = progOf(ep);
    const start = p.pos && !p.done ? Math.floor(p.pos) : 0;
    const player = isYt(ep)
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(ep.yt)}?autoplay=1&playsinline=1&rel=0&modestbranding=1&enablejsapi=1${start ? '&start=' + start : ''}&origin=${encodeURIComponent(location.origin)}" title="${esc(ep.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
      : `<video id="vplayer" src="${esc(ep.url)}" ${ep.image || artFor(ep) ? `poster="${esc(ep.image || artFor(ep))}"` : ''} controls playsinline autoplay preload="metadata"></video>`;
    el.innerHTML = `<div class="grabber"></div><div class="video-box">${player}</div>
      <h3>${esc(ep.title)}</h3><div class="sub">${esc(ep.podTitle)} · ${fmtDate(ep.date)}</div>
      <div class="row-actions">${isYt(ep) ? `<a class="btn ghost" href="${esc(ep.url)}" target="_blank" rel="noopener">${icon('external')}Apri in YouTube</a>${IS_APP ? `<button class="btn ghost" data-action="newpipe" data-url="${esc(ep.url)}">${icon('headphones')}Apri in NewPipe</button>` : ''}` : `<button class="btn ghost" data-action="play" data-id="${esc(ep.id)}" data-close="1">${icon('headphones')}Continua solo audio</button>`}</div>
      ${isYt(ep) ? '<p class="hint">Il video si ferma se chiudi questa schermata o spegni lo schermo.</p>' : ''}`;
    const v = $('#vplayer');
    if (v) {
      v.addEventListener('loadedmetadata', () => { if (start > 3 && start < v.duration - 3) v.currentTime = start; v.playbackRate = speedFor(ep); }, { once: true });
      const save = () => { if (!v.duration) return; const q = S.prog[ep.id] || (S.prog[ep.id] = {}); q.pos = v.currentTime; q.dur = v.duration; q.t = Date.now(); if (v.duration - v.currentTime < 30 && v.currentTime > 60) q.done = true; persist('prog'); };
      v.addEventListener('pause', save); v.addEventListener('timeupdate', () => { if (Date.now() - (v._s || 0) > 5000) { v._s = Date.now(); save(); } });
      v.addEventListener('ended', () => videoEnded(ep));
      sheet.saveVideo = save;
    } else {
      // il player di YouTube avvisa quando il video finisce, così la coda va avanti
      const fr = el.querySelector('iframe');
      const hello = () => { try { fr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'podgb', channel: 'widget' }), '*'); } catch (e) { /* ignora */ } };
      fr?.addEventListener('load', () => { hello(); setTimeout(hello, 1500); });
      const q = S.prog[ep.id] || (S.prog[ep.id] = { pos: 0 });
      q.done = true; q.t = Date.now(); persist('prog');
    }
    return;
  }
  if (sheet.type === 'rss') {
    el.innerHTML = `<div class="grabber"></div><h3>Aggiungi un feed o un canale</h3><div class="sub">Incolla l'indirizzo del feed del podcast, oppure il link di un canale YouTube (per esempio youtube.com/@nome).</div>
      <form id="rssForm"><div class="field"><input id="rssUrl" type="text" placeholder="https://esempio.it/feed.xml oppure @canale" required inputmode="url" autocapitalize="off" autocomplete="off" aria-label="Indirizzo del feed o del canale"></div><button class="btn" type="submit">${icon('plus')}Apri</button></form>`;
    setTimeout(() => $('#rssUrl')?.focus(), 50);
    return;
  }
  if (sheet.type === 'stats') {
    el.innerHTML = `<div class="grabber"></div><h3>Statistiche di ascolto</h3>${statsHtml(sheet.range || 7)}`;
    return;
  }
  if (sheet.type === 'sync') {
    const sy = S.sync;
    el.innerHTML = sy.token ? `<div class="grabber"></div><h3>Sincronizzazione attiva</h3>
      <div class="sub">Iscrizioni, posizioni di ascolto, episodi ascoltati, coda, playlist e statistiche restano uguali su tutti i dispositivi collegati allo stesso account GitHub.</div>
      <p class="hint" id="syncStatus">${syncing ? 'Sincronizzo…' : sy.error ? esc(sy.error) : sy.last ? 'Ultima sincronizzazione: ' + new Date(sy.last).toLocaleString('it-IT', { dateStyle: 'short', timeStyle: 'short' }) : 'Mai sincronizzato'}</p>
      ${sy.gistId ? `<div class="sync-link"><span class="lbl">File di sincronizzazione su GitHub</span><a href="https://gist.github.com/${esc(sy.gistId)}" target="_blank" rel="noopener">gist.github.com/${esc(sy.gistId)}</a>
      <div class="row-actions"><a class="btn" href="https://gist.github.com/${esc(sy.gistId)}" target="_blank" rel="noopener">${icon('external')}Apri su GitHub</a><button class="btn ghost" data-action="copy-gist">${icon('file')}Copia link</button></div>
      <p class="hint">È un Gist privato (${SYNC_FILE}): lo vedi solo tu, entrando su GitHub con il tuo account. Non modificarlo a mano.</p></div>` : '<p class="hint">Il link del file su GitHub compare dopo la prima sincronizzazione.</p>'}
      <div class="menu"><button data-action="sync-now">${icon('refresh')}Sincronizza ora</button>
      <button data-action="sync-off" class="danger">${icon('close')}Scollega questo dispositivo</button></div>`
      : `<div class="grabber"></div><h3>Sincronizza telefono e browser</h3>
      <div class="sub">I tuoi dati vengono salvati in un file privato sul tuo account GitHub gratuito. Fai questi passaggi una volta per ogni dispositivo.</div>
      <ol class="steps">
        <li>Crea un account su <a href="https://github.com/signup" target="_blank" rel="noopener">github.com</a> (se non lo hai già).</li>
        <li>Apri <a href="https://github.com/settings/tokens/new?scopes=gist&description=PodGB" target="_blank" rel="noopener">questa pagina</a>, scegli come scadenza "No expiration", lascia spuntato solo <b>gist</b> e tocca "Generate token".</li>
        <li>Copia la chiave che inizia con <code>ghp_</code> e incollala qui sotto. Usa la stessa chiave sul telefono e nel browser.</li>
      </ol>
      <form id="syncForm"><div class="field"><input id="syncToken" type="password" placeholder="ghp_…" required autocomplete="off" autocapitalize="off" aria-label="Chiave GitHub"></div><button class="btn" type="submit">${icon('check')}Collega</button></form>
      ${sy.error ? `<p class="err">${esc(sy.error)}</p>` : ''}`;
    return;
  }
  if (sheet.type === 'q-reset') {
    el.innerHTML = `<div class="grabber"></div><h3>Azzera</h3><div class="sub">${S.cur ? '1 in ascolto · ' : ''}${S.queue.length} in coda · ${S.queue.filter((e) => S.prog[e.id]?.done).length} ascoltati tenuti con la puntina</div><div class="menu">
      <button data-action="q-reset-do" data-what="queue" ${S.queue.length || S.cur ? '' : 'disabled'}>${icon('list')}Svuota la coda (anche il brano in ascolto)</button>
      <button data-action="q-reset-do" data-what="done" ${S.queue.some((e) => S.prog[e.id]?.done) ? '' : 'disabled'}>${icon('refresh')}Azzera i brani ascoltati (tornano da ascoltare)</button>
      <button data-action="q-reset-do" data-what="all" class="danger">${icon('trash')}Azzera tutto: coda e brani ascoltati</button></div>`;
    return;
  }
  if (sheet.type === 'q-item') {
    const i = S.queue.findIndex((e) => e.id === sheet.id);
    const e = S.queue[i];
    if (!e) { closeSheet(); return; }
    const kept = qKept(e.id);
    el.innerHTML = `<div class="grabber"></div><h3>${esc(e.title)}</h3><div class="sub">${esc(e.podTitle)} · ${Q_TYPES[qType(e)][0]}</div>
      <div class="opt-row"><span class="lbl">Quante volte ascoltarlo</span>${repChips(e.id)}</div><div class="menu">
      <button data-action="q-keep" data-id="${esc(e.id)}" data-close="1">${icon('pin')}${kept ? 'Togli dalla coda dopo l\'ascolto' : 'Non cancellarlo: lascialo in coda dopo l\'ascolto'}</button>
      <button data-action="q-play-i" data-i="${i}" data-close="1">${icon('play')}Riproduci ora</button>
      ${i ? `<button data-action="q-top" data-i="${i}" data-close="1">${icon('up')}Sposta in cima</button>` : ''}
      <button data-action="q-del" data-i="${i}" data-close="1" class="danger">${icon('close')}Togli dalla coda</button></div>`;
    return;
  }
  if (sheet.type === 'subs-menu') {
    el.innerHTML = `<div class="grabber"></div><h3>Iscrizioni</h3><div class="menu">
      <button data-action="add-rss">${icon('rss')}Aggiungi feed RSS o canale YouTube</button>
      <button data-action="keep-all">${icon(S.settings.keepDl ? 'check' : 'trash')}${S.settings.keepDl ? 'Tengo i download dopo l\'ascolto (tocca per cambiare)' : 'Elimino i download dopo l\'ascolto (tocca per cambiare)'}</button>
      <button data-action="stats-sheet">${icon('chart')}Statistiche di ascolto</button>
      ${HAS_NOTIF ? `<button data-action="notif-all">${icon(S.settings.notif?.on ? 'bell' : 'bellOff')}${S.settings.notif?.on ? 'Notifiche nuovi episodi: attive per tutti · tocca per spegnere' : 'Notifiche nuovi episodi (con "Aggiungi alla coda")'}</button>` : ''}
      <button data-action="backup-sheet">${icon('save')}Backup: salva o ripristina tutto</button>
      ${IS_APP && window.PodGBAndroid.checkUpdate ? `<button data-action="upd-check" data-close="1">${icon('download')}Controlla aggiornamenti · v${esc(window.PodGBAndroid.version())}</button>` : ''}
      <button data-action="sync-sheet">${icon('refresh')}Sincronizzazione${S.sync.token ? ' · attiva' : ''}</button>
      ${IS_APP && window.PodGBAndroid.btDevices ? `<button data-action="remote-sheet">${icon('headphones')}Telecomando del passeggero${S.settings.remoteHost ? ' · attivo' : remoteOn() ? ' · collegato' : ''}</button>` : ''}
      ${IS_APP && window.PodGBAndroid.pickNewPipeBackup ? `<button data-action="np-backup" data-close="1">${icon('upload')}Importa da NewPipe: playlist e canali (backup .zip)</button>` : ''}
      <label for="npFile">${icon('upload')}Importa canali da NewPipe (file .json)</label><input type="file" id="npFile" accept=".json,application/json" hidden>
      <label for="opmlFile">${icon('upload')}Importa da file OPML</label><input type="file" id="opmlFile" accept=".opml,.xml,text/xml,text/x-opml" hidden>
      <button data-action="export-opml" data-close="1" ${S.subs.length ? '' : 'disabled'}>${icon('file')}Esporta in OPML</button>
      <button data-action="refresh" data-close="1">${icon('refresh')}Aggiorna tutti i feed</button>
      ${deferredInstall ? `<button data-action="install" data-close="1">${icon('install')}Installa l'app</button>` : ''}
    </div><p class="hint">PodGB ${IS_APP ? esc(window.PodGBAndroid.version ? window.PodGBAndroid.version() : '') : 'web'}${IS_APP && window.PodGBAndroid.ytEngine ? ' · NewPipe Extractor ' + esc(window.PodGBAndroid.ytEngine()) : ''}</p>`;
    return;
  }
  if (sheet.type === 'remote') {
    let devs = [];
    try { devs = JSON.parse(window.PodGBAndroid.btDevices() || '[]'); } catch (e) { devs = []; }
    devs.sort((a, b) => (b.phone ? 1 : 0) - (a.phone ? 1 : 0));
    const host = !!S.settings.remoteHost;
    el.innerHTML = `<div class="grabber"></div><h3>Telecomando del passeggero</h3>
      <div class="sub">Il passeggero sceglie dal suo telefono e PodGB suona sul telefono collegato all'auto. I due telefoni devono essere associati via Bluetooth una volta, dalle impostazioni di Android.</div>
      <div class="section-label">Questo telefono è collegato all'auto</div>
      <div class="menu"><button data-action="remote-host">${icon(host ? 'check' : 'headphones')}${host ? 'Ricevo comandi dal passeggero (tocca per spegnere)' : 'Ricevi comandi dal passeggero'}</button></div>
      ${host && !remoteHostLive ? '<p class="hint">In attesa del Bluetooth: accendilo e PodGB riceverà i comandi.</p>' : ''}
      ${host && remotePeers.size ? `<p class="hint">Collegato: ${esc([...remotePeers].join(', '))}</p>` : ''}
      <div class="section-label">Sono il passeggero</div>
      ${remote.state === 'on' ? `<p class="hint">Collegato a <b>${esc(remote.name)}</b>. Ascolta, In coda e le playlist ora partono sul suo telefono.</p><div class="menu"><button data-action="remote-close" class="danger">${icon('close')}Scollega</button></div>`
        : remote.state === 'connecting' ? `<p class="hint">Mi collego a ${esc(remote.name)}…</p>`
        : !btHasPerm() ? `<p class="hint">Per vedere i telefoni associati PodGB ha bisogno del permesso "Dispositivi nelle vicinanze".</p><div class="menu"><button data-action="remote-perm">${icon('check')}Consenti</button></div>`
        : !window.PodGBAndroid.btOn() ? '<p class="hint">Accendi il Bluetooth per vedere i telefoni associati.</p>'
        : devs.length ? `<div class="menu">${devs.map((d) => `<button data-action="remote-connect" data-addr="${esc(d.address)}" data-name="${esc(d.name)}">${icon(d.phone ? 'headphones' : 'external')}${esc(d.name)}</button>`).join('')}</div><p class="hint">Scegli il telefono collegato all'auto.</p>`
        : '<p class="hint">Nessun dispositivo associato. Associa i due telefoni dalle impostazioni Bluetooth di Android, poi torna qui.</p>'}`;
    return;
  }
  if (sheet.type === 'pl-pick') {
    const ep = sheet.ep;
    el.innerHTML = `<div class="grabber"></div><h3>Aggiungi a playlist</h3><div class="sub">${esc(ep.title)}</div>
      <div class="menu">${S.playlists.map((pl) => { const has = pl.items.some((e) => e.id === ep.id); return `<button data-action="pl-addto" data-pl="${esc(pl.id)}" data-close="1" ${has ? 'disabled' : ''}>${icon(has ? 'check' : 'list')}${esc(pl.name)} · ${pl.items.length}${has ? ' · già presente' : ''}</button>`; }).join('')}</div>
      <form class="searchbox" id="plNewForm"><input id="plName" type="text" placeholder="Nuova playlist" autocomplete="off" enterkeyhint="done" aria-label="Nome della nuova playlist"><button class="btn" type="submit">${icon('plus')}Crea</button></form>`;
    return;
  }
  if (sheet.type === 'update') {
    const u = updInfo;
    el.innerHTML = `<div class="grabber"></div><h3>Nuova versione di PodGB</h3><div class="sub">Hai la ${esc(window.PodGBAndroid.version())}, è disponibile la ${esc(u.versionName)}.</div>
      ${u.notes ? `<div class="notes">${esc(u.notes).replace(/\n/g, '<br>')}</div>` : ''}
      <div class="row-actions"><button class="btn" data-action="upd-go">${icon('download')}Aggiorna ora</button><button class="btn ghost" data-action="upd-later">Più tardi</button></div>
      <p class="hint">Si installa sopra la versione attuale: iscrizioni, coda e playlist restano. La prima volta Android chiede di consentire a PodGB l'installazione di app.</p>`;
    return;
  }
  if (sheet.type === 'pl-move') {
    const src = plOf(sheet.pl), ep = src?.items.find((e) => e.id === sheet.id);
    if (!ep) { closeSheet(); return; }
    const others = S.playlists.filter((pl) => pl.id !== src.id);
    el.innerHTML = `<div class="grabber"></div><h3>Sposta in un'altra playlist</h3><div class="sub">${esc(ep.title)} · da "${esc(src.name)}"</div>
      <div class="menu">${others.length ? others.map((pl) => { const has = pl.items.some((e) => e.id === ep.id); return `<button data-action="pl-moveto" data-to="${esc(pl.id)}">${icon(has ? 'check' : 'moveTo')}${esc(pl.name)} · ${pl.items.length}${has ? ' (c\'è già: lo tolgo solo da qui)' : ''}</button>`; }).join('') : '<p class="hint">Non hai altre playlist: creane una qui sotto.</p>'}</div>
      <form class="searchbox" id="plMoveForm"><input id="plName" type="text" placeholder="Nuova playlist" autocomplete="off" enterkeyhint="done" aria-label="Nome della nuova playlist"><button class="btn" type="submit">${icon('plus')}Crea e sposta</button></form>`;
    return;
  }
  if (sheet.type === 'eq') { el.innerHTML = eqHtml(); return; }
  if (sheet.type === 'backup') { el.innerHTML = backupHtml(); return; }
  if (sheet.type === 'restore') { el.innerHTML = restoreHtml(); return; }
  if (sheet.type === 'pod-opts') {
    const feed = sheet.feed, o = S.settings.podOpts?.[feed] || {}, sub = subOf(feed);
    const secs = (n) => (n >= 60 ? (n % 60 ? `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}` : `${n / 60} min`) : `${n} s`);
    const row = (k, label, vals, hint) => `<div class="opt-row"><span class="lbl">${label}</span><div class="chips">${vals.map((n) => `<button class="chip ${(o[k] || 0) === n ? 'on' : ''}" data-action="pod-opt" data-k="${k}" data-v="${n}">${n ? secs(n) : 'No'}</button>`).join('')}</div>${hint ? `<p class="hint">${hint}</p>` : ''}</div>`;
    el.innerHTML = `<div class="grabber"></div>${S.cur?.feed === feed ? `<button class="link-btn" data-action="open-player">${icon('back')}Torna al player</button>` : ''}<h3>${esc(sub?.title || S.cur?.podTitle || 'Podcast')}</h3><div class="sub">Valgono solo per questo podcast, anche in Android Auto.</div>
      <div class="opt-row" style="margin-top:12px"><span class="lbl">Velocità</span><div class="chips"><button class="chip ${o.speed ? '' : 'on'}" data-action="pod-opt" data-k="speed" data-v="0">Come gli altri (${fmtSpeed(S.settings.speed)})</button>${SPEEDS.map((v) => `<button class="chip ${o.speed === v ? 'on' : ''}" data-action="pod-opt" data-k="speed" data-v="${v}">${fmtSpeed(v)}</button>`).join('')}</div></div>
      ${row('intro', 'Salta all\'inizio (sigla, pubblicità)', [0, 10, 15, 20, 30, 45, 60, 90, 120], 'Gli episodi partono da qui. Se riprendi un episodio già iniziato riparte dal punto in cui eri.')}
      ${row('outro', 'Salta la fine (saluti, anteprime)', [0, 10, 15, 20, 30, 45, 60, 90, 120, 180], 'Quando mancano questi secondi l\'episodio è finito e parte il prossimo in coda.')}`;
    return;
  }
  if (sheet.type === 'chapters') { el.innerHTML = chaptersHtml(sheet.ep); return; }
  if (sheet.type === 'transcript') {
    const st = el.querySelector('.tr-box')?.scrollTop, focus = document.activeElement?.id === 'trQ', caret = focus ? document.activeElement.selectionStart : 0;
    el.innerHTML = transcriptHtml();
    if (st) { const b = el.querySelector('.tr-box'); if (b) b.scrollTop = st; }
    if (focus) { const i = $('#trQ'); if (i) { i.focus(); try { i.setSelectionRange(caret, caret); } catch (e) { /* ignora */ } } }
    return;
  }
  if (sheet.type === 'pl-split') { const pl = plOf(sheet.pl); if (!pl) { closeSheet(); return; } el.innerHTML = plSplitHtml(pl); return; }
  if (sheet.type === 'pl-merge') { el.innerHTML = plMergeHtml(); return; }
  if (sheet.type === 'pl-new') {
    el.innerHTML = `<div class="grabber"></div><h3>Nuova playlist</h3><form class="searchbox" id="plNewForm"><input id="plName" type="text" placeholder="Nome della playlist" autocomplete="off" enterkeyhint="done" aria-label="Nome della playlist"><button class="btn" type="submit">${icon('plus')}Crea</button></form>`;
    setTimeout(() => $('#plName')?.focus(), 50);
    return;
  }
  if (sheet.type === 'pl-menu') {
    const pl = plOf(sheet.pl);
    if (!pl) return;
    el.innerHTML = `<div class="grabber"></div><h3>${esc(pl.name)}</h3>
      <form class="searchbox" id="plRenameForm"><input id="plRename" type="text" value="${esc(pl.name)}" autocomplete="off" enterkeyhint="done" aria-label="Nuovo nome"><button class="btn" type="submit">Rinomina</button></form>
      <div class="menu"><button data-action="pl-play" data-pl="${esc(pl.id)}" data-i="0" data-close="1" ${pl.items.length ? '' : 'disabled'}>${icon('play')}Riproduci tutto</button>
      <button data-action="pl-shuffle" data-pl="${esc(pl.id)}" data-close="1" ${pl.items.length > 1 ? '' : 'disabled'}>${icon('shuffle')}Riproduci in ordine casuale</button>
      <button data-action="pl-queue" data-pl="${esc(pl.id)}" data-close="1" ${pl.items.length ? '' : 'disabled'}>${icon('queueAdd')}Aggiungi tutto in coda</button>
      <button data-action="pl-split" data-pl="${esc(pl.id)}" ${pl.items.length > 1 ? '' : 'disabled'}>${icon('split')}Dividi in più playlist</button>
      <button data-action="pl-merge" data-pl="${esc(pl.id)}" ${S.playlists.length > 1 ? '' : 'disabled'}>${icon('merge')}Unisci con altre playlist</button>
      <button data-action="pl-share" data-pl="${esc(pl.id)}" data-close="1" ${pl.items.length ? '' : 'disabled'}>${icon('share')}Condividi playlist (Bluetooth, WhatsApp, email…)</button>
      <button data-action="pl-clean" data-pl="${esc(pl.id)}" data-close="1">${icon('check')}Togli quelli già ascoltati</button>
      <button data-action="pl-remove" data-pl="${esc(pl.id)}" class="danger">${icon('trash')}Elimina playlist</button></div>`;
    return;
  }
  if (sheet.type === 'pod-menu') {
    el.innerHTML = `<div class="grabber"></div><h3>${esc(subOf(sheet.feed)?.title || '')}</h3><div class="menu">
      <button data-action="refresh-one" data-feed="${esc(sheet.feed)}" data-close="1">${icon('refresh')}Aggiorna episodi</button>
      <button data-action="pod-opts" data-feed="${esc(sheet.feed)}">${icon('speed')}Velocità e salta sigla/finale${Object.keys(S.settings.podOpts?.[sheet.feed] || {}).length ? ' · personalizzati' : ''}</button>
      ${HAS_NOTIF ? `<button data-action="pod-notif" data-feed="${esc(sheet.feed)}">${icon(notifOn(sheet.feed) ? 'bell' : 'bellOff')}${notifOn(sheet.feed) ? 'Notifiche nuovi episodi: attive · tocca per spegnere' : 'Notifiche nuovi episodi: spente · tocca per attivare'}</button>` : ''}
      ${(S.eps[sheet.feed] || []).some(isYt) ? '' : `<button data-action="auto-dl" data-feed="${esc(sheet.feed)}" data-close="1">${icon(autoOn(sheet.feed) ? 'check' : 'download')}${autoOn(sheet.feed) ? 'Scarico da solo i nuovi episodi (Wi-Fi) · tocca per spegnere' : 'Scarica da solo i nuovi episodi (solo Wi-Fi)'}</button>`}
      <button data-action="all-done" data-feed="${esc(sheet.feed)}" data-close="1">${icon('check')}Segna tutti come ascoltati</button>
      <button data-action="none-done" data-feed="${esc(sheet.feed)}" data-close="1">${icon('refresh')}Segna tutti come da ascoltare</button>
      <button data-action="copy-feed" data-feed="${esc(sheet.feed)}" data-close="1">${icon('rss')}Copia indirizzo del feed</button>
      <button data-action="unsub" data-feed="${esc(sheet.feed)}" data-close="1" class="danger">${icon('trash')}Annulla iscrizione</button>
    </div>`;
  }
}
/* Statistiche: somma di tutti i dispositivi sincronizzati */
function allStats() {
  const devs = { ...S.statsAll, [S.settings.devId]: myStats() };
  const days = {}, pods = {};
  let saved = 0;
  for (const st of Object.values(devs)) {
    for (const [d, v] of Object.entries(st.days || {})) days[d] = (days[d] || 0) + v;
    for (const [k, p] of Object.entries(st.pods || {})) { const x = pods[k] || (pods[k] = { n: p.n, s: 0 }); x.s += p.s || 0; x.n = x.n || p.n; }
    saved += st.saved || 0;
  }
  return { days, pods, saved, devs: Object.values(devs).filter((d) => Object.keys(d.days || {}).length).length };
}
const fmtHours = (sec) => { sec = Math.round(sec || 0); if (sec < 60) return sec ? `${sec} s` : '0 min'; const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60); return h ? `${h} h ${m} min` : `${m} min`; };
function statsHtml(range) {
  const st = allStats();
  const now = new Date();
  const sumDays = (n) => { let t = 0; for (let i = 0; i < n; i++) { const d = new Date(now); d.setDate(d.getDate() - i); t += st.days[dayKey(d)] || 0; } return t; };
  const total = Object.values(st.days).reduce((a, b) => a + b, 0);
  const first = Object.keys(st.days).sort()[0];
  if (!total) return '<div class="empty">' + icon('chart') + '<h2>Ancora niente</h2><p>Ascolta qualcosa: qui vedrai quante ore ascolti ogni giorno e i podcast che segui di più.</p></div>';
  // barre: 7 o 30 giorni, oppure 12 mesi
  let bars = [];
  if (range === 365) {
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const pre = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const v = Object.entries(st.days).filter(([k]) => k.startsWith(pre)).reduce((a, [, x]) => a + x, 0);
      bars.push({ l: d.toLocaleDateString('it-IT', { month: 'narrow' }), t: d.toLocaleDateString('it-IT', { month: 'long', year: 'numeric' }), v });
    }
  } else {
    for (let i = range - 1; i >= 0; i--) {
      const d = new Date(now); d.setDate(d.getDate() - i);
      bars.push({ l: range === 7 ? d.toLocaleDateString('it-IT', { weekday: 'narrow' }) : (i % 5 === 0 ? String(d.getDate()) : ''), t: d.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' }), v: st.days[dayKey(d)] || 0 });
    }
  }
  const max = Math.max(...bars.map((b) => b.v), 60);
  const top = Object.values(st.pods).filter((p) => p.s >= 60).sort((a, b) => b.s - a.s).slice(0, 6);
  const topMax = top[0]?.s || 1;
  const inRange = range === 365 ? bars.reduce((a, b) => a + b.v, 0) : sumDays(range);
  return `<div class="stat-tiles">
      <div class="tile"><span class="tv">${fmtHours(sumDays(1))}</span><span class="tl">Oggi</span></div>
      <div class="tile"><span class="tv">${fmtHours(sumDays(7))}</span><span class="tl">Ultimi 7 giorni</span></div>
      <div class="tile"><span class="tv">${fmtHours(sumDays(30))}</span><span class="tl">Ultimi 30 giorni</span></div>
      <div class="tile"><span class="tv">${fmtHours(total)}</span><span class="tl">In tutto${first ? ' dal ' + dateFmtY.format(new Date(first + 'T12:00')) : ''}</span></div>
    </div>
    <div class="chips stat-range">${[[7, '7 giorni'], [30, '30 giorni'], [365, '12 mesi']].map(([r, l]) => `<button class="chip ${r === range ? 'on' : ''}" data-action="stats-range" data-r="${r}">${l}</button>`).join('')}</div>
    <div class="bars" role="img" aria-label="Ascolto: ${fmtHours(inRange)} in totale">${bars.map((b) => `<div class="bar" title="${esc(b.t)}: ${fmtHours(b.v)}"><span class="bf" style="height:${Math.round((b.v / max) * 100)}%"></span><span class="bl">${b.l}</span></div>`).join('')}</div>
    <p class="hint">${range === 365 ? 'Ultimi 12 mesi' : `Ultimi ${range} giorni`}: ${fmtHours(inRange)}, in media ${fmtHours(inRange / (range === 365 ? 365 : range))} al giorno.</p>
    ${top.length ? `<div class="section-label">I più ascoltati</div><ul class="top-pods">${top.map((p) => `<li><span class="tp-n">${esc(p.n || 'Senza nome')}</span><span class="tp-v">${fmtHours(p.s)}</span><span class="tp-b"><span style="width:${Math.round((p.s / topMax) * 100)}%"></span></span></li>`).join('')}</ul>` : ''}
    ${st.saved >= 1 ? `<p class="hint">${icon('fwd')} Tempo risparmiato saltando i silenzi: <b>${fmtHours(st.saved)}</b></p>` : ''}
    ${st.devs > 1 ? `<p class="hint">Somma di ${st.devs} dispositivi sincronizzati.</p>` : ''}`;
}
const SPEEDS = [0.8, 1, 1.2, 1.5, 1.75, 2];
function playerHtml() {
  const ep = S.cur;
  if (!ep) return '';
  const playing = !audio.paused && loadedId === ep.id;
  if (IS_APP) readNativeSleep();
  const sleepLabel = sleepAt === -1 ? 'Fine episodio' : sleepAt > 0 ? `${Math.ceil((sleepAt - Date.now()) / 60000)} min` : 'Spento';
  return `<div class="grabber"></div><div class="player">
    ${artFor(ep) ? `<img class="big-art art" src="${esc(artFor(ep))}" alt="" data-title="${esc(ep.podTitle)}">` : phArt(ep.podTitle, 'big-art')}
    <h3 class="pt">${esc(ep.title)}</h3><div class="pp">${esc(ep.podTitle)}</div>
    <div class="seek"><input type="range" id="seek" min="0" max="1000" value="0" aria-label="Posizione"><div class="times"><span id="tCur">0:00</span><span id="tLeft">-0:00</span></div></div>
    <div class="controls">
      <button class="icon-btn" data-action="prev-track" ${S.hist.length ? '' : 'disabled'} aria-label="Brano precedente">${icon('prevT')}</button>
      <button class="icon-btn skip-hold" data-action="skiph" data-dir="-1" aria-label="Indietro di 10 secondi (tieni premuto per 15 o 30)">${icon('rew')}<span class="skip-n">10</span></button>
      <button class="icon-btn play-btn big" data-action="toggle" aria-label="${playing ? 'Pausa' : 'Riproduci'}" id="bigPlay">${icon(playing ? 'pause' : 'play')}</button>
      <button class="icon-btn skip-hold" data-action="skiph" data-dir="1" aria-label="Avanti di 10 secondi (tieni premuto per 15 o 30)">${icon('fwd')}<span class="skip-n">10</span></button>
      <button class="icon-btn" data-action="next-track" ${nextInQueue() ? '' : 'disabled'} aria-label="Brano successivo">${icon('nextT')}</button>
    </div>
    <div class="chap-box" id="chapBox" hidden></div>
    ${pv.sec ? `<div class="prev-box"><span>${previewing() ? `Anteprima: ${pv.sec} secondi per brano` : 'Ascolti tutto questo brano, poi riparte l\'anteprima'}</span><div class="row-actions">${previewing() ? `<button class="btn" data-action="prev-full">${icon('play')}Ascolta tutto</button>` : ''}<button class="btn ghost" data-action="prev-stop">${icon('close')}Stop anteprima</button></div></div>` : ''}
    <p class="hint skip-hint">Tieni premuto ⟲ o ⟳ per saltare 15 e poi 30 secondi.</p>
    <div class="row-actions del-row"><button class="btn ghost danger" data-action="del-cur">${icon('trash')}Elimina questo brano</button></div>
    <div class="opt-row"><span class="lbl">Ripeti questo brano · ${qRep(ep.id) === 1 ? 'no' : repLabel(qRep(ep.id))}</span>${repChips(ep.id)}</div>
    <div class="opt-row"><span class="lbl">Velocità · ${fmtSpeed(curSpeed())}${podOpt(ep).speed ? ' · solo per questo podcast' : ''}</span><div class="chips">${SPEEDS.map((s) => `<button class="chip ${s === curSpeed() ? 'on' : ''}" data-action="speed" data-v="${s}">${fmtSpeed(s)}</button>`).join('')}</div>
      ${ep.feed ? `<div class="chips"><button class="chip ${podOpt(ep).speed ? 'on' : ''}" data-action="pod-speed">${icon(podOpt(ep).speed ? 'check' : 'speed')}Ricorda per questo podcast</button><button class="chip" data-action="pod-opts" data-feed="${esc(ep.feed)}">${icon('fwd')}Salta sigla e finale${podOpt(ep).intro || podOpt(ep).outro ? ' · attivo' : ''}</button></div>` : ''}</div>
    ${HAS_FX ? `<div class="opt-row"><span class="lbl">Voce</span><div class="chips"><button class="chip ${S.settings.skipSil ? 'on' : ''}" data-action="fx" data-k="skipSil">${icon(S.settings.skipSil ? 'check' : 'fwd')}Salta i silenzi</button><button class="chip ${S.settings.boost ? 'on' : ''}" data-action="fx" data-k="boost">${icon(S.settings.boost ? 'check' : 'volume')}Voci più forti</button></div></div>` : ''}
    ${HAS_EQ ? `<div class="opt-row"><span class="lbl">Suono</span>${soundChips()}</div>` : ''}
    <div class="opt-row"><span class="lbl" id="sleepLbl">Timer di spegnimento · ${sleepLabel}</span><div class="chips">${[[0, 'Spento'], [5, '5 min'], [15, '15 min'], [30, '30 min'], [45, '45 min'], [60, '1 ora'], [90, '1 ora e mezza'], [-1, 'Fine episodio']].map(([m, l]) => `<button class="chip ${(m === 0 && !sleepAt) || (m === -1 && sleepAt === -1) ? 'on' : ''}" data-action="sleep" data-m="${m}">${l}</button>`).join('')}</div></div>
    ${S.queue.length ? `<div class="opt-row"><span class="lbl">A seguire</span><button class="pod-row" data-action="q-skip">${artImg(artFor(S.queue[0]), S.queue[0].podTitle, 's48')}<span class="meta"><span class="t">${esc(S.queue[0].title)}</span><span class="s">${esc(S.queue[0].podTitle)}${S.queue.length > 1 ? ` · e altri ${S.queue.length - 1}` : ''}</span></span>${icon('next')}</button></div>` : ''}
  </div>`;
}

/* Salti: un tocco = 10 s; tenendo premuto diventa 15 e poi 30 s (si applica quando alzi il dito) */
document.addEventListener('pointerdown', (ev) => {
  const b = ev.target.closest('.skip-hold');
  if (!b || ev.button > 0) return;
  const dir = +b.dataset.dir, n = b.querySelector('.skip-n');
  let sec = 10;
  const set = (v) => { sec = v; n.textContent = v; b.classList.toggle('held', v > 10); if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) { /* ignora */ } };
  const t1 = setTimeout(() => set(15), 600), t2 = setTimeout(() => set(30), 1400);
  const end = (apply) => {
    clearTimeout(t1); clearTimeout(t2);
    document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', cancel);
    if (apply) { skip(dir * sec); updateProgressUi(); }
    n.textContent = 10; b.classList.remove('held');
  };
  const up = () => end(true), cancel = () => end(false);
  document.addEventListener('pointerup', up); document.addEventListener('pointercancel', cancel);
});
document.addEventListener('contextmenu', (ev) => { if (ev.target.closest('.skip-hold')) ev.preventDefault(); });

/* ---------- Mini player ---------- */
function updateMini() {
  const m = $('#mini');
  if (!S.cur) { m.hidden = true; return; }
  m.hidden = false;
  const art = artFor(S.cur);
  const img = $('#miniArt');
  if (art) { if (img.getAttribute('src') !== art) { img.dataset.failed = ''; img.style.visibility = ''; img.src = art; } } else img.style.visibility = 'hidden';
  $('#miniTitle').textContent = (previewing() ? '◔ Anteprima · ' : '') + S.cur.title;
  updatePlayIcons();
  updateProgressUi();
}
function updatePlayIcons() {
  const playing = S.cur && loadedId === S.cur.id && !audio.paused;
  $('#miniPlay').innerHTML = icon(playing ? 'pause' : 'play');
  $('#miniPlay').setAttribute('aria-label', playing ? 'Pausa' : 'Riproduci');
  const bp = $('#bigPlay'); if (bp) { bp.innerHTML = icon(playing ? 'pause' : 'play'); bp.setAttribute('aria-label', playing ? 'Pausa' : 'Riproduci'); }
  document.querySelectorAll('.ep-play').forEach((b) => {
    const on = playing && b.dataset.id === S.cur.id;
    b.classList.toggle('playing', on); b.innerHTML = icon(on ? 'pause' : 'play');
  });
}
let seeking = false;
function updateProgressUi() {
  if (!S.cur) return;
  const live = loadedId === S.cur.id;
  const p = progOf(S.cur);
  const pos = live ? audio.currentTime : p.pos || 0;
  const dur = (live && audio.duration && isFinite(audio.duration)) ? audio.duration : p.dur || S.cur.dur || 0;
  $('#miniBar').style.width = dur ? (pos / dur) * 100 + '%' : '0';
  $('#miniSub').textContent = `${S.cur.podTitle}${dur ? ' · ' + fmtTime(pos) + ' / ' + fmtTime(dur) : ''}${curSpeed() !== 1 ? ' · ' + fmtSpeed(curSpeed()) : ''}`;
  const sk = $('#seek');
  if (sk && !seeking) {
    sk.value = dur ? Math.round((pos / dur) * 1000) : 0;
    $('#tCur').textContent = fmtTime(pos);
    $('#tLeft').textContent = '-' + fmtTime(Math.max(0, dur - pos) / (curSpeed() || 1));
  }
  tickChapters();
  if ('mediaSession' in navigator && live && dur && navigator.mediaSession.setPositionState) {
    try { navigator.mediaSession.setPositionState({ duration: dur, position: Math.min(pos, dur), playbackRate: curSpeed() }); } catch (e) { /* ignora */ }
  }
}

/* ---------- Import da NewPipe (file JSON "Esporta su file") ---------- */
async function importNewPipe(file) {
  let d;
  try { d = JSON.parse(await file.text()); } catch (e) { toast('Il file non è un export di NewPipe (serve il file .json)', 4500); return; }
  const list = Array.isArray(d) ? d : (d.subscriptions || []);
  let added = 0, skipped = 0;
  for (const it of list) {
    const m = String(it.url || '').match(/(UC[\w-]{22})/);
    if ((it.service_id ?? 0) !== 0 || !m) { skipped++; continue; }
    const feedUrl = YT_FEED(m[1]);
    if (subOf(feedUrl)) continue;
    S.subs.push({ feedUrl, title: it.name || 'Canale YouTube', author: 'YouTube', artwork: '', lastFetched: 0, added: Date.now() });
    added++;
  }
  if (!added && !skipped) { toast(list.length ? 'Questi canali ci sono già' : 'Nessun canale trovato nel file', 4000); return; }
  S.subs.sort((a, b) => a.title.localeCompare(b.title, 'it'));
  persist('subs');
  toast(`Importati ${added} canali YouTube${skipped ? ` (${skipped} saltati: non YouTube)` : ''}, scarico i video…`, 4500);
  go('subs');
  refreshAll(true);
}

function importNewPipeBackup(d) {
  if (d.state === 'reading') { toast('Leggo il backup di NewPipe… le playlist YouTube salvate richiedono qualche secondo', 6000); return; }
  if (d.state === 'error') { toast('Backup non letto: ' + (d.error || 'file non valido'), 6000); return; }
  if (d.state !== 'done') return;
  let subsAdded = 0, plNew = 0, plUpd = 0, items = 0;
  for (const c of d.subs || []) {
    const feedUrl = YT_FEED(c.channelId);
    if (subOf(feedUrl)) continue;
    S.subs.push({ feedUrl, title: c.name || 'Canale YouTube', author: 'YouTube', artwork: c.avatar || '', lastFetched: 0, added: Date.now() });
    subsAdded++;
  }
  for (const p of d.playlists || []) {
    if (!p.items || !p.items.length) continue;
    let pl = S.playlists.find((x) => x.name === p.name);
    if (!pl) { pl = { id: 'pl' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name: p.name, items: [], t: Date.now() }; S.playlists.push(pl); plNew++; } else plUpd++;
    const have = new Set(pl.items.map((e) => e.yt || e.id));
    for (const e of p.items) if (!have.has(e.yt)) { pl.items.push({ ...e, date: 0, desc: '', podArt: e.image }); have.add(e.yt); items++; }
    pl.t = Date.now();
  }
  const failed = (d.remote || []).filter((r) => r.error).map((r) => r.name);
  if (subsAdded) { S.subs.sort((a, b) => a.title.localeCompare(b.title, 'it')); persist('subs'); refreshAll(true); }
  persist('playlists');
  qView = 'pl'; go('queue');
  toast(`Da NewPipe: ${plNew} playlist nuove${plUpd ? `, ${plUpd} aggiornate` : ''} (${items} video), ${subsAdded} canali${failed.length ? `. Non scaricate: ${failed.join(', ')}` : ''}`, 7000);
}

/* ---------- OPML ---------- */
async function importOpml(file) {
  const xml = await file.text();
  const doc = new DOMParser().parseFromString(xml, 'text/xml');
  const outs = [...doc.getElementsByTagName('outline')].filter((o) => o.getAttribute('xmlUrl'));
  if (!outs.length) { toast('Nessun podcast trovato nel file'); return; }
  let added = 0;
  for (const o of outs) {
    const url = o.getAttribute('xmlUrl');
    if (subOf(url)) continue;
    S.subs.push({ feedUrl: url, title: o.getAttribute('title') || o.getAttribute('text') || url, author: '', artwork: '', lastFetched: 0, added: Date.now() });
    added++;
  }
  S.subs.sort((a, b) => a.title.localeCompare(b.title, 'it'));
  persist('subs');
  toast(`Importati ${added} podcast, scarico gli episodi…`);
  go('subs');
  refreshAll(true);
}
/* ---------- Dividere e unire playlist ---------- */
const newPlId = () => 'pl' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const SPLIT_PARTS = [2, 3, 4, 5, 6];
const SPLIT_SIZES = [5, 10, 15, 20, 25, 30, 50];
function plChunks(items, sp) {
  const n = items.length;
  if (sp.mode === 'parts') { const k = Math.min(sp.n, n), out = []; let i = 0; for (let j = 0; j < k; j++) { const size = Math.floor(n / k) + (j < n % k ? 1 : 0); out.push(items.slice(i, i + size)); i += size; } return out; }
  if (sp.mode === 'at') return [items.slice(0, sp.n), items.slice(sp.n)].filter((c) => c.length);
  const out = []; for (let i = 0; i < n; i += sp.n) out.push(items.slice(i, i + sp.n)); return out;
}
function plSplitHtml(pl) {
  const sp = sheet.sp || (sheet.sp = { mode: 'parts', n: 2, keep: false });
  const n = pl.items.length;
  const chunks = plChunks(pl.items, sp);
  const ok = chunks.length > 1;
  return `<div class="grabber"></div><h3>Dividi "${esc(pl.name)}"</h3><div class="sub">${n} elementi</div>
    <div class="opt-row" style="margin-top:12px"><span class="lbl">In parti uguali</span><div class="chips">${SPLIT_PARTS.filter((k) => k <= n).map((k) => `<button class="chip ${sp.mode === 'parts' && sp.n === k ? 'on' : ''}" data-action="split-opt" data-mode="parts" data-n="${k}">${k} parti</button>`).join('')}</div></div>
    <div class="opt-row"><span class="lbl">Brani per playlist</span><div class="chips">${SPLIT_SIZES.filter((k) => k < n).map((k) => `<button class="chip ${sp.mode === 'size' && sp.n === k ? 'on' : ''}" data-action="split-opt" data-mode="size" data-n="${k}">${k} brani</button>`).join('') || '<span class="hint">Playlist troppo corta</span>'}</div></div>
    <div class="opt-row"><span class="lbl">Oppure taglia dopo il brano</span><select id="splitAt" class="split-at" aria-label="Taglia dopo il brano"><option value="">Scegli un brano…</option>${pl.items.slice(0, -1).map((e, i) => `<option value="${i + 1}" ${sp.mode === 'at' && sp.n === i + 1 ? 'selected' : ''}>${i + 1}. ${esc(e.title)}</option>`).join('')}</select></div>
    <div class="opt-row"><span class="lbl">Risultato</span><div class="split-prev">${chunks.map((c, i) => `<div><b>${esc(pl.name)} ${i + 1}</b> · ${c.length} elementi <span class="s">da "${esc(c[0].title)}"</span></div>`).join('')}</div></div>
    <div class="chips" style="margin:10px 0"><button class="chip ${sp.keep ? 'on' : ''}" data-action="split-keep">${icon(sp.keep ? 'check' : 'list')}Tieni anche la playlist originale</button></div>
    <div class="row-actions"><button class="btn" data-action="split-go" ${ok ? '' : 'disabled'}>${icon('split')}Dividi in ${chunks.length} playlist</button></div>`;
}
function plSplitDo() {
  const pl = plOf(sheet?.pl); const sp = sheet?.sp;
  if (!pl || !sp) return;
  const chunks = plChunks(pl.items, sp);
  if (chunks.length < 2) return;
  const at = S.playlists.indexOf(pl), now = Date.now();
  const made = chunks.map((c, i) => ({ id: newPlId(), name: `${pl.name} ${i + 1}`, items: c.map((e) => ({ ...e })), t: now }));
  S.playlists.splice(sp.keep ? at + 1 : at, sp.keep ? 0 : 1, ...made);
  persist('playlists'); closeSheet();
  qView = 'pl'; go('queue');
  toast(`"${pl.name}" divisa in ${made.length} playlist${sp.keep ? ' (l\'originale resta)' : ''}`, 4000);
}
function plMergeHtml() {
  const m = sheet;
  const sel = m.sel || (m.sel = m.pl ? [m.pl] : []);
  const chosen = sel.map(plOf).filter(Boolean);
  const tot = new Set(chosen.flatMap((p) => p.items.map((e) => e.id))).size;
  const def = chosen[0] ? chosen[0].name : '';
  return `<div class="grabber"></div><h3>Unisci playlist</h3><div class="sub">Tocca le playlist da unire, nell'ordine in cui le vuoi</div>
    <div class="menu merge-list">${S.playlists.map((p) => { const k = sel.indexOf(p.id); return `<button data-action="merge-pick" data-pl="${esc(p.id)}" class="${k >= 0 ? 'on' : ''}"><span class="merge-n">${k >= 0 ? k + 1 : ''}</span>${esc(p.name)} · ${p.items.length}</button>`; }).join('')}</div>
    <form class="searchbox" id="plMergeForm" style="margin-top:10px"><input id="mergeName" type="text" value="${esc(m.name ?? def)}" placeholder="Nome della nuova playlist" autocomplete="off" aria-label="Nome della playlist unita"><button class="btn" type="submit" ${chosen.length > 1 ? '' : 'disabled'}>${icon('merge')}Unisci</button></form>
    <div class="hint">${chosen.length > 1 ? `${chosen.length} playlist → ${tot} elementi (i doppioni compaiono una volta sola)` : 'Scegli almeno due playlist'}</div>
    <div class="chips" style="margin:10px 0"><button class="chip ${m.keep ? 'on' : ''}" data-action="merge-keep">${icon(m.keep ? 'check' : 'list')}Tieni anche le playlist di partenza</button></div>`;
}
function plMergeDo(name) {
  const m = sheet;
  const chosen = (m?.sel || []).map(plOf).filter(Boolean);
  if (chosen.length < 2) return;
  name = (name || '').trim() || chosen[0].name;
  const seen = new Set(), items = [];
  for (const p of chosen) for (const e of p.items) if (!seen.has(e.id)) { seen.add(e.id); items.push({ ...e }); }
  const at = Math.min(...chosen.map((p) => S.playlists.indexOf(p)));
  const merged = { id: newPlId(), name, items, t: Date.now() };
  if (!m.keep) { const ids = new Set(chosen.map((p) => p.id)); S.playlists = S.playlists.filter((p) => !ids.has(p.id)); }
  S.playlists.splice(Math.min(at, S.playlists.length), 0, merged);
  persist('playlists'); closeSheet();
  qView = 'pl'; go('queue'); push({ view: 'pl', id: merged.id });
  toast(`Unite ${chosen.length} playlist in "${name}": ${items.length} elementi`, 4000);
}

/* ---------- Condivisione playlist tra utenti PodGB (file .podgb.txt: il Bluetooth di Android accetta solo alcuni tipi, il testo sì) ---------- */
function plFileData(pl) {
  return { podgb: 'playlist', v: 1, name: pl.name, at: new Date().toISOString(),
    items: pl.items.map((e) => { const o = { ...slimEp(e), image: e.image || '' }; delete o.qAt; delete o.qmode; delete o.when; return o; }) };
}
function plShare(pl) {
  const json = JSON.stringify(plFileData(pl));
  const fname = (pl.name.replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60) || 'playlist') + '.podgb.txt';
  const text = `Playlist PodGB "${pl.name}" (${pl.items.length} elementi). Apri il file con PodGB per importarla.`;
  if (IS_APP && window.PodGBAndroid.shareFile) { window.PodGBAndroid.shareFile(json, fname, 'Condividi "' + pl.name + '"', text); return; }
  const file = new File([json], fname, { type: 'text/plain' });
  if (!IS_APP && navigator.canShare && navigator.canShare({ files: [file] })) {
    navigator.share({ files: [file], title: pl.name, text }).catch(() => {});
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = fname;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  toast(`Salvato "${fname}": mandalo all'altra persona, che lo apre con Importa playlist`, 5000);
}
function plImportText(txt) {
  let d;
  try { d = JSON.parse(txt); } catch (e) { d = null; }
  if (d && d.podgb === 'backup') { if (readBackup(txt)) openSheet({ type: 'restore', data: d }); else toast('Backup di una versione diversa di PodGB', 4000); return; }
  if (!d || d.podgb !== 'playlist' || !Array.isArray(d.items)) { toast('Questo file non è una playlist di PodGB', 4000); return; }
  const name = String(d.name || 'Playlist condivisa').trim().slice(0, 80) || 'Playlist condivisa';
  const items = d.items.filter((e) => e && typeof e.id === 'string' && typeof e.url === 'string' && /^https?:/.test(e.url)).map((e) => ({
    id: e.id, title: String(e.title || ''), url: e.url, podTitle: String(e.podTitle || ''), feed: String(e.feed || ''),
    image: /^https?:/.test(e.image || '') ? e.image : '', podArt: /^https?:/.test(e.art || '') ? e.art : '',
    dur: +e.dur || 0, date: +e.date || 0, desc: '', type: String(e.type || ''), yt: typeof e.yt === 'string' ? e.yt : undefined }));
  if (!items.length) { toast('La playlist ricevuta è vuota', 4000); return; }
  let pl = S.playlists.find((x) => x.name === name), added = 0;
  const isNew = !pl;
  if (!pl) { pl = { id: 'pl' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name, items: [], t: Date.now() }; S.playlists.push(pl); }
  const have = new Set(pl.items.map((e) => e.id));
  for (const e of items) if (!have.has(e.id)) { pl.items.push(e); have.add(e.id); added++; }
  pl.t = Date.now();
  persist('playlists');
  closeSheet();
  qView = 'pl'; go('queue'); push({ view: 'pl', id: pl.id });
  toast(isNew ? `Playlist "${name}" importata: ${added} elementi` : (added ? `"${name}" c'era già: aggiunti ${added} elementi nuovi` : `"${name}" c'era già, con gli stessi elementi`), 5000);
}
let appReady = false;
function takeNativeImport() {
  if (!appReady || !IS_APP || !window.PodGBAndroid.takeImport) return;
  let t = '';
  try { t = window.PodGBAndroid.takeImport() || ''; } catch (e) { return; }
  if (t === '!big') { toast('File troppo grande per essere una playlist', 4000); return; }
  if (t === '!err') { toast('Non riesco a leggere il file ricevuto', 4000); return; }
  if (t) plImportText(t);
}

/* ---------- Backup locale: tutto lo stato in un file (oltre alla sincronizzazione con GitHub) ---------- */
const BACKUP_SETTINGS = ['speed', 'back', 'fwd', 'keepDl', 'qflow', 'qrep', 'qkeep', 'podOpts', 'notif', 'autoDl', 'previewSec', 'previewFrom', 'previewMix', 'boost', 'skipSil', 'level', 'eqOn', 'eqLv', 'autoBackup'];
function backupData() {
  const settings = {};
  for (const k of BACKUP_SETTINGS) if (S.settings[k] !== undefined) settings[k] = S.settings[k];
  return { ...syncPayload(), podgb: 'backup', app: IS_APP ? 'android ' + (window.PodGBAndroid.version ? window.PodGBAndroid.version() : '') : 'web', settings, hist: S.hist, cur: S.cur ? { ...slimEp(S.cur), image: S.cur.image || '' } : null };
}
const backupName = () => `podgb-backup-${dayKey(new Date())}.json`;
function exportBackup() {
  const json = JSON.stringify(backupData());
  const n = backupName();
  if (IS_APP && window.PodGBAndroid.shareFile) { window.PodGBAndroid.shareFile(json, n, 'Salva il backup di PodGB', 'Backup di PodGB: aprilo con PodGB per ripristinare iscrizioni, coda, playlist e posizioni.'); }
  else {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    a.download = n;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    toast('Backup scaricato: ' + n, 4000);
  }
  S.settings.lastBackup = Date.now(); persist('settings');
}
function backupToDownloads(silent) {
  if (!IS_APP || !window.PodGBAndroid.saveDownload) return false;
  const ok = window.PodGBAndroid.saveDownload(silent ? 'podgb-backup-automatico.json' : backupName(), JSON.stringify(backupData()));
  if (ok) { S.settings.lastBackup = Date.now(); persist('settings'); }
  if (!silent) toast(ok ? 'Backup salvato nella cartella Download/PodGB del telefono' : 'Non riesco a salvare nella cartella Download: usa "Condividi o salva il file"', 4500);
  return ok;
}
/* Backup automatico settimanale nella cartella Download/PodGB (sovrascrive sempre lo stesso file) */
function autoBackup() {
  if (!S.settings.autoBackup || !S.subs.length) return;
  if (Date.now() - (S.settings.lastBackup || 0) < 7 * 86400000) return;
  if (IS_APP) backupToDownloads(true);
}
function readBackup(txt) {
  let d = null;
  try { d = JSON.parse(txt); } catch (e) { d = null; }
  return d && d.podgb === 'backup' && d.v === 1 ? d : null;
}
function restoreBackup(d, mode) {
  if (!d) return;
  if (mode === 'replace') {
    applyingRemote = true;
    S.subs = (d.subs || []).map((x) => ({ ...x, lastFetched: 0 }));
    S.subs.sort((a, b) => a.title.localeCompare(b.title, 'it'));
    const keep = new Set(S.subs.map((x) => x.feedUrl));
    for (const f of Object.keys(S.eps)) if (!keep.has(f)) delete S.eps[f];
    S.removed = d.removed || {};
    S.prog = d.prog || {};
    S.queue = (d.queue?.items || []).map((e) => ({ ...e, podArt: e.art }));
    S.queueT = Date.now();
    S.playlists = (d.playlists || []).map((pl) => ({ id: pl.id, name: pl.name, t: Date.now(), items: (pl.items || []).map((e) => ({ ...e, podArt: e.art })) }));
    S.plRemoved = d.plRemoved || {};
    S.hist = d.hist || [];
    touchPlaylists(true);
    applyingRemote = false;
    persist('subs', 'eps', 'removed', 'prog', 'queue', 'queueT', 'playlists', 'plRemoved', 'hist');
    syncDirty = true; scheduleSync(3000);
  } else {
    mergeRemote(d);
    syncDirty = true; scheduleSync(3000);
  }
  // impostazioni: nel ripristino completo tutte, nell'unione solo quelle che qui mancano
  for (const [k, v] of Object.entries(d.settings || {})) if (BACKUP_SETTINGS.includes(k) && (mode === 'replace' || S.settings[k] === undefined)) S.settings[k] = v;
  persist('settings');
  if (IS_APP) {
    if (HAS_FX) window.PodGBAndroid.setAudioOpts(!!S.settings.boost, !!S.settings.skipSil);
    if (HAS_EQ) { window.PodGBAndroid.setLevel(!!S.settings.level); window.PodGBAndroid.setEq(!!S.settings.eqOn, S.settings.eqLv || ''); }
    if (window.PodGBAndroid.autoDl) window.PodGBAndroid.autoDl(Object.keys(S.settings.autoDl || {}).length > 0);
    if (HAS_NOTIF) window.PodGBAndroid.notifyNew(anyNotif());
    syncNative();
  }
  closeSheet(); go('subs');
  toast(mode === 'replace' ? `Ripristinato: ${S.subs.length} podcast, ${S.queue.length} in coda, ${S.playlists.length} playlist. Scarico gli episodi…` : 'Backup unito ai dati di questo dispositivo. Scarico gli episodi…', 5000);
  refreshAll(true);
}
function backupHtml() {
  const last = S.settings.lastBackup ? new Date(S.settings.lastBackup).toLocaleString('it-IT', { dateStyle: 'short', timeStyle: 'short' }) : '';
  return `<div class="grabber"></div><h3>Backup</h3><div class="sub">Un file con iscrizioni, posizioni di ascolto, episodi ascoltati, coda, playlist, statistiche e impostazioni. Gli episodi si riscaricano dai feed. ${last ? 'Ultimo backup: ' + esc(last) + '.' : ''}</div>
    <div class="section-label">Salva</div><div class="menu">
      ${IS_APP && window.PodGBAndroid.saveDownload ? `<button data-action="backup-dl">${icon('download')}Salva nella cartella Download/PodGB</button>` : ''}
      <button data-action="backup-share">${icon(IS_APP ? 'share' : 'download')}${IS_APP ? 'Condividi o salva il file (Drive, email…)' : 'Scarica il file di backup'}</button>
      ${IS_APP && window.PodGBAndroid.saveDownload ? `<button data-action="backup-auto">${icon(S.settings.autoBackup ? 'check' : 'clock')}${S.settings.autoBackup ? 'Backup automatico ogni settimana: attivo' : 'Backup automatico ogni settimana in Download/PodGB'}</button>` : ''}
      <button data-action="export-opml" ${S.subs.length ? '' : 'disabled'}>${icon('file')}Solo le iscrizioni in OPML (per altre app)</button>
    </div>
    <div class="section-label">Ripristina</div><div class="menu">
      <label for="backupFile">${icon('upload')}Ripristina da un file di backup</label><input type="file" id="backupFile" accept=".json,.txt,application/json,text/plain" hidden>
      <label for="opmlFile">${icon('upload')}Importa iscrizioni da OPML</label><input type="file" id="opmlFile" accept=".opml,.xml,text/xml,text/x-opml" hidden>
    </div>`;
}
function restoreHtml() {
  const d = sheet.data;
  const when = d.at ? new Date(d.at).toLocaleString('it-IT', { dateStyle: 'medium', timeStyle: 'short' }) : '';
  return `<div class="grabber"></div><h3>Ripristina il backup</h3><div class="sub">${when ? 'Del ' + esc(when) + ' · ' : ''}${(d.subs || []).length} podcast · ${(d.queue?.items || []).length} in coda · ${(d.playlists || []).length} playlist · ${Object.keys(d.prog || {}).length} posizioni</div>
    <div class="menu"><button data-action="restore-do" data-m="merge">${icon('merge')}Unisci a quello che c'è qui (consigliato)</button>
    <button data-action="restore-do" data-m="replace" class="danger">${icon('refresh')}${sheet.confirm ? 'Tocca di nuovo: sostituisco tutto' : 'Sostituisci tutto con il backup'}</button></div>
    <p class="hint">Unisci tiene i dati più recenti tra questo dispositivo e il backup. Sostituisci rimette tutto com'era nel backup.</p>`;
}
function exportOpml() {
  const body = S.subs.map((s) => `    <outline type="rss" text="${esc(s.title)}" title="${esc(s.title)}" xmlUrl="${esc(s.feedUrl)}"/>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<opml version="2.0">\n  <head><title>Iscrizioni PodGB</title></head>\n  <body>\n${body}\n  </body>\n</opml>\n`;
  if (IS_APP) { window.PodGBAndroid.share(xml, 'Iscrizioni PodGB (OPML)'); return; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([xml], { type: 'text/x-opml' }));
  a.download = 'podgb-iscrizioni.opml';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

const YT_FEED = (id) => 'https://www.youtube.com/feeds/videos.xml?channel_id=' + id;
async function resolveYouTube(url) {
  let m = url.match(/channel_id=(UC[\w-]{22})/) || url.match(/\/channel\/(UC[\w-]{22})/);
  if (m) return { feedUrl: YT_FEED(m[1]) };
  const html = await fetchText(url);
  m = html.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/channel\/(UC[\w-]{22})"/) ||
      html.match(/"externalId":"(UC[\w-]{22})"/) || html.match(/channel_id=(UC[\w-]{22})/) || html.match(/"channelId":"(UC[\w-]{22})"/);
  if (!m) throw new Error('Non trovo il canale. Incolla il link della pagina del canale, per esempio youtube.com/@nome.');
  const og = html.match(/<meta property="og:image" content="([^"]+)"/);
  const ot = html.match(/<meta property="og:title" content="([^"]+)"/);
  const dec = (s) => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; };
  return { feedUrl: YT_FEED(m[1]), artwork: og ? dec(og[1]) : '', title: ot ? dec(ot[1]) : '' };
}
async function addByUrl(url) {
  url = url.trim();
  if (/^@[\w.-]+$/.test(url)) url = 'https://www.youtube.com/' + url;
  if (!/^https?:\/\//i.test(url)) { toast('Serve un indirizzo che inizi con http:// o https://'); return; }
  closeSheet();
  nav.tab = 'search';
  if (/(^|\.)youtube\.com\//i.test(url.replace(/^https?:\/\//, '')) && !/\/feeds\//.test(url)) {
    toast('Cerco il canale…', 1500);
    try {
      const r = await resolveYouTube(url);
      openPod(r.feedUrl, { title: r.title || 'Canale YouTube', artwork: r.artwork, author: 'YouTube' });
    } catch (e) { toast(e.message || 'Canale non trovato', 4500); }
    return;
  }
  openPod(url, { title: 'Caricamento feed…' });
}

window.addEventListener('message', (m) => {
  if (!/youtube(-nocookie)?\.com$/.test((m.origin || '').replace(/^https?:\/\//, '').split(':')[0])) return;
  if (sheet?.type !== 'video') return;
  let d; try { d = typeof m.data === 'string' ? JSON.parse(m.data) : m.data; } catch (e) { return; }
  const st = d?.event === 'onStateChange' ? d.info : d?.event === 'infoDelivery' ? d.info?.playerState : undefined;
  if (st === 0 && !sheet.ended) { sheet.ended = true; videoEnded(sheet.ep); }
});
function openVideo(ep) {
  if (!audio.paused) audio.pause();
  if (sheet?.type === 'video') closeSheet();
  openSheet({ type: 'video', ep });
}

/* ---------- Eventi ---------- */
const findEp = (id) => epIndex.get(id) || (S.cur?.id === id ? S.cur : null) || S.queue.find((e) => e.id === id) || S.dl[id]?.ep || Object.values(S.eps).flat().find((e) => e.id === id) || Object.values(preview).flatMap((p) => p.eps || []).find((e) => e.id === id);

document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-action]');
  if (ddOpen && !e.target.closest('.dd')) { ddOpen = null; render(); renderSheet(); if (!b) return; }
  if (b && lpFired && Date.now() - lpFired < 900 && b.classList.contains('q-press')) { lpFired = 0; return; }
  if (!b || b.disabled) return;
  const a = b.dataset.action;
  const sheetEp = sheet?.ep;
  if (b.dataset.close) closeSheet();
  switch (a) {
    case 'tab': go(b.dataset.tab); break;
    case 'q-view': qView = b.dataset.v; render(); break;
    case 'pl-new': openSheet({ type: 'pl-new' }); break;
    case 'pl-open': push({ view: 'pl', id: b.dataset.pl }); break;
    case 'pl-menu': openSheet({ type: 'pl-menu', pl: b.dataset.pl }); break;
    case 'pl-move': { const pl = plOf(b.dataset.pl); const e = pl?.items[+b.dataset.i]; if (e) openSheet({ type: 'pl-move', pl: pl.id, id: e.id }); break; }
    case 'pl-moveto': { const mv = sheet; if (mv?.type === 'pl-move') { closeSheet(); plMove(mv.pl, mv.id, b.dataset.to); } break; }
    case 'pl-pick': if (sheetEp) openSheet({ type: 'pl-pick', ep: sheetEp }); break;
    case 'pl-addto': { const pl = plOf(b.dataset.pl); if (pl && sheetEp) plAdd(pl, sheetEp); render(); break; }
    case 'pl-play': { const pl = plOf(b.dataset.pl); if (pl && remoteOn()) { const i = +b.dataset.i || 0; remoteCmd('play', pl.items[i]); pl.items.slice(i + 1).forEach((e) => remoteCmd('queue', e, false, true)); } else if (pl) plPlay(pl, +b.dataset.i || 0); break; }
    case 'np-backup': window.PodGBAndroid.pickNewPipeBackup(); break;
    case 'remote-sheet': openSheet({ type: 'remote' }); break;
    case 'remote-host': remoteHostToggle(); break;
    case 'remote-perm': if (window.PodGBAndroid.btPermission()) renderSheet(); break;
    case 'remote-connect': if (window.PodGBAndroid.btPermission()) { remote = { state: 'connecting', name: b.dataset.name }; window.PodGBAndroid.remoteConnect(b.dataset.addr); paintRemote(); renderSheet(); } else toast('Concedi il permesso "Dispositivi nelle vicinanze" e riprova', 4000); break;
    case 'remote-close': window.PodGBAndroid.remoteClose(); remote = { state: 'off' }; paintRemote(); renderSheet(); break;
    case 'remote-btn': remoteCmd(b.dataset.cmd); break;
    case 'pl-queue': { const pl = plOf(b.dataset.pl); if (pl) plToQueue(pl); break; }
    case 'pl-shuffle': { const pl = plOf(b.dataset.pl); if (!pl || !pl.items.length) break; const mix = shuffled(pl.items);
      if (remoteOn()) { remoteCmd('play', mix[0]); mix.slice(1).forEach((e) => remoteCmd('queue', e, false, true)); } else plPlay({ name: pl.name, items: mix }, 0);
      toast(`"${pl.name}" in ordine casuale`); break; }
    case 'q-shuffle': shuffleQueue(); break;
    case 'pl-split': openSheet({ type: 'pl-split', pl: b.dataset.pl }); break;
    case 'split-opt': if (sheet?.type === 'pl-split') { sheet.sp = { ...sheet.sp, mode: b.dataset.mode, n: +b.dataset.n }; renderSheet(); } break;
    case 'split-keep': if (sheet?.type === 'pl-split') { sheet.sp.keep = !sheet.sp.keep; renderSheet(); } break;
    case 'split-go': plSplitDo(); break;
    case 'pl-merge': openSheet({ type: 'pl-merge', pl: b.dataset.pl || null }); break;
    case 'merge-pick': if (sheet?.type === 'pl-merge') { const id = b.dataset.pl, k = sheet.sel.indexOf(id); sheet.name = $('#mergeName')?.value; if (k >= 0) sheet.sel.splice(k, 1); else sheet.sel.push(id); renderSheet(); } break;
    case 'merge-keep': if (sheet?.type === 'pl-merge') { sheet.name = $('#mergeName')?.value; sheet.keep = !sheet.keep; renderSheet(); } break;
    case 'pl-share': { const pl = plOf(b.dataset.pl); if (pl) plShare(pl); break; }
    case 'pl-up': case 'pl-down': { const pl = plOf(b.dataset.pl); const i = +b.dataset.i, j = i + (a === 'pl-up' ? -1 : 1); if (pl && pl.items[j]) { [pl.items[i], pl.items[j]] = [pl.items[j], pl.items[i]]; pl.t = Date.now(); persist('playlists'); render(); } break; }
    case 'pl-del': { const pl = plOf(b.dataset.pl); if (pl) { pl.items.splice(+b.dataset.i, 1); pl.t = Date.now(); persist('playlists'); render(); } break; }
    case 'pl-clean': { const pl = plOf(b.dataset.pl); if (pl) { const n = pl.items.length; pl.items = pl.items.filter((e) => !progOf(e).done); persist('playlists'); render(); toast(`Tolti ${n - pl.items.length} elementi`); } break; }
    case 'pl-remove': if (b.dataset.confirm) { S.playlists = S.playlists.filter((p) => p.id !== b.dataset.pl); persist('playlists'); closeSheet(); if (nav.stack[nav.stack.length - 1]?.view === 'pl') back(); else render(); toast('Playlist eliminata'); } else { b.dataset.confirm = '1'; b.textContent = 'Tocca di nuovo per eliminare'; } break;
    case 'search-src': searchState = { ...searchState, src: b.dataset.src, error: '' }; render(); if (b.dataset.src === 'lib') setTimeout(() => $('#libQ')?.focus(), 50); break;
    case 'lib-state': searchState.f.state = b.dataset.v; searchState.lim = 60; render(); break;
    case 'lib-dl': searchState.f.dl = !searchState.f.dl; searchState.lim = 60; render(); break;
    case 'lib-video': searchState.f.video = !searchState.f.video; searchState.lim = 60; render(); break;
    case 'lib-dur': searchState.f.dur = searchState.f.dur === b.dataset.v ? '' : b.dataset.v; searchState.lim = 60; render(); break;
    case 'lib-more': searchState.lim = (searchState.lim || 60) + 60; render(); break;
    case 'play': { const ep = findEp(b.dataset.id) || ytEp[b.dataset.id]; if (ep && remoteOn()) remoteCmd('play', ep); else if (ep && isYt(ep) && !YT_NATIVE) openVideo(ep); else if (ep) playEp(ep); break; }
    case 'newpipe': if (!window.PodGBAndroid.openIn(b.dataset.url, 'org.schabi.newpipe')) toast('NewPipe non è installata su questo telefono. Puoi scaricarla da F-Droid o dal sito newpipe.net.', 5000); break;
    case 'watch': { const ep = findEp(b.dataset.id) || sheetEp; if (ep) openVideo(ep); break; }
    case 'ep-sheet': { const ep = findEp(b.dataset.id); if (ep) openSheet({ type: 'ep', ep }); break; }
    case 'q-add': if (remoteOn()) remoteCmd('queue', sheetEp, false); else enqueue(sheetEp, false); break;
    case 'q-next': if (remoteOn()) remoteCmd('queue', sheetEp, true); else enqueue(sheetEp, true); break;
    case 'q-up': moveQ(+b.dataset.i, -1); break;
    case 'q-sort': sortQueue(b.dataset.by); break;
    case 'dd': ddOpen = ddOpen === b.dataset.dd ? null : b.dataset.dd; render(); renderSheet(); break;
    case 'prev-sec': ddOpen = null; S.settings.previewSec = +b.dataset.n; persist('settings'); if (pv.sec) { pv.sec = +b.dataset.n; if (IS_APP) window.PodGBAndroid.preview(pv.sec); } render(); renderSheet(); break;
    case 'prev-mix': ddOpen = null; S.settings.previewMix = b.dataset.n === 'cross' ? 'cross' : 'fade'; persist('settings'); if (IS_APP && window.PodGBAndroid.previewMix) window.PodGBAndroid.previewMix(S.settings.previewMix); toast(S.settings.previewMix === 'cross' ? 'Anteprima: dissolvenza tra i brani' : 'Anteprima: fade out, poi fade in del brano successivo'); render(); renderSheet(); break;
    case 'prev-from': ddOpen = null; S.settings.previewFrom = +b.dataset.n; persist('settings'); if (IS_APP && window.PodGBAndroid.previewFrom) window.PodGBAndroid.previewFrom(+b.dataset.n); render(); renderSheet(); break;
    case 'prev-go': { const pl = b.dataset.pl ? plOf(b.dataset.pl) : null; startPreview(pl); break; }
    case 'prev-stop': stopPreview(); break;
    case 'prev-full': listenFull(); break;
    case 'upd-check': toast('Controllo gli aggiornamenti…'); window.PodGBAndroid.checkUpdate(true); if (window.PodGBAndroid.ytEngineCheck) window.PodGBAndroid.ytEngineCheck(); break;
    case 'upd-later': S.settings.updSkip = updInfo?.versionCode || 0; persist('settings'); closeSheet(); toast('Te lo ricordo alla prossima versione. Puoi aggiornare quando vuoi da Iscrizioni → ⋮'); break;
    case 'upd-go': if (updInfo) { if (window.PodGBAndroid.installUpdate(updInfo.apk, updInfo.versionName)) { closeSheet(); toast('Scarico l\'aggiornamento: al termine Android chiede di installarlo', 6000); } else toast('Consenti a PodGB di installare app, poi torna qui e tocca di nuovo "Aggiorna ora"', 7000); } break;
    case 'q-rep': setRep(b.dataset.id, +b.dataset.n); break;
    case 'q-flow': S.settings.qflow = b.dataset.v; persist('settings'); syncNative(); render(); toast(b.dataset.v === 'down' ? 'Dopo il brano scelto: quelli sotto, poi quelli sopra' : 'Dopo il brano scelto: si riparte dall\'inizio della coda'); break;
    case 'q-reset': openSheet({ type: 'q-reset' }); break;
    case 'q-reset-do': resetQueue(b.dataset.what); break;
    case 'q-keep': toggleKeep(b.dataset.id); break;
    case 'q-play-i': { const e = S.queue[+b.dataset.i]; if (e) playQueueItem(e); break; }
    case 'q-top': { const [e] = S.queue.splice(+b.dataset.i, 1); if (e) { S.queue.unshift(e); persist('queue'); render(); } break; }
    case 'pl-item-q': { const pl = plOf(b.dataset.pl); const e = pl?.items[+b.dataset.i]; if (e && remoteOn()) remoteCmd('queue', e, false); else if (e) enqueue(e, false); break; }
    case 'q-play': if (S.cur) togglePlay(); else if (nextInQueue() || S.queue[0]) playQueueItem(nextInQueue() || S.queue[0]); break;
    case 'q-mode': { const e = S.queue[+b.dataset.i]; if (e && isYt(e)) { e.qmode = qType(e) === 'video' ? 'audio' : 'video'; if (e.qmode === 'audio' && !YT_NATIVE) e.qmode = 'video'; persist('queue'); render(); } break; }
    case 'q-add-video': if (remoteOn()) remoteCmd('queue', sheetEp, false); else enqueue(sheetEp, false, 'video'); break;
    case 'q-down': moveQ(+b.dataset.i, 1); break;
    case 'q-del': S.queue.splice(+b.dataset.i, 1); persist('queue'); render(); break;
    case 'q-skip': closeSheet(); playNext(); break;
    case 'clear-queue': if (b.dataset.confirm) { S.queue = []; persist('queue'); render(); toast('Coda svuotata'); } else { b.dataset.confirm = '1'; b.classList.add('on'); toast('Tocca di nuovo per svuotare la coda'); setTimeout(() => { delete b.dataset.confirm; b.classList.remove('on'); }, 3000); } break;
    case 'dl': downloadEp(sheetEp); break;
    case 'dl-del': deleteDl(sheetEp.id); break;
    case 'dl-keep': if (S.dl[sheetEp.id]) { S.dl[sheetEp.id].keep = !S.dl[sheetEp.id].keep; persist('dl'); render(); toast(S.dl[sheetEp.id].keep ? 'Questo download resta anche dopo l\'ascolto' : 'Verrà eliminato dopo l\'ascolto'); } break;
    case 'keep-all': S.settings.keepDl = !S.settings.keepDl; persist('settings'); if (!S.settings.keepDl) { dirty.add('prog'); flush(); } renderSheet(); break;
    case 'toggle-done': { const p = S.prog[sheetEp.id] || (S.prog[sheetEp.id] = { pos: 0 }); p.done = !p.done; p.t = Date.now(); p.pos = 0; persist('prog'); render(); toast(p.done ? 'Segnato come ascoltato' : 'Di nuovo tra quelli da ascoltare'); break; }
    case 'open-pod': if (b.dataset.feed) { if (b.dataset.close) nav.tab = nav.tab; openPod(b.dataset.feed, { title: b.dataset.title, artwork: b.dataset.art, author: b.dataset.author }); } break;
    case 'open-itunes': openItunes(b); break;
    case 'sub': { const pv = preview[b.dataset.feed]; if (pv?.info) { subscribe(pv.info, pv.eps); render(); } break; }
    case 'unsub': if (b.dataset.close || b.dataset.confirm) { unsubscribe(b.dataset.feed); delete preview[b.dataset.feed]; if (nav.stack.length) back(); else render(); } else { b.dataset.confirm = '1'; b.innerHTML = icon('close') + 'Tocca per annullare'; setTimeout(() => { if (b.isConnected) { delete b.dataset.confirm; b.innerHTML = icon('check') + 'Iscritto'; } }, 3000); } break;
    case 'refresh': refreshAll(false); break;
    case 'refresh-one': { const s = subOf(b.dataset.feed); if (s) { toast('Aggiorno…', 1200); try { const n = await refreshSub(s); persist('eps', 'subs'); render(); toast(n ? `${n} nuovi episodi` : 'Nessun nuovo episodio'); } catch (err) { toast('Feed non raggiungibile'); } } break; }
    case 'all-done': case 'none-done': {
      const eps = S.eps[b.dataset.feed] || preview[b.dataset.feed]?.eps || [];
      const done = a === 'all-done';
      if (!b.dataset.confirm && !b.dataset.close) {
        b.dataset.confirm = '1'; const old = b.innerHTML; b.innerHTML = icon('check') + 'Tocca di nuovo per confermare';
        setTimeout(() => { if (b.isConnected) { delete b.dataset.confirm; b.innerHTML = old; } }, 3000);
        break;
      }
      const now = Date.now();
      eps.forEach((ep) => { if (S.cur?.id === ep.id && done && !audio.paused) return; S.prog[ep.id] = { ...(S.prog[ep.id] || {}), done, pos: done ? 0 : (S.prog[ep.id]?.done ? 0 : S.prog[ep.id]?.pos || 0), t: now }; });
      persist('prog'); render();
      toast(done ? `${eps.length} episodi segnati come ascoltati. Togli la spunta a quelli che vuoi ascoltare dal loro menu.` : `${eps.length} episodi di nuovo da ascoltare`, 4000);
      break;
    }
    case 'copy-feed': try { await navigator.clipboard.writeText(b.dataset.feed); toast('Indirizzo copiato'); } catch (err) { toast(b.dataset.feed, 6000); } break;
    case 'filter': { const v = nav.stack[nav.stack.length - 1]; v.filter = b.dataset.f; v.limit = 60; render(); break; }
    case 'more-eps': { const v = nav.stack[nav.stack.length - 1]; v.limit = (v.limit || 60) + 60; render(); break; }
    case 'more-desc': $('#podDesc')?.classList.toggle('open'); b.textContent = $('#podDesc')?.classList.contains('open') ? 'Mostra meno' : 'Mostra tutto'; break;
    case 'subs-menu': openSheet({ type: 'subs-menu' }); break;
    case 'pod-menu': openSheet({ type: 'pod-menu', feed: b.dataset.feed }); break;
    case 'add-rss': openSheet({ type: 'rss' }); break;
    case 'export-opml': exportOpml(); break;
    case 'sync-sheet': openSheet({ type: 'sync' }); break;
    case 'sync-now': syncNow(true); break;
    case 'copy-gist': { const u = 'https://gist.github.com/' + S.sync.gistId; try { await navigator.clipboard.writeText(u); toast('Link copiato'); } catch (err) { toast(u, 8000); } break; }
    case 'sync-off': S.sync = { token: '', gistId: '', last: 0, error: '' }; persist('sync'); renderSheet(); toast('Dispositivo scollegato: i dati restano qui e su GitHub'); break;
    case 'install': if (deferredInstall) { deferredInstall.prompt(); deferredInstall = null; } break;
    case 'close-sheet': closeSheet(); break;
    case 'toggle': togglePlay(); break;
    case 'skip': skip(+b.dataset.s); updateProgressUi(); break;
    case 'skiph': if (e.detail === 0) { skip(10 * +b.dataset.dir); updateProgressUi(); } break; // da tastiera; col dito lo gestisce initSkipHold
    case 'prev-track': playPrev(); break;
    case 'next-track': { const n = nextInQueue(); if (n) { closeSheet(); playQueueItem(n); } break; }
    case 'del-cur': if (b.dataset.confirm) deleteCurrent(); else { b.dataset.confirm = '1'; b.classList.add('on'); b.innerHTML = icon('trash') + 'Tocca di nuovo per eliminare'; setTimeout(() => { if (b.isConnected) { delete b.dataset.confirm; b.classList.remove('on'); b.innerHTML = icon('trash') + 'Elimina questo brano'; } }, 3000); } break;
    case 'speed': setSpeed(+b.dataset.v); break;
    case 'fx': setAudioOpt(b.dataset.k); break;
    case 'level': toggleLevel(); break;
    case 'eq-open': eqState = eqRead(); try { eqState.sys = window.PodGBAndroid.hasSysEq(); } catch (x) { /* ignora */ } openSheet({ type: 'eq' }); break;
    case 'eq-on': S.settings.eqOn = !S.settings.eqOn; eqApply(); renderSheet(); render(); break;
    case 'eq-flat': if (eqState?.bands) { eqState.bands.forEach((x) => { x.v = 0; }); S.settings.eqOn = true; eqApply(); renderSheet(); render(); } break;
    case 'eq-preset': { const p = eqRead(+b.dataset.i); if (p.bands && eqState) { eqState.bands = p.bands; S.settings.eqOn = true; eqApply(); renderSheet(); render(); toast('Preset ' + (eqState.presets?.[+b.dataset.i] || '')); } break; }
    case 'eq-sys': window.PodGBAndroid.openSysEq(); break;
    case 'auto-dl': toggleAutoDl(b.dataset.feed); break;
    case 'stats-sheet': if (IS_APP) syncNow(false); openSheet({ type: 'stats' }); break;
    case 'stats-range': sheet.range = +b.dataset.r; renderSheet(); break;
    case 'sleep': setSleep(+b.dataset.m); break;
    case 'chap-prev': chapterJump(-1); break;
    case 'pod-speed': togglePodSpeed(); break;
    case 'backup-sheet': openSheet({ type: 'backup' }); break;
    case 'backup-share': exportBackup(); break;
    case 'backup-dl': backupToDownloads(false); renderSheet(); break;
    case 'backup-auto': S.settings.autoBackup = !S.settings.autoBackup; persist('settings'); if (S.settings.autoBackup) { S.settings.lastBackup = 0; backupToDownloads(true); toast('Ogni settimana salvo il backup in Download/PodGB/podgb-backup-automatico.json', 5000); } renderSheet(); break;
    case 'restore-do': if (sheet?.type === 'restore') { if (b.dataset.m === 'replace' && !sheet.confirm) { sheet.confirm = 1; renderSheet(); break; } restoreBackup(sheet.data, b.dataset.m); } break;
    case 'pod-notif': setNotif(b.dataset.feed); break;
    case 'notif-all': setNotif(''); break;
    case 'pod-opts': openSheet({ type: 'pod-opts', feed: b.dataset.feed }); break;
    case 'pod-opt': if (sheet?.type === 'pod-opts') { setPodOpt(sheet.feed, b.dataset.k, +b.dataset.v); renderSheet(); } break;
    case 'chap-next': chapterJump(1); break;
    case 'chap-list': { const ep = sheetEp || S.cur; if (ep) openSheet({ type: 'chapters', ep }); break; }
    case 'chap-go': { const ep = sheet?.ep; if (ep) { if (ep.id !== S.cur?.id) closeSheet(); playAt(ep, +b.dataset.t); if (sheet?.type === 'chapters') setTimeout(renderSheet, 300); } break; }
    case 'tr-open': { const ep = sheetEp || S.cur; if (ep) openSheet({ type: 'transcript', ep, follow: ep.id === S.cur?.id }); break; }
    case 'tr-go': { const ep = sheet?.ep; if (ep) { playAt(ep, +b.dataset.t); if (sheet) { sheet.follow = true; setTimeout(renderSheet, 300); } } break; }
    case 'tr-follow': if (sheet?.type === 'transcript') { sheet.follow = !sheet.follow; renderSheet(); } break;
    case 'open-player': if (S.cur) openSheet({ type: 'player' }); break;
  }
});
document.querySelectorAll('.tab').forEach((t) => t.addEventListener('click', () => go(t.dataset.tab)));
$('#backBtn').innerHTML = icon('back');
$('#backBtn').addEventListener('click', back);
$('#miniPlay').addEventListener('click', togglePlay);
$('#miniBack').innerHTML = icon('rew');
$('#miniBack').addEventListener('click', () => { skip(-S.settings.back); updateProgressUi(); });
$('#miniOpen').addEventListener('click', () => openSheet({ type: 'player' }));
document.querySelectorAll('[data-icon]').forEach((el) => { el.outerHTML = icon(el.dataset.icon); });

document.addEventListener('submit', (e) => {
  e.preventDefault();
  if (e.target.id === 'searchForm') doSearch($('#q').value);
  if (e.target.id === 'plMoveForm') { const mv = sheet; const pl = plCreate($('#plName').value, null); if (pl && mv?.type === 'pl-move') { closeSheet(); plMove(mv.pl, mv.id, pl.id); } }
  if (e.target.id === 'plMergeForm') { plMergeDo($('#mergeName').value); }
  if (e.target.id === 'plNewForm') { const ep = sheet?.type === 'pl-pick' ? sheet.ep : null; if (plCreate($('#plName').value, ep)) { closeSheet(); render(); } }
  if (e.target.id === 'plRenameForm') { const pl = plOf(sheet?.pl); const n = $('#plRename').value.trim(); if (pl && n) { pl.name = n; pl.t = Date.now(); persist('playlists'); closeSheet(); render(); toast('Playlist rinominata'); } }
  if (e.target.id === 'rssForm') addByUrl($('#rssUrl').value);
  if (e.target.id === 'syncForm') { S.sync = { token: $('#syncToken').value.trim(), gistId: '', last: 0, error: '' }; persist('sync'); syncNow(true); }
});
let eqT = 0, trT = 0, libT = 0;
document.addEventListener('input', (e) => {
  if (e.target.id === 'q') searchState.q = e.target.value;
  if (e.target.id === 'libQ') { searchState.lq = e.target.value; searchState.lim = 60; clearTimeout(libT); libT = setTimeout(() => { const pos = e.target.selectionStart; render(); const i = $('#libQ'); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (x) { /* ignora */ } } }, 250); }
  if (e.target.id === 'trQ' && sheet?.type === 'transcript') { sheet.q = e.target.value; sheet.follow = false; clearTimeout(trT); trT = setTimeout(renderSheet, 200); }
  if (e.target.classList.contains('eq-r') && eqState?.bands) {
    const i = +e.target.dataset.band; eqState.bands[i].v = +e.target.value;
    const d = $('#eqDb' + i); if (d) d.textContent = fmtDb(+e.target.value);
    if (!S.settings.eqOn) { S.settings.eqOn = true; renderSheet(); render(); }
    clearTimeout(eqT); eqT = setTimeout(eqApply, 120);
  }
  if (e.target.id === 'seek') {
    seeking = true;
    const dur = audio.duration || progOf(S.cur).dur || 0;
    const pos = (e.target.value / 1000) * dur;
    $('#tCur').textContent = fmtTime(pos);
    $('#tLeft').textContent = '-' + fmtTime(Math.max(0, dur - pos));
  }
});
document.addEventListener('change', async (e) => {
  if (e.target.id === 'seek') {
    seeking = false;
    if (loadedId !== S.cur?.id) await loadIntoAudio(S.cur);
    if (audio.duration) { audio.currentTime = (e.target.value / 1000) * audio.duration; savePos(); }
  }
  if (e.target.id === 'opmlFile' && e.target.files[0]) { closeSheet(); importOpml(e.target.files[0]); }
  if (e.target.id === 'npFile' && e.target.files[0]) { closeSheet(); importNewPipe(e.target.files[0]); }
  if (e.target.id === 'libPod') { searchState.f.pod = e.target.value; searchState.lim = 60; render(); }
  if (e.target.id === 'splitAt' && sheet?.type === 'pl-split' && e.target.value) { sheet.sp = { ...sheet.sp, mode: 'at', n: +e.target.value }; renderSheet(); }
  if (e.target.id === 'backupFile' && e.target.files[0]) { const f = e.target.files[0]; e.target.value = ''; const d = readBackup(await f.text()); if (d) openSheet({ type: 'restore', data: d }); else toast('Questo file non è un backup di PodGB', 4000); }
  if (e.target.id === 'plFile' && e.target.files[0]) { const f = e.target.files[0]; e.target.value = ''; plImportText(await f.text()); }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sheet) closeSheet();
  if (e.key === ' ' && !/INPUT|TEXTAREA|BUTTON/.test(document.activeElement.tagName) && S.cur) { e.preventDefault(); togglePlay(); }
});
setInterval(() => { if (sheet?.type === 'player' && sleepAt > 0) { const l = $('#sleepLbl'); if (l) l.textContent = `Timer di spegnimento · ${Math.ceil((sleepAt - Date.now()) / 60000)} min`; } }, 20000);

/* ---------- Installazione ---------- */
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstall = e; });
window.__podgbToggle = () => { togglePlay(); return true; };
window.__podgbBack = () => {
  if (sheet) { closeSheet(); return true; }
  if (nav.stack.length) { back(); return true; }
  if (nav.tab !== 'new' && S.subs.length) { go('new'); return true; }
  return false;
};
if (!IS_APP && 'serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* offline non disponibile */ });
}

/* ---------- Avvio ---------- */
/* ---------- Collegamento con il player nativo (APK) ---------- */
let syncTimer;
function syncNative() {
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    try {
      const prog = {};
      for (const [id, p] of Object.entries(S.prog)) if (p.t) prog[id] = { pos: p.pos || 0, dur: p.dur || 0, done: !!p.done, t: p.t };
      const lib = {
        subs: S.subs.filter((s) => YT_NATIVE || !(S.eps[s.feedUrl] || []).some(isYt)).map((s) => ({ feedUrl: s.feedUrl, title: s.title, author: s.author || '', artwork: s.artwork || '', eps: (S.eps[s.feedUrl] || []).slice(0, 40).map(slimEp) })),
        queue: S.queue.map(slimEp),
        playlists: (S.playlists || []).map((pl) => ({ id: pl.id, name: pl.name, eps: pl.items.map(slimEp) })),
        dl: Object.values(S.dl).map((d) => slimEp(d.ep)),
        auto: S.settings.autoDl || {},
        qflow: S.settings.qflow || 'top',
        qrep: S.settings.qrep || {},
        podOpts: S.settings.podOpts || {},
        speed: S.settings.speed || 1,
        notif: S.settings.notif || {},
        prog
      };
      window.PodGBAndroid.sync(JSON.stringify(lib));
    } catch (e) { console.warn('sync', e); }
  }, 300);
}
window.__podgbNative = (type, d) => {
  if (type === 'nowplaying' && d.ep) {
    if (S.cur && S.cur.id !== d.ep.id) pushHist(S.cur);
    const known = findEp(d.ep.id);
    S.cur = { ...(known || d.ep), podArt: d.ep.art };
    S.queue = S.queue.filter((e) => e.id !== d.ep.id);
    loadedId = d.ep.id;
    audio.src = d.ep.url;
    persist('cur', 'queue'); updateMini(); render(); renderSheet();
    return;
  }
  if (type === 'pvskip') { if (d && d.message) toast(d.message, 5000); return; }
  if (remoteEvent(type, d)) return;
  if (type === 'videonext' && d.ep) { const e = S.queue.find((q) => q.id === d.ep.id) || findEp(d.ep.id) || d.ep; playQueueItem({ ...e, qmode: 'video' }); return; }
  if (type === 'npbackup') { importNewPipeBackup(d || {}); return; }
  if (type === 'plimport') { takeNativeImport(); return; }
  if (type === 'queued') { takePendingQueue(); return; }
  if (type === 'ytengine') { if (d.updated) toast('YouTube aggiornato: NewPipe Extractor ' + (d.info || ''), 4500); return; }
  if (type === 'queue') { if (d.fresh) for (const e of d.items || []) if (S.prog[e.id]?.done) S.prog[e.id] = { ...S.prog[e.id], done: false, pos: 0, t: Date.now() };
    S.queue = (d.items || []).map((e) => findEp(e.id) || e); applyingRemote = true; persist('queue'); if (d.fresh) persist('prog'); applyingRemote = false; render(); return; }
  if (type === 'update') { onUpdateInfo(d); return; }
  if (type === 'preview') { pv.sec = d.sec || 0; pv.full = d.full || ''; render(); renderSheet(); updateMini(); return; }
  if (type === 'updatefail') { toast('Aggiornamento non installato: riprova da Iscrizioni → ⋮ → Aggiornamenti', 5000); return; }
  if (type === 'ytsearch') { const f = ytCalls[d.cb]; if (f) f(d); return; }
  if (type === 'dlprogress') { dlActive[d.id] = d.pct; paintDl(d.id); return; }
  if (type === 'dldone') {
    const ep = findEp(d.id) || dlEp[d.id];
    delete dlActive[d.id];
    if (ep) { S.dl[d.id] = { size: d.size, at: Date.now(), ep: { ...ep, podArt: artFor(ep) } }; persist('dl'); }
    render(); toast('Scaricato: disponibile offline');
    return;
  }
  if (type === 'autodl') { const n = mergeAutoDownloads(d.items || []); if (n) toast(n === 1 ? 'Scaricato un nuovo episodio' : `Scaricati ${n} nuovi episodi`); return; }
  if (type === 'sleep') { sleepAt = 0; toast('Timer scaduto: riproduzione in pausa'); renderSheet(); return; }
  if (type === 'dlfail') { delete dlActive[d.id]; render(); toast('Download non riuscito: riprova più tardi.', 4000); return; }
  audio._event(type, d || {});
};
const dlEp = {};
function restoreNative() {
  let st = {};
  try { st = JSON.parse(window.PodGBAndroid.state() || '{}'); } catch (e) { return; }
  for (const [id, p] of Object.entries(st.prog || {})) {
    const mine = S.prog[id];
    if (!mine || (p.t || 0) > (mine.t || 0)) S.prog[id] = { pos: p.pos, dur: p.dur, done: p.done, t: p.t };
  }
  if (st.cur && st.cur.id) {
    const known = findEp(st.cur.id);
    S.cur = { ...(known || st.cur), podArt: st.cur.art };
    if (st.loaded) { loadedId = st.cur.id; audio.src = st.cur.url; audio.restore(st); }
  }
  if (Array.isArray(st.queueIds)) S.queue = S.queue.filter((e) => { if (st.queueIds.includes(e.id)) return true; if (S.prog[e.id]?.done) setTimeout(() => finishedItem(e), 0); return false; });
  persist('prog', 'cur', 'queue');
}

/* ---------- Sincronizzazione tramite un Gist privato su GitHub ---------- */
const SYNC_DESC = 'PodGB – sincronizzazione (non modificare)';
const SYNC_FILE = 'podgb-sync.json';
let syncing = false, syncTimer2;
function scheduleSync(ms) {
  if (!S.sync.token) return;
  clearTimeout(syncTimer2);
  syncTimer2 = setTimeout(() => syncNow(false), ms);
}
async function gh(path, opts = {}) {
  const headers = { Authorization: 'Bearer ' + S.sync.token, Accept: 'application/vnd.github+json' };
  if (opts.body) headers['Content-Type'] = 'application/json';
  const r = await fetchTimeout('https://api.github.com' + path, 20000, { ...opts, headers, cache: 'no-store' });
  if (r.status === 401) throw new Error('La chiave GitHub non è valida o è scaduta. Scollega e incollane una nuova.');
  const PERM = 'La chiave GitHub non ha il permesso per i Gist. Creane una nuova: se è "classic" spunta la casella "gist", se è "Fine-grained" imposta Account permissions → Gists → Read and write. Poi tocca "Scollega questo dispositivo" e incolla la chiave nuova.';
  if (r.status === 404 && path.startsWith('/gists/') && (!opts.method || opts.method === 'GET')) { const e = new Error('gist mancante'); e.missing = true; throw e; }
  if (r.status === 404 || r.status === 403) {
    if (r.status === 403 && r.headers.get('x-ratelimit-remaining') === '0') throw new Error('Troppe richieste a GitHub: riprovo tra qualche minuto.');
    throw new Error(PERM);
  }
  if (!r.ok) throw new Error('GitHub non risponde (' + r.status + '). Riprovo più tardi.');
  const scopes = r.headers.get('x-oauth-scopes');
  if (scopes !== null && scopes !== '' && !/\bgist\b/.test(scopes)) throw new Error(PERM);
  return r.json();
}
function syncPayload() {
  const prog = {};
  for (const [id, p] of Object.entries(S.prog)) prog[id] = { pos: Math.round(p.pos || 0), dur: Math.round(p.dur || 0), done: !!p.done, t: p.t || 0 };
  return {
    v: 1, at: Date.now(),
    subs: S.subs.map((s) => ({ feedUrl: s.feedUrl, title: s.title, author: s.author || '', artwork: s.artwork || '', added: s.added || 0 })),
    removed: S.removed,
    prog,
    queue: { t: S.queueT || 0, items: S.queue.map((e) => ({ ...slimEp(e), image: e.image || '', yt: e.yt || undefined })) },
    playlists: S.playlists.map((pl) => ({ id: pl.id, name: pl.name, t: pl.t || 0, items: pl.items.map((e) => ({ ...slimEp(e), image: e.image || '', yt: e.yt || undefined })) })),
    plRemoved: S.plRemoved,
    stats: { ...S.statsAll, [S.settings.devId]: myStats() },
    speed: S.settings.speed
  };
}
/* Statistiche di questo dispositivo */
function myStats() {
  let st = S.stats;
  if (IS_APP && window.PodGBAndroid.stats) { try { st = JSON.parse(window.PodGBAndroid.stats() || '{}'); } catch (e) { /* vuote */ } }
  return { days: st.days || {}, pods: st.pods || {}, saved: st.saved || 0, t: st.t || 0, name: IS_APP ? 'App Android' : 'Browser' };
}
function mergeRemote(r) {
  if (!r || r.v !== 1) return [];
  applyingRemote = true;
  const before = JSON.stringify(syncPayload());
  for (const [f, t] of Object.entries(r.removed || {})) if (!S.removed[f] || t > S.removed[f]) S.removed[f] = t;
  const fresh = [];
  for (const rs of r.subs || []) {
    const mine = subOf(rs.feedUrl);
    if (mine) { mine.added = Math.max(mine.added || 0, rs.added || 0); continue; }
    if ((rs.added || 0) > (S.removed[rs.feedUrl] || 0)) { const ns = { ...rs, lastFetched: 0 }; S.subs.push(ns); fresh.push(ns); }
  }
  for (const s of [...S.subs]) if ((S.removed[s.feedUrl] || 0) > (s.added || 0)) { S.subs = S.subs.filter((x) => x !== s); delete S.eps[s.feedUrl]; }
  S.subs.sort((a, b) => a.title.localeCompare(b.title, 'it'));
  for (const [id, p] of Object.entries(r.prog || {})) {
    const mine = S.prog[id];
    if (!mine || (p.t || 0) > (mine.t || 0)) S.prog[id] = { ...p };
  }
  // playlist: vince la versione modificata per ultima; quelle eliminate spariscono ovunque
  for (const [id, t] of Object.entries(r.plRemoved || {})) if (!S.plRemoved[id] || t > S.plRemoved[id]) S.plRemoved[id] = t;
  let plChanged = false;
  for (const rp of r.playlists || []) {
    if ((S.plRemoved[rp.id] || 0) >= (rp.t || 0)) continue;
    const mine = S.playlists.find((p) => p.id === rp.id);
    const items = (rp.items || []).map((e) => ({ ...e, podArt: e.art }));
    if (!mine) { S.playlists.push({ id: rp.id, name: rp.name, items, t: rp.t || 0 }); plChanged = true; }
    else if ((rp.t || 0) > (mine.t || 0)) { Object.assign(mine, { name: rp.name, items, t: rp.t }); plChanged = true; }
  }
  const nPl = S.playlists.length;
  S.playlists = S.playlists.filter((p) => !((S.plRemoved[p.id] || 0) >= (p.t || 0)));
  if (plChanged || nPl !== S.playlists.length) { touchPlaylists(true); dirty.add('playlists'); dirty.add('plRemoved'); }
  for (const [dev, st] of Object.entries(r.stats || {})) {
    if (dev === S.settings.devId) continue;
    if (!S.statsAll[dev] || (st.t || 0) > (S.statsAll[dev].t || 0)) { S.statsAll[dev] = st; dirty.add('statsAll'); }
  }
  if (r.queue && (r.queue.t || 0) > (S.queueT || 0)) {
    S.queue = (r.queue.items || []).filter((e) => !S.cur || e.id !== S.cur.id).map((e) => ({ ...e, podArt: e.art }));
    S.queueT = r.queue.t;
  }
  const changed = before !== JSON.stringify(syncPayload());
  if (changed) persist('subs', 'eps', 'prog', 'queue', 'removed', 'queueT', 'playlists', 'plRemoved', 'statsAll');
  applyingRemote = false;
  return { fresh, changed };
}
async function syncNow(manual) {
  if (!S.sync.token || syncing) return;
  syncing = true; if (sheet?.type === 'sync') renderSheet();
  try {
    let remote = null;
    if (S.sync.gistId) {
      try {
        const g = await gh('/gists/' + S.sync.gistId);
        const f = g.files?.[SYNC_FILE];
        remote = f ? JSON.parse(f.truncated ? await (await fetchTimeout(f.raw_url, 20000)).text() : f.content) : null;
      } catch (e) { if (e.missing) S.sync.gistId = ''; else throw e; }
    }
    if (!S.sync.gistId) {
      const list = await gh('/gists?per_page=100');
      const found = list.find((g) => g.description === SYNC_DESC && g.files?.[SYNC_FILE]);
      if (found) {
        S.sync.gistId = found.id;
        const g = await gh('/gists/' + found.id);
        const f = g.files[SYNC_FILE];
        remote = JSON.parse(f.truncated ? await (await fetchTimeout(f.raw_url, 20000)).text() : f.content);
      }
    }
    const res = remote ? mergeRemote(remote) : { fresh: [], changed: false };
    const out = JSON.stringify(syncPayload());
    if (!S.sync.gistId) {
      const g = await gh('/gists', { method: 'POST', body: JSON.stringify({ description: SYNC_DESC, public: false, files: { [SYNC_FILE]: { content: out } } }) });
      S.sync.gistId = g.id;
    } else if (syncDirty || !remote || res.changed) {
      await gh('/gists/' + S.sync.gistId, { method: 'PATCH', body: JSON.stringify({ files: { [SYNC_FILE]: { content: out } } }) });
    }
    syncDirty = false;
    S.sync.last = Date.now(); S.sync.error = '';
    persist('sync');
    if (res.changed) { render(); updateMini(); }
    if (res.fresh.length) refreshAll(true);
    if (manual) toast(res.changed ? 'Sincronizzato: dati aggiornati dagli altri dispositivi' : 'Sincronizzato');
  } catch (e) {
    S.sync.error = e.message || 'Sincronizzazione non riuscita';
    persist('sync');
    if (manual) toast(S.sync.error, 4500);
  }
  syncing = false;
  if (sheet?.type === 'sync') renderSheet();
}
document.addEventListener('visibilitychange', () => {
  if (!S.sync.token) return;
  if (document.hidden) { if (syncDirty) syncNow(false); } else scheduleSync(500);
});
setInterval(() => { if (!document.hidden) syncNow(false); }, 180000);

(async function start() {
  await load(); migrateQueue();
  if (IS_APP) {
    restoreNative(); readNativeSleep(); mergeAutoDownloads(); if (window.PodGBAndroid.previewFrom) window.PodGBAndroid.previewFrom(previewFrom()); if (window.PodGBAndroid.previewMix) window.PodGBAndroid.previewMix(previewMix());
    setTimeout(() => autoCheckUpdate(), 4000);
    if (HAS_FX) window.PodGBAndroid.setAudioOpts(!!S.settings.boost, !!S.settings.skipSil);
    if (HAS_EQ) { window.PodGBAndroid.setLevel(!!S.settings.level); window.PodGBAndroid.setEq(!!S.settings.eqOn, S.settings.eqLv || ''); }
    if (window.PodGBAndroid.autoDl) window.PodGBAndroid.autoDl(Object.keys(S.settings.autoDl || {}).length > 0);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { mergeAutoDownloads(); readNativeSleep(); takePendingQueue(); } });
    if (HAS_NOTIF) window.PodGBAndroid.notifyNew(anyNotif());
  }
  if (IS_APP && S.settings.remoteHost && window.PodGBAndroid.remoteHost) window.PodGBAndroid.remoteHost(true);
  scheduleSync(1500);
  go(S.subs.length ? 'new' : 'search');
  updateMini();
  appReady = true; takeNativeImport(); takePendingQueue();
  setTimeout(autoBackup, 8000);
  const stale = S.subs.some((s) => Date.now() - (s.lastFetched || 0) > 3600000);
  if (stale && navigator.onLine !== false) refreshAll(true);
})();
