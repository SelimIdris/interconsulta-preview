/* ==========================================================================
   Interconsulta Audit AG – Seitenlogik
   Darstellung aus content.js, Sprache, Deep-Links, Navigation, Menü,
   Akkordeons, Kopieren/Teilen. Effekte und Bewegung: motion.js
   ========================================================================== */

import {
  LANGS, DEFAULT_LANG, HTML_LANG, sections, services, team, teamPhoto,
  contact, openings, t,
} from './content.js';
import { initMotion, onRendered, prefersReducedMotion } from './motion.js';

/* ------------------------------------------------------------------ */
/* Zustand und Helfer                                                  */
/* ------------------------------------------------------------------ */
const root = document.documentElement;
const state = {
  lang: LANGS.includes(root.dataset.lang) ? root.dataset.lang : DEFAULT_LANG,
  open: new Set(),
};

const $ = (sel, scope = document) => scope.querySelector(sel);
const $$ = (sel, scope = document) => [...scope.querySelectorAll(sel)];
const esc = (v) =>
  String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const pick = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);
const T = () => t[state.lang];
const loc = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v[state.lang] ?? '' : v ?? '');

/** Wörter für Masken-Reveals aufteilen (Text bleibt für Screenreader lesbar). */
const split = (text, offset = 0) =>
  String(text)
    .split(' ')
    .map((w, i) => `<span class="w"><span class="wi" style="--i:${i + offset}">${esc(w)}</span></span>`)
    .join(' ');

/* ------------------------------------------------------------------ */
/* Korrekturbuchung: Redewendung mit durchgestrichenem Wort            */
/* Syntax: [alt|neu]  ·  [-nur streichen]  ·  [+nur einfügen]          */
/* ------------------------------------------------------------------ */
const FIX = /\[([^\]]*)\]/g;
const fixParts = (tok) => {
  if (tok.startsWith('-')) return [tok.slice(1), ''];
  if (tok.startsWith('+')) return ['', tok.slice(1)];
  const [a, b = ''] = tok.split('|');
  return [a, b];
};
/** Endgültiger Wortlaut (für Screenreader, Titel, Teilen). */
const plain = (text) =>
  String(text).replace(FIX, (_, tok) => fixParts(tok)[1]).replace(/\s+/g, ' ').trim();

/** Sichtbare Fassung: Wörter mit Masken-Reveal, Korrekturen mit Prüferstrich. */
function pun(text, offset = 0) {
  let i = offset;
  const words = (chunk) =>
    chunk.replace(/[^\s]+/g, (w) => `<span class="w"><span class="wi" style="--i:${i++}">${esc(w)}</span></span>`);
  let out = '';
  let last = 0;
  String(text).replace(FIX, (m, tok, pos) => {
    out += words(text.slice(last, pos));
    const [oldW, newW] = fixParts(tok);
    const fd = 700 + i * 60;
    if (oldW) out += `<span class="w"><span class="wi" style="--i:${i++}"><span class="fix-old" style="--fd:${fd}ms">${esc(oldW)}</span></span></span>`;
    if (oldW && newW) out += ' ';
    if (newW) out += `<span class="fix-new" style="--fd:${fd}ms">${esc(newW)}</span>`;
    last = pos + m.length;
    return m;
  });
  return out + words(text.slice(last));
}

const sectionSlug = (key, lang = state.lang) => sections.find((s) => s.key === key).slug[lang];
const serviceSlug = (key, lang = state.lang) => services.find((s) => s.key === key).slug[lang];

