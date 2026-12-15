/* Interconsulta v11 – der Haken als Kupferobjekt (Echtzeit-3D, three.js r160).
   - tickGeometry(): die Kontur aus tick.js extrudiert, mit Fase.
   - copperMaterial(): physikalisches Kupfer, das per uAge Patina ansetzt
     (0 = blank poliert, 1 = grün wie Waldgrün).
   - castScene(): Startbühne. Scrollen fährt die Kamera vom schwebenden
     Objekt bis auf das Kontenblatt, wo der Haken neben dem Total landet.
   - patinaScene(): kleine Bühne zum Drehen und Altern. */
import * as THREE from '../vendor/three.module.min.js';
import { D } from './tick.js';

export const glOK = (() => {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
})();

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, v) => { const x = clamp((v - a) / (b - a)); return x * x * (3 - 2 * x); };
const ease = (x) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const bounce = (x) => {
  const n = 7.5625, d = 2.75;
  if (x < 1 / d) return n * x * x;
  if (x < 2 / d) return n * (x -= 1.5 / d) * x + .75;
  if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + .9375;
  return n * (x -= 2.625 / d) * x + .984375;
};

function shapeFromD(d) {
  const pts = d.match(/[ML][^MLZ]*/g).map((s) => s.slice(1).trim().split(/\s+/).map(Number));
  const sh = new THREE.Shape();
  pts.forEach(([x, y], i) => (i ? sh.lineTo(x, -y) : sh.moveTo(x, -y)));
  return sh;
}

let GEO = null;
export function tickGeometry() {
  if (GEO) return GEO;
  const g = new THREE.ExtrudeGeometry(shapeFromD(D), {
    depth: 7, bevelEnabled: true, bevelThickness: 1.1, bevelSize: .42, bevelSegments: 5, curveSegments: 1, steps: 1,
  });
  g.center();
  GEO = g;
  return g;
}

