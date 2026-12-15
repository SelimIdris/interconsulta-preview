/* Interconsulta – Version 10 «Der Haken». Rendering und Verhalten. */
import { t as T, contact, team, puzzle } from './content.js';
import { tick, VB, D } from './tick.js';

const root = document.documentElement;
const lang = root.dataset.lang === 'en' ? 'en' : 'de';
const t = T[lang];
const motion = root.classList.contains('motion-ok');
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const slot = (n) => $(`[data-slot="${n}"]`);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const chf = (v) => {
  const neg = v < 0; const [i, d] = Math.abs(v).toFixed(2).split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, '’') + '.' + d;
};
const label = Object.fromEntries(t.nav);

/* Zeichnen: setzt .is-drawn mit gestaffelter Verzögerung. Safari-Kick danach. */
function draw(els, step = 90, base = 0) {
  els.forEach((el, i) => {
    el.style.setProperty('--tdl', `${base + i * step}ms`);
    requestAnimationFrame(() => el.classList.add('is-drawn'));
    setTimeout(() => { el.style.opacity = '0.999'; requestAnimationFrame(() => { el.style.opacity = ''; }); }, base + i * step + 900);
  });
}
function undraw(els) { els.forEach((el) => el.classList.remove('is-drawn')); }

const lockup = (cls = '') => `<span class="lockup ${cls}">${tick('lockup__tick')}<span class="lockup__word">Interconsulta<small>Audit AG</small></span></span>`;
const kicker = (s, n) => `<p class="kicker"><span class="kicker__n">${n}</span>${esc(s)}</p>`;
const lines = (arr, cls = '') => arr.map((l, i) => `<span class="line ${cls}" style="--i:${i}"><span>${esc(l)}</span></span>`).join('');

/* ------------------------------------------------------------------ */
document.title = t.title;
slot('skip').textContent = t.ui.skip;

slot('intro').innerHTML = `<div class="intro__stage">${tick('intro__tick', true)}<p class="intro__word">Interconsulta <span>Audit AG</span></p></div>`;

slot('header').innerHTML = `
  <div class="header__inner">
    <a class="header__home" href="#home" aria-label="${esc(t.ui.home)}">${lockup()}</a>
    <nav class="header__nav" aria-label="${esc(t.ui.nav)}"><ul>${t.menuNav.map((id) => `<li><a href="#${id}">${esc(label[id])}</a></li>`).join('')}</ul></nav>
    <div class="header__tools">
      <p class="counter" aria-live="off"><span class="counter__box">${tick('', true)}</span><span class="counter__txt"><b data-count>0</b>/${t.nav.length} <span class="counter__lbl">${esc(t.ui.checked)}</span></span></p>
      <div class="langs" role="group" aria-label="${esc(t.ui.lang)}">
        <a href="?lang=de" data-lang="de" ${lang === 'de' ? 'aria-current="true"' : ''} lang="de-CH">DE</a><a href="?lang=en" data-lang="en" ${lang === 'en' ? 'aria-current="true"' : ''} lang="en">EN</a>
      </div>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu"><span>${esc(t.ui.menu)}</span><i aria-hidden="true"></i></button>
    </div>
  </div>`;

slot('menu').innerHTML = `
  <nav aria-label="${esc(t.ui.nav)}"><ol>${t.menuNav.map((id, i) => `<li style="--i:${i}"><a href="#${id}"><span>0${i + 1}</span>${esc(label[id])}</a></li>`).join('')}</ol></nav>
  <p class="menu__foot"><a href="${contact.phoneHref}">${contact.phoneDisplay}</a><a href="mailto:${contact.email}">${contact.email}</a></p>`;

slot('rail').setAttribute('aria-label', t.ui.protocol);
slot('rail').innerHTML = `<ol>${t.nav.map(([id, l], i) => `<li data-rail="${id}"><a href="#${id}"><span class="rail__box">${tick('', true)}</span><span class="rail__label"><span>0${i + 1}</span> ${esc(l)}</span></a></li>`).join('')}</ol>`;