function resolveHash(hash) {
  const h = decodeURIComponent((hash || '').replace(/^#/, '')).toLowerCase();
  if (!h) return null;
  if (h === 'main') return { type: 'main' };
  for (const s of sections) if (LANGS.some((l) => s.slug[l] === h)) return { type: 'section', key: s.key };
  for (const s of services) if (LANGS.some((l) => s.slug[l] === h)) return { type: 'service', key: s.key };
  return null;
}
const hashFor = (target, lang = state.lang) => {
  if (!target) return '';
  if (target.type === 'section') return sectionSlug(target.key, lang);
  if (target.type === 'service') return serviceSlug(target.key, lang);
  return target.type === 'main' ? 'main' : '';
};
const urlFor = (lang, hash) => {
  // Sprache immer führen; weitere Parameter (z. B. zum Testen) bleiben erhalten
  const q = new URLSearchParams(location.search);
  q.delete('lang');
  const rest = q.toString();
  return `${location.pathname}?lang=${lang}${rest ? '&' + rest : ''}${hash ? '#' + hash : ''}`;
};
const absoluteUrlFor = (lang, hash) => new URL(urlFor(lang, hash), location.href).href;

const sectionHead = (key, copy, { split: doSplit = true } = {}) => `
  <header class="section__head">
    <p class="section__index reveal"><span class="section__dot" aria-hidden="true"></span><span>${esc(copy.index)}</span><span class="section__rule" aria-hidden="true"></span><span>${esc(T().nav[key])}</span></p>
    ${copy.pun
      ? `<h2 class="section__title section__title--pun split" id="${key}-title"><span class="sr-only">${esc(plain(copy.pun))}</span><span aria-hidden="true">${pun(copy.pun)}</span></h2>`
      : `<h2 class="section__title ${doSplit ? 'split' : 'reveal'}" id="${key}-title">${doSplit ? split(copy.title) : esc(copy.title)}</h2>`}
  </header>`;

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */
function renderNav() {
  $('[data-slot="nav"]').innerHTML = sections
    .map((s) => `<li><a class="site-nav__link" href="#${s.slug[state.lang]}" data-nav="${s.key}"><span>${esc(T().nav[s.key])}</span></a></li>`)
    .join('');

  $('[data-slot="menu"]').innerHTML = sections
    .map(
      (s, i) => `<li class="menu__item" style="--i:${i}"><a class="menu__link" href="#${s.slug[state.lang]}" data-nav="${s.key}">
        <span class="menu__num" aria-hidden="true">0${i}</span><span>${esc(T().nav[s.key])}</span></a></li>`
    )
    .join('');

  $('[data-slot="menufoot"]').innerHTML = `
    <a class="menu__contact" href="${contact.phoneHref}">${esc(contact.phoneDisplay)}</a>
    <a class="menu__contact" href="mailto:${contact.email}">${esc(contact.email)}</a>
    <div class="lang-switch lang-switch--menu" role="group" aria-label="${esc(T().ui.langSwitch)}">
      <a class="lang-switch__link" data-lang-link="de" hreflang="de-CH" lang="de-CH" href="?lang=de">Deutsch</a>
      <a class="lang-switch__link" data-lang-link="en" hreflang="en" lang="en" href="?lang=en">English</a>
    </div>`;
}

/* ------------------------------------------------------------------ */
/* Abschnitte                                                          */
/* ------------------------------------------------------------------ */
/** Runder Prüfstempel als SVG. Wort in der Mitte, Umschrift im Kreis, heutiges Datum. */
let stampUid = 0;
export function stampSVG(word, ring, locale) {
  const id = `st${++stampUid}`;
  const date = new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date());
  return `<svg class="stamp-svg" viewBox="0 0 200 200" focusable="false">
    <defs><path id="${id}" d="M100,100 m-71,0 a71,71 0 1,1 142,0 a71,71 0 1,1 -142,0"/></defs>
    <g filter="url(#ink)">
      <circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" stroke-width="5"/>
      <circle cx="100" cy="100" r="85" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="100" cy="100" r="56" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <text class="stamp-svg__ring"><textPath href="#${id}" startOffset="0" textLength="440" lengthAdjust="spacing">${esc(ring.toUpperCase())}</textPath></text>
      <line x1="38" y1="82" x2="162" y2="82" stroke="currentColor" stroke-width="1.6"/>
      <line x1="38" y1="122" x2="162" y2="122" stroke="currentColor" stroke-width="1.6"/>
      <text class="stamp-svg__word" x="100" y="110" text-anchor="middle" textLength="${Math.min(118, 14 * word.length)}" lengthAdjust="spacingAndGlyphs">${esc(word.toUpperCase())}</text>
      <text class="stamp-svg__date" x="100" y="141" text-anchor="middle">${esc(date)}</text>
    </g>
  </svg>`;
}

/** Texte und Helfer für motion.js (inkl. Stempel der aktuellen Sprache). */
function motionUI() {
  const st = T().hero.stamp;
  return { ...T().ui, stampWords: st.words, stampSVG: (word) => stampSVG(word, st.ring, st.locale) };
}

function renderHero() {
  const c = T().hero;
  const title = (withId) => `
    <${withId ? 'h1' : 'p'} class="hero__title split" ${withId ? 'id="hero-title"' : ''}>
      ${withId ? `<span class="sr-only">${esc(plain(c.title.join(' ')))}</span>` : ''}
      <span class="hero__line" aria-hidden="true">${pun(c.title[0])}</span>
      <span class="hero__line hero__line--2" aria-hidden="true">${pun(c.title[1], 4)}</span>
    </${withId ? 'h1' : 'p'}>`;
  return `
    <div class="hero__meta">
      <span class="hero__meta-item reveal" style="--d:100ms">${esc(c.metaLeft)}</span>
      <span class="hero__meta-item reveal" style="--d:160ms">${esc(c.metaCenter)}</span>
      <span class="hero__meta-item hero__clock reveal" style="--d:220ms" aria-hidden="true"><span class="hero__pulse"></span>${esc(T().ui.localTime)} <span data-clock>--:--</span></span>
    </div>
    <div class="hero__stage" data-cursor="stamp">
      <div class="hero__layer hero__layer--base">${title(true)}</div>
      <div class="stamps" aria-hidden="true"></div>
      <div class="stamp-spot">
        <div class="stamp-main" aria-hidden="true">${stampSVG(c.stamp.main, c.stamp.ring, c.stamp.locale)}</div>
        <button class="stamp-hint" type="button" data-stamp data-fk="stamp">${esc(c.stamp.hint)}</button>
      </div>
    </div>
    <div class="hero__foot">
      <div class="hero__intro">
        <p class="hero__positioning reveal" style="--d:520ms">${esc(c.positioning)}</p>
        <p class="hero__sentence reveal" style="--d:600ms">${esc(c.sentence)}</p>
      </div>
      <div class="hero__actions reveal" style="--d:680ms">
        <a class="btn btn--primary" href="#${sectionSlug('contact')}" data-fk="hero-cta-1" data-magnetic data-cursor="go"><span class="btn__label">${esc(c.ctaPrimary)}</span><span class="btn__arrow" aria-hidden="true">→</span></a>
        <a class="btn btn--quiet" href="#${sectionSlug('services')}" data-fk="hero-cta-2" data-magnetic data-cursor="go"><span class="btn__label">${esc(c.ctaSecondary)}</span></a>
      </div>
      <a class="hero__scroll reveal" style="--d:760ms" href="#${sectionSlug('portrait')}" data-fk="hero-scroll"><span>${esc(c.scroll)}</span><span class="hero__scroll-line" aria-hidden="true"></span></a>
    </div>`;
}

function renderMarquee() {
  const items = T().marquee.map((x) => `<span class="marquee__item">${esc(x)}</span><span class="marquee__star">✳</span>`).join('');
  return `<div class="marquee__track"><div class="marquee__group">${items}</div><div class="marquee__group">${items}</div><div class="marquee__group">${items}</div></div>`;
}

function renderPortrait() {
  const c = T().portrait;
  const words = c.statement.split(' ').map((w) => `<span class="sw">${esc(w)}</span>`).join(' ');
  const figures = c.figures
    .map((f, i) => {
      const val = f.text
        ? `<span class="figures__text">${esc(f.text)}</span>`
        : `<span class="count" data-to="${f.value}" data-from="${f.from ?? 0}">${f.value}</span>${f.suffix ? `<span class="figures__suffix">${esc(f.suffix)}</span>` : ''}`;
      return `<div class="figures__item reveal" style="--d:${[0, 80, 140, 200][i]}ms"><dt>${esc(f.label)}</dt><dd>${val}</dd></div>`;
    })
    .join('');
  const panels = c.timeline
    .map(
      (e, i) => `
      <li class="chron__panel" data-anchor-key="time:${i}" style="--n:${i}">
        <span class="chron__year" aria-hidden="true">${esc(e.year)}</span>
        <div class="chron__body">
          <h3 class="chron__title"><span class="sr-only">${esc(e.year)}: </span>${esc(e.title)}</h3>
          <p class="chron__text">${esc(e.text)}</p>
          ${i === c.timeline.length - 1
            ? `<details class="disclosure" data-fk="clients">
                <summary class="disclosure__summary" data-cursor="toggle"><span>${esc(c.clientsTitle)}</span><span class="disclosure__icon" aria-hidden="true"></span></summary>
                <ul class="disclosure__list">${c.clients.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
              </details>`
            : ''}
        </div>
      </li>`
    )
    .join('');

  return `
    <div class="section__inner portrait__grid">
      ${sectionHead('portrait', c)}
      <p class="statement" data-scrub>${words}</p>
      <dl class="figures">${figures}</dl>
    </div>
    <div class="chron" data-theme="peacock" data-anchor-key="chron">
      <div class="chron__sticky">
        <p class="chron__label"><span class="section__dot" aria-hidden="true"></span>${esc(c.timelineLabel)}</p>
        <ol class="chron__track" role="list">${panels}</ol>
        <div class="chron__bar" aria-hidden="true"><span></span></div>
      </div>
    </div>`;
}

function renderServices() {
  const c = T().services;
  const items = services
    .map((s, i) => {
      const open = state.open.has(s.key);
      return `
      <div class="acc" id="${s.slug[state.lang]}" data-anchor-key="service:${s.key}" data-service="${s.key}" ${open ? 'data-open' : ''}>
        <h3 class="acc__heading">
          <button class="acc__trigger" type="button" id="acc-${s.key}-btn" aria-expanded="${open}" aria-controls="acc-${s.key}-panel" data-fk="acc-${s.key}" data-cursor="toggle">
            <span class="acc__num" aria-hidden="true">0${i + 1}</span>
            <span class="acc__title"><span class="acc__title-inner">${esc(loc(s.title)).replace('Unternehmensberatung', 'Unternehmens&shy;beratung').replace('Wirtschaftsprüfung', 'Wirtschafts&shy;prüfung')}</span></span>
            <span class="acc__keywords">${esc(loc(s.keywords))}</span>
            <span class="acc__icon" aria-hidden="true"></span>
          </button>
        </h3>
        <div class="acc__panel" id="acc-${s.key}-panel" role="region" aria-labelledby="acc-${s.key}-btn" ${open ? '' : 'hidden="until-found"'}>
          <div class="acc__clip">
            <div class="acc__inner">
              ${s.pun ? `<p class="acc__pun">${esc(loc(s.pun))}</p>` : ''}
              <p class="acc__intro">${esc(loc(s.intro))}</p>
              <div class="acc__detail">
                <ul class="acc__list">${loc(s.items).map((x, j) => `<li data-anchor-key="item:${s.key}:${j}"><span class="acc__li-num" aria-hidden="true">${String(j + 1).padStart(2, '0')}</span><span>${esc(x)}</span></li>`).join('')}</ul>
                <button class="link-btn acc__share" type="button" data-action="share" data-service-key="${s.key}" data-fk="share-${s.key}">
                  <span class="link-btn__label">${esc(T().ui.share)}</span><span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>`;
    })
    .join('');

  return `
    <div class="section__inner services__grid">
      ${sectionHead('services', c)}
      <p class="services__lead lead reveal">${esc(c.lead)}</p>
      <div class="services__list">${items}</div>
      <p class="services__note reveal">${esc(c.independence)}</p>
    </div>`;
}

function renderTeam() {
  const c = T().team;
  const people = team
    .map((p, i) => {
      const role = loc(p.role);
      const bio = loc(p.bio);
      return `
      <li class="person person--${i === 0 ? 'lead' : 'peer'} reveal" style="--d:${[0, 140, 260][i] ?? 0}ms" data-anchor-key="person:${p.key}">
        <div class="person__frame">
          <div class="person__photo" data-pos="${p.photo}" style="background-image:url('${teamPhoto}')" aria-hidden="true"></div>
          <span class="person__initials" aria-hidden="true">${esc(p.initials)}</span>
          <span class="person__no" aria-hidden="true">0${i + 1}</span>
        </div>
        <h3 class="person__name">${esc(p.name)}</h3>
        ${role ? `<p class="person__role">${esc(role)}</p>` : ''}
        ${bio ? `<p class="person__bio">${esc(bio)}</p>` : ''}
      </li>`;
    })
    .join('');

  return `
    <div class="section__inner team__grid">
      ${sectionHead('team', c)}
      <p class="team__lead lead reveal">${esc(c.lead)}</p>
      <ul class="team__people" role="list">${people}</ul>
      <p class="team__notice reveal"><span class="section__dot" aria-hidden="true"></span>${esc(c.notice)}</p>
      <dl class="stats">
        ${c.stats
          .map(
            (s, i) => `<div class="stats__item reveal" style="--d:${[0, 90, 170][i]}ms">
              <dt>${esc(s.label)}</dt>
              <dd><span class="count" data-to="${s.value}" data-from="0">${s.value}</span>${s.suffix ? `<span class="figures__suffix">${esc(s.suffix)}</span>` : ''}</dd></div>`
          )
          .join('')}
      </dl>
      <p class="team__body reveal">${esc(c.body)}</p>
    </div>`;
}

function renderJobs() {
  const c = T().jobs;
  const subject = encodeURIComponent(`${c.mailSubject} – ${contact.company}`);
  const list = openings.length
    ? `<div class="jobs__open reveal"><h3 class="jobs__subtitle">${esc(c.open)}</h3><ul class="jobs__list">${openings
        .map((o) => `<li><span class="jobs__role">${esc(loc(o.title))}</span>${o.meta ? `<span class="jobs__meta">${esc(loc(o.meta))}</span>` : ''}</li>`)
        .join('')}</ul></div>`
    : `<p class="jobs__none reveal"><span class="jobs__state" aria-hidden="true"></span>${esc(c.none)}</p>`;
  return `
    <div class="section__inner jobs__grid">
      ${sectionHead('jobs', c)}
      <div class="jobs__content">
        ${list}
        <p class="jobs__lead lead reveal">${esc(c.spontaneous)}</p>
        <p class="jobs__body reveal">${esc(c.spontaneousBody)}</p>
        <a class="btn btn--primary reveal" href="mailto:${contact.email}?subject=${subject}" data-fk="jobs-mail" data-magnetic data-cursor="write"><span class="btn__label">${esc(c.cta)}</span><span class="btn__arrow" aria-hidden="true">→</span></a>
      </div>
    </div>`;
}

function renderContact() {
  const c = T().contact;
  return `
    <div class="section__inner contact__grid">
      ${sectionHead('contact', c)}
      <p class="contact__body reveal">${esc(c.body)}</p>
      <div class="contact__ways">
        <div class="contact__way reveal" style="--d:0ms">
          <p class="label">${esc(c.phone)}</p>
          <a class="contact__big" href="${contact.phoneHref}" data-fk="c-phone" data-cursor="call">${esc(contact.phoneDisplay)}</a>
        </div>
        <div class="contact__way reveal" style="--d:80ms">
          <p class="label">${esc(c.email)}</p>
          <a class="contact__big" href="mailto:${contact.email}" data-fk="c-mail" data-cursor="write">${esc(contact.email)}</a>
        </div>
        <div class="contact__way reveal" style="--d:150ms">
          <p class="label">${esc(c.address)}</p>
          <address class="contact__address">${esc(contact.company)}<br>${esc(contact.street)}<br>${esc(contact.postal)}</address>
          <button class="link-btn" type="button" data-action="copy-address" data-fk="c-copy">
            <span class="link-btn__label">${esc(c.copy)}</span>
          </button>
        </div>
      </div>
    </div>`;
}

function renderFooter() {
  const u = T().ui;
  return `
    <div class="site-footer__inner">
      <nav class="site-footer__nav" aria-label="${esc(u.footerNav)}">
        <ul>${sections.map((s) => `<li><a href="#${s.slug[state.lang]}">${esc(T().nav[s.key])}</a></li>`).join('')}</ul>
      </nav>
      <address class="site-footer__address">${esc(contact.company)}<br>${esc(contact.street)}, ${esc(contact.postal)}<br>
        <a href="${contact.phoneHref}">${esc(contact.phoneDisplay)}</a> · <a href="mailto:${contact.email}">${esc(contact.email)}</a></address>
      <div class="site-footer__meta">
        <p>${esc(u.legal)}</p>
        <p class="site-footer__proto">${esc(u.prototype)}</p>
        <button class="link-btn" type="button" data-action="to-top"><span class="link-btn__label">${esc(u.backToTop)} ↑</span></button>
      </div>
      <a class="giant-mark" href="#home" aria-label="${esc(u.homeLink)}" data-fk="giant-mark">
        <span class="giant-mark__name">Interconsu<span class="wordmark__lt">l</span>ta</span>
        <span class="giant-mark__suffix">Audit AG</span>
      </a>
    </div>`;
}

/* Statische Texte im HTML-Gerüst */
function applyStaticStrings() {
  $$('[data-t]').forEach((el) => {
    const v = pick(T(), el.dataset.t);
    if (typeof v === 'string') el.textContent = v;
  });
  $$('[data-t-attr]').forEach((el) => {
    el.dataset.tAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':');
      const v = pick(T(), key);
      if (typeof v === 'string') el.setAttribute(attr, v);
    });
  });
  if (isMenuOpen()) {
    $('.menu-toggle__text').textContent = T().ui.menuClose;
    toggle.setAttribute('aria-label', T().ui.menuLabelClose);
  }
  document.title = T().meta.title;
  $('meta[name="description"]').setAttribute('content', T().meta.description);
  root.lang = HTML_LANG[state.lang];
  root.dataset.lang = state.lang;
}

