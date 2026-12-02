// KahaniVerse "EP8 look" engine: forest tree line + sun, banded skies, light rays, sparkles,
// flat characters, timed Hindi captions, title card, question card, end card.
const W = 1080, H = 1920, HY = 1180;
const cv = document.getElementById('c'), X = cv.getContext('2d');
const offA = document.createElement('canvas'); offA.width = W; offA.height = H;
const offB = document.createElement('canvas'); offB.width = W; offB.height = H;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, p) => a + (b - a) * p;
const ease = p => { p = clamp(p); return p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2 };
const eOut = p => { p = clamp(p); return 1 - Math.pow(1 - p, 3) };
const eIn = p => { p = clamp(p); return p * p * p };
const seg = (t, a, b) => clamp((t - a) / (b - a));
const D2R = Math.PI / 180;
function hex(c) { c = c.replace('#', ''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)) }
function mix(c1, c2, p) { const a = hex(c1), b = hex(c2); return 'rgb(' + a.map((v, i) => Math.round(lerp(v, b[i], p))).join(',') + ')' }
function shade(col, k) { const a = hex(col); return 'rgb(' + a.map(v => Math.min(255, Math.round(v * k))).join(',') + ')' }
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h) }
function poly(c, p, col) { c.fillStyle = col; c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill() }
function circ(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, Math.PI * 2); c.fill() }
function ell(c, x, y, rx, ry, col, rot = 0) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); c.fill() }
function rrect(c, x, y, w, h, r, col) { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill() }
function limb(c, x1, y1, x2, y2, w, col) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke() }
function glow(c, x, y, r, col, a) { if (a <= 0) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(' + col + ',' + a + ')'); g.addColorStop(1, 'rgba(' + col + ',0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r) }
function dim(c, a, col = '15,8,15') { if (a > 0) { c.fillStyle = 'rgba(' + col + ',' + a + ')'; c.fillRect(0, 0, W, H) } }