/* Hero */
slot('hero').setAttribute('aria-labelledby', 'hero-title');
slot('hero').innerHTML = `
  <div class="hero__layer" aria-hidden="true"></div>
  <ul class="hero__meta">${t.hero.meta.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
  <h1 class="hero__title" id="hero-title"><span class="line" style="--i:0"><span>${esc(t.hero.title[0])}</span></span><span class="line" style="--i:1"><span>${esc(t.hero.title[1])}<span class="hero__tick">${tick('', true)}</span></span></span></h1>
  <div class="hero__foot">
    <p class="hero__answer"><span>${esc(t.hero.answer)}</span></p>
    <div class="hero__copy">
      <p>${esc(t.hero.text)}</p>
      <div class="hero__ctas">
        <a class="btn" href="#kontakt">${esc(t.hero.cta)}</a>
        <a class="btn btn--ghost" href="#probe">${esc(t.hero.cta2)} <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </div>
  <p class="hero__hint" aria-hidden="true"><span class="hero__hint-tick">${tick()}</span><span data-hint>${esc(matchMedia('(pointer: coarse)').matches ? t.hero.hintTouch : t.hero.hint)}</span></p>`;

/* Idee (scroll-gesteuert) */
slot('idea').setAttribute('aria-labelledby', 'idea-title');
slot('idea').innerHTML = `
  <div class="idea__stage">
    <div class="idea__night" aria-hidden="true"></div>
    <div class="idea__big" aria-hidden="true">${tick('', true)}</div>
    <div class="idea__inner">
      ${kicker(t.idea.kicker, '02')}
      <h2 class="idea__title" id="idea-title">${t.idea.title.map((l, i) => `<span class="idea__l" data-at="${[0, 0.16, 0.3][i]}">${esc(l)}</span>`).join(' ')}</h2>
      <ol class="idea__words">${t.idea.words.map((w, i) => `<li data-at="${0.56 + i * 0.12}"><span class="idea__wt">${tick('', true)}</span><dfn>${esc(w.w)}</dfn><p>${esc(w.d)}</p></li>`).join('')}</ol>
    </div>
  </div>`;

/* Leistungen */
const S = t.services;
slot('services').setAttribute('aria-labelledby', 'svc-title');
slot('services').innerHTML = `
  <div class="wrap">
    <header class="sec-head" data-reveal>
      ${kicker(S.kicker, '03')}
      <h2 class="h2" id="svc-title">${esc(S.title)}</h2>
      <p class="lead">${esc(S.lead)}</p>
    </header>
    <ol class="svc">${S.list.map((s, i) => `
      <li class="svc__row" data-reveal>
        <h3><button class="svc__head" type="button" aria-expanded="false" aria-controls="svc-p${i}" id="svc-b${i}">
          <span class="svc__box">${tick('', true)}</span>
          <span class="svc__n">0${i + 1}</span>
          <span class="svc__title">${esc(s.title)}</span>
          <span class="svc__kw">${esc(s.keywords)}</span>
          <span class="svc__more"><span class="svc__more-t">${esc(S.more)}</span><i aria-hidden="true"></i></span>
        </button></h3>
        <div class="svc__panel" id="svc-p${i}" role="region" aria-labelledby="svc-b${i}"><div class="svc__pin">
          <p class="svc__intro">${esc(s.intro)}</p>
          <ul class="svc__items">${s.items.map((it) => `<li>${tick('', true)}<span>${esc(it)}</span></li>`).join('')}</ul>
        </div></div>
      </li>`).join('')}
    </ol>
    <p class="svc__note" data-reveal>${esc(S.independence)}</p>
  </div>`;