function setSectionIds() {
  sections.forEach((s) => {
    const el = $(`[data-section="${s.key}"]`);
    el.id = s.slug[state.lang];
    el.dataset.anchorKey = `section:${s.key}`;
    if (s.key !== 'home') el.setAttribute('aria-labelledby', `${s.key}-title`);
  });
}

function updateLangLinks() {
  const target = resolveHash(location.hash);
  $$('[data-lang-link]').forEach((a) => {
    const l = a.dataset.langLink;
    a.href = urlFor(l, hashFor(target, l));
    if (l === state.lang) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
    a.setAttribute('aria-label', l === 'de' ? t[state.lang].ui.langDe : t[state.lang].ui.langEn);
  });
}

function renderAll() {
  applyStaticStrings();
  renderNav();
  $('[data-slot="hero"]').innerHTML = renderHero();
  $('[data-slot="marquee"]').innerHTML = renderMarquee();
  $('[data-slot="portrait"]').innerHTML = renderPortrait();
  $('[data-slot="services"]').innerHTML = renderServices();
  $('[data-slot="team"]').innerHTML = renderTeam();
  $('[data-slot="jobs"]').innerHTML = renderJobs();
  $('[data-slot="contact"]').innerHTML = renderContact();
  $('[data-slot="footer"]').innerHTML = renderFooter();
  setSectionIds();
  updateLangLinks();
  checkPhoto();
  onRendered({ lang: state.lang, ui: motionUI() });
}

