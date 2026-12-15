/* Interconsulta · Version 5 · «Zahlen, bitte.»
   Kein Framework. Jede Funktion steht für sich und fällt still aus,
   wenn der Browser etwas nicht kann. Bei «Bewegung reduzieren» bleibt alles ruhig. */

const root = document.documentElement;
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = (t) => 1 - Math.pow(1 - t, 4);
const swiss = (n) => n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, '’');

/* ---------------------------------------------------------------
   1 · Vorspann: zählt bis 1964
   --------------------------------------------------------------- */
function intro() {
  const el = document.querySelector('.intro');
  if (!el || root.classList.contains('no-intro')) return Promise.resolve();
  const num = el.querySelector('[data-intro-num]');
  return new Promise((done) => {
    const start = performance.now();
    const dur = 1500;
    const step = (now) => {
      const t = clamp((now - start) / dur, 0, 1);
      num.textContent = String(Math.round(easeOut(t) * 1964)).padStart(4, '0');
      if (t < 1) return requestAnimationFrame(step);
      setTimeout(() => {
        el.classList.add('is-out');
        try { sessionStorage.setItem('ic5i', '1'); } catch (e) { /* privat */ }
        setTimeout(done, 250);
        setTimeout(() => el.classList.add('is-gone'), 1000);
      }, 260);
    };
    requestAnimationFrame(step);
  });
}

/* ---------------------------------------------------------------
   2 · Hero: Tausende Ziffern ordnen sich zu «Zahlen, bitte.»
   --------------------------------------------------------------- */