/* Die Probe */
const P = t.probe;
const stated = puzzle.total;
slot('probe').setAttribute('aria-labelledby', 'probe-title');
slot('probe').innerHTML = `
  <div class="wrap probe__grid">
    <header class="sec-head probe__head" data-reveal>
      ${kicker(P.kicker, '04')}
      <h2 class="h2" id="probe-title">${esc(P.title)}</h2>
      <p class="lead">${esc(P.lead)}</p>
      <button class="link-btn" type="button" data-hint-btn aria-expanded="false" aria-controls="probe-hint">${esc(P.hintBtn)}</button>
      <p class="probe__hint" id="probe-hint" hidden>${esc(P.hint)}</p>
      <p class="probe__tries" data-tries aria-live="polite"></p>
    </header>
    <div class="sheet" data-reveal>
      <div class="sheet__paper">
        <p class="sheet__cap"><span>${esc(P.sheet)}</span><span>${P.chf}</span></p>
        <ol class="sheet__rows">${puzzle.rows.map((r, i) => `
          <li><button class="sheet__row" type="button" data-row="${i}">
            <span class="sheet__lbl">${esc(r[lang])}</span>
            <span class="sheet__val"><span class="sheet__num">${chf(r.v)}</span>${r.truth ? `<span class="sheet__fix">${chf(r.truth)}</span><svg class="sheet__ring" viewBox="0 0 120 44" aria-hidden="true"><path pathLength="1" d="M8 24C9 9 44 4 70 5c27 1 46 7 45 19-1 13-30 17-58 16C27 39 5 35 7 21 9 10 30 6 52 5"/></svg>` : ''}</span>
            <span class="sheet__mark">${tick('', true)}<span class="sheet__ok">${esc(P.ok)}</span></span>
          </button></li>`).join('')}
        </ol>
        <dl class="sheet__sum">
          <div><dt>${esc(P.computed)}</dt><dd data-computed></dd></div>
          <div class="sheet__stated"><dt>${esc(P.stated)}</dt><dd>${chf(stated)}</dd></div>
          <div class="sheet__diff"><dt>${esc(P.diff)}</dt><dd><span data-diff></span><span class="sheet__difftick">${tick('', true)}</span></dd></div>
        </dl>
        <p class="sheet__note">${esc(P.note)}</p>
      </div>
      <div class="probe__result" data-result hidden>
        <p class="probe__found">${esc(P.found)}</p>
        <p>${esc(P.foundText)}</p>
        <p class="probe__moral">${esc(P.moral)}</p>
        <button class="btn btn--ghost" type="button" data-again>${esc(P.again)}</button>
      </div>
    </div>
  </div>`;

/* Portrait */
const PO = t.portrait;
slot('portrait').setAttribute('aria-labelledby', 'po-title');
slot('portrait').innerHTML = `
  <div class="wrap">
    <header class="sec-head sec-head--wide" data-reveal>
      ${kicker(PO.kicker, '05')}
      <h2 class="h2 h2--xl" id="po-title">${PO.title.map((l) => `<span>${esc(l)}</span>`).join(' ')}</h2>
    </header>
    <div class="po__cols">
      <p class="po__statement" data-reveal>${esc(PO.statement)}</p>
      <ul class="po__figs" data-reveal>${PO.figures.map(([v, l]) => `<li>${tick('', true)}<strong${v.length > 8 ? ' class="is-small"' : ''}>${esc(v)}</strong><span>${esc(l)}</span></li>`).join('')}</ul>
    </div>
  </div>
  <div class="chron" data-reveal>
    <div class="wrap">
      <h3 class="chron__lbl">${esc(PO.timelineLabel)}</h3>
      <ol class="chron__list">${PO.timeline.map(([y, h, x], i) => `<li style="--i:${i}"><span class="chron__tick">${tick('', true)}</span><span class="chron__y">${esc(y)}</span><h4>${esc(h)}</h4><p>${esc(x)}</p></li>`).join('')}</ol>
    </div>
  </div>
  <div class="wrap clients" data-reveal>
    <h3 class="clients__t">${esc(PO.clientsTitle)}</h3>
    <ul class="clients__list">${PO.clients.map((c) => `<li>${tick('', true)}<span>${esc(c)}</span></li>`).join('')}</ul>
  </div>`;

