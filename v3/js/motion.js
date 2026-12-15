/* ==========================================================================
   Interconsulta Audit AG – Bewegung und Effekte
   Prüf-Linse im Hero, Laufband, Statement-Scrub, horizontale Chronik,
   Zähler, eigener Cursor, magnetische Knöpfe, Intro, Header-Verhalten.
   Alles bleibt ohne Animation vollständig nutzbar (reduzierte Bewegung).
   ========================================================================== */

const root = document.documentElement;
const reducedMQ = matchMedia('(prefers-reduced-motion: reduce)');
const fineMQ = matchMedia('(hover: hover) and (pointer: fine)');
const wideMQ = matchMedia('(min-width: 768px)');

export const prefersReducedMotion = () => reducedMQ.matches;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

let ui = {};
let started = false;
let ready = false;
const revealedSections = new Set();

/* ------------------------------------------------------------------ */
/* Intro: nur beim ersten Besuch, ohne Deep-Link, ohne reduzierte Bew. */
/* ------------------------------------------------------------------ */
function runIntro() {
  if (!root.classList.contains('intro-run')) return markReady();
  try { sessionStorage.setItem('ic-intro', '1'); } catch (e) { /* privat */ }
  requestAnimationFrame(() => root.classList.add('intro-play'));
  setTimeout(markReady, 1250);
  setTimeout(() => root.classList.remove('intro-run', 'intro-play'), 2100);
}
function markReady() {
  if (ready) return;
  ready = true;
  root.classList.add('ready');
  $$('.hero .reveal, .hero .split').forEach((el) => el.classList.add('is-in'));
  stamp.schedule();
}

/* ------------------------------------------------------------------ */
/* Reveals, Zähler, aktive Navigation                                  */
/* ------------------------------------------------------------------ */
let revealIO = null;
let countIO = null;
let navIO = null;

function setupObservers() {
  revealIO?.disconnect();
  countIO?.disconnect();
  navIO?.disconnect();
  const calm = prefersReducedMotion();
  root.classList.toggle('motion-ok', !calm);

  const targets = $$('.reveal, .split').filter((el) => !el.closest('.hero'));
  if (calm || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'));
  } else {
    revealIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('is-in');
          const sec = e.target.closest('[data-section]');
          if (sec) revealedSections.add(sec.dataset.section);
          revealIO.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.01 }
    );
    targets.forEach((el) => {
      const sec = el.closest('[data-section]')?.dataset.section;
      if (sec && revealedSections.has(sec)) el.classList.add('is-in');
      else revealIO.observe(el);
    });
  }
  if (ready) $$('.hero .reveal, .hero .split').forEach((el) => el.classList.add('is-in'));

  // Zähler: Endwert steht bereits im HTML; nur bei Bewegung hochzählen
  if (!calm && 'IntersectionObserver' in window) {
    countIO = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        countUp(e.target);
        countIO.unobserve(e.target);
      }
    }, { threshold: 0.6 });
    $$('.count').forEach((el) => {
      const sec = el.closest('[data-section]')?.dataset.section;
      if (!(sec && revealedSections.has(sec))) countIO.observe(el);
    });
  }

  navIO = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const key = e.target.dataset.section;
        $$('[data-nav]').forEach((a) => {
          if (a.dataset.nav === key) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      }
    },
    { rootMargin: '-45% 0px -54% 0px' }
  );
  $$('[data-section]').forEach((s) => navIO.observe(s));
}

function countUp(el) {
  const to = Number(el.dataset.to);
  const from = Number(el.dataset.from || 0);
  const dur = 1500;
  const t0 = performance.now();
  const step = (now) => {
    const p = clamp((now - t0) / dur);
    el.textContent = String(Math.round(lerp(from, to, easeOutExpo(p))));
    if (p < 1) requestAnimationFrame(step);
  };
  el.textContent = String(from);
  requestAnimationFrame(step);
}