// ---------- environment ----------
const SKY = {
  forest: { st: ['#132420', '#1f3a2c', '#35553a', '#6f8148', '#b5a25a'], gl: '#d8b357', glow: 'rgba(230,220,120,0.35)', g1: '#2f4a2d', g2: '#243b24', tr: ['#173327', '#21432f', '#2d5a40', '#3a6b4d'], tk: '#16291e', sun: '#f4dc93', water: ['#2f5a5a', '#3d7068', '#5a8f80'] },
  dawn: { st: ['#2a3550', '#55607a', '#c98a6a', '#f0b070', '#f7d48a'], gl: '#f2c46a', glow: 'rgba(255,220,150,0.4)', g1: '#3a4a30', g2: '#2c3a26', tr: ['#1c3328', '#254534', '#315a42', '#3d6c50'], tk: '#18291f', sun: '#fbe4a0', water: ['#4a6a80', '#6a8aa0', '#9ab8c0'] },
  dusk: { st: ['#241c44', '#45275a', '#8a2f55', '#c8443f', '#ea8a3c'], gl: '#f0a447', glow: 'rgba(255,170,90,0.35)', g1: '#3b3430', g2: '#2c2725', tr: ['#163024', '#1e3d2d', '#28503b', '#336148'], tk: '#14241b', sun: '#f6cf7c', water: ['#4a2f50', '#7a3f55', '#c06a50'] },
  night: { st: ['#1a121c', '#26161f', '#3a1f2a', '#55303a', '#6e3d40'], gl: '#8a4a3e', glow: 'rgba(200,120,110,0.18)', g1: '#2b201f', g2: '#211819', tr: ['#142019', '#1a2a21', '#203328', '#273d30'], tk: '#0f1813', sun: '#e9c9a0', water: ['#1f2236', '#2a2e48', '#3a3f5a'] },
  navy: { st: ['#0f1030', '#1a1840', '#2c2056', '#4a2a62', '#6a3266'], gl: '#7a3a5a', glow: 'rgba(160,120,220,0.2)', g1: '#1d1830', g2: '#161226', tr: ['#121a24', '#16212c', '#1b2833', '#20303a'], tk: '#0c1218', sun: '#dcd6f0', water: ['#1a1a3a', '#24244a', '#33335a'] },
};
function bands(c, stops, y0, y1, n) {
  const h = (y1 - y0) / n;
  for (let i = 0; i < n; i++) { const p = i / (n - 1) * (stops.length - 1), k = Math.min(stops.length - 2, Math.floor(p)); c.fillStyle = mix(stops[k], stops[k + 1], p - k); c.fillRect(0, y0 + i * h, W, h + 1) }
}
const TREES = (() => { const r = rng(7), back = [], front = []; for (let x = -80; x < 1200; x += 135) back.push({ x: x + r() * 40, y: HY - 250 - r() * 60, r: 115 + r() * 40 }); for (let x = -40; x < 1200; x += 120) front.push({ x: x + r() * 50, y: HY - 150 - r() * 50, r: 85 + r() * 35 }); return { back, front } })();
function env(c, o) {
  const S = SKY[o.sky], t = o.t || 0;
  bands(c, S.st, 0, HY, 46);
  if (o.stars) { const r = rng(3); for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * HY * 0.8, a = 0.3 + 0.5 * Math.abs(Math.sin(t * 1.5 + i)); c.fillStyle = 'rgba(255,240,220,' + a * 0.7 + ')'; c.fillRect(x, y, 2.5, 2.5) } }
  if (o.sun !== false) {
    const sx = o.sunX ?? 760, sy = o.sunY ?? HY - 330, sr = o.sunR ?? 125;
    const g = c.createRadialGradient(sx, sy, sr * 0.6, sx, sy, sr * 4.2); g.addColorStop(0, S.glow); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, HY + 200);
    circ(c, sx, sy, sr, o.sunCol || S.sun);
  }
  if (o.mountains) { poly(c, [-50, HY - 80, 180, HY - 420, 380, HY - 160, 560, HY - 470, 820, HY - 150, 1000, HY - 380, 1150, HY - 120, 1150, HY, -50, HY], shade(S.tr[0], 0.9)); poly(c, [180, HY - 420, 230, HY - 360, 150, HY - 370], 'rgba(255,255,255,0.25)'); poly(c, [560, HY - 470, 615, HY - 400, 520, HY - 410], 'rgba(255,255,255,0.25)') }
  if (o.trees !== false) {
    rect(c, 0, HY - 95, W, 95, S.gl);
    const gs = c.createLinearGradient(0, HY - 95, 0, HY); gs.addColorStop(0, 'rgba(0,0,0,0.25)'); gs.addColorStop(1, 'rgba(255,255,255,0.08)'); c.fillStyle = gs; c.fillRect(0, HY - 95, W, 95);
    const r = rng(11); for (let x = -10; x < W; x += 34 + r() * 40) { const w = 10 + r() * 16; rect(c, x, HY - 170, w, 170, S.tk) }
    if (o.flags) { const rf = rng(5); for (let i = 0; i < 9; i++) { const x = 40 + i * 125 + rf() * 40, h = 200 + rf() * 80; rect(c, x, HY - h, 5, h, '#2a1b14'); const fl = Math.sin(t * 4 + i) * 6; poly(c, [x + 5, HY - h, x + 62, HY - h + 14 + fl, x + 5, HY - h + 30], ['#b8323a', '#e3a63b', '#3d5fa8'][i % 3]) } }
    for (const b of TREES.back) { circ(c, b.x, b.y, b.r, S.tr[0]); circ(c, b.x + b.r * 0.55, b.y + b.r * 0.35, b.r * 0.75, S.tr[0]) }
    for (const b of TREES.front) { circ(c, b.x, b.y, b.r, S.tr[1]); circ(c, b.x - b.r * 0.5, b.y + b.r * 0.3, b.r * 0.7, S.tr[2]); circ(c, b.x + b.r * 0.2, b.y - b.r * 0.25, b.r * 0.55, S.tr[3]) }
    const r2 = rng(19); for (let x = 20; x < W; x += 90 + r2() * 70) rect(c, x, HY - 110, 14 + r2() * 8, 110, S.tk);
  }
  if (o.arena) arena(c, t, o.cheer || 0);
  rect(c, 0, HY, W, H - HY, S.g1); rect(c, 0, HY + 330, W, H - HY - 330, S.g2);
  const gg = c.createLinearGradient(0, HY, 0, HY + 60); gg.addColorStop(0, 'rgba(0,0,0,0.25)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gg; c.fillRect(0, HY, W, 60);
  if (o.river) river(c, o.sky, t, o.riverY ?? HY + 40, o.riverH ?? 230);
}
function river(c, sky, t, y, h) {
  const Wc = SKY[sky].water;
  for (let i = 0; i < 8; i++) { c.fillStyle = mix(Wc[0], Wc[2], i / 8); c.fillRect(0, y + i * h / 8, W, h / 8 + 1) }
  c.strokeStyle = 'rgba(255,255,255,0.22)'; c.lineWidth = 4; c.lineCap = 'round';
  for (let j = 0; j < 14; j++) { const yy = y + 20 + (j % 7) * h / 7.5, x0 = ((j * 173 + t * 60) % (W + 200)) - 100; c.beginPath(); c.moveTo(x0, yy); c.lineTo(x0 + 70, yy); c.stroke() }
  rect(c, 0, y + h, W, 8, 'rgba(0,0,0,0.18)');
}
function arena(c, t, cheer) {
  // wooden stands with crowd in front of tree line
  for (let row = 0; row < 3; row++) {
    const y = HY - 230 + row * 70; rect(c, 0, y + 40, W, 30, row % 2 ? '#6b4423' : '#7a5030');
    const r = rng(40 + row); for (let x = 10 + row * 18; x < W; x += 38) {
      const b = cheer * Math.abs(Math.sin(t * 8 + x)) * 10; const col = ['#a3303c', '#3d5fa8', '#e3a63b', '#5a8a4a', '#8a4a8a'][Math.floor(r() * 5)];
      rect(c, x - 11, y + 8 - b, 22, 34, shade(col, 0.8)); circ(c, x, y - 2 - b, 10, '#b57848');
      if (cheer > 0.5 && (x / 38 | 0) % 3 === 0) limb(c, x + 8, y + 10 - b, x + 16, y - 22 - b, 5, '#b57848');
    }
  }
  for (let i = 0; i < 6; i++) { const x = 90 + i * 180; rect(c, x, HY - 330, 6, 120, '#3a2418'); const fl = Math.sin(t * 4 + i) * 6; poly(c, [x + 6, HY - 330, x + 60, HY - 318 + fl, x + 6, HY - 302], ['#b8323a', '#e3a63b', '#3d5fa8'][i % 3]) }
}
function rays(c, t, a = 1) {
  c.save(); c.globalAlpha = a;
  const R = [[90, 70, 0.07], [300, 110, 0.06], [520, 60, 0.08], [690, 130, 0.05], [900, 80, 0.07], [1040, 100, 0.05]];
  for (let i = 0; i < R.length; i++) { const [x0, w, al] = R[i]; const dx = Math.sin(t * 0.3 + i) * 25; c.fillStyle = 'rgba(255,250,220,' + al + ')'; c.beginPath(); c.moveTo(x0 + dx, -20); c.lineTo(x0 + dx + w, -20); c.lineTo(x0 + dx + w + 230, HY + 360); c.lineTo(x0 + dx + 230, HY + 360); c.closePath(); c.fill() }
  c.restore();
}
function sparkles(c, t, n, col = '255,230,160', seed = 1) { const r = rng(seed); for (let i = 0; i < n; i++) { const x = r() * W, sp = 20 + r() * 40, ph = r() * 100; const y = H - ((t * sp + ph * 20) % (H * 0.9)) - 100; const a = 0.25 + 0.5 * Math.abs(Math.sin(t * 2 + i)); c.fillStyle = 'rgba(' + col + ',' + a + ')'; c.fillRect(x + Math.sin(t + i) * 10, y, 3, 3) } }
function vignette(c, a = 0.45) { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.3, W / 2, H * 0.5, H * 0.8); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,' + a + ')'); c.fillStyle = g; c.fillRect(0, 0, W, H) }