/* Fallback auf Initialen, falls das Platzhalterbild fehlt */
let photoOk = null;
function checkPhoto() {
  const apply = () => $$('.person').forEach((p) => p.classList.toggle('person--no-photo', photoOk === false));
  if (photoOk !== null) return apply();
  const img = new Image();
  img.onload = () => { photoOk = true; apply(); };
  img.onerror = () => { photoOk = false; apply(); };
  img.src = teamPhoto;
}

/* ------------------------------------------------------------------ */
/* Sprache wechseln – Position, offene Panels und Fokus bleiben        */
/* ------------------------------------------------------------------ */
function currentAnchor() {
  const headerH = $('.site-header').offsetHeight;
  const line = headerH + (innerHeight - headerH) * 0.33;
  let best = null;
  for (const el of $$('[data-anchor-key]')) {
    const r = el.getBoundingClientRect();
    if (r.height === 0) continue;
    if (r.top <= line && r.bottom > line) best = { key: el.dataset.anchorKey, top: r.top };
  }
  return best;
}

function setLang(lang, { push = true } = {}) {
  if (!LANGS.includes(lang) || lang === state.lang) return;
  const anchor = currentAnchor();
  const focusKey = document.activeElement?.closest('[data-fk]')?.dataset.fk;
  const focusLang = document.activeElement?.closest('[data-lang-link]')?.dataset.langLink;
  const inMenu = !!document.activeElement?.closest('#menu');
  const target = resolveHash(location.hash);

  state.lang = lang;
  try { localStorage.setItem('ic-lang', lang); } catch (e) { /* privat */ }
  renderAll();

  if (anchor) {
    const el = $(`[data-anchor-key="${anchor.key}"]`);
    if (el) window.scrollBy({ top: el.getBoundingClientRect().top - anchor.top, behavior: 'instant' });
  }

  const url = urlFor(lang, hashFor(target, lang));
  if (push) history.pushState({ lang }, '', url);
  else history.replaceState({ lang }, '', url);
  updateLangLinks();

  if (focusKey) $(`[data-fk="${focusKey}"]`)?.focus({ preventScroll: true });
  else if (focusLang) $(`${inMenu ? '#menu' : '.site-header'} [data-lang-link="${focusLang}"]`)?.focus({ preventScroll: true });

  announce(lang === 'en' ? 'Language: English' : 'Sprache: Deutsch');
}