async function heroParticles(ready) {
  const hero = document.querySelector('.hero');
  const canvas = hero && hero.querySelector('.hero__canvas');
  const ctx = canvas && canvas.getContext && canvas.getContext('2d');
  if (!ctx) return;

  try {
    await Promise.all([
      document.fonts.load('italic 800 100px "Bodoni Moda"'),
      document.fonts.load('500 20px "Geist Mono"'),
    ]);
  } catch (e) { /* Systemschrift genügt */ }

  const css = getComputedStyle(root);
  const COLORS = [css.getPropertyValue('--ivory').trim(), css.getPropertyValue('--sand').trim(), css.getPropertyValue('--copper').trim()];
  let W = 0, H = 0, dpr = 1, gap = 6, size = 9;
  let parts = [], ambient = [], sprites = [];
  let started = false, startT = 0, running = false, visible = true;
  const mouse = { x: -9999, y: -9999, on: false };

  function makeSprites() {
    sprites = COLORS.map((col) => {
      const set = [];
      for (let d = 0; d < 10; d++) {
        const c = document.createElement('canvas');
        const px = Math.ceil(size * dpr * 1.2);
        c.width = c.height = px;
        const g = c.getContext('2d');
        g.fillStyle = col;
        g.font = `500 ${size * dpr}px "Geist Mono", ui-monospace, monospace`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(String(d), px / 2, px / 2 + dpr * 0.5);
        set.push(c);
      }
      return set;
    });
  }

  function sampleLine(line, colorIdx, heroRect) {
    const r = line.getBoundingClientRect();
    const cs = getComputedStyle(line);
    const fs = parseFloat(cs.fontSize);
    const text = line.textContent.trim();
    const pad = Math.ceil(fs * 0.3);
    const w = Math.ceil(r.width + pad * 2), h = Math.ceil(r.height + pad * 2);
    const off = document.createElement('canvas');
    off.width = w; off.height = h;
    const o = off.getContext('2d', { willReadFrequently: true });
    o.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    if ('letterSpacing' in o) o.letterSpacing = cs.letterSpacing;
    o.textBaseline = 'alphabetic';
    const m = o.measureText(text);
    const asc = m.fontBoundingBoxAscent || fs * 0.86;
    const desc = m.fontBoundingBoxDescent || fs * 0.24;
    const lh = r.height;
    const base = (lh - (asc + desc)) / 2 + asc;
    o.fillStyle = o.strokeStyle = '#fff';
    o.lineJoin = 'round';
    o.lineWidth = Math.max(2, gap * 0.85);
    o.fillText(text, pad, pad + base);
    o.strokeText(text, pad, pad + base);
    const data = o.getImageData(0, 0, w, h).data;
    const ox = r.left - heroRect.left - pad, oy = r.top - heroRect.top - pad;
    for (let fy = 0; fy < h; fy += gap) {
      for (let fx = 0; fx < w; fx += gap) {
        const x = fx | 0, y = fy | 0;
        const jx = x + (Math.random() - 0.5) * gap * 0.35;
        const jy = y + (Math.random() - 0.5) * gap * 0.35;
        if (data[((y * w + x) << 2) + 3] > 140) {
          const hx = ox + jx, hy = oy + jy;
          parts.push({
            hx, hy,
            x: Math.random() * W, y: Math.random() * H,
            vx: 0, vy: 0,
            d: (Math.random() * 10) | 0,
            c: colorIdx === 1 ? 1 : (Math.random() < 0.06 ? 2 : 0),
            delay: (hx / W) * 700 + Math.random() * 500,
            z: 0.4 + Math.random() * 0.9,
          });
        }
      }
    }
  }

  function build() {
    const rect = hero.getBoundingClientRect();
    W = rect.width; H = hero.offsetHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    gap = W < 520 ? 3.4 : W < 900 ? 4.4 : clamp(W / 250, 5.2, 7);
    size = gap * 1.42;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    makeSprites();
    const old = parts;
    parts = [];
    hero.querySelectorAll('.hero__line').forEach((line, i) => sampleLine(line, i, rect));
    if (started && old.length) {
      // keep the motion continuous after a resize
      parts.forEach((p, i) => { const q = old[i % old.length]; p.x = q.x; p.y = q.y; p.delay = 0; });
    }
    const n = Math.round((W * H) / 5200);
    ambient = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.18, vy: -0.05 - Math.random() * 0.22,
      d: (Math.random() * 10) | 0, a: 0.05 + Math.random() * 0.16,
      c: Math.random() < 0.25 ? 2 : 0,
    }));
  }

  function draw(now) {
    const t = now - startT;
    const rect = hero.getBoundingClientRect();
    const sp = clamp(-rect.top / (H * 0.9), 0, 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const s = size, hs = s / 2;
    const R = W < 700 ? 60 : 120, R2 = R * R;

    // ambient digits: the noise before the audit
    for (const a of ambient) {
      if (!REDUCE) {
        a.x += a.vx; a.y += a.vy;
        if (a.y < -10) { a.y = H + 10; a.x = Math.random() * W; }
        if (a.x < -10) a.x = W + 10; else if (a.x > W + 10) a.x = -10;
      }
      ctx.globalAlpha = a.a * (1 - sp);
      ctx.drawImage(sprites[a.c][a.d], a.x - hs, a.y - hs - sp * 120, s, s);
    }

    // flicker: a few digits recount every frame
    if (!REDUCE) for (let k = 0; k < 14; k++) { const p = parts[(Math.random() * parts.length) | 0]; if (p) p.d = (Math.random() * 10) | 0; }

    const alpha = 1 - sp * 1.1;
    if (alpha <= 0) return;
    for (const p of parts) {
      if (!REDUCE) {
        const live = t > p.delay;
        if (live) {
          p.vx += (p.hx - p.x) * 0.045; p.vy += (p.hy - p.y) * 0.045;
        } else {
          p.vx += (Math.random() - 0.5) * 0.3; p.vy += (Math.random() - 0.5) * 0.3;
        }
        if (mouse.on) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < R2 && d2 > 0.01) {
            const d = Math.sqrt(d2), f = (1 - d / R) * 5.5;
            p.vx += (dx / d) * f; p.vy += (dy / d) * f;
          }
        }
        p.vx *= 0.8; p.vy *= 0.8;
        p.x += p.vx; p.y += p.vy;
      }
      const ex = (p.hx - W / 2) * sp * 0.5 * p.z;
      const ey = -sp * H * 0.35 * p.z;
      ctx.globalAlpha = alpha;
      ctx.drawImage(sprites[p.c][p.d], p.x + ex - hs, p.y + ey - hs, s, s);
    }
    ctx.globalAlpha = 1;
  }

  function loop(now) {
    if (!running) return;
    draw(now);
    requestAnimationFrame(loop);
  }
  function play() {
    if (running || REDUCE || !visible || document.hidden) return;
    running = true; requestAnimationFrame(loop);
  }
  function pause() { running = false; }

  // switch the HTML title off first, so its entrance animation does not skew the measurement
  root.classList.add('particles-on');
  void hero.offsetWidth;
  build();
  if (!parts.length) { root.classList.remove('particles-on'); return; }

  if (REDUCE) {
    parts.forEach((p) => { p.x = p.hx; p.y = p.hy; });
    started = true; draw(performance.now());
  } else {
    // draw the scattered field right away, assemble when the intro has gone
    startT = performance.now() + 1e9;
    play();
    await ready;
    startT = performance.now();
    started = true;
  }

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? play() : pause(); }).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? pause() : play()));

  hero.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true;
  });
  hero.addEventListener('pointerleave', () => { mouse.on = false; });
  if (REDUCE) addEventListener('scroll', () => requestAnimationFrame(draw), { passive: true });

  let lastW = W, rt;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      const w = hero.getBoundingClientRect().width;
      if (Math.abs(w - lastW) < 2 && Math.abs(hero.offsetHeight - H) < 120) return;
      lastW = w; build();
      if (REDUCE) { parts.forEach((p) => { p.x = p.hx; p.y = p.hy; }); draw(performance.now()); }
    }, 180);
  });
}