// ---------- characters ----------
const CH = {
  drona: { skin: '#e7a877', top: '#e98a30', sash: '#c6532a', low: '#e2aa3c', hair: '#efe9dc', beard: '#efe9dc', head: 'drona' },
  krishna: { skin: '#4f7fd0', sash: '#c8323a', low: '#eec23d', hair: '#1f1b2e', head: 'krishna' },
  arjuna: { skin: '#c98a55', sash: '#3f62b5', low: '#efe9dc', hair: '#22180f', head: 'crown' },
  bhima: { skin: '#b77843', sash: '#e3a63b', low: '#6b3a8c', hair: '#22180f', head: 'band', bw: 1.3, beard: '#22180f' },
  yudh: { skin: '#c98a55', sash: '#e3a63b', low: '#efe9dc', hair: '#22180f', head: 'crown', beard: '#22180f' },
  nakul: { skin: '#c98a55', sash: '#5a8a4a', low: '#efe9dc', hair: '#22180f', head: 'crown' },
  karna: { skin: '#c9874f', top: '#e9b743', armor: true, kundal: true, sash: '#b8323a', low: '#9a2f35', hair: '#22180f', head: 'crown' },
  karnaPlain: { skin: '#c9874f', sash: '#b8323a', low: '#9a2f35', hair: '#22180f', head: 'crown' },
  karnaBrahmin: { skin: '#c9874f', top: '#e9b743', armor: true, kundal: true, sash: '#efe9dc', low: '#efe9dc', hair: '#22180f', head: 'jata' },
  duryo: { skin: '#c48552', top: '#5a2a6a', sash: '#e3a63b', low: '#3a2a5a', hair: '#22180f', head: 'crown', beard: '#22180f' },
  kripa: { skin: '#e2a574', top: '#d9a04a', sash: '#a8552a', low: '#efe9dc', hair: '#efe9dc', beard: '#efe9dc', head: 'jataW' },
  durvasa: { skin: '#d79a68', top: '#c8642a', sash: '#8a3a1a', low: '#d9882e', hair: '#5a3a20', beard: '#8a8070', head: 'jata' },
  parashu: { skin: '#cf8e5a', sash: '#8a3a1a', low: '#d9772a', hair: '#3a2418', beard: '#3a2418', head: 'jata', bw: 1.25 },
  brahmin: { skin: '#d9a070', top: '#e0c9a0', sash: '#c8642a', low: '#efe9dc', hair: '#efe9dc', beard: '#efe9dc', head: 'jataW' },
  indra: { skin: '#d9a070', top: '#3d5fa8', sash: '#e3a63b', low: '#efe9dc', hair: '#22180f', head: 'crown', beard: '#22180f' },
  surya: { skin: '#f2b04a', top: '#f6cf55', sash: '#c8323a', low: '#e98a30', hair: '#8a3a1a', head: 'crown', glowAll: true },
  adhi: { skin: '#b97a48', top: '#8a5a30', sash: '#e3a63b', low: '#efe9dc', hair: '#22180f', head: 'turban', beard: '#22180f' },
  kunti: { skin: '#e3a676', fem: true, top: '#a3263a', sari: '#c8406a', border: '#e3a63b', hair: '#1f1712', head: 'femcrown' },
  kuntiOld: { skin: '#dba070', fem: true, top: '#efe9dc', sari: '#f2ede2', border: '#c8a050', hair: '#9a9488', head: 'veil' },
  radha: { skin: '#c98a55', fem: true, top: '#3a6a4a', sari: '#5a9a5a', border: '#e3a63b', hair: '#1f1712', head: 'fem' },
  abhi: { skin: '#d49a68', sash: '#3f62b5', low: '#e3a63b', hair: '#22180f', head: 'band' },
  sil: { skin: '#2a2230', top: '#2a2230', sash: '#2a2230', low: '#2a2230', hair: '#2a2230', head: 'crown' },
};
function armPts(sx, sy, u, f, L1 = 105, L2 = 95) { const ex = sx + Math.cos(u * D2R) * L1, ey = sy + Math.sin(u * D2R) * L1; return { ex, ey, hx: ex + Math.cos(f * D2R) * L2, hy: ey + Math.sin(f * D2R) * L2 } }
function drawArm(c, sx, sy, a, skin, far, sleeve) {
  const p = armPts(sx, sy, a.u, a.f); const sk = far ? shade(skin, 0.8) : skin;
  limb(c, sx, sy, p.ex, p.ey, 15, sleeve ? (far ? shade(sleeve, 0.8) : sleeve) : sk); limb(c, p.ex, p.ey, p.hx, p.hy, 14, sk);
  circ(c, lerp(p.ex, p.hx, 0.82), lerp(p.ey, p.hy, 0.82), 8.5, '#e3a63b');
  if (!sleeve) circ(c, lerp(sx, p.ex, 0.35), lerp(sy, p.ey, 0.35), 8.5, '#e3a63b');
  circ(c, p.hx, p.hy, 9.5, sk); return p;
}
function bowShape(c, hx, hy, ang, pull, col = '#d9a54a', fire) {
  c.save(); c.translate(hx, hy); c.rotate(ang * D2R);
  c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(-6, -140); c.quadraticCurveTo(70, 0, -6, 140); c.stroke();
  c.strokeStyle = 'rgba(250,240,220,0.85)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-6, -140); c.lineTo(-6 - pull, 0); c.lineTo(-6, 140); c.stroke();
  if (pull > 10) { limb(c, -6 - pull, 0, 60, 0, 4, '#f1e2c0'); poly(c, [60, -7, 80, 0, 60, 7], '#cfd6de'); if (fire) { glow(c, 70, 0, 60, fire, 0.9); circ(c, 72, 0, 9, 'rgba(255,250,220,0.95)') } }
  c.restore();
}
function fig(c, o) {
  const C = Object.assign({}, CH[o.who], o.ov || {}); const s = o.s || 1, dir = o.dir || 1, bw = (C.bw || 1) * (C.fem ? 1.12 : 1.22);
  c.save(); c.translate(o.x, o.y); c.scale(dir * s, s); if (o.rot) c.rotate(o.rot * D2R);
  if (o.alpha != null) c.globalAlpha *= o.alpha;
  if (C.glowAll || o.aura) glow(c, 0, -360, 420, o.auraCol || '255,220,120', o.aura ?? 0.5);
  const seated = !!o.seated, kneel = !!o.kneel; const oy = seated ? 250 : kneel ? 150 : 0; const lift = o.lift || 0;
  const aN = o.armN || { u: 85, f: 92 }, aF = o.armF || { u: 95, f: 88 };
  const shY = -466 + oy + lift + (o.bend ? 0 : 0);
  const sleeve = C.fem ? C.top : null;
  c.save(); if (o.bend) { c.translate(0, -340 + oy); c.rotate(o.bend * D2R); c.translate(0, 340 - oy) }
  const pF = drawArm(c, -8 * bw, shY, aF, C.skin, true, sleeve); if (o.propF) o.propF(c, pF);
  c.restore();
  // legs / lower
  if (seated) {
    const lc = C.fem ? C.sari : C.low; poly(c, [-95, 0, 100, 0, 62, -100, -58, -100], lc); poly(c, [-95, 0, 100, 0, 90, -22, -85, -22], shade(lc, 0.85)); circ(c, 70, -14, 11, C.skin);
  } else if (kneel) {
    const lc = C.fem ? C.sari : C.low; poly(c, [-50, -190, 45, -190, 95, -40, 90, 0, -40, 0, -50, -60], lc); rect(c, 60, -8, 40, 8, shade(C.skin, 0.75));
  } else if (C.fem) {
    const ph = o.walk || 0; const sw = Math.sin(ph) * 10;
    rect(c, -16 + sw * 0.3, -40, 13, 40, shade(C.skin, 0.8)); rect(c, 4 - sw * 0.3, -40, 13, 40, C.skin); rrect(c, 2 - sw * 0.3, -8, 24, 9, 4, shade(C.skin, 0.75));
    poly(c, [-40 * bw, -350 + lift, 40 * bw, -350 + lift, 52 * bw, -22, -52 * bw, -22], C.sari);
    rect(c, -52 * bw, -36, 104 * bw, 14, C.border); rect(c, -6, -350 + lift, 10, 320, shade(C.sari, 0.88));
  } else {
    const ph = o.walk || 0; const la = Math.sin(ph) * 22, lb = -la;
    for (const [lx, ang, k] of [[-14, lb, 0.8], [4, la, 1]]) { c.save(); c.translate(lx, -205 + lift); c.rotate(ang * D2R); rect(c, -7, 0, 15, 200, k < 1 ? shade(C.skin, 0.8) : C.skin); rect(c, -8, 150, 17, 8, '#e3a63b'); rect(c, -8, 172, 17, 7, '#e3a63b'); rrect(c, -8, 193, 26, 10, 4, shade(C.skin, k < 1 ? 0.65 : 0.75)); c.restore() }
    const lw = 42 * bw; rect(c, -lw, -345 + lift, lw * 2, 165, C.low); rect(c, -4, -345 + lift, 10, 165, shade(C.low, 0.85));
  }
  c.save(); if (o.bend) { c.translate(0, -340 + oy); c.rotate(o.bend * D2R); c.translate(0, 340 - oy) }
  // torso
  const tw = 38 * bw, ty = -482 + oy + lift;
  rect(c, -tw, ty, tw * 2, 140, C.top || C.skin);
  if (!C.top) rect(c, tw - 10, ty, 10, 140, shade(C.skin, 0.9));
  if (C.armor && !o.noArmor) { rect(c, -tw, ty, tw * 2, 140, '#e9b743'); for (let r = 0; r < 5; r++) for (let q = 0; q < 4; q++) circ(c, -tw + 12 + q * (tw * 2 - 20) / 3, ty + 16 + r * 26, 9, r % 2 ? '#d49a2a' : '#f5cf6a'); glow(c, 0, ty + 70, 160, '255,215,110', 0.35 + 0.1 * Math.sin((o.t || 0) * 4)) }
  if (C.fem) { rect(c, -tw, ty + 110, tw * 2, 30, C.skin); poly(c, [-tw, ty, -tw + 26, ty, tw, ty + 140, tw - 26, ty + 140], C.sari); poly(c, [-tw + 26, ty, -tw + 32, ty, tw, ty + 128, tw, ty + 140], C.border) }
  else { c.save(); c.beginPath(); c.rect(-tw, ty, tw * 2, 140); c.clip(); poly(c, [-tw, ty, -tw + 18, ty, tw, ty + 122, tw, ty + 140], C.sash); c.restore(); rect(c, -tw, ty + 132, tw * 2, 11, '#e3a63b') }
  // head
  const hb = (o.headDy || 0) + oy + lift;
  c.save(); c.translate(0, -500 + hb); if (o.headTilt) c.rotate(o.headTilt * D2R); c.translate(0, 500);
  rect(c, -9, -502, 20, 26, shade(C.skin, 0.9));
  if (C.fem && C.head !== 'veil') { rect(c, -30, -560, 24, 150, C.hair); circ(c, -26, -566, 20, C.hair) }
  rect(c, -24, -572, 50, 74, C.skin); poly(c, [26, -548, 40, -527, 26, -523], C.skin);
  if (o.eyesClosed) rect(c, 8, -541, 15, 3, '#2a1a14'); else { rect(c, 8, -545, 15, 6, '#2a1a14'); rect(c, 16, -545, 5, 3, '#f3e6d0') }
  if (o.angry) poly(c, [4, -556, 26, -550, 26, -546, 4, -551], '#2a1a14'); else rect(c, 6, -553, 19, 4, C.hair === '#efe9dc' ? '#bcb4a4' : C.hair);
  if (o.tears) { const tp = ((o.t || 0) * 1.3) % 1; ell(c, 14, -536 + tp * 40, 3.5, 5.5, 'rgba(150,210,255,' + (1 - tp) + ')') }
  const mo = o.mouth || 0; if (o.smile) { c.strokeStyle = '#3a1712'; c.lineWidth = 3; c.beginPath(); c.arc(17, -522, 8, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke() } else rect(c, 12, -516, 12, 2 + mo * 12, '#3a1712');
  if (C.fem) circ(c, 18, -558, 3, '#c8323a');
  if (!C.fem) { rect(c, -27, -578, 26, (C.head === 'drona' || C.head === 'jataW' ? 120 : 66), C.hair); rect(c, -27, -582, 53, 14, C.hair) }
  else rect(c, -27, -582, 53, 16, C.hair);
  if (C.beard) { const long = C.beard === '#efe9dc' || C.beard === '#8a8070'; poly(c, [-2, -526, 28, -526, 26, -498, 14, long ? -452 : -480, -6, long ? -462 : -486, -8, -510], C.beard); rect(c, 10, -518, 14, 3, shade(C.beard, 0.7)) }
  if (C.kundal) { circ(c, -6, -522, 10, '#f2c14a'); circ(c, -6, -522, 5, C.skin); glow(c, -6, -522, 30, '255,220,120', 0.7) }
  const hd = C.head;
  if (hd === 'drona') rrect(c, -26, -616, 48, 42, 14, C.hair);
  if (hd === 'jata' || hd === 'jataW') { rrect(c, -22, -626, 40, 52, 16, C.hair); rect(c, -24, -592, 46, 8, shade(C.hair, 0.7)) }
  if (hd === 'crown' || hd === 'krishna') { rect(c, -26, -596, 53, 18, '#e3a63b'); if (hd === 'crown') { poly(c, [-20, -596, 22, -596, 1, -690], '#e9b743'); circ(c, 1, -610, 6, '#c8323a') } else { poly(c, [-20, -596, 22, -596, 1, -640], '#e9b743'); c.save(); c.translate(-16, -618); c.rotate(-30 * D2R); ell(c, 0, -30, 12, 34, '#2f8a5a'); circ(c, 0, -46, 8, '#1f4fa0'); circ(c, 0, -46, 4, '#e3a63b'); c.restore() } }
  if (hd === 'femcrown') { rect(c, -26, -592, 53, 10, '#e3a63b'); poly(c, [-10, -592, 12, -592, 1, -622], '#e9b743') }
  if (hd === 'band') rect(c, -26, -590, 53, 12, '#e3a63b');
  if (hd === 'turban') { rrect(c, -30, -612, 60, 40, 16, '#efe9dc'); rect(c, -30, -592, 60, 8, '#c8a050') }
  if (hd === 'veil') { poly(c, [-34, -600, 30, -600, 32, -560, -34, -420, -40, -420], C.sari); rect(c, -34, -604, 64, 14, C.sari); rect(c, -34, -592, 64, 6, C.border) }
  if (hd === 'boy') { circ(c, 14, -560, 5, '#7fe0ff'); glow(c, 14, -560, 22, '180,240,255', 0.8) }
  c.restore();
  const pN = drawArm(c, 10 * bw, shY, aN, C.skin, false, sleeve); if (o.propN) o.propN(c, pN, pF);
  c.restore();
  c.restore();
}
// props
function maceProp(ang) { return (c, p) => { const dx = Math.cos(ang * D2R), dy = Math.sin(ang * D2R); limb(c, p.hx - dx * 20, p.hy - dy * 20, p.hx + dx * 95, p.hy + dy * 95, 9, '#6b4423'); circ(c, p.hx + dx * 118, p.hy + dy * 118, 34, '#e3a63b'); circ(c, p.hx + dx * 118 - 8, p.hy + dy * 118 - 10, 12, '#f5cf6a') } }
function swordProp(ang) { return (c, p) => { const dx = Math.cos(ang * D2R), dy = Math.sin(ang * D2R); limb(c, p.hx - dx * 14, p.hy - dy * 14, p.hx + dx * 12, p.hy + dy * 12, 9, '#8a5a20'); c.strokeStyle = '#e8eef5'; c.lineWidth = 10; c.beginPath(); c.moveTo(p.hx + dx * 14, p.hy + dy * 14); c.lineTo(p.hx + dx * 175, p.hy + dy * 175); c.stroke() } }
function axeProp(ang) { return (c, p) => { const dx = Math.cos(ang * D2R), dy = Math.sin(ang * D2R); limb(c, p.hx - dx * 60, p.hy - dy * 60, p.hx + dx * 130, p.hy + dy * 130, 9, '#6b4423'); c.save(); c.translate(p.hx + dx * 110, p.hy + dy * 110); c.rotate(Math.atan2(dy, dx)); c.fillStyle = '#d8dee6'; c.beginPath(); c.moveTo(-10, 0); c.lineTo(-30, -62); c.quadraticCurveTo(10, -50, 22, -66); c.lineTo(20, 0); c.closePath(); c.fill(); c.restore() } }
function spearProp(ang, glowA = 0) { return (c, p) => { const dx = Math.cos(ang * D2R), dy = Math.sin(ang * D2R); if (glowA) glow(c, p.hx + dx * 150, p.hy + dy * 150, 120, '255,230,150', glowA); limb(c, p.hx - dx * 120, p.hy - dy * 120, p.hx + dx * 170, p.hy + dy * 170, 7, glowA ? '#f5d070' : '#6b4423'); c.save(); c.translate(p.hx + dx * 170, p.hy + dy * 170); c.rotate(Math.atan2(dy, dx)); poly(c, [0, -12, 46, 0, 0, 12], glowA ? '#fff3c0' : '#cfd6de'); c.restore() } }
function staffProp(c, p) { limb(c, p.hx, p.hy - 120, p.hx, p.hy + 200, 7, '#7a5030') }
function bowHold(pull = 0, fire) { return (c, p) => bowShape(c, p.hx, p.hy, 0, pull, undefined, fire) }
function chariot(c, x, y, s, dir = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s * dir, s); if (o.tilt) c.rotate(o.tilt * D2R);
  limb(c, 100, -20, 260, -50, 8, '#6b4423');
  if (o.flag) { rect(c, -112, -450, 7, 330, '#5a3a20'); const fl = Math.sin((o.t || 0) * 5) * 8; poly(c, [-105, -450, -20, -430 + fl, -105, -400], o.flagCol || '#f4efe4') }
  rect(c, -125, -130, 240, 115, '#8a4a24'); rect(c, -125, -130, 240, 13, '#e3a63b'); rect(c, -125, -27, 240, 11, '#e3a63b');
  for (let i = 0; i < 4; i++) rect(c, -100 + i * 58, -112, 7, 80, '#a35c2c');
  wheel(c, -10, -10 + (o.sink || 0), 72, o.spin || 0); c.restore();
}
function wheel(c, x, y, wr, sp = 0) { c.save(); c.translate(x, y); circ(c, 0, 0, wr, '#e3a63b'); circ(c, 0, 0, wr - 12, '#3a2418'); c.strokeStyle = '#e3a63b'; c.lineWidth = 7; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + sp; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * (wr - 10), Math.sin(a) * (wr - 10)); c.stroke() } circ(c, 0, 0, 13, '#e3a63b'); c.restore() }
function basket(c, x, y, s = 1, baby = true, t = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (baby) { glow(c, 0, -30, 110, '255,215,110', 0.55); ell(c, 0, -28, 46, 22, '#f2c14a'); circ(c, 38, -36, 15, '#e3a676'); circ(c, 30, -42, 3, '#f2c14a') }
  c.fillStyle = '#9a6a35'; c.beginPath(); c.moveTo(-75, -30); c.quadraticCurveTo(0, 40, 75, -30); c.closePath(); c.fill();
  c.strokeStyle = '#7a5025'; c.lineWidth = 3; for (let i = -60; i <= 60; i += 20) { c.beginPath(); c.moveTo(i, -28); c.lineTo(i * 0.8, 6); c.stroke() }
  rect(c, -78, -34, 156, 8, '#b9844a'); c.restore();
}
function babyBundle(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); glow(c, 0, 0, 120, '255,215,110', 0.6); ell(c, 0, 0, 52, 26, '#f2c14a'); for (let i = -30; i <= 30; i += 15) circ(c, i, 0, 6, '#d49a2a'); circ(c, 46, -8, 17, '#e3a676'); circ(c, 38, -6, 5, '#f2c14a'); c.restore() }
function insect(c, x, y, s = 1, t = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#1a0f0a'; c.lineWidth = 2.5; for (let i = -1; i <= 1; i++) { const w = Math.sin(t * 20 + i) * 3; c.beginPath(); c.moveTo(i * 8, 0); c.lineTo(i * 10 - 6, 14 + w); c.moveTo(i * 8, 0); c.lineTo(i * 10 + 6, -14 - w); c.stroke() } ell(c, 0, 0, 16, 9, '#3a1a12'); circ(c, 15, 0, 6, '#2a100a'); c.restore() }
function drops(c, x, y, t, n = 3, col = '190,30,40') { for (let i = 0; i < n; i++) { const p = ((t * 0.8 + i / n) % 1); ell(c, x + i * 6, y + p * 70, 4, 6, 'rgba(' + col + ',' + (1 - p) + ')') } }
function cloud(c, x, y, s = 1, col = 'rgba(245,240,230,0.92)') { c.save(); c.translate(x, y); c.scale(s, s); ell(c, 0, 0, 150, 45, col); circ(c, -60, -20, 50, col); circ(c, 20, -40, 65, col); circ(c, 85, -15, 45, col); c.restore() }
function crownProp(c, x, y, s = 1, a = 1) { c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); glow(c, 0, -20, 90, '255,220,120', 0.6); rect(c, -40, -12, 80, 18, '#e3a63b'); poly(c, [-40, -12, -30, -55, -15, -12, 0, -70, 15, -12, 30, -55, 40, -12], '#e9b743'); circ(c, 0, -40, 6, '#c8323a'); c.restore() }
function throne(c, x, y, s = 1, a = 1) { c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); glow(c, 0, -120, 220, '255,215,120', 0.4); rect(c, -90, -260, 180, 240, '#c99233'); rect(c, -70, -240, 140, 150, '#a3263a'); rect(c, -110, -110, 220, 40, '#e3a63b'); rect(c, -100, -70, 20, 70, '#c99233'); rect(c, 80, -70, 20, 70, '#c99233'); circ(c, 0, -275, 26, '#e9b743'); c.restore() }
function target(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rect(c, -6, 0, 12, 260, '#6b4423'); circ(c, 0, 0, 60, '#f4efe4'); circ(c, 0, 0, 44, '#b8323a'); circ(c, 0, 0, 28, '#f4efe4'); circ(c, 0, 0, 13, '#b8323a'); c.restore() }
function arrow(c, x, y, ang, len = 90, col = '#f1e2c0') { const dx = Math.cos(ang * D2R), dy = Math.sin(ang * D2R); limb(c, x - dx * len, y - dy * len, x, y, 4, col); c.save(); c.translate(x, y); c.rotate(ang * D2R); poly(c, [0, -7, 18, 0, 0, 7], '#cfd6de'); c.restore() }
function arrowRain(c, t, n, dark = 0) { const r = rng(9); for (let i = 0; i < n; i++) { const sp = 600 + r() * 500, x0 = r() * (W + 600) - 300, yy = r() * 900 + 300, d = r() > 0.5 ? 1 : -1; const x = ((x0 + t * sp * d) % (W + 400) + W + 400) % (W + 400) - 200; arrow(c, x, yy, d > 0 ? 8 : 172, 70, 'rgba(240,225,190,0.85)') } dim(c, dark) }
function rings(c, x, y, t, n, maxR, col = '255,240,210', w = 4) { for (let i = 0; i < n; i++) { const p = ((t * 0.9 + i / n) % 1); c.strokeStyle = 'rgba(' + col + ',' + (1 - p) * 0.7 + ')'; c.lineWidth = w; c.beginPath(); c.arc(x, y, 30 + p * maxR, 0, Math.PI * 2); c.stroke() } }
function arcs(c, x, y, t, dir = 1) { for (let i = 0; i < 3; i++) { const p = ((t * 2 + i / 3) % 1); c.strokeStyle = 'rgba(255,245,220,' + (1 - p) + ')'; c.lineWidth = 5; c.beginPath(); if (dir > 0) c.arc(x, y, 20 + p * 70, -0.6, 0.6); else c.arc(x, y, 20 + p * 70, Math.PI - 0.6, Math.PI + 0.6); c.stroke() } }
function sunRays(c, x, y, r, t, a = 0.5, col = '255,220,130') { c.save(); c.translate(x, y); c.rotate(t * 0.2); for (let i = 0; i < 16; i++) { c.rotate(Math.PI / 8); c.fillStyle = 'rgba(' + col + ',' + a * 0.35 + ')'; c.beginPath(); c.moveTo(0, 0); c.lineTo(r, -18); c.lineTo(r, 18); c.closePath(); c.fill() } c.restore() }
function dust(c, x, y, t0, t, n = 7, size = 60) { const p = seg(t, t0, t0 + 1.2); if (p <= 0 || p >= 1) return; const r = rng(Math.round(x)); for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI + r() * 0.3; const d = eOut(p) * (80 + r() * 80); circ(c, x + Math.cos(a) * d * (i % 2 ? 1 : -1), y - Math.abs(Math.sin(a)) * d * 0.4, size * (0.5 + p * 0.6), 'rgba(190,170,140,' + (1 - p) * 0.5 + ')') } }
function bubble(c, x, y, rx, ry, tx, ty, a, inner, bg = 'rgba(250,244,230,0.92)') {
  if (a <= 0) return; c.save(); c.globalAlpha *= a;
  circ(c, tx, ty, 12, bg); circ(c, lerp(tx, x, 0.35), lerp(ty, y, 0.35), 20, bg); ell(c, x, y, rx, ry, bg);
  c.save(); c.beginPath(); c.ellipse(x, y, rx - 8, ry - 8, 0, 0, Math.PI * 2); c.clip(); inner(c); c.restore(); c.restore();
}
function glyph(c, ch, x, y, size, a = 1, col = '#ffe7a0') { c.save(); c.globalAlpha *= a; glow(c, x, y - size * 0.3, size * 1.4, '255,220,120', 0.6); c.font = `700 ${size}px P`; c.textAlign = 'center'; c.fillStyle = col; c.shadowColor = 'rgba(255,200,80,0.9)'; c.shadowBlur = 30; c.fillText(ch, x, y); c.restore() }
const zoom = (c, lt, d, z = 0.045, cx = 540, cy = 1150) => { const k = 1 + z * clamp(lt / d); c.translate(cx, cy); c.scale(k, k); c.translate(-cx, -cy) };
const shake = (c, t, a, b, amp = 8) => { if (t > a && t < b) c.translate(Math.sin(t * 75) * amp * (1 - seg(t, a, b)), Math.cos(t * 60) * amp * 0.4 * (1 - seg(t, a, b))) };