/* ------------------------------------------------------------------ */
/* Akkordeon                                                           */
/* ------------------------------------------------------------------ */
function setPanel(key, open, { animate = true, updateUrl = true } = {}) {
  const acc = $(`.acc[data-service="${key}"]`);
  if (!acc) return;
  const btn = $('.acc__trigger', acc);
  const panel = $('.acc__panel', acc);
  const motion = animate && !prefersReducedMotion();
  clearTimeout(panel._t);

  if (open) {
    state.open.add(key);
    panel.removeAttribute('hidden');
    if (motion) {
      acc.removeAttribute('data-open');
      void panel.offsetHeight;
    }
    acc.setAttribute('data-open', '');
    btn.setAttribute('aria-expanded', 'true');
    if (updateUrl) history.replaceState(history.state, '', urlFor(state.lang, serviceSlug(key)));
  } else {
    state.open.delete(key);
    acc.removeAttribute('data-open');
    btn.setAttribute('aria-expanded', 'false');
    const hide = () => { if (!state.open.has(key)) panel.setAttribute('hidden', 'until-found'); };
    if (motion) panel._t = setTimeout(hide, 420);
    else hide();
    if (updateUrl && resolveHash(location.hash)?.key === key)
      history.replaceState(history.state, '', urlFor(state.lang, sectionSlug('services')));
  }
  updateLangLinks();
  document.dispatchEvent(new CustomEvent('ic:layout'));
}