/* Kupfer mit Patina: Rauschen im Objektraum, Schwelle wächst mit uAge. */
export function copperMaterial(opts = {}) {
  const uAge = { value: opts.age ?? 0 };
  const m = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#d98a52'), metalness: 1, roughness: opts.roughness ?? .17,
    clearcoat: .55, clearcoatRoughness: .16, envMapIntensity: 1.2,
  });
  m.onBeforeCompile = (s) => {
    s.uniforms.uAge = uAge;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vOP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP = position;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vOP; uniform float uAge;
float h3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ float a = .5, s = 0.; for (int k = 0; k < 5; k++) { s += a * n3(p); p *= 2.03; a *= .5; } return s; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
  float nz = fbm(vOP * .11 + 3.1);
  float tarn = smoothstep(0.0, .5, uAge);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.36, .16, .08), tarn * .7);
  float thr = smoothstep(.28, 1.0, uAge) * 1.12;
  float pat = 1.0 - smoothstep(thr - .07, thr + .07, nz);
  float fine = fbm(vOP * .6);
  vec3 patC = mix(vec3(.018, .06, .038), vec3(.07, .2, .13), smoothstep(.2, .9, fbm(vOP * .35 + 7.0)));
  diffuseColor.rgb = mix(diffuseColor.rgb, patC, pat);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
  roughnessFactor = mix(roughnessFactor + tarn * .14, .78 + fine * .15, pat);`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
  metalnessFactor = mix(metalnessFactor, .05, pat);`)
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
  material.clearcoat *= (1.0 - pat);`);
  };
  m.customProgramCacheKey = () => 'ic-copper';
  m.userData.age = uAge;
  return m;
}

/* Fotostudio als Umgebung: dunkler Raum, warme Softbox oben, Lichtstreifen
   links/rechts. Gibt dem Kupfer harte, edle Reflexe statt grauem Einerlei. */
function studio() {
  const sc = new THREE.Scene();
  const room = new THREE.Mesh(new THREE.BoxGeometry(20, 12, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(.09, .075, .06), side: THREE.BackSide }));
  sc.add(room);
  const panel = (w, h, c, pos, rot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(...pos); m.rotation.set(...rot); sc.add(m); };
  panel(16, 16, new THREE.Color(1.7, 1.45, 1.15), [0, 5.9, 0], [Math.PI / 2, 0, 0]);
  panel(7, 4, new THREE.Color(3.8, 3.1, 2.4), [0, 5.85, -2], [Math.PI / 2, 0, 0]);
  panel(1.4, 8, new THREE.Color(4.2, 3.2, 2.2), [-9.8, 0, 2], [0, Math.PI / 2, 0]);
  panel(1.1, 8, new THREE.Color(1.4, 2.6, 2.0), [9.8, .5, -3], [0, -Math.PI / 2, 0]);
  panel(16, 6, new THREE.Color(1.6, 1.3, 1.0), [0, 1.2, 9.8], [0, Math.PI, 0]);
  panel(3, 3, new THREE.Color(6, 5, 4), [5, 3.5, 9.7], [0, Math.PI, 0]);
  panel(8, 1, new THREE.Color(.25, .6, .45), [0, -2.5, -9.8], [0, 0, 0]);
  panel(4, 4, new THREE.Color(.6, .45, .3), [0, -5.9, 0], [-Math.PI / 2, 0, 0]);
  return sc;
}

function makeRenderer(canvas) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.0;
  const pm = new THREE.PMREMGenerator(r);
  const env = pm.fromScene(studio(), .02).texture;
  pm.dispose();
  return { r, env };
}

/* Kontenblatt als Leinwand-Textur: Bilanz der Muster AG, Kontrollhaken
   an jeder Zeile, das Total bleibt frei – dort landet der Kupferhaken. */
function ledgerTexture({ rows, total, title, totalLabel, note, fmt, maxAniso }) {
  const W = 1600, H = 1180, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#f6f1e6'; g.fillRect(0, 0, W, H);
  const img = g.getImageData(0, 0, W, H), d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - .5) * 9;
    d[i] += n; d[i + 1] += n; d[i + 2] += n * .9;
  }
  g.putImageData(img, 0, 0);
  const vg = g.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, W * .72);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(70,50,20,.14)');
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
  const L = 130, R = W - 130, NUM = R - 210;
  g.fillStyle = '#1c3326';
  g.font = '400 64px Newsreader, Georgia, serif';
  g.fillText(title, L, 210);
  g.font = '500 28px "Hanken Grotesk", Arial, sans-serif';
  g.fillStyle = 'rgba(28,51,38,.6)';
  g.fillText(note, L, 262);
  g.textAlign = 'right'; g.fillText('CHF', R, 262); g.textAlign = 'left';
  g.strokeStyle = 'rgba(28,51,38,.85)'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(L, 300); g.lineTo(R, 300); g.stroke();
  const rh = 86; let y = 300;
  rows.forEach((row, i) => {
    y += rh;
    g.fillStyle = '#1c3326';
    g.font = '400 33px "Hanken Grotesk", Arial, sans-serif';
    g.fillText(row.l, L, y - 32);
    g.textAlign = 'right'; g.font = '500 38px "Hanken Grotesk", Arial, sans-serif';
    g.fillText(fmt(row.v), NUM, y - 32); g.textAlign = 'left';
    g.strokeStyle = 'rgba(28,51,38,.16)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(L, y); g.lineTo(R, y); g.stroke();
    /* Bleistifthaken des Revisors */
    const x0 = NUM + 60, y0 = y - 48;
    g.strokeStyle = 'rgba(138,71,16,.9)'; g.lineWidth = 4.5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x0, y0 + (i % 2)); g.lineTo(x0 + 9, y0 + 14); g.lineTo(x0 + 38, y0 - 20 - (i % 3) * 2); g.stroke();
  });
  y += 30;
  g.strokeStyle = '#1c3326'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(L, y); g.lineTo(R, y); g.stroke();
  y += 74;
  g.font = '600 40px "Hanken Grotesk", Arial, sans-serif'; g.fillStyle = '#1c3326';
  g.fillText(totalLabel, L, y);
  g.textAlign = 'right'; g.fillText(fmt(total), NUM, y); g.textAlign = 'left';
  y += 26; g.lineWidth = 3;
  [0, 9].forEach((o) => { g.beginPath(); g.moveTo(NUM - 330, y + o); g.lineTo(NUM, y + o); g.stroke(); });
  const tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.SRGBColorSpace;
  tx.anisotropy = maxAniso;
  /* Landepunkt in Blattkoordinaten 0..1 */
  return { tx, land: [(NUM + 170) / W, (y - 44) / H] };
}

/* ------------------------------------------------------------------ */
export function castScene(canvas, opts) {
  const { r, env } = makeRenderer(canvas);
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const bg = new THREE.Color('#0f1d15');
  scene.background = bg;
  scene.environment = env;
  scene.fog = new THREE.Fog(bg, 11, 26);
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 80);

  const geo = tickGeometry();
  const mat = copperMaterial();
  const hero = new THREE.Mesh(geo, mat);
  hero.castShadow = true;
  const S = .03;
  hero.scale.setScalar(S);
  scene.add(hero);

  /* Schreibtisch und Blatt */
  const FLOOR = -3;
  const PW = 7.2, PH = PW * 1180 / 1600;
  const led = ledgerTexture({ ...opts.ledger, maxAniso: r.capabilities.getMaxAnisotropy() });
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshStandardMaterial({ map: led.tx, roughness: .92, metalness: 0 }));
  paper.rotation.x = -Math.PI / 2; paper.position.set(0, FLOOR, 0); paper.receiveShadow = true;
  paper.rotation.z = .035;
  scene.add(paper);
  const desk = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: '#08120c', roughness: .75, metalness: 0 }));
  desk.rotation.x = -Math.PI / 2; desk.position.y = FLOOR - .01; desk.receiveShadow = true;
  scene.add(desk);
  /* Landepunkt in Weltkoordinaten (Blatt leicht gedreht) */
  const lp = new THREE.Vector3((led.land[0] - .5) * PW, 0, (led.land[1] - .5) * PH).applyAxisAngle(new THREE.Vector3(0, 1, 0), .035);
  const LAND = new THREE.Vector3(lp.x, FLOOR, lp.z);

  /* Licht: Lampenkegel aufs Blatt, kühles Gegenlicht für die Schwebe */
  const hemi = new THREE.HemisphereLight('#dfe9e0', '#1a140c', .35);
  scene.add(hemi);
  const lamp = new THREE.SpotLight('#ffd7a6', 260, 22, .62, .75, 1.6);
  lamp.position.set(3.2, 5.2, 3.4);
  lamp.target.position.set(.4, FLOOR, .3);
  lamp.castShadow = true;
  lamp.shadow.mapSize.set(2048, 2048);
  lamp.shadow.bias = -.0004;
  lamp.shadow.radius = 6;
  scene.add(lamp, lamp.target);
  const rim = new THREE.DirectionalLight('#9fd1b5', 2.2);
  rim.position.set(-4, 3, -5);
  scene.add(rim);
  const key = new THREE.DirectionalLight('#ffe2c4', 1.4);
  key.position.set(3, 2, 5);
  scene.add(key);

  /* Eigene Haken: fallen vom Himmel und bleiben auf dem Blatt liegen */
  const mini = [];
  const minMat = mat;
  const qFlat = new THREE.Quaternion();
  function drop(nx, ny) {
    if (mini.length >= 40) { const o = mini.shift(); scene.remove(o.m); }
    const m = new THREE.Mesh(geo, minMat);
    m.castShadow = true;
    m.scale.setScalar(S * .17);
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(nx, ny), cam);
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -FLOOR);
    const hit = new THREE.Vector3();
    let tx, tz;
    if (ray.ray.intersectPlane(plane, hit) && Math.abs(hit.x) < PW * .48 && Math.abs(hit.z) < PH * .46 && cam.position.y > 0) {
      tx = hit.x; tz = hit.z;
    } else {
      tx = (nx * .5) * PW * .8; tz = (Math.random() - .5) * PH * .7;
    }
    const start = new THREE.Vector3();
    ray.ray.at(Math.min(5.5, cam.position.distanceTo(new THREE.Vector3(tx, FLOOR, tz)) * .55), start);
    m.position.copy(start);
    m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    const yaw = (Math.random() - .5) * .9;
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, yaw, 'XYZ'));
    scene.add(m);
    mini.push({ m, from: start.clone(), to: new THREE.Vector3(tx, FLOOR + .03, tz), q0: m.quaternion.clone(), q, t: 0, spin: new THREE.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(9) });
  }

  /* Choreografie */
  let P = 0, W = 1, H = 1, aspect = 1, mx = 0, my = 0, tmx = 0, tmy = 0, time = 0, last = performance.now();
  const camPos = new THREE.Vector3(), look = new THREE.Vector3(), tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3();
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight; aspect = W / Math.max(1, H);
    r.setSize(W, H, false);
    cam.aspect = aspect; cam.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();

  function layout(p) {
    const narrow = aspect < .95;
    const k = narrow ? clamp(1.05 / aspect, 1, 2.1) : 1;
    /* Phase A: schwebt rechts der Schrift  B: dreht und sinkt  C: liegt auf dem Total */
    const a = ease(ss(.08, .5, p));
    const c = ss(.5, .86, p);
    const sway = Math.sin(time * .55) * .55 * (1 - a);
    const x0 = narrow ? 0 : 1.75, y0 = narrow ? 1.05 : -.05;
    const posA = tmpA.set(x0 + mx * .12, y0 + Math.sin(time * .9) * .06 - my * .08, 0);
    const posB = tmpB.set(lerp(x0, LAND.x, .45), -.6, .5);
    const ab = posA.clone().lerp(posB, a);
    const pos = ab.clone().lerp(LAND, c);
    pos.y = lerp(ab.y, LAND.y + .066, bounce(c));
    hero.position.copy(pos);
    hero.scale.setScalar(S * lerp(narrow ? .7 : .78, .48, ss(.42, .82, p)));
    const flat = ss(.45, .8, p);
    hero.rotation.set(lerp(lerp(.08 - my * .18, -.95, a), -Math.PI / 2, flat), lerp(lerp(-.45 + sway + mx * .35, .25, a), -.035, flat), lerp(.04, .06, a) * (1 - flat));
    /* Kamera: A frontal, B leicht von oben, C schräg über dem Blatt */
    const cA = new THREE.Vector3(0, .1, 7.6 * k), lA = new THREE.Vector3(0, narrow ? .25 : 0, 0);
    const cB = new THREE.Vector3(.2, 1.7, 6.6 * k), lB = new THREE.Vector3(.3, -1.4, 0);
    const lC = narrow ? new THREE.Vector3(LAND.x - .75, FLOOR, LAND.z + 1.5) : new THREE.Vector3(LAND.x - 1.9, FLOOR, LAND.z + 1.05);
    const cC = lC.clone().add(narrow ? new THREE.Vector3(0, 8.6, 5.6) : new THREE.Vector3(-.2, 6.2, 4.0));
    const b1 = ease(ss(.1, .55, p)), b2 = ease(ss(.45, .9, p));
    camPos.copy(cA).lerp(cB, b1).lerp(cC, b2);
    look.copy(lA).lerp(lB, b1).lerp(lC, b2);
    camPos.lerp(look, ss(.86, 1, p) * .08);
    camPos.x += mx * .18 * (1 - b2 * .6); camPos.y += my * .12;
    cam.position.copy(camPos); cam.lookAt(look);
    desk.visible = paper.visible = p > .1;
    /* Licht: Lampe geht beim Sinken an */
    lamp.intensity = lerp(20, 115, ss(.25, .7, p));
    key.intensity = lerp(.5, 1.2, ss(.3, .8, p));
    hemi.intensity = lerp(.12, .4, ss(.3, .8, p));
    rim.intensity = lerp(2.4, .5, ss(.3, .8, p));
  }

  function step(dt) {
    for (const o of mini) {
      if (o.t >= 1) continue;
      o.t = Math.min(1, o.t + dt / .9);
      const f = o.t, b = bounce(f);
      o.m.position.set(lerp(o.from.x, o.to.x, ease(f)), lerp(o.from.y, o.to.y, b), lerp(o.from.z, o.to.z, ease(f)));
      if (f < .6) { o.m.rotation.x += o.spin.x * dt; o.m.rotation.y += o.spin.y * dt; o.m.rotation.z += o.spin.z * dt; o.q0.copy(o.m.quaternion); }
      else o.m.quaternion.copy(o.q0).slerp(o.q, ss(.6, .82, f));
    }
  }

  let running = false, raf = 0;
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now; time += dt;
    mx += (tmx - mx) * Math.min(1, dt * 4); my += (tmy - my) * Math.min(1, dt * 4);
    step(dt); layout(P);
    r.render(scene, cam);
    if (running) raf = requestAnimationFrame(frame);
  }
  return {
    set progress(p) { P = p; },
    pointer(nx, ny) { tmx = nx; tmy = ny; },
    drop,
    start() { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); },
    stop() { running = false; cancelAnimationFrame(raf); },
    still(p) { P = p; layout(p); r.render(scene, cam); },
    get count() { return mini.length; },
    debug: { cam, hero, scene },
  };
}

/* ------------------------------------------------------------------ */
export function patinaScene(canvas, { onAge } = {}) {
  const { r, env } = makeRenderer(canvas);
  const scene = new THREE.Scene();
  scene.environment = env;
  const cam = new THREE.PerspectiveCamera(28, 1, .1, 50);
  cam.position.set(0, 0, 8.2);
  const mat = copperMaterial({ age: 0 });
  const m = new THREE.Mesh(tickGeometry(), mat);
  m.scale.setScalar(.034);
  const pivot = new THREE.Group(); pivot.add(m); scene.add(pivot);
  const key = new THREE.DirectionalLight('#ffe6cc', 2.2); key.position.set(3, 3, 4); scene.add(key);
  const rim = new THREE.DirectionalLight('#cfe8da', 1.6); rim.position.set(-4, 1, -3); scene.add(rim);
  scene.add(new THREE.HemisphereLight('#ffffff', '#20160c', .4));
  r.setClearColor(0x000000, 0);
  let W = 1, H = 1;
  function resize() { W = canvas.clientWidth; H = canvas.clientHeight; r.setSize(W, H, false); cam.aspect = W / Math.max(1, H); cam.updateProjectionMatrix(); cam.position.z = cam.aspect < 1 ? 8.2 / Math.max(.62, cam.aspect) : 8.2; }
  new ResizeObserver(resize).observe(canvas); resize();

  let rotY = -.5, rotX = .1, vY = .0, drag = null, auto = true, time = 0, last = performance.now(), running = false, raf = 0;
  canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, ry: rotY, rx: rotX }; auto = false; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const ny = drag.ry + (e.clientX - drag.x) * .012;
    vY = ny - rotY; rotY = ny;
    rotX = clamp(drag.rx + (e.clientY - drag.y) * .008, -.9, .9);
  });
  const end = () => { drag = null; };
  canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now; time += dt;
    if (!drag) { if (auto) rotY += dt * .35; else { rotY += vY; vY *= .92; } }
    pivot.rotation.set(rotX, rotY, 0);
    pivot.position.y = Math.sin(time * .8) * .05;
    r.render(scene, cam);
    if (running) raf = requestAnimationFrame(frame);
  }
  return {
    set age(a) { mat.userData.age.value = a; onAge && onAge(a); },
    get age() { return mat.userData.age.value; },
    start() { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); },
    stop() { running = false; cancelAnimationFrame(raf); },
    still() { pivot.rotation.set(rotX, rotY, 0); r.render(scene, cam); },
    set rough(v) { mat.roughness = v; mat.clearcoat = v > .3 ? .1 : .55; if (!running) this.still(); },
    material: mat,
  };
}