/* ---------------------------------------------------------------
   3 · Die Rechnung: der Beleg wird beim Scrollen gedruckt
   --------------------------------------------------------------- */
function billPrinter() {
  const bill = document.querySelector('.bill');
  if (!bill || REDUCE) return;
  const receipt = bill.querySelector('.receipt');
  const groups = [...receipt.querySelectorAll('[data-group]')];
  const legend = [...bill.querySelectorAll('.bill__legend li')];
  bill.classList.add('bill--print');
  let RH = 0, vh = 0, slot = 0, well;

  const measure = () => {
    vh = innerHeight;
    slot = Math.round(vh * (innerWidth < 980 ? 0.08 : 0.13));
    bill.style.setProperty('--slot-y', slot + 'px');
    RH = receipt.offsetHeight;
    bill.style.setProperty('--bill-h', Math.round(vh + RH * 1.35) + 'px');
    well = bill.querySelector('.bill__paperwell');
    update();
  };
  const update = () => {
    const r = bill.getBoundingClientRect();
    const p = clamp(-r.top / Math.max(1, bill.offsetHeight - vh), 0, 1);
    const printed = clamp(p * 1.12 - 0.02, 0, 1) * RH;
    receipt.style.setProperty('--print', printed.toFixed(1));
    let active = -1;
    groups.forEach((g, i) => { if (g.offsetTop + 24 < printed) active = i; });
    legend.forEach((li, i) => li.classList.toggle('is-on', i === active));
  };
  let tick = false;
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; update(); }); } }, { passive: true });
  addEventListener('resize', measure);
  document.fonts && document.fonts.ready.then(measure);
  measure();
}

/* ---------------------------------------------------------------
   4 · Soll & Haben: das T-Konto zeichnet sich, die Differenz fällt auf 0.00
   --------------------------------------------------------------- */
function ledger() {
  const acc = document.querySelector('.taccount');
  if (!acc) return;
  const head = acc.querySelector('.taccount__head');
  const setHead = () => acc.style.setProperty('--head-h', head.offsetHeight + 'px');
  setHead(); addEventListener('resize', setHead);

  const total = acc.querySelector('.taccount__total');
  const diff = acc.querySelector('[data-diff]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      e.target.classList.add('is-in');
      if (e.target === total) countDown();
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  io.observe(acc);
  acc.querySelectorAll('.trow').forEach((r) => io.observe(r));
  io.observe(total);

  function countDown() {
    if (REDUCE) { total.classList.add('is-done'); return; }
    const from = 1964.0, start = performance.now(), dur = 1800;
    const step = (now) => {
      const t = clamp((now - start) / dur, 0, 1);
      diff.textContent = swiss(from * (1 - easeOut(t)));
      if (t < 1) requestAnimationFrame(step);
      else { diff.textContent = '0.00'; total.classList.add('is-done'); }
    };
    requestAnimationFrame(step);
  }
}

/* ---------------------------------------------------------------
   5 · Titel zählen sich in Ziffern ein
   --------------------------------------------------------------- */
function scrambleText(el, dur = 900) {
  if (el.dataset.busy) return;
  const original = el.dataset.text || el.textContent;
  el.dataset.text = original;
  el.dataset.busy = '1';
  if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', original);
  const chars = [...original];
  const start = performance.now();
  const step = (now) => {
    const t = clamp((now - start) / dur, 0, 1);
    const reveal = Math.floor(easeOut(t) * chars.length);
    let html = '';
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (i < reveal || /\s/.test(ch)) html += ch.replace(/&/g, '&amp;').replace(/</g, '&lt;');
      else html += `<span class="ch-num" aria-hidden="true">${(Math.random() * 10) | 0}</span>`;
    }
    el.innerHTML = html;
    if (t < 1) requestAnimationFrame(step);
    else { el.textContent = original; delete el.dataset.busy; }
  };
  requestAnimationFrame(step);
}
function scrambles() {
  if (REDUCE) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); scrambleText(e.target, 1100); } });
  }, { rootMargin: '0px 0px -15% 0px' });
  document.querySelectorAll('.scramble').forEach((el) => io.observe(el));
  if (FINE) document.querySelectorAll('[data-scramble-hover]').forEach((el) => {
    el.closest('.person').addEventListener('mouseenter', () => scrambleText(el, 520));
  });
}