// ---------- text ----------
const GOLD = '#f4b73a';
function richText(c, str, cx, y, size, maxW, opts = {}) {
  c.font = `700 ${size}px P`; c.textBaseline = 'alphabetic';
  const toks = []; let hl = false; for (const part of str.split(/(\[|\])/)) { if (part === '[') hl = true; else if (part === ']') hl = false; else if (part) for (const w of part.split(/(\s+)/)) if (w) toks.push({ w, hl }) }
  const groups = []; for (const tk of toks) { const sp = /^\s+$/.test(tk.w); if (sp || !groups.length || groups[groups.length - 1].sp) groups.push({ sp, t: [] }); groups[groups.length - 1].t.push({ ...tk, m: c.measureText(tk.w).width }) }
  const lines = [[]]; let lw = 0;
  for (const g of groups) { const gm = g.t.reduce((a, b) => a + b.m, 0); if (g.sp) { if (lines[lines.length - 1].length) { lines[lines.length - 1].push(...g.t); lw += gm } continue } if (lw + gm > maxW && lines[lines.length - 1].length) { const L = lines[lines.length - 1]; while (L.length && /^\s+$/.test(L[L.length - 1].w)) L.pop(); lines.push([]); lw = 0 } lines[lines.length - 1].push(...g.t); lw += gm }
  const lh = size * 1.38;
  lines.forEach((L, i) => { while (L.length && /^\s+$/.test(L[L.length - 1].w)) L.pop(); const tw = L.reduce((a, b) => a + b.m, 0); let x = cx - tw / 2; const yy = y + i * lh; for (const tk of L) { c.save(); c.shadowColor = 'rgba(0,0,0,0.65)'; c.shadowBlur = 14; c.shadowOffsetY = 4; c.lineJoin = 'round'; c.lineWidth = size * 0.12; c.strokeStyle = 'rgba(25,15,15,0.75)'; c.strokeText(tk.w, x, yy); c.restore(); c.fillStyle = tk.hl ? (opts.hl || GOLD) : (opts.col || '#ffffff'); c.fillText(tk.w, x, yy); x += tk.m } });
  return lines.length * lh;
}
function markHL(text, kws) { let best = null; for (const k of kws) { const i = text.indexOf(k); if (i >= 0 && (!best || k.length > best.k.length)) best = { k, i } } if (!best) return text; return text.slice(0, best.i) + '[' + best.k + ']' + text.slice(best.i + best.k.length) }
function header(c) { c.save(); c.font = '500 34px PM'; c.textAlign = 'center'; c.fillStyle = 'rgba(255,255,255,0.88)'; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 8; c.fillText('महाभारत के योद्धा  ·  EP ' + EPI.ep, W / 2, 88); c.restore() }