/* ------------------------------------------------------------------ */
/* Kopieren, Teilen, Statusmeldungen                                   */
/* ------------------------------------------------------------------ */
function announce(msg) {
  const s = $('[data-slot="status"]');
  s.textContent = '';
  requestAnimationFrame(() => { s.textContent = msg; });
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) { /* Fallback unten */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch (e) {
    return false;
  }
}

function flashLabel(btn, text, ok) {
  const label = $('.link-btn__label', btn);
  if (!btn.dataset.original) btn.dataset.original = label.textContent;
  clearTimeout(btn._t);
  btn.classList.add('is-swapping');
  setTimeout(() => {
    label.textContent = text;
    btn.classList.remove('is-swapping');
    btn.classList.toggle('is-done', ok);
  }, 110);
  announce(text);
  btn._t = setTimeout(() => {
    btn.classList.add('is-swapping');
    setTimeout(() => {
      label.textContent = btn.dataset.original;
      delete btn.dataset.original;
      btn.classList.remove('is-swapping', 'is-done');
    }, 110);
  }, 2400);
}

async function copyAddress(btn) {
  const c = T().contact;
  const ok = await copyText(`${contact.company}\n${contact.street}\n${contact.postal}`);
  flashLabel(btn, ok ? c.copied : c.copyFail, ok);
}