/* Team */
const TE = t.team;
slot('team').setAttribute('aria-labelledby', 'team-title');
slot('team').innerHTML = `
  <div class="wrap">
    <header class="sec-head sec-head--wide" data-reveal>
      ${kicker(TE.kicker, '06')}
      <h2 class="h2" id="team-title">${esc(TE.title)}</h2>
      <p class="lead">${esc(TE.body)}</p>
    </header>
    <ul class="people" data-reveal>${team.map((p, i) => `<li style="--i:${i}"><div class="people__img" style="background-position:${p.photo} center"></div><p class="people__name">${esc(p.name)}</p>${p.role[lang] ? `<p class="people__role">${esc(p.role[lang])}</p>` : ''}</li>`).join('')}</ul>
    <p class="people__note">${esc(TE.notice)}</p>
    <ul class="stats" data-reveal>${TE.stats.map(([v, l]) => `<li><strong>${esc(v)}</strong><span>${esc(l)}</span></li>`).join('')}</ul>
  </div>`;

/* Jobs */
const J = t.jobs;
slot('jobs').setAttribute('aria-labelledby', 'jobs-title');
slot('jobs').innerHTML = `
  <div class="wrap jobs__grid">
    <div data-reveal>${kicker(J.kicker, '07')}<h2 class="h2 h2--xl" id="jobs-title">${J.title.map((l) => `<span>${esc(l)}</span>`).join(' ')}</h2></div>
    <div class="jobs__body" data-reveal><p>${esc(J.body)}</p><a class="btn" href="mailto:${contact.email}?subject=${encodeURIComponent(J.subject)}">${esc(J.cta)}</a></div>
    <div class="jobs__hook" aria-hidden="true">${tick('', true)}</div>
  </div>`;

/* Kontakt: Vermerk */
const C = t.contact;
const today = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'de-CH', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
const stampText = C.stamp;
slot('contact').setAttribute('aria-labelledby', 'ct-title');
slot('contact').innerHTML = `
  <div class="wrap">
    <div data-reveal>${kicker(C.kicker, '08')}</div>
    <article class="doc" data-reveal>
      <header class="doc__head">
        ${lockup('lockup--doc')}
        <p class="doc__addr">${contact.street}<br>${contact.postal}</p>
      </header>
      <h2 class="doc__title" id="ct-title">${esc(C.docLabel)}</h2>
      <p class="doc__to">${esc(C.docTo)}</p>
      <div class="doc__body"><p>${esc(C.p1)}</p><p>${esc(C.p2)}</p><p class="doc__rec">${esc(C.p3)}</p></div>
      <div class="doc__signs">
        <p class="doc__place">${esc(C.place)}, ${esc(today)}</p>
        <p class="doc__sign">${esc(C.sign)}</p>
      <div class="stamp" aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <defs>
              <filter id="ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.1 0 0 0 1.32" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>
              <path id="stamp-path" d="M100 100m-79 0a79 79 0 1 1 158 0a79 79 0 1 1-158 0"/>
            </defs>
            <g filter="url(#ink)">
              <circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" stroke-width="5"/>
              <circle cx="100" cy="100" r="65" fill="none" stroke="currentColor" stroke-width="1.6"/>
              <text><textPath href="#stamp-path" textLength="494" lengthAdjust="spacing">${esc(stampText)}</textPath></text>
              <g transform="translate(62 54) scale(0.84)"><path d="${D}" fill="currentColor"/></g>
            </g>
          </svg>
        </div>
      </div>
      <div class="doc__encl">
        <h3>${esc(C.enclosures)}</h3>
        <ul>
          <li><span>${esc(C.phone)}</span><a href="${contact.phoneHref}">${contact.phoneDisplay}</a></li>
          <li><span>${esc(C.email)}</span><a href="mailto:${contact.email}">${contact.email}</a></li>
          <li><span>${esc(C.address)}</span><address>${contact.company}, ${contact.street}, ${contact.postal}</address><button class="link-btn" type="button" data-copy>${esc(C.copy)}</button></li>
        </ul>
      </div>
    </article>
  </div>`;