// ---------- assemble ----------
let SC = [];
function build() {
  const P = DATA.paras, n = P.length;
  const capsOf = pi => DATA.caps.filter(x => x.p === pi).map(x => x.t0);
  SC.push({ t0: 0, t1: P[0][1], draw: (c, lt, t) => EPI.titleScene(c, lt, t, { t0: 0, t1: P[0][1], caps: capsOf(0) }), title: true });
  for (let i = 1; i < n - 1; i++) { const sp = { t0: P[i][0], t1: P[i][1], caps: capsOf(i), d: P[i][1] - P[i][0] }; const fn = EPI.scenes[i - 1]; SC.push({ t0: sp.t0, t1: sp.t1, draw: (c, lt, t) => fn(c, lt, t, sp) }) }
  SC.push({ t0: P[n - 1][0], t1: P[n - 1][1], draw: questionCard });
  SC.push({ t0: P[n - 1][1], t1: DATA.dur + 1, draw: endCard, noHeader: true });
}
function questionCard(c, lt, t) {
  env(c, { sky: 'navy', t, sun: false, stars: true }); rays(c, t, 0.35);
  const by = 1000 + Math.sin(t * 2.4) * 18; glow(c, 540, by - 120, 330, '255,200,90', 0.35);
  c.save(); c.font = '700 400px P'; c.textAlign = 'center'; c.fillStyle = GOLD; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 30; c.fillText('?', 540, by + 30); c.restore();
  c.save(); c.globalAlpha = eOut(seg(lt, 0.4, 0.9)); rrect(c, 300, 1365, 480, 96, 48, 'rgba(255,255,255,0.12)'); rrect(c, 330, 1392, 46, 34, 10, '#ffffff'); poly(c, [340, 1424, 350, 1424, 338, 1438], '#ffffff'); c.font = '700 44px P'; c.fillStyle = '#fff'; c.textAlign = 'left'; c.fillText('कमेंट में बताइए', 395, 1428); c.restore();
  sparkles(c, t, 20, '200,190,255', 21);
}
function endCard(c, lt, t) {
  bands(c, SKY.dusk.st, 0, 1430, 50); glow(c, 540, 1340, 600, '255,180,100', 0.4); circ(c, 540, 1340, 170, '#f6cf7c'); rect(c, 0, 1430, W, H - 1430, '#1d1b33');
  fig(c, { who: 'sil', x: 540, y: 1440, s: 0.82, dir: 1, armN: { u: 88, f: 85 }, armF: { u: 95, f: 92 } });
  const a = eOut(seg(lt, 0.1, 0.5)); c.save(); c.globalAlpha = a;
  if (EPI.next) { richText(c, 'अगला भाग', 540, 520, 52, 900); richText(c, '[' + EPI.next + ']', 540, 665, EPI.next.length > 14 ? 96 : 118, 1000); richText(c, 'कल सुबह 10 बजे · Follow करें', 540, 775, 54, 1000) }
  else { richText(c, 'अगला योद्धा', 540, 520, 52, 900); richText(c, '[जल्द आ रहा है]', 540, 665, 104, 1000); richText(c, 'Follow करें · कोई एपिसोड मिस न करें', 540, 775, 50, 1000) }
  c.font = '700 40px P'; c.textAlign = 'center'; c.fillStyle = GOLD; c.letterSpacing = '4px'; c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 10; c.fillText('KAHANIVERSE', 540, 860); c.letterSpacing = '0px'; c.restore();
}
function titleOverlay(c, t) {
  const a = eOut(seg(t, 0, 0.35)); c.save(); c.globalAlpha = a;
  c.font = '700 36px P'; const pw = c.measureText(EPI.pill).width + 50; rrect(c, 540 - pw / 2, 168, pw, 58, 29, '#a3262e'); c.fillStyle = '#f6d28a'; c.textAlign = 'center'; c.fillText(EPI.pill, 540, 210); c.textAlign = 'left';
  c.save(); c.translate(540, 345); const k = 0.9 + 0.1 * eOut(seg(t, 0.05, 0.5)); c.scale(k, k); richText(c, '[' + EPI.title + ']', 0, 0, EPI.title.length > 14 ? 104 : 124, 1040); c.restore(); c.restore();
}
function captions(c, t) {
  for (const cp of DATA.caps) if (t >= cp.t0 && t < cp.t1) {
    const y = cp.p === 0 ? 520 : 300; const p = eOut(seg(t, cp.t0, cp.t0 + 0.18));
    c.save(); c.globalAlpha = p; c.translate(W / 2, y); c.scale(0.92 + 0.08 * p, 0.92 + 0.08 * p); c.translate(-W / 2, -y); richText(c, markHL(cp.text, EPI.hl), W / 2, y, cp.p === 0 ? 64 : 68, 940); c.restore();
  }
}
function drawScene(ctx, sc, t) { ctx.save(); ctx.clearRect(0, 0, W, H); sc.draw(ctx, t - sc.t0, t); ctx.restore(); ctx.save(); vignette(ctx); ctx.restore() }
const FADE = 0.3;
window.render = function (t) {
  if (!SC.length) build();
  let i = SC.findIndex(s => t >= s.t0 && t < s.t1); if (i < 0) i = SC.length - 1; const sc = SC[i];
  const a = offA.getContext('2d'); drawScene(a, sc, t); X.clearRect(0, 0, W, H);
  const since = t - sc.t0;
  if (i > 0 && since < FADE) { const b = offB.getContext('2d'); drawScene(b, SC[i - 1], t); X.drawImage(offB, 0, 0); X.globalAlpha = ease(since / FADE); X.drawImage(offA, 0, 0); X.globalAlpha = 1 } else X.drawImage(offA, 0, 0);
  if (!sc.noHeader) header(X); if (sc.title) titleOverlay(X, t); captions(X, t);
};
window.renderCover = function () {
  X.save(); EPI.cover(X); X.restore(); vignette(X, 0.4);
  X.save(); X.font = '500 40px PM'; X.textAlign = 'center'; X.fillStyle = 'rgba(255,255,255,0.92)'; X.shadowColor = 'rgba(0,0,0,0.5)'; X.shadowBlur = 8; X.fillText('महाभारत के योद्धा  ·  EP ' + EPI.ep, 540, 180); X.restore();
  richText(X, '[' + EPI.title + ']', 540, 330, EPI.title.length > 14 ? 112 : 132, 1040); richText(X, EPI.sub, 540, 450, 60, 1000);
};
window.ready = document.fonts.load('700 60px P', 'अ').then(() => document.fonts.load('500 30px PM', 'अ')).then(() => document.fonts.ready).then(() => true);