/* ------------------------------------------------------------------ */
/* Prüfstempel: knallt nach der Korrektur auf den Titel,               */
/* danach stempeln Besucher selbst (Klick, Tippen oder Knopf)          */
/* ------------------------------------------------------------------ */
const STAMP_MAX = 9;
const stamp = {
  stage: null, layer: null, main: null, done: false, timer: 0, n: 0,

  bind() {
    this.stage = $('.hero__stage');
    this.layer = $('.stamps');
    this.main = $('.stamp-main');
    clearTimeout(this.timer);
    if (!this.main) return;
    // Nach Sprachwechsel: Stempel ist schon da, ohne erneuten Aufprall
    if (this.done) this.main.classList.add('is-on');
    else if (ready) this.schedule();
  },

  schedule() {
    if (this.done || !this.main) return;
    const calm = prefersReducedMotion();
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.slam(this.main, true), calm ? 300 : 2300);
  },

  /** Aufprall: von oben auf das Papier, kurzer Rückfedern, Bühne zittert. */
  slam(el, isMain = false) {
    if (isMain) this.done = true;
    el.classList.add('is-on');
    if (prefersReducedMotion() || !el.animate) {
      el.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
      return;
    }
    const rot = getComputedStyle(el).getPropertyValue('--rot').trim() || '-12deg';
    const tf = (s, r = rot) => `translate(-50%, -50%) rotate(${r}) scale(${s})`;
    el.animate(
      [
        { transform: tf(2.2, `calc(${rot} - 9deg)`), opacity: 0, filter: 'blur(8px)', easing: 'cubic-bezier(0.55, 0, 1, 0.45)' },
        { offset: 0.5, transform: tf(0.93), opacity: 1, filter: 'blur(0px)', easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        { offset: 0.72, transform: tf(1.035) },
        { transform: tf(1), opacity: 1, filter: 'blur(0px)' },
      ],
      { duration: isMain ? 640 : 460, fill: 'both' }
    );
    const hit = (isMain ? 640 : 460) * 0.5;
    this.stage?.animate(
      [
        { transform: 'translate(0, 0)' },
        { transform: `translate(${isMain ? 5 : 2}px, ${isMain ? 4 : 2}px)` },
        { transform: `translate(${isMain ? -4 : -2}px, ${isMain ? -2 : -1}px)` },
        { transform: 'translate(1px, 1px)' },
        { transform: 'translate(0, 0)' },
      ],
      { duration: isMain ? 300 : 200, delay: hit, easing: 'ease-out' }
    );
  },

  /** Neuer Abdruck an einer Stelle der Bühne (Koordinaten relativ zur Bühne). */
  at(x, y) {
    if (!this.layer) return;
    const words = ui.stampWords || [];
    const word = words[this.n % Math.max(words.length, 1)] || '✓';
    this.n++;
    const el = document.createElement('div');
    el.className = 'stamp-mark';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty('--rot', `${Math.round(Math.random() * 34 - 20)}deg`);
    el.innerHTML = ui.stampSVG(word);
    this.layer.append(el);
    this.slam(el);
    const marks = this.layer.children;
    if (marks.length > STAMP_MAX) {
      const old = marks[0];
      old.classList.add('is-leaving');
      setTimeout(() => old.remove(), 400);
    }
  },

  random() {
    if (!this.stage) return;
    const w = this.stage.clientWidth;
    const h = this.stage.clientHeight;
    this.at(w * (0.15 + Math.random() * 0.7), h * (0.2 + Math.random() * 0.6));
  },
};

/* ------------------------------------------------------------------ */
/* Laufband                                                            */
/* ------------------------------------------------------------------ */
const marquee = {
  track: null, w: 0, x: 0, dir: 1,
  bind() {
    this.track = $('.marquee__track');
    this.measure();
  },
  measure() {
    const g = $('.marquee__group');
    this.w = g ? g.getBoundingClientRect().width : 0;
  },
  frame(dt, velocity) {
    if (!this.track || !this.w) return;
    if (prefersReducedMotion()) {
      this.track.style.transform = 'translate3d(0,0,0)';
      return;
    }
    if (Math.abs(velocity) > 0.02) this.dir = velocity > 0 ? 1 : -1;
    const speed = 0.055 + Math.min(Math.abs(velocity) * 0.9, 2.2);
    this.x -= speed * dt * this.dir;
    if (this.x <= -this.w) this.x += this.w;
    if (this.x > 0) this.x -= this.w;
    const skew = clamp(velocity * -2.2, -7, 7);
    this.track.style.transform = `translate3d(${this.x}px,0,0) skewX(${skew}deg)`;
  },
};

/* ------------------------------------------------------------------ */
/* Statement: Wort für Wort beim Scrollen                              */
/* ------------------------------------------------------------------ */
let words = [];
let statement = null;
function scrubStatement(vh) {
  if (!statement) return;
  if (prefersReducedMotion()) {
    words.forEach((w) => w.classList.add('on'));
    return;
  }
  const r = statement.getBoundingClientRect();
  const p = clamp((vh * 0.82 - r.top) / (r.height + vh * 0.3));
  const n = Math.round(p * words.length);
  for (let i = 0; i < words.length; i++) words[i].classList.toggle('on', i < n);
}