/* Fuss */
const F = t.footer;
slot('footer').innerHTML = `
  <div class="wrap footer__grid">
    <div class="footer__brand">${lockup('lockup--lg')}<p class="footer__claim">${F.claim.map((c) => `<span>${esc(c)}</span>`).join(' ')}</p></div>
    <nav class="footer__nav" aria-label="${esc(t.ui.nav)}"><ul>${t.menuNav.map((id) => `<li><a href="#${id}">${esc(label[id])}</a></li>`).join('')}</ul></nav>
    <div class="footer__contact"><p>${contact.company}<br>${contact.street}<br>${contact.postal}</p><p><a href="${contact.phoneHref}">${contact.phoneDisplay}</a><br><a href="mailto:${contact.email}">${contact.email}</a></p></div>
  </div>
  <div class="wrap footer__logo"><a href="logo/${lang === 'en' ? '?lang=en' : ''}">${esc(F.logo)}</a></div>
  <div class="wrap footer__base"><p>${esc(F.proto)}</p><p>${esc(F.legal)}</p><a href="#home">${esc(F.top)} ↑</a></div>`;

/* ================================================================== */
/* Sprache */
$$('.langs a').forEach((a) => a.addEventListener('click', () => { try { localStorage.setItem('ic-lang', a.dataset.lang); } catch (e) { /* egal */ } }));

/* Intro */
function startPage() {
  root.classList.add('is-ready');
  if (!motion) return;
  setTimeout(() => draw([$('.hero__tick .tick')]), 650);
  setTimeout(() => draw([$('.hero__hint-tick .tick')].filter(Boolean)), 1600);
}
if (root.classList.contains('intro-run')) {
  const it = $('.intro .tick');
  setTimeout(() => draw([it]), 150);
  let done = false;
  const end = () => {
    if (done) return; done = true;
    try { sessionStorage.setItem('ic10-intro', '1'); } catch (e) { /* egal */ }
    root.classList.add('intro-out');
    setTimeout(startPage, 250);
    setTimeout(() => { root.classList.remove('intro-run', 'intro-out'); }, 1100);
  };
  setTimeout(end, 1900);
  slot('intro').addEventListener('pointerdown', end);
  addEventListener('keydown', end, { once: true });
} else {
  startPage();
}

/* Kopfzeile: Zustand beim Scrollen */
const header = slot('header');
let lastY = scrollY;
function onScrollHeader() {
  const y = scrollY;
  header.classList.toggle('is-scrolled', y > 10);
  const menuOpen = root.classList.contains('menu-open');
  if (!menuOpen) header.classList.toggle('is-hidden', y > lastY && y > 400);
  lastY = y;
}

/* Menü */
const menuBtn = $('.menu-btn');
const menu = slot('menu');
function setMenu(open, kb = false) {
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.firstElementChild.textContent = open ? t.ui.close : t.ui.menu;
  root.classList.toggle('menu-open', open);
  if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open')); if (kb) $('a', menu).focus({ preventScroll: true }); }
  else { menu.classList.remove('is-open'); setTimeout(() => { if (!root.classList.contains('menu-open')) menu.hidden = true; }, 320); }
}
menuBtn.addEventListener('click', (e) => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true', e.detail === 0));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); } });

/* Reveals */
const revealIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target; el.classList.add('is-in'); revealIO.unobserve(el);
    if (el.classList.contains('svc__row')) draw($$('.svc__box .tick', el), 0, 250);
    if (el.classList.contains('po__figs')) draw($$('.tick', el), 140, 200);
    if (el.classList.contains('chron')) draw($$('.chron__tick .tick', el), 260, 300);
    if (el.classList.contains('clients')) draw($$('.tick', el), 80, 200);
  });
}, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
$$('[data-reveal]').forEach((el) => (motion ? revealIO.observe(el) : el.classList.add('is-in')));
if (!motion) $$('.svc__box .tick, .po__figs .tick, .chron .tick, .clients .tick, .jobs__hook .tick, .idea .tick, .hero__tick .tick, .hero__hint-tick .tick').forEach((x) => x.classList.add('is-drawn'));

/* Jobs-Haken: zeichnet beim Erscheinen */
const jobsIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { draw([$('.jobs__hook .tick')]); jobsIO.disconnect(); } }), { threshold: 0.4 });
if (motion) jobsIO.observe(slot('jobs'));