async function shareService(btn) {
  const key = btn.dataset.serviceKey;
  const svc = services.find((s) => s.key === key);
  const url = absoluteUrlFor(state.lang, serviceSlug(key));
  if (navigator.share && matchMedia('(pointer: coarse)').matches) {
    try {
      await navigator.share({ title: `${loc(svc.title)} – Interconsulta Audit AG`, url });
      return;
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }
  }
  const ok = await copyText(url);
  flashLabel(btn, ok ? T().ui.shareDone : T().ui.shareFail, ok);
}

/* ------------------------------------------------------------------ */
/* Mobiles Menü                                                        */
/* ------------------------------------------------------------------ */
const menu = $('#menu');
const toggle = $('.menu-toggle');
let menuCloseTimer;

function isMenuOpen() { return toggle.getAttribute('aria-expanded') === 'true'; }

function openMenu() {
  clearTimeout(menuCloseTimer);
  menu.hidden = false;
  void menu.offsetHeight;
  menu.dataset.open = 'true';
  toggle.setAttribute('aria-expanded', 'true');
  toggle.setAttribute('aria-label', T().ui.menuLabelClose);
  $('.menu-toggle__text', toggle).textContent = T().ui.menuClose;
  root.classList.add('menu-open');
  $('#main').inert = true;
  $('.site-footer').inert = true;
  $('.menu__link', menu)?.focus({ preventScroll: true });
}

function closeMenu({ restoreFocus = true } = {}) {
  if (!isMenuOpen()) return;
  delete menu.dataset.open;
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', T().ui.menuLabel);
  $('.menu-toggle__text', toggle).textContent = T().ui.menuOpen;
  root.classList.remove('menu-open');
  $('#main').inert = false;
  $('.site-footer').inert = false;
  menuCloseTimer = setTimeout(() => { menu.hidden = true; }, prefersReducedMotion() ? 0 : 420);
  if (restoreFocus) toggle.focus({ preventScroll: true });
}