/* ------------------------------------------------------------------ */
/* Chronik: horizontale Fahrt, gesteuert durch vertikales Scrollen     */
/* ------------------------------------------------------------------ */
const chron = {
  el: null, track: null, bar: null, panels: [], dist: 0, p: 0, active: -1,
  bind() {
    this.el = $('.chron');
    this.track = $('.chron__track');
    this.bar = $('.chron__bar span');
    this.panels = $$('.chron__panel');
    this.active = -1;
    this.measure();
    // Tastatur: fokussierte Tafel in den sichtbaren Bereich holen
    this.el?.addEventListener('focusin', (e) => {
      const panel = e.target.closest('.chron__panel');
      if (!panel || !this.pinned()) return;
      const i = this.panels.indexOf(panel);
      const top = this.el.getBoundingClientRect().top + scrollY;
      const range = this.el.offsetHeight - innerHeight;
      window.scrollTo({ top: top + range * (i / Math.max(1, this.panels.length - 1)), behavior: 'instant' });
    });
  },
  pinned() {
    return !prefersReducedMotion() && wideMQ.matches;
  },
  measure() {
    if (!this.track) return;
    root.classList.toggle('chron-pinned', this.pinned());
    this.dist = Math.max(0, this.track.scrollWidth - this.track.parentElement.clientWidth);
  },
  frame(vh) {
    if (!this.el) return;
    if (!this.pinned()) {
      this.track.style.transform = '';
      this.panels.forEach((p) => p.classList.add('is-active'));
      return;
    }
    const r = this.el.getBoundingClientRect();
    const range = Math.max(1, r.height - vh);
    this.p = clamp(-r.top / range);
    this.track.style.transform = `translate3d(${-this.p * this.dist}px,0,0)`;
    if (this.bar) this.bar.style.transform = `scaleX(${this.p})`;
    const idx = Math.round(this.p * (this.panels.length - 1));
    if (idx !== this.active) {
      this.active = idx;
      this.panels.forEach((p, i) => p.classList.toggle('is-active', i <= idx));
    }
  },
};

/* ------------------------------------------------------------------ */
/* Eigener Cursor und magnetische Knöpfe (nur Maus)                    */
/* ------------------------------------------------------------------ */
const cursor = {
  el: null, label: null, x: -100, y: -100, tx: -100, ty: -100, on: false,
  bind() {
    this.el = $('.cursor');
    this.label = $('.cursor__label');
  },
  enabled() {
    return fineMQ.matches && !prefersReducedMotion();
  },
  move(e) {
    this.tx = e.clientX;
    this.ty = e.clientY;
    if (!this.on) {
      this.x = this.tx;
      this.y = this.ty;
      this.on = true;
      root.classList.add('cursor-on');
    }
    const t = e.target instanceof Element ? e.target : null;
    const hot = t?.closest('[data-cursor]');
    if (hot) {
      const kind = hot.dataset.cursor;
      let text = '';
      if (kind === 'toggle') {
        const open = hot.getAttribute('aria-expanded') === 'true' || !!hot.closest('details')?.open;
        text = open ? ui.cursorClose : ui.cursorOpen;
      } else if (kind === 'call') text = ui.cursorCall;
      else if (kind === 'write') text = ui.cursorWrite;
      else if (kind === 'stamp') text = ui.cursorStamp;
      else text = ui.cursorGo;
      if (this.label.textContent !== text) this.label.textContent = text;
      this.el.dataset.state = 'label';
    } else if (t?.closest('a, button, summary, [role="button"]')) {
      this.el.dataset.state = 'hover';
    } else {
      this.el.dataset.state = '';
    }
  },
  frame(dt) {
    if (!this.on) return;
    const k = 1 - Math.exp(-dt / 70);
    this.x = lerp(this.x, this.tx, k);
    this.y = lerp(this.y, this.ty, k);
    this.el.style.transform = `translate3d(${this.x}px, ${this.y}px, 0)`;
  },
};

function magnetic(e) {
  if (!cursor.enabled()) return;
  for (const el of $$('[data-magnetic]')) {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const near = Math.abs(dx) < r.width / 2 + 40 && Math.abs(dy) < r.height / 2 + 40;
    el.style.transform = near ? `translate3d(${dx * 0.22}px, ${dy * 0.32}px, 0)` : '';
    el.classList.toggle('is-magnet', near);
  }
}

/* ------------------------------------------------------------------ */
/* Header, Fortschritt, Nach-oben                                      */
/* ------------------------------------------------------------------ */
let lastY = scrollY;
let velocity = 0;