/* ---------------------------------------------------------------
   6 · Laufband neigt sich mit der Scrollgeschwindigkeit
   --------------------------------------------------------------- */
function tickerSkew() {
  const track = document.querySelector('.ticker__track');
  if (!track || REDUCE) return;
  let last = scrollY, skew = 0, raf = 0;
  const run = () => {
    const v = scrollY - last; last = scrollY;
    skew = lerp(skew, clamp(-v * 0.35, -14, 14), 0.18);
    track.style.setProperty('--skew', skew.toFixed(2) + 'deg');
    raf = Math.abs(skew) > 0.05 || Math.abs(v) > 0 ? requestAnimationFrame(run) : 0;
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(run); }, { passive: true });
}

/* ---------------------------------------------------------------
   7 · «abgewogen.» liegt auf einem Waagbalken
   --------------------------------------------------------------- */
function balance() {
  const sec = document.querySelector('.contact');
  const beam = sec && sec.querySelector('[data-beam]');
  if (!beam || REDUCE) return;
  if (FINE) {
    sec.addEventListener('pointermove', (e) => {
      const r = sec.getBoundingClientRect();
      beam.style.setProperty('--tilt', (((e.clientX - r.left) / r.width - 0.5) * 9).toFixed(2) + 'deg');
    });
    sec.addEventListener('pointerleave', () => beam.style.setProperty('--tilt', '0deg'));
  }
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    beam.style.setProperty('--tilt', '-7deg');
    setTimeout(() => beam.style.setProperty('--tilt', '4deg'), 650);
    setTimeout(() => beam.style.setProperty('--tilt', '0deg'), 1300);
  }, { threshold: 0.5 });
  io.observe(beam);
}

/* ---------------------------------------------------------------
   8 · Menü (Vollbild, Fokus bleibt im Menü, Esc schliesst)
   --------------------------------------------------------------- */
function menu() {
  const btn = document.querySelector('[data-menu-open]');
  const panel = document.getElementById('menu');
  if (!btn || !panel) return;
  const close = panel.querySelector('[data-menu-close]');
  let open = false;
  const focusables = () => [...panel.querySelectorAll('a, button')];

  const show = () => {
    open = true;
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    root.style.overflow = 'hidden';
    requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add('is-open')));
    setTimeout(() => focusables()[0].focus(), REDUCE ? 0 : 200);
  };
  const hide = (returnFocus = true) => {
    if (!open) return;
    open = false;
    panel.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    root.style.overflow = '';
    setTimeout(() => { if (!open) panel.hidden = true; }, REDUCE ? 0 : 800);
    if (returnFocus) btn.focus();
  };
  btn.addEventListener('click', show);
  close.addEventListener('click', () => hide());
  panel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hide();
    if (e.key !== 'Tab') return;
    const f = focusables(), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  panel.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => hide(false)));
}

/* ---------------------------------------------------------------
   9 · Cursor und magnetische Knöpfe
   --------------------------------------------------------------- */
function cursor() {
  if (!FINE || REDUCE) return;
  const c = document.querySelector('.cursor');
  if (!c) return;
  root.classList.add('has-cursor');
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; c.classList.toggle('is-link', !!e.target.closest('a, button')); }, { passive: true });
  const run = () => { cx = lerp(cx, x, 0.22); cy = lerp(cy, y, 0.22); c.style.transform = `translate3d(${cx}px, ${cy}px, 0)`; requestAnimationFrame(run); };
  run();

  document.querySelectorAll('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width, dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      el.style.translate = `${(dx * 10).toFixed(1)}px ${(dy * 8).toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });
}

/* --------------------------------------------------------------- */
const ready = intro();
heroParticles(ready);
billPrinter();
ledger();
scrambles();
tickerSkew();
balance();
menu();
cursor();