/* Prüfprotokoll: Abschnitte abhaken */
const checked = new Set();
const countEl = $('[data-count]');
const counter = $('.counter');
function check(id) {
  if (checked.has(id)) return;
  checked.add(id);
  const li = $(`[data-rail="${id}"]`);
  if (li) { li.classList.add('is-checked'); draw([$('.tick', li)]); }
  countEl.textContent = checked.size;
  counter.classList.remove('is-bump'); void counter.offsetWidth; counter.classList.add('is-bump');
  if (checked.size === t.nav.length) {
    counter.classList.add('is-done');
    $('.counter__txt').innerHTML = `<b>${esc(t.ui.allChecked)}</b>`;
    draw([$('.counter__box .tick')]);
  }
}
const sections = $$('[data-check]');
const railItems = $$('.rail li');
const checkIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) check(e.target.dataset.check); });
}, { rootMargin: '0px 0px -45% 0px', threshold: 0 });
sections.forEach((s) => checkIO.observe(s));
/* Ganz unten: letzter Abschnitt zählt auch, wenn er kurz ist */
function checkBottom() { if (innerHeight + scrollY >= document.documentElement.scrollHeight - 40) check('kontakt'); }

/* Aktiver Abschnitt im Protokoll */
function activeSection() {
  const mid = innerHeight * 0.4;
  let cur = sections[0];
  for (const s of sections) if (s.getBoundingClientRect().top <= mid) cur = s;
  $$('.rail li').forEach((li) => li.classList.toggle('is-active', li.dataset.rail === cur.dataset.check));
  const zones = [slot('services'), $('.chron'), slot('footer'), ...(ideaP > 0.48 ? [$('.idea__stage')] : [])].map((z) => z.getBoundingClientRect());
  railItems.forEach((li) => {
    const r = li.getBoundingClientRect(); const y = r.top + r.height / 2;
    li.classList.toggle('on-dark', zones.some((z) => z.top <= y && z.bottom >= y));
  });
}

/* Hero: eigene Haken setzen */
const hero = slot('hero');
{
  const cur = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB}" width="26" height="27"><path d="${D}" fill="#a85d1c"/></svg>`;
  hero.style.setProperty('--tick-cursor', `url("data:image/svg+xml,${encodeURIComponent(cur)}") 6 24, crosshair`);
}
const layer = $('.hero__layer');
let placed = 0;
hero.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || e.target.closest('a, button')) return;
  const r = hero.getBoundingClientRect();
  const size = 46 + Math.random() * 40;
  const w = document.createElement('span');
  w.className = 'hero__mine';
  w.style.cssText = `left:${e.clientX - r.left - size * 0.243}px;top:${e.clientY - r.top - size * 0.93}px;width:${size}px;--rot:${(Math.random() * 18 - 11).toFixed(1)}deg`;
  w.innerHTML = tick('', true);
  layer.appendChild(w);
  if (layer.children.length > 40) layer.firstElementChild.remove();
  const svg = $('svg', w); svg.style.setProperty('--td', '380ms');
  draw([svg]);
  placed += 1;
  $('[data-hint]').textContent = t.hero.count(placed);
  $('.hero__hint').classList.add('is-counting');
});

/* Idee: scroll-gesteuerte Bühne */
const idea = slot('idea');
const ideaPen = $('.idea__big .tick__pen');
const ideaAt = $$('[data-at]', idea);
let ideaP = 0;
function onIdea() {
  if (!motion) return;
  const r = idea.getBoundingClientRect();
  const span = idea.offsetHeight - innerHeight;
  const p = Math.min(1, Math.max(0, -r.top / span));
  ideaP = p;
  idea.style.setProperty('--p', p.toFixed(4));
  const d = Math.min(1, p / 0.42);
  ideaPen.style.strokeDashoffset = String(1 - d);
  idea.classList.toggle('is-night', p > 0.48);
  ideaAt.forEach((el) => el.classList.toggle('is-on', p >= +el.dataset.at));
  $$('.idea__words li').forEach((li) => { if (li.classList.contains('is-on')) { const tk = $('.tick', li); if (!tk.classList.contains('is-drawn')) draw([tk]); } });
}
if (motion) { ideaPen.style.strokeDasharray = '1 1'; ideaPen.style.transition = 'none'; }
else { idea.classList.add('is-static', 'is-night'); ideaAt.forEach((el) => el.classList.add('is-on')); }