function chrome(vh, dy) {
  const header = $('.site-header');
  const hH = header.offsetHeight;

  let theme = 'dark';
  for (const el of document.elementsFromPoint(innerWidth / 2, hH + 2)) {
    if (el.closest('.site-header, #menu, .cursor, .progress, .to-top')) continue;
    const themed = el.closest('[data-theme]');
    if (themed) { theme = themed.dataset.theme; break; }
  }
  header.dataset.theme = theme;
  header.dataset.state = scrollY > 8 ? 'scrolled' : 'top';

  // Beim Runterscrollen ausweichen, beim Hochscrollen zurück
  const menuOpen = root.classList.contains('menu-open');
  const ae = document.activeElement;
  const focusInside = header.contains(ae) && ae.matches(':focus-visible');
  if (menuOpen || focusInside || scrollY < vh * 0.6) header.dataset.hidden = 'false';
  else if (dy > 6) header.dataset.hidden = 'true';
  else if (dy < -6) header.dataset.hidden = 'false';

  const max = document.documentElement.scrollHeight - vh;
  $('.progress span').style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;

  const toTop = $('.to-top');
  // im Footer gibt es einen eigenen «Nach oben»-Link
  const footer = $('.site-footer');
  const footerIn = footer && footer.getBoundingClientRect().top < vh * 0.85;
  const show = scrollY > vh * 1.4 && !footerIn;
  if (show && toTop.hidden) {
    toTop.hidden = false;
    requestAnimationFrame(() => toTop.classList.add('is-visible'));
  } else if (!show && !toTop.hidden && toTop.classList.contains('is-visible')) {
    toTop.classList.remove('is-visible');
    clearTimeout(toTop._t);
    toTop._t = setTimeout(() => { if (!toTop.classList.contains('is-visible')) toTop.hidden = true; }, 220);
  }
}

/* ------------------------------------------------------------------ */
/* Uhr (Zürich)                                                        */
/* ------------------------------------------------------------------ */
const clockFmt = new Intl.DateTimeFormat('de-CH', { timeZone: 'Europe/Zurich', hour: '2-digit', minute: '2-digit' });
function tickClock() {
  const s = clockFmt.format(new Date());
  $$('[data-clock]').forEach((el) => { if (el.textContent !== s) el.textContent = s; });
}

/* ------------------------------------------------------------------ */
/* Hauptschleife                                                       */
/* ------------------------------------------------------------------ */
let raf = 0;
let last = performance.now();

function loop(now) {
  raf = requestAnimationFrame(loop);
  const dt = Math.min(64, now - last);
  last = now;
  const vh = innerHeight;
  const dy = scrollY - lastY;
  lastY = scrollY;
  velocity = lerp(velocity, dy / Math.max(dt, 1), 0.18);

  chrome(vh, dy);
  scrubStatement(vh);
  chron.frame(vh);
  marquee.frame(dt, velocity);
  cursor.frame(dt);
}

function start() {
  if (!raf) {
    last = performance.now();
    raf = requestAnimationFrame(loop);
  }
}
function stop() {
  cancelAnimationFrame(raf);
  raf = 0;
}

/* ------------------------------------------------------------------ */
/* Öffentliche Schnittstelle                                           */
/* ------------------------------------------------------------------ */
function bindAll() {
  setupObservers();
  statement = $('[data-scrub]');
  words = statement ? $$('.sw', statement) : [];
  stamp.bind();
  marquee.bind();
  chron.bind();
  cursor.bind();
  tickClock();
}

/** Nach jedem Rendern (Start und Sprachwechsel) aufrufen. */
export function onRendered(ctx = {}) {
  if (ctx.ui) ui = ctx.ui;
  if (!started) return;
  bindAll();
}

export function initMotion(ctx = {}) {
  ui = ctx.ui || ui;
  started = true;
  bindAll();

  addEventListener('resize', () => {
    marquee.measure();
    chron.measure();
  }, { passive: true });
  document.addEventListener('ic:layout', () => requestAnimationFrame(() => chron.measure()));
  document.fonts?.ready.then(() => { marquee.measure(); chron.measure(); });

  // Linse: Maus folgt, Finger ziehen, sonst ruhiges Gleiten
  addEventListener('pointermove', (e) => {
    if (cursor.enabled()) {
      cursor.move(e);
      magnetic(e);
    }
  }, { passive: true });
  document.addEventListener('pointerleave', () => {
    root.classList.remove('cursor-on');
    cursor.on = false;
  });
  // Stempeln: Klick oder Tippen auf die Bühne, oder der Knopf «Selbst stempeln»
  document.addEventListener('click', (e) => {
    const t = e.target instanceof Element ? e.target : null;
    if (!t) return;
    if (t.closest('[data-stamp]')) return stamp.random();
    const st = t.closest('.hero__stage');
    if (!st || t.closest('a, button')) return;
    const r = st.getBoundingClientRect();
    stamp.at(e.clientX - r.left, e.clientY - r.top);
  });

  reducedMQ.addEventListener('change', () => { setupObservers(); chron.measure(); });
  wideMQ.addEventListener('change', () => chron.measure());

  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  setInterval(tickClock, 10000);

  start();
  const go = () => runIntro();
  (document.fonts?.ready ?? Promise.resolve()).then(() => requestAnimationFrame(go));
}