function trapFocus(e) {
  if (!isMenuOpen() || e.key !== 'Tab') return;
  const items = [toggle, ...$$('a, button', menu)];
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/* ------------------------------------------------------------------ */
/* Navigation, Hash und Verlauf                                        */
/* ------------------------------------------------------------------ */
function scrollToTarget(target, { smooth = false } = {}) {
  if (!target) return;
  let el = null;
  if (target.type === 'section') el = $(`[data-section="${target.key}"]`);
  if (target.type === 'service') el = $(`.acc[data-service="${target.key}"]`);
  if (target.type === 'main') el = $('#main');
  if (!el) return;
  el.scrollIntoView({ behavior: smooth && !prefersReducedMotion() ? 'smooth' : 'instant', block: 'start' });
}

function handleHash({ initial = false } = {}) {
  const target = resolveHash(location.hash);
  if (!target) return;
  const canonical = hashFor(target);
  const needsFix = decodeURIComponent(location.hash.slice(1)) !== canonical;
  if (target.type === 'service' && !state.open.has(target.key)) setPanel(target.key, true, { animate: !initial, updateUrl: false });
  if (needsFix) history.replaceState(history.state, '', urlFor(state.lang, canonical));
  if (initial || needsFix || target.type === 'service') {
    requestAnimationFrame(() => scrollToTarget(target, { smooth: !initial }));
  }
  updateLangLinks();
}

function goTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
  history.replaceState(history.state, '', urlFor(state.lang, ''));
  updateLangLinks();
  $('.site-header .wordmark').focus({ preventScroll: true });
}

/* ------------------------------------------------------------------ */
/* Ereignisse                                                          */
/* ------------------------------------------------------------------ */
function bindEvents() {
  document.addEventListener('click', (e) => {
    const langLink = e.target.closest('[data-lang-link]');
    if (langLink) {
      e.preventDefault();
      const wasMenu = !!langLink.closest('#menu');
      setLang(langLink.dataset.langLink);
      if (wasMenu) $(`#menu [data-lang-link="${state.lang}"]`)?.focus({ preventScroll: true });
      return;
    }

    const trigger = e.target.closest('.acc__trigger');
    if (trigger) {
      const key = trigger.closest('.acc').dataset.service;
      setPanel(key, !state.open.has(key));
      return;
    }

    const action = e.target.closest('[data-action]');
    if (action) {
      const a = action.dataset.action;
      if (a === 'copy-address') copyAddress(action);
      if (a === 'share') shareService(action);
      if (a === 'to-top') goTop();
      return;
    }

    if (e.target.closest('.menu-toggle')) {
      isMenuOpen() ? closeMenu() : openMenu();
      return;
    }

    if (e.target.closest('#menu a[href^="#"]')) closeMenu({ restoreFocus: false });

    const mark = e.target.closest('a.wordmark, a.giant-mark');
    if (mark) {
      e.preventDefault();
      goTop();
    }
  });

  // Browser-Suche (Ctrl/Cmd+F) öffnet geschlossene Panels automatisch
  document.addEventListener('beforematch', (e) => {
    const acc = e.target.closest?.('.acc');
    if (acc) setPanel(acc.dataset.service, true, { animate: false, updateUrl: true });
  }, true);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen()) {
      e.preventDefault();
      closeMenu();
    }
    trapFocus(e);
  });

  window.addEventListener('hashchange', () => handleHash());
  window.addEventListener('popstate', () => {
    const q = new URLSearchParams(location.search).get('lang');
    if (q && q !== state.lang && LANGS.includes(q)) setLang(q, { push: false });
    handleHash();
  });

  matchMedia('(min-width: 1024px)').addEventListener('change', (m) => { if (m.matches) closeMenu({ restoreFocus: false }); });
}

/* ------------------------------------------------------------------ */
/* Start                                                               */
/* ------------------------------------------------------------------ */
function init() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const target = resolveHash(location.hash);
  if (target?.type === 'service') state.open.add(target.key);

  renderAll();
  bindEvents();

  history.replaceState({ lang: state.lang }, '', urlFor(state.lang, hashFor(target)));
  try { localStorage.setItem('ic-lang', state.lang); } catch (e) { /* privat */ }
  updateLangLinks();

  initMotion({ ui: motionUI() });

  const ready = document.fonts?.ready ?? Promise.resolve();
  ready.then(() => handleHash({ initial: true }));
}

init();