/* Leistungen: Akkordeon */
$$('.svc__head').forEach((b) => b.addEventListener('click', () => {
  const open = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', String(open));
  const row = b.closest('.svc__row');
  row.classList.toggle('is-open', open);
  $('.svc__more-t', b).textContent = open ? S.less : S.more;
  const ticks = $$('.svc__items .tick', row);
  if (open) draw(ticks, 70, 180); else undraw(ticks);
}));

/* Die Probe */
const probe = slot('probe');
const rows = $$('.sheet__row', probe);
const wrongIdx = puzzle.rows.findIndex((r) => r.truth);
let tries = 0; let solved = false;
function sums() {
  const comp = puzzle.rows.reduce((a, r) => a + (solved && r.truth ? r.truth : r.v), 0);
  $('[data-computed]', probe).textContent = chf(comp);
  const diff = Math.round((stated - comp) * 100) / 100;
  $('[data-diff]', probe).textContent = chf(diff);
  probe.classList.toggle('is-balanced', diff === 0);
}
sums();
rows.forEach((b) => b.addEventListener('click', () => {
  if (solved) return;
  const i = +b.dataset.row;
  if (b.classList.contains('is-ok')) return;
  tries += 1;
  $('[data-tries]', probe).textContent = P.tries(tries);
  if (i !== wrongIdx) {
    b.classList.add('is-ok'); b.setAttribute('aria-label', `${puzzle.rows[i][lang]}: ${P.ok}`);
    draw([$('.sheet__mark .tick', b)]);
    b.classList.add('is-shake-ok');
    return;
  }
  solved = true;
  b.classList.add('is-wrong');
  probe.classList.add('is-solved');
  setTimeout(() => {
    b.classList.add('is-fixed'); sums();
    rows.forEach((r) => { if (!r.classList.contains('is-ok')) r.classList.add('is-ok'); });
    draw(rows.map((r) => $('.sheet__mark .tick', r)).filter((x) => !x.classList.contains('is-drawn')), 70, 0);
    setTimeout(() => draw([$('.sheet__difftick .tick', probe)]), 500);
    const res = $('[data-result]', probe); res.hidden = false; requestAnimationFrame(() => res.classList.add('is-in'));
    slot('status').textContent = `${P.found} ${P.foundText}`;
  }, motion ? 900 : 0);
}));
$('[data-again]', probe).addEventListener('click', () => {
  solved = false; tries = 0;
  rows.forEach((r) => { r.classList.remove('is-ok', 'is-wrong', 'is-fixed', 'is-shake-ok'); r.removeAttribute('aria-label'); });
  undraw($$('.tick', probe));
  probe.classList.remove('is-solved');
  const res = $('[data-result]', probe); res.classList.remove('is-in'); res.hidden = true;
  $('[data-tries]', probe).textContent = '';
  sums();
  rows[0].focus();
});
const hb = $('[data-hint-btn]', probe);
hb.addEventListener('click', () => { const h = $('#probe-hint'); const open = h.hidden; h.hidden = !open; hb.setAttribute('aria-expanded', String(open)); });

/* Kontakt: Stempel + Adresse kopieren */
const doc = $('.doc');
const stampIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { doc.classList.add('is-stamped'); stampIO.disconnect(); } }), { rootMargin: '0px 0px -18% 0px', threshold: 0.3 });
if (motion) stampIO.observe($('.stamp')); else doc.classList.add('is-stamped');
$('[data-copy]').addEventListener('click', async (e) => {
  const txt = `${contact.company}, ${contact.street}, ${contact.postal}`;
  try { await navigator.clipboard.writeText(txt); e.target.textContent = C.copied; slot('status').textContent = C.copied; setTimeout(() => { e.target.textContent = C.copy; }, 2200); } catch (err) { /* still */ }
});

/* Scroll-Schleife */
let ticking = false;
function frame() { ticking = false; onScrollHeader(); onIdea(); activeSection(); checkBottom(); }
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
addEventListener('resize', frame);
frame();
