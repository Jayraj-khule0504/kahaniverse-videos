// KahaniVerse "cute cartoon" engine — the EP1-6 look: soft hazy painted backgrounds,
// chibi front-facing characters with big round heads and expressive eyes, film grain,
// gold Rozha One scene headings, white captions with dark outline.
const W = 1080, H = 1920, HY = 1150;
const cv = document.getElementById('c'), X = cv.getContext('2d');
const offA = document.createElement('canvas'); offA.width = W; offA.height = H;
const offB = document.createElement('canvas'); offB.width = W; offB.height = H;
let TNOW = 0;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, p) => a + (b - a) * p;
const ease = p => { p = clamp(p); return p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2 };
const eOut = p => { p = clamp(p); return 1 - Math.pow(1 - p, 3) };
const seg = (t, a, b) => clamp((t - a) / (b - a));
const D2R = Math.PI / 180;
function hex(c) { c = c.replace('#', ''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)) }
function mix(c1, c2, p) { const a = hex(c1), b = hex(c2); return 'rgb(' + a.map((v, i) => Math.round(lerp(v, b[i], p))).join(',') + ')' }
function shade(col, k) { const a = hex(col); return 'rgb(' + a.map(v => Math.min(255, Math.round(v * k))).join(',') + ')' }
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h) }
function poly(c, p, col) { c.fillStyle = col; c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill() }
function circ(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, Math.PI * 2); c.fill() }
function ell(c, x, y, rx, ry, col, rot = 0) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); c.fill() }
function rrect(c, x, y, w, h, r, col) { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill() }
function limb(c, x1, y1, x2, y2, w, col) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke() }
function stroke(c, col, w, fn) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); fn(); c.stroke() }
function glow(c, x, y, r, col, a) { if (a <= 0) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(' + col + ',' + a + ')'); g.addColorStop(1, 'rgba(' + col + ',0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r) }
function dim(c, a, col = '20,12,25') { if (a > 0) { c.fillStyle = 'rgba(' + col + ',' + a + ')'; c.fillRect(0, 0, W, H) } }

// ---------------------------------------------------------------- palettes
const PAL = {
  day: { sky: ['#86aac4', '#b5cad0', '#e2dfc6', '#f3e4c0'], sun: '#fff6dc', sunA: '255,244,205', hillF: '#97adb2', hillN: '#7f9c8e', g1: '#8aac60', g2: '#6d924a', tree: ['#3d7348', '#4d8752', '#62a060'], trunk: '#6b4a32', sand: '#dfc492', sand2: '#cdac78', haze: '255,240,215', wood: '#9a6a45', cloud: 'rgba(255,255,255,0.75)' },
  warm: { sky: ['#bcae9f', '#dfc6a4', '#f1d9b0', '#f7e5bf'], sun: '#fbf0d2', sunA: '255,232,185', hillF: '#a3b4b4', hillN: '#8ba49f', g1: '#9aa860', g2: '#7f9150', tree: ['#3e6e45', '#4c8250', '#5f9a5c'], trunk: '#6b4a32', sand: '#e2c595', sand2: '#cfac78', haze: '255,225,180', wood: '#9a6a45', cloud: 'rgba(255,248,235,0.7)' },
  dusk: { sky: ['#3e3566', '#7a4877', '#c96c6c', '#f0a45e', '#f6c67c'], sun: '#ffe3a2', sunA: '255,196,120', hillF: '#7a5e80', hillN: '#5f4b6a', g1: '#7d6a4a', g2: '#665538', tree: ['#2e4a3e', '#3a5a48', '#4a6c52'], trunk: '#4a3226', sand: '#cf9f6c', sand2: '#b5875a', haze: '255,185,135', wood: '#7a4e34', cloud: 'rgba(255,200,170,0.55)' },
  night: { sky: ['#17162f', '#2a2449', '#47345e', '#6b4867'], sun: '#ece6f5', sunA: '200,190,240', hillF: '#3a3456', hillN: '#2c2844', g1: '#3a3a48', g2: '#2c2c3a', tree: ['#1e2a30', '#24343a', '#2d3f45'], trunk: '#2a2020', sand: '#5e5160', sand2: '#4a404c', haze: '150,140,200', wood: '#4a3a3a', cloud: 'rgba(190,180,230,0.25)' },
};

// ---------------------------------------------------------------- background (static parts cached)
const BGC = {};
function cached(key, draw) { let b = BGC[key]; if (!b) { b = document.createElement('canvas'); b.width = W; b.height = H; draw(b.getContext('2d')); BGC[key] = b } return b }
function hills(c, y, amp, col, seed, blur) {
  const r = rng(seed); c.save(); if (blur) c.filter = `blur(${blur}px)`; c.fillStyle = col; c.beginPath(); c.moveTo(-60, H);
  let x = -60, yy = y - r() * amp; c.lineTo(x, yy);
  while (x < W + 60) { const nx = x + 160 + r() * 140, ny = y - r() * amp; c.quadraticCurveTo((x + nx) / 2, Math.min(yy, ny) - amp * 0.5 * r(), nx, ny); x = nx; yy = ny }
  c.lineTo(W + 60, H); c.closePath(); c.fill(); c.restore();
}
function banyan(c, x, y, s, P, blur = 0) {
  c.save(); if (blur) c.filter = `blur(${blur}px)`; c.translate(x, y); c.scale(s, s);
  rrect(c, -26, -230, 52, 230, 12, P.trunk); rect(c, 8, -230, 18, 230, shade(P.trunk, 0.85));
  c.strokeStyle = shade(P.trunk, 1.1); c.lineWidth = 5; for (let i = -150; i <= 150; i += 38) { if (Math.abs(i) < 30) continue; c.beginPath(); c.moveTo(i, -250); c.lineTo(i + 4, -20 - Math.abs(i) * 0.3); c.stroke() }
  const T = P.tree;
  ell(c, -90, -300, 130, 85, T[0]); ell(c, 100, -290, 120, 80, T[0]); ell(c, 0, -360, 170, 105, T[1]);
  ell(c, -120, -380, 90, 65, T[1]); ell(c, 130, -370, 95, 66, T[1]); ell(c, -20, -430, 110, 70, T[2]); ell(c, 70, -410, 70, 50, T[2]);
  c.restore();
}
function temple(c, x, y, s, P) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const st = '#e7c79d', sd = '#cfa676';
  rect(c, -170, -40, 340, 40, sd); rect(c, -150, -70, 300, 30, st);
  poly(c, [-90, -70, 90, -70, 60, -330, 0, -380, -60, -330], st); poly(c, [0, -380, 60, -330, 90, -70, 20, -70], sd);
  for (let i = 1; i < 7; i++) { const yy = -70 - i * 42, hw = lerp(90, 55, i / 7); rect(c, -hw, yy, hw * 2, 6, sd) }
  rrect(c, -22, -130, 44, 60, [22, 22, 0, 0], '#7a5038');
  circ(c, 0, -392, 16, '#e3a63b'); rect(c, -2, -470, 4, 80, '#5a3a20'); poly(c, [2, -470, 52, -456, 2, -440], '#e8642e');
  c.restore();
}
function hut(c, x, y, s, P) { c.save(); c.translate(x, y); c.scale(s, s); rect(c, -110, -150, 220, 150, '#b07a4a'); rect(c, 40, -150, 70, 150, '#9a6a3e'); rrect(c, -30, -100, 60, 100, [30, 30, 0, 0], '#5a3a26'); poly(c, [-160, -140, 0, -300, 160, -140], '#d9b060'); for (let i = -140; i < 160; i += 22) limb(c, i, -142, 0, -296, 2, 'rgba(150,110,40,0.5)'); c.restore() }
function pavilion(c, x, y, s, P) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const st = '#e8c497', sd = '#c99b6a';
  rect(c, -200, -50, 400, 50, sd); rect(c, -185, -70, 370, 22, st);
  for (const px of [-160, -60, 60, 160]) { rect(c, px - 14, -330, 28, 262, st); rect(c, px + 4, -330, 10, 262, sd) }
  rect(c, -200, -360, 400, 34, st); rect(c, -200, -334, 400, 8, sd);
  c.fillStyle = st; c.beginPath(); c.ellipse(0, -360, 170, 150, 0, Math.PI, 0); c.fill();
  c.fillStyle = sd; c.beginPath(); c.ellipse(0, -360, 170, 150, 0, Math.PI * 1.5, 0); c.lineTo(0, -360); c.fill();
  circ(c, 0, -520, 18, '#e3a63b'); rect(c, -3, -600, 6, 80, '#5a3a20'); poly(c, [3, -600, 60, -585, 3, -568], '#e8642e');
  // throne + canopy cloth
  rect(c, -70, -200, 140, 130, '#a3263a'); rect(c, -85, -220, 170, 24, '#e3a63b'); rect(c, -85, -80, 170, 14, '#e3a63b');
  // marigold garlands
  for (const [a, b] of [[-200, 0], [0, 200]]) for (let i = 0; i <= 16; i++) { const p = i / 16, xx = lerp(a, b, p), yy = -320 + Math.sin(p * Math.PI) * 40; circ(c, xx, yy, 8, i % 2 ? '#f29a2e' : '#f6c03a') }
  c.restore();
}
function stands(c, x0, x1, P) {
  const top = HY - 300;
  rect(c, x0, top, x1 - x0, 300, P.wood); rect(c, x0, top, x1 - x0, 300, 'rgba(0,0,0,0.12)');
  for (let r = 0; r < 3; r++) rect(c, x0, top + 90 + r * 66, x1 - x0, 14, shade(P.wood, 0.75));
  // striped canopy with scallops
  for (let x = x0, i = 0; x < x1; x += 48, i++) { rect(c, x, top - 70, 48, 50, i % 2 ? '#c8403a' : '#f2e2c0'); circ(c, x + 24, top - 20, 24, i % 2 ? '#c8403a' : '#f2e2c0') }
  for (let x = x0 + 30; x < x1; x += 150) { rect(c, x, top - 70, 12, 370, shade(P.wood, 0.7)) }
}
function bunting(c, y, P, seed = 3) {
  const cols = ['#e8642e', '#f6c03a', '#3d7fc0', '#c8403a', '#5aa05a'];
  c.strokeStyle = 'rgba(80,50,30,0.6)'; c.lineWidth = 2; c.beginPath();
  for (let x = 0; x <= W; x += 20) { const yy = y + Math.sin(x / W * Math.PI) * 60; x ? c.lineTo(x, yy) : c.moveTo(x, yy) } c.stroke();
  for (let x = 20, i = 0; x < W; x += 46, i++) { const yy = y + Math.sin(x / W * Math.PI) * 60; poly(c, [x - 14, yy, x + 14, yy, x, yy + 34], cols[i % 5]) }
}
function bgStatic(c, o, P) {
  const g = c.createLinearGradient(0, 0, 0, HY + 40); P.sky.forEach((s, i) => g.addColorStop(i / (P.sky.length - 1), s)); c.fillStyle = g; c.fillRect(0, 0, W, HY + 40);
  if (o.stars) { const r = rng(4); for (let i = 0; i < 80; i++) circ(c, r() * W, r() * HY * 0.7, 1 + r() * 1.8, 'rgba(255,250,235,' + (0.3 + r() * 0.6) + ')') }
  if (o.sun !== false) { const sx = o.sunX ?? 760, sy = o.sunY ?? HY - 520, sr = o.sunR ?? 110; glow(c, sx, sy, sr * 5, P.sunA, 0.45); c.save(); c.filter = 'blur(2px)'; circ(c, sx, sy, sr, o.sunCol || P.sun); c.restore() }
  hills(c, HY - 120, 220, P.hillF, 12, 6); hills(c, HY - 40, 130, P.hillN, 31, 3);
  if (o.temple) temple(c, o.temple, HY + 10, 0.9, P);
  if (o.trees !== false) { banyan(c, -40, HY + 30, 1.05, P, 1); banyan(c, 1110, HY + 20, 0.95, P, 1) }
  const hz = c.createLinearGradient(0, HY - 360, 0, HY + 60); hz.addColorStop(0, 'rgba(' + P.haze + ',0)'); hz.addColorStop(1, 'rgba(' + P.haze + ',0.45)'); c.fillStyle = hz; c.fillRect(0, HY - 360, W, 420);
  const gg = c.createLinearGradient(0, HY, 0, H); gg.addColorStop(0, P.g1); gg.addColorStop(1, P.g2); c.fillStyle = gg; c.fillRect(0, HY, W, H - HY);
  if (o.arena) {
    if (o.pavilion !== false) pavilion(c, 540, HY, 0.9, P);
    stands(c, -20, o.pavilion !== false ? 330 : 1100, P); if (o.pavilion !== false) stands(c, 750, 1100, P);
    bunting(c, HY - 520, P);
    const sg = c.createLinearGradient(0, HY, 0, H); sg.addColorStop(0, P.sand2); sg.addColorStop(0.3, P.sand); sg.addColorStop(1, shade(P.sand, 0.85)); c.fillStyle = sg; c.fillRect(0, HY, W, H - HY);
    c.save(); c.filter = 'blur(30px)'; ell(c, 540, 1560, 520, 230, 'rgba(255,240,210,0.35)'); c.restore();
  }
  if (o.battle) { const r = rng(21); for (let i = 0; i < 10; i++) { const x = 40 + i * 110 + r() * 30, h = 220 + r() * 90; rect(c, x, HY - h, 6, h, '#3a2418'); poly(c, [x + 6, HY - h, x + 70, HY - h + 16, x + 6, HY - h + 34], ['#c8403a', '#e8b03a', '#3d7fc0'][i % 3]) } army(c, P, HY - 6, 70, shade(P.hillN, 0.75), 5); army(c, P, HY + 30, 50, shade(P.hillN, 0.6), 6);
    const sg = c.createLinearGradient(0, HY + 40, 0, H); sg.addColorStop(0, P.sand2); sg.addColorStop(1, shade(P.sand, 0.8)); c.fillStyle = sg; c.fillRect(0, HY + 40, W, H - HY - 40); c.save(); c.filter = 'blur(24px)'; ell(c, 540, HY + 60, 700, 70, 'rgba(' + P.haze + ',0.5)'); c.restore() }
  if (o.hut) hut(c, o.hut, HY + 20, 1, P);
  if (o.water) { const wg = c.createLinearGradient(0, HY, 0, HY + 220); wg.addColorStop(0, '#a8c4c0'); wg.addColorStop(1, '#7fa6a4'); c.fillStyle = wg; c.fillRect(0, HY, W, 220) }
  const gs = c.createLinearGradient(0, HY, 0, HY + 80); gs.addColorStop(0, 'rgba(0,0,0,0.18)'); gs.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gs; c.fillRect(0, HY, W, 80);
}
const CLOUD = (() => { const b = document.createElement('canvas'); b.width = 520; b.height = 220; const c = b.getContext('2d'); c.filter = 'blur(14px)'; c.fillStyle = '#fff'; ell(c, 260, 140, 210, 50, '#fff'); circ(c, 190, 110, 62, '#fff'); circ(c, 290, 92, 78, '#fff'); circ(c, 370, 124, 52, '#fff'); return b })();
function clouds(c, P, t) {
  c.save(); c.globalAlpha = parseFloat(P.cloud.split(',')[3]) || 0.6;
  for (const [x0, y, s, sp] of [[80, 230, 1, 6], [640, 340, 0.8, 4], [380, 520, 0.6, 8]]) { const x = ((x0 + t * sp) % (W + 500)) - 250; c.drawImage(CLOUD, x, y, 520 * s, 220 * s) }
  c.restore();
}
function crowd(c, P, t, cheer) {
  const cols = ['#c8403a', '#3d7fc0', '#e8a83a', '#5aa05a', '#8a4a9a', '#e8642e'];
  for (let row = 0; row < 3; row++) {
    const y = HY - 225 + row * 66, r = rng(50 + row);
    for (let x = 14 + row * 20; x < W; x += 42) {
      if (x > 330 && x < 750 && P.__pav) continue;
      const b = cheer * Math.abs(Math.sin(t * 9 + x * 0.7)) * 12, col = cols[Math.floor(r() * 6)];
      rrect(c, x - 15, y + 14 - b, 30, 40, 10, shade(col, 0.85)); circ(c, x, y - b, 15, '#c48a58'); rect(c, x - 15, y - 15 - b, 30, 9, '#2a1a12');
      circ(c, x - 5, y - 1 - b, 2.4, '#2a1a12'); circ(c, x + 5, y - 1 - b, 2.4, '#2a1a12');
      if (cheer > 0.5 && (x / 42 | 0) % 2 === 0) limb(c, x + 12, y + 18 - b, x + 20, y - 18 - b, 7, '#c48a58');
    }
  }
  rect(c, 0, HY - 40, W, 14, shade(P.wood, 0.9)); for (let x = 10; x < W; x += 70) rect(c, x, HY - 40, 10, 40, shade(P.wood, 0.75));
}
function env(c, o) {
  const P = PAL[o.pal || 'day'], t = o.t ?? TNOW;
  const key = JSON.stringify([o.pal, o.sunX, o.sunY, o.sunR, o.sun, !!o.arena, o.pavilion, o.temple, o.trees, o.water, o.hut, o.stars, o.battle, o.sunCol]);
  c.drawImage(cached(key, b => bgStatic(b, o, P)), 0, 0);
  clouds(c, P, t);
  if (o.arena) { P.__pav = o.pavilion !== false; crowd(c, P, t, o.cheer || 0) }
}

// ---------------------------------------------------------------- characters (front-facing chibi)
const CH = {
  karna: { skin: '#c98a55', low: '#b5383a', sash: '#e8b03a', hair: '#2a1a12', head: 'crown', armor: true, kundal: true },
  karnaPlain: { skin: '#c98a55', low: '#b5383a', sash: '#e8b03a', hair: '#2a1a12', head: 'crown' },
  duryo: { skin: '#c58a58', low: '#5b3a8c', sash: '#e8b03a', hair: '#2a1a12', head: 'crown', mous: true, cape: '#3d2860' },
  arjuna: { skin: '#c98a55', low: '#f1ead8', sash: '#3f6ac0', hair: '#2a1a12', head: 'crown' },
  bhima: { skin: '#b97a45', low: '#d07a2a', sash: '#7a3a9a', hair: '#2a1a12', head: 'bun', mous: true, bw: 1.22 },
  drona: { skin: '#dfa778', low: '#e9902e', sash: '#c4532a', hair: '#ecebe4', beard: '#ecebe4', head: 'bunW' },
  kripa: { skin: '#e0a675', low: '#f1ead8', sash: '#b8602a', hair: '#ecebe4', beard: '#ecebe4', head: 'bunW' },
  karnaBrahmin: { skin: '#c98a55', low: '#f1ead8', sash: '#f6efe2', hair: '#2a1a12', head: 'bun', armor: true, kundal: true },
  parashu: { skin: '#cf8e5a', low: '#d9772a', sash: '#8a3a1a', hair: '#3a2418', beard: '#3a2418', head: 'jata', bw: 1.18 },
  indra: { skin: '#d9a070', low: '#3d5fa8', sash: '#e8b03a', hair: '#2a1a12', head: 'crown', mous: true, cape: '#2c4a8a' },
  brahmin: { skin: '#d9a070', low: '#f1ead8', sash: '#e8a050', hair: '#ecebe4', beard: '#ecebe4', head: 'bunW' },
  surya: { skin: '#f2b04a', low: '#e98a30', sash: '#c8323a', hair: '#8a3a1a', head: 'crown', glowAll: true },
  krishna: { skin: '#5a86d6', low: '#f2c83d', sash: '#c8323a', hair: '#1f1b2e', head: 'krishna' },
  kunti: { skin: '#e3a676', fem: true, top: '#a3263a', sari: '#c8406a', border: '#e8b03a', hair: '#1f1712', head: 'veil' },
  sil: { skin: '#2a2238', low: '#2a2238', sash: '#2a2238', hair: '#2a2238', head: 'crown', flat: true },
};
function armPts(sx, sy, u, f, L1 = 100, L2 = 92) { const ex = sx + Math.cos(u * D2R) * L1, ey = sy + Math.sin(u * D2R) * L1; return { ex, ey, hx: ex + Math.cos(f * D2R) * L2, hy: ey + Math.sin(f * D2R) * L2 } }
function drawArm(c, sx, sy, a, C, far) {
  const p = armPts(sx, sy, a.u, a.f), sk = far ? shade(C.skin, 0.9) : C.skin;
  limb(c, sx, sy, p.ex, p.ey, 24, sk); limb(c, p.ex, p.ey, p.hx, p.hy, 21, sk);
  if (!C.flat) { circ(c, lerp(sx, p.ex, 0.45), lerp(sy, p.ey, 0.45), 13, '#e8b03a'); circ(c, lerp(p.ex, p.hx, 0.8), lerp(p.ey, p.hy, 0.8), 12, '#e8b03a') }
  circ(c, p.hx, p.hy, 15, sk); return p;
}
function blinking(t, seed) { return ((t + seed * 1.37) % 3.9) < 0.12 }
function fig(c, o) {
  const C = Object.assign({}, CH[o.who], o.ov || {}); const s = o.s || 1, dir = o.dir || 1, bw = C.bw || 1;
  const t = o.t ?? TNOW, kneel = !!o.kneel, seated = !!o.seated, oy = kneel ? 150 : seated ? 200 : 0, lift = o.lift || 0;
  c.save(); c.translate(o.x, o.y);
  if (o.alpha != null) c.globalAlpha *= o.alpha;
  if (!C.flat && !o.rot) ell(c, 0, 4, (kneel || seated ? 130 : 82) * s * bw, 17 * s, 'rgba(40,25,20,0.28)');
  c.scale(dir * s, s); if (o.rot) c.rotate(o.rot * D2R);
  if (C.glowAll) glow(c, 0, -420 + oy, 520, '255,210,110', 0.55);
  if (o.aura) glow(c, 0, -400 + oy, 430, o.auraCol || '255,220,120', o.aura);
  const aN = o.armN || { u: 78, f: 86 }, aF = o.armF || { u: 102, f: 94 };
  const shY = -455 + oy + lift, shX = 56 * bw;
  if (C.cape) poly(c, [-62 * bw, shY - 10, 62 * bw, shY - 10, 80 * bw, -60 + oy, -80 * bw, -60 + oy], C.cape);
  const pF = drawArm(c, -shX, shY, aF, C, true); if (o.propF) o.propF(c, pF);
  // ---- lower body
  if (seated) {
    ell(c, 0, -62, 150 * bw, 62, C.fem ? C.sari : C.low); ell(c, 40, -62, 110 * bw, 50, shade(C.fem ? C.sari : C.low, 0.9));
    ell(c, -118, -22, 26, 12, shade(C.skin, 0.85)); ell(c, 122, -22, 26, 12, shade(C.skin, 0.85));
    rect(c, -64 * bw, -146, 128 * bw, 18, C.fem ? C.border : '#e8b03a'); if (!C.fem) circ(c, 0, -137, 9, '#c8323a');
  } else if (C.fem) {
    const top = -335 + lift; poly(c, [-60, top, 60, top, 92, -12, -92, -12], C.sari); poly(c, [10, top, 60, top, 92, -12, 30, -12], shade(C.sari, 0.88));
    for (const px of [-30, -6, 18]) limb(c, px, top + 40, px * 1.4, -20, 3, shade(C.sari, 0.8));
    rect(c, -92, -34, 184, 22, C.border); ell(c, -30, -6, 22, 10, shade(C.skin, 0.85)); ell(c, 30, -6, 22, 10, shade(C.skin, 0.85));
  } else if (kneel) {
    poly(c, [-62 * bw, -180, 62 * bw, -180, 125, -55, 125, -8, -50, -8, -66 * bw, -70], C.low);
    poly(c, [0, -180, 62 * bw, -180, 125, -55, 125, -30, 10, -60], shade(C.low, 0.88));
    rrect(c, -70, -26, 170, 26, 12, shade(C.skin, 0.88)); ell(c, 108, -10, 26, 12, shade(C.skin, 0.8));
    rect(c, -66 * bw, -196, 132 * bw, 18, '#e8b03a'); circ(c, 0, -187, 9, '#c8323a');
  } else {
    const ph = o.walk || 0, la = Math.sin(ph) * 14, lb = -la;
    for (const [lx, ang, k] of [[-25, lb, 0.88], [25, la, 1]]) {
      c.save(); c.translate(lx * bw, -175 + lift); c.rotate(ang * D2R);
      rrect(c, -12, 0, 24, 172, 10, shade(C.skin, k)); circ(c, 0, 150, 12, '#e8b03a'); ell(c, lx > 0 ? 10 : -10, 172, 24, 11, shade(C.skin, k * 0.85)); c.restore();
    }
    const top = -335 + lift, wT = 62 * bw, wB = 74 * bw;
    poly(c, [-wT, top, wT, top, wB, -150, -wB, -150], C.low);
    poly(c, [wT * 0.35, top, wT, top, wB, -150, wB * 0.45, -150], shade(C.low, 0.88));
    poly(c, [-10, top, 12, top, 18, -150, -16, -150], shade(C.low, 0.8));
    rect(c, -wB, -158, wB * 2, 8, 'rgba(0,0,0,0.08)');
    rect(c, -wT - 2, top - 12, (wT + 2) * 2, 18, '#e8b03a'); circ(c, 0, top - 3, 9, '#c8323a');
  }
  // ---- torso
  const tw = 60 * bw, ty = -470 + oy + lift;
  rrect(c, -tw, ty, tw * 2, 142, [26, 26, 8, 8], C.skin);
  rrect(c, tw * 0.45, ty, tw * 0.55, 142, [0, 26, 8, 0], shade(C.skin, 0.92));
  if (!C.flat) {
    stroke(c, shade(C.skin, 0.78), 3, () => { c.moveTo(-36, ty + 52); c.quadraticCurveTo(-18, ty + 64, -4, ty + 52); c.moveTo(6, ty + 52); c.quadraticCurveTo(22, ty + 64, 38, ty + 52) });
    circ(c, 2, ty + 118, 3, shade(C.skin, 0.7));
    if (C.fem) { rrect(c, -tw, ty, tw * 2, 64, [26, 26, 6, 6], C.top); c.save(); c.beginPath(); c.roundRect(-tw, ty, tw * 2, 142, [26, 26, 8, 8]); c.clip(); poly(c, [-tw - 4, ty - 6, -tw + 40, ty - 6, tw + 4, ty + 146, tw - 40, ty + 146], C.sari); poly(c, [-tw + 34, ty - 6, -tw + 44, ty - 6, tw + 4, ty + 132, tw + 4, ty + 146], C.border); c.restore() }
    if (C.armor && !o.noArmor) {
      rrect(c, -tw + 4, ty + 6, tw * 2 - 8, 104, 22, '#e9b743');
      for (let r = 0; r < 4; r++) for (let q = 0; q < 5; q++) { const xx = -tw + 20 + q * (tw * 2 - 40) / 4 + (r % 2) * 10, yy = ty + 22 + r * 24; if (xx < tw - 10) circ(c, xx, yy, 9, r % 2 ? '#d49a2a' : '#f7d474') }
      glow(c, 0, ty + 60, 170, '255,215,110', 0.32 + 0.1 * Math.sin(t * 4));
    }
    if (!C.fem) { c.save(); c.beginPath(); c.roundRect(-tw, ty, tw * 2, 142, [26, 26, 8, 8]); c.clip();
    poly(c, [-tw, ty + 4, -tw + 26, ty - 6, tw + 4, ty + 128, tw - 22, ty + 146], C.sash); c.restore() }
    stroke(c, '#e8b03a', 6, () => { c.moveTo(-34, ty + 4); c.quadraticCurveTo(0, ty + 40, 34, ty + 4) });
    circ(c, 0, ty + 24, 6, '#c8323a');
  }
  // ---- head
  const hb = oy + lift + (o.headDy || 0), hy = -560 + hb;
  c.save(); c.translate(0, -490 + hb); if (o.headTilt) c.rotate(o.headTilt * D2R); c.translate(0, 490 - hb);
  rect(c, -16, hy + 50, 32, 30, shade(C.skin, 0.88));
  face(c, C, hy, t, o);
  c.restore();
  const pN = drawArm(c, shX, shY, aN, C, false); if (o.propN) o.propN(c, pN, pF);
  c.restore();
}
function face(c, C, hy, t, o) {
  const fx = 9, hair = C.hair;
  if (C.hood) { c.fillStyle = C.hood; c.beginPath(); c.ellipse(0, hy - 30, 150, 175, 0, 0, Math.PI * 2); c.fill(); c.fillStyle = shade(C.hood.length === 7 ? C.hood : '#2f7a5a', 1.25); for (let i = -2; i <= 2; i++) ell(c, i * 52, hy - 150 + Math.abs(i) * 30, 18, 12, 'rgba(255,240,180,0.55)') }
  if (C.fem) { ell(c, -66, hy + 70, 30, 95, hair); ell(c, 66, hy + 70, 30, 95, hair) }
  circ(c, 0, hy - 6, 92, hair);
  if (C.head === 'bun' || C.head === 'bunW' || C.head === 'jata') { const br = C.head === 'jata' ? 44 : 34; circ(c, 0, hy - 96 - br * 0.2, br, hair); rect(c, -24, hy - 78, 48, 10, C.head === 'jata' ? '#8a5a2a' : '#e8b03a') }
  if (C.fem) circ(c, -20, hy - 92, 30, hair);
  for (const sx of [-1, 1]) circ(c, sx * 84, hy + 6, 16, shade(C.skin, 0.92));
  circ(c, 0, hy + 4, 84, C.skin);
  if (C.flat) { if (C.head === 'crown') crownShape(c, hy, true); return }
  // fringe
  c.save(); c.beginPath(); c.arc(0, hy + 4, 84, 0, Math.PI * 2); c.clip();
  c.fillStyle = hair; c.beginPath(); c.moveTo(-90, hy - 90); c.lineTo(90, hy - 90); c.lineTo(90, hy - 26);
  for (let i = 0; i <= 6; i++) { const x = 90 - i * 30; c.quadraticCurveTo(x - 15, hy - 52, x - 30, hy - 30 - (i % 2) * 8) }
  c.closePath(); c.fill(); c.restore();
  // beard (elders) behind mouth
  if (C.beard) { c.fillStyle = C.beard; c.beginPath(); c.moveTo(-74, hy + 20); c.quadraticCurveTo(-70, hy + 120, fx, hy + 170); c.quadraticCurveTo(70, hy + 120, 78, hy + 20); c.quadraticCurveTo(fx, hy + 60, -74, hy + 20); c.fill() }
  // eyes
  const closed = o.eyesClosed || blinking(t, (o.x || 0) * 0.01), sad = o.sad, ang = o.angry;
  for (const ex of [fx - 30, fx + 28]) {
    if (closed) stroke(c, '#2a1a14', 4, () => { c.moveTo(ex - 13, hy - 2); c.quadraticCurveTo(ex, hy + (sad ? -6 : 6), ex + 13, hy - 2) });
    else { ell(c, ex, hy - 4, 15, 18, '#fffaf2'); circ(c, ex + 4, hy - 1, 10.5, '#2a1a14'); circ(c, ex + 7, hy - 7, 3.6, '#ffffff') }
    const inner = ex < fx ? 1 : -1;
    stroke(c, C.beard === '#ecebe4' ? '#bdb6a8' : hair, 5, () => { c.moveTo(ex - 14, hy - 30 + (ang ? -inner * 6 : sad ? inner * 6 : 0)); c.lineTo(ex + 14, hy - 30 + (ang ? inner * 6 : sad ? -inner * 6 : 0)) });
  }
  if (o.tears) { const tp = (t * 1.2) % 1; ell(c, fx - 30, hy + 20 + tp * 50, 4, 6, 'rgba(150,210,255,' + (1 - tp) + ')') }
  stroke(c, shade(C.skin, 0.72), 3, () => { c.moveTo(fx + 2, hy + 14); c.quadraticCurveTo(fx + 9, hy + 22, fx + 1, hy + 27) });
  ell(c, fx - 52, hy + 32, 14, 8, 'rgba(235,110,110,0.28)'); ell(c, fx + 52, hy + 32, 14, 8, 'rgba(235,110,110,0.28)');
  // mouth
  const mo = o.mouth || 0, my = hy + 48;
  if (C.mous) { c.fillStyle = hair; c.beginPath(); c.moveTo(fx, my - 12); c.quadraticCurveTo(fx - 22, my - 16, fx - 32, my - 4); c.quadraticCurveTo(fx - 18, my - 8, fx, my - 6); c.quadraticCurveTo(fx + 18, my - 8, fx + 32, my - 4); c.quadraticCurveTo(fx + 22, my - 16, fx, my - 12); c.fill() }
  if (mo > 0.05) { ell(c, fx, my + 2, 10, 3 + mo * 11, '#7a2a24'); ell(c, fx, my + 4 + mo * 5, 6, 2 + mo * 4, '#d86a5a') }
  else if (sad) stroke(c, '#7a2a24', 4, () => { c.moveTo(fx - 12, my + 6); c.quadraticCurveTo(fx, my - 4, fx + 12, my + 6) });
  else if (o.smile !== false) stroke(c, '#7a2a24', 4, () => { c.moveTo(fx - 14, my - 2); c.quadraticCurveTo(fx, my + 12, fx + 14, my - 2) });
  else limb(c, fx - 9, my + 2, fx + 9, my + 2, 4, '#7a2a24');
  if (C.beard) { c.fillStyle = C.beard; c.beginPath(); c.moveTo(fx, my - 10); c.quadraticCurveTo(fx - 26, my - 14, fx - 34, my); c.quadraticCurveTo(fx - 16, my - 6, fx, my - 4); c.quadraticCurveTo(fx + 16, my - 6, fx + 34, my); c.quadraticCurveTo(fx + 26, my - 14, fx, my - 10); c.fill() }
  // tilak / bindi
  if (C.fem) circ(c, fx, hy - 48, 6, '#c8323a');
  else { stroke(c, '#fff4e4', 4, () => { c.moveTo(fx - 9, hy - 62); c.lineTo(fx - 5, hy - 40); c.moveTo(fx + 9, hy - 62); c.lineTo(fx + 5, hy - 40) }); limb(c, fx, hy - 58, fx, hy - 42, 4, '#c8323a') }
  // earrings
  for (const sx of [-1, 1]) { const ex = sx * 86, ey = hy + 30; if (C.kundal) { stroke(c, '#f2c14a', 6, () => c.arc(ex, ey, 13, 0, Math.PI * 2)); glow(c, ex, ey, 36, '255,220,120', 0.7 + 0.2 * Math.sin(t * 5)) } else circ(c, ex, ey, 8, '#e8b03a') }
  if (C.fangs) { poly(c, [fx - 12, my + 2, fx - 6, my + 2, fx - 9, my + 16], '#fffaf2'); poly(c, [fx + 6, my + 2, fx + 12, my + 2, fx + 9, my + 16], '#fffaf2') }
  if (C.head === 'horns') for (const sx of [-1, 1]) poly(c, [sx * 40, hy - 70, sx * 66, hy - 60, sx * 74, hy - 150], '#e9dcc0');
  if (C.shiva) { ell(c, fx, hy - 52, 5, 10, '#c8323a'); c.save(); c.translate(-30, hy - 128); c.fillStyle = '#f6f2e0'; c.beginPath(); c.arc(0, 0, 22, 0.6, Math.PI * 1.6); c.arc(8, -4, 18, Math.PI * 1.6, 0.6, true); c.fill(); c.restore(); stroke(c, '#3a8a5a', 9, () => { c.moveTo(-70, hy + 60); c.quadraticCurveTo(0, hy + 110, 70, hy + 60) }); circ(c, 72, hy + 56, 11, '#3a8a5a') }
  if (C.mani) { glow(c, fx, hy - 52, 40, '150,230,255', 0.8); circ(c, fx, hy - 52, 9, '#bff0ff') }
  if (C.head === 'crown') crownShape(c, hy, false);
  if (C.head === 'krishna') { crownShape(c, hy, false); c.save(); c.translate(30, hy - 150); c.rotate(25 * D2R); ell(c, 0, -36, 15, 44, '#2f8a5a'); ell(c, 0, -44, 9, 13, '#1f4fa0'); circ(c, 0, -44, 5, '#e8b03a'); c.restore() }
  if (C.head === 'veil') { c.save(); c.fillStyle = C.sari; c.beginPath(); c.arc(0, hy + 4, 100, Math.PI * 1.02, Math.PI * 1.98); c.lineTo(100, hy + 150); c.lineTo(80, hy + 160); c.lineTo(84, hy - 10); c.quadraticCurveTo(0, hy - 120, -84, hy - 10); c.lineTo(-80, hy + 160); c.lineTo(-100, hy + 150); c.closePath(); c.fill(); c.strokeStyle = C.border; c.lineWidth = 8; c.beginPath(); c.arc(0, hy + 4, 92, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); c.restore() }
}
function crownShape(c, hy, flat) {
  const g = flat ? '#2a2238' : '#e9b743', d = flat ? '#2a2238' : '#c99327';
  rect(c, -66, hy - 92, 132, 26, g); rect(c, -66, hy - 72, 132, 6, d);
  poly(c, [-66, hy - 90, -54, hy - 140, -36, hy - 98, -18, hy - 150, 0, hy - 100, 18, hy - 150, 36, hy - 98, 54, hy - 140, 66, hy - 90], g);
  poly(c, [0, hy - 92, 0, hy - 100, 18, hy - 150, 36, hy - 98, 54, hy - 140, 66, hy - 90], d);
  if (!flat) { circ(c, 0, hy - 80, 8, '#c8323a'); circ(c, -40, hy - 80, 6, '#2f8a5a'); circ(c, 40, hy - 80, 6, '#2f8a5a'); circ(c, -18, hy - 146, 5, '#c8323a'); circ(c, 18, hy - 146, 5, '#c8323a') }
}

// ---------------------------------------------------------------- props
function bowShape(c, hx, hy, ang, pull, col = '#c9893a') {
  c.save(); c.translate(hx, hy); c.rotate(ang * D2R);
  c.strokeStyle = col; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(-6, -150); c.quadraticCurveTo(80, 0, -6, 150); c.stroke();
  circ(c, -6, -150, 6, '#e8b03a'); circ(c, -6, 150, 6, '#e8b03a');
  c.strokeStyle = 'rgba(255,248,230,0.9)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-6, -150); c.lineTo(-6 - pull, 0); c.lineTo(-6, 150); c.stroke();
  if (pull > 10) { limb(c, -6 - pull, 0, 70, 0, 5, '#f1e2c0'); poly(c, [70, -8, 92, 0, 70, 8], '#cfd6de'); poly(c, [-6 - pull, 0, -6 - pull - 14, -9, -6 - pull - 8, 0, -6 - pull - 14, 9], '#c8403a') }
  c.restore();
}
function bowHold(pull = 0) { return (c, p) => bowShape(c, p.hx, p.hy, 0, pull) }
function arrow(c, x, y, ang, len = 100, col = '#f1e2c0') { const dx = Math.cos(ang * D2R), dy = Math.sin(ang * D2R); limb(c, x - dx * len, y - dy * len, x, y, 5, col); c.save(); c.translate(x, y); c.rotate(ang * D2R); poly(c, [0, -8, 20, 0, 0, 8], '#cfd6de'); c.restore() }
function target(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rect(c, -8, 0, 16, 280, '#7a5030'); circ(c, 0, 0, 72, '#f6efe2'); circ(c, 0, 0, 56, '#c8403a'); circ(c, 0, 0, 38, '#f6efe2'); circ(c, 0, 0, 20, '#c8403a'); c.restore() }
function crownProp(c, x, y, s = 1, a = 1) { c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); glow(c, 0, -20, 110, '255,220,120', 0.65); crownShape(c, 66, false); c.restore() }
function sparkles(c, t, n, col = '255,232,160', seed = 1) { const r = rng(seed); for (let i = 0; i < n; i++) { const x = r() * W, sp = 20 + r() * 40, ph = r() * 100; const y = H - ((t * sp + ph * 20) % (H * 0.9)) - 100; const a = 0.3 + 0.5 * Math.abs(Math.sin(t * 2 + i)), sz = 3 + r() * 4; c.save(); c.translate(x + Math.sin(t + i) * 10, y); c.rotate(Math.PI / 4); c.fillStyle = 'rgba(' + col + ',' + a + ')'; c.fillRect(-sz / 2, -sz / 2, sz, sz); c.restore() } }
function hearts(c, x, y, t, n = 4) { for (let i = 0; i < n; i++) { const p = ((t * 0.5 + i / n) % 1), xx = x + Math.sin(t * 2 + i) * 30, yy = y - p * 260; c.save(); c.globalAlpha = (1 - p); c.translate(xx, yy); c.scale(1.4, 1.4); c.fillStyle = '#f26a8a'; c.beginPath(); c.moveTo(0, 6); c.bezierCurveTo(-14, -4, -8, -16, 0, -8); c.bezierCurveTo(8, -16, 14, -4, 0, 6); c.fill(); c.restore() } }
function sunRays(c, x, y, r, t, a = 0.5, col = '255,220,130') { c.save(); c.translate(x, y); c.rotate(t * 0.2); for (let i = 0; i < 16; i++) { c.rotate(Math.PI / 8); c.fillStyle = 'rgba(' + col + ',' + a * 0.3 + ')'; c.beginPath(); c.moveTo(0, 0); c.lineTo(r, -22); c.lineTo(r, 22); c.closePath(); c.fill() } c.restore() }
function arcs(c, x, y, t) { for (let i = 0; i < 3; i++) { const p = ((t * 2 + i / 3) % 1); c.strokeStyle = 'rgba(255,245,220,' + (1 - p) + ')'; c.lineWidth = 6; c.beginPath(); c.arc(x, y, 20 + p * 80, -0.6, 0.6); c.stroke() } }
function anger(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#d8322e'; c.lineWidth = 7; c.lineCap = 'round'; for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.beginPath(); c.moveTo(a * 6, b * 18); c.quadraticCurveTo(a * 6, b * 6, a * 18, b * 6); c.stroke() } c.restore() }
function sweat(c, x, y, t) { const p = (t * 0.8) % 1; ell(c, x, y + p * 30, 7, 11, 'rgba(160,215,255,' + (1 - p * 0.6) + ')') }
function cheerBurst(c, x, y, t, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; const r = rng(77); for (let i = 0; i < 26; i++) { const ang = r() * Math.PI * 2, d = 60 + ((t * 120 + r() * 200) % 260); rect(c, x + Math.cos(ang) * d, y + Math.sin(ang) * d, 10, 16, ['#f6c03a', '#e8642e', '#3d7fc0', '#f26a8a'][i % 4]) } c.restore() }
function kavachProp(c, x, y, s = 1, a = 1) { c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); glow(c, 0, 0, 170, '255,215,110', 0.7); rrect(c, -62, -55, 124, 110, 24, '#e9b743'); for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++) circ(c, -42 + q * 28 + (r % 2) * 8, -36 + r * 24, 9, r % 2 ? '#d49a2a' : '#f7d474'); c.restore() }
function throne(c, x, y, s = 1, a = 1) { c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); glow(c, 0, -130, 240, '255,215,120', 0.45); rrect(c, -95, -280, 190, 260, 24, '#d9a23a'); rrect(c, -72, -255, 144, 160, 18, '#a3263a'); rect(c, -115, -115, 230, 44, '#e8b03a'); rect(c, -105, -72, 22, 72, '#c99327'); rect(c, 83, -72, 22, 72, '#c99327'); circ(c, 0, -292, 28, '#f2c14a'); c.restore() }
function axeProp(ang) { return (c, p) => { const dx = Math.cos(ang * D2R), dy = Math.sin(ang * D2R); limb(c, p.hx - dx * 70, p.hy - dy * 70, p.hx + dx * 150, p.hy + dy * 150, 11, '#7a5030'); c.save(); c.translate(p.hx + dx * 128, p.hy + dy * 128); c.rotate(Math.atan2(dy, dx)); c.fillStyle = '#aab4bf'; c.strokeStyle = '#5f6a75'; c.lineWidth = 4; c.beginPath(); c.moveTo(-14, 8); c.lineTo(-44, -70); c.quadraticCurveTo(8, -40, 40, -84); c.quadraticCurveTo(30, -30, 24, 8); c.closePath(); c.fill(); c.stroke(); limb(c, -40, -66, 38, -80, 5, '#e6ebf0'); c.restore() } }
function spearProp(ang, glowA = 0) { return (c, p) => { const dx = Math.cos(ang * D2R), dy = Math.sin(ang * D2R); if (glowA) glow(c, p.hx + dx * 160, p.hy + dy * 160, 140, '255,230,150', glowA); limb(c, p.hx - dx * 130, p.hy - dy * 130, p.hx + dx * 180, p.hy + dy * 180, 9, glowA ? '#f7d474' : '#7a5030'); c.save(); c.translate(p.hx + dx * 180, p.hy + dy * 180); c.rotate(Math.atan2(dy, dx)); poly(c, [0, -15, 56, 0, 0, 15], glowA ? '#fff6c8' : '#cfd6de'); c.restore() } }
function insect(c, x, y, s = 1, t = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#1a0f0a'; c.lineWidth = 3; for (let i = -1; i <= 1; i++) { const w = Math.sin(t * 20 + i) * 3; c.beginPath(); c.moveTo(i * 9, 0); c.lineTo(i * 11 - 7, 16 + w); c.moveTo(i * 9, 0); c.lineTo(i * 11 + 7, -16 - w); c.stroke() } ell(c, 0, 0, 19, 11, '#3a1a12'); circ(c, 18, 0, 8, '#2a100a'); circ(c, 21, -3, 2.5, '#fff'); c.restore() }
function drops(c, x, y, t, n = 3, col = '200,40,50') { for (let i = 0; i < n; i++) { const p = ((t * 0.8 + i / n) % 1); ell(c, x + i * 8, y + p * 80, 5, 8, 'rgba(' + col + ',' + (1 - p) + ')') } }
function wheel(c, x, y, wr, sp = 0) { c.save(); c.translate(x, y); circ(c, 0, 0, wr, '#e8b03a'); circ(c, 0, 0, wr - 14, '#5a3a26'); c.strokeStyle = '#e8b03a'; c.lineWidth = 8; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + sp; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * (wr - 12), Math.sin(a) * (wr - 12)); c.stroke() } circ(c, 0, 0, 15, '#e8b03a'); c.restore() }
function chariot(c, x, y, s, dir = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s * dir, s); if (o.tilt) c.rotate(o.tilt * D2R);
  limb(c, 110, -30, 280, -60, 10, '#7a5030');
  if (o.flag) { rect(c, -120, -470, 8, 340, '#5a3a20'); const fl = Math.sin((o.t ?? TNOW) * 5) * 8; poly(c, [-112, -470, -20, -450 + fl, -112, -416], o.flagCol || '#f6efe2') }
  rrect(c, -135, -150, 260, 130, 16, '#a3562c'); rect(c, -135, -150, 260, 16, '#e8b03a'); rect(c, -135, -34, 260, 12, '#e8b03a');
  for (let i = 0; i < 4; i++) circ(c, -90 + i * 60, -90, 12, '#e8b03a');
  wheel(c, -10, -10 + (o.sink || 0), 80, o.spin || 0); c.restore();
}
function arrowRain(c, t, n, dark = 0) { const r = rng(9); for (let i = 0; i < n; i++) { const sp = 600 + r() * 500, x0 = r() * (W + 600) - 300, yy = r() * 800 + 250, d = r() > 0.5 ? 1 : -1; const x = ((x0 + t * sp * d) % (W + 400) + W + 400) % (W + 400) - 200; arrow(c, x, yy, d > 0 ? 8 : 172, 80, 'rgba(245,232,200,0.9)') } dim(c, dark) }
function bubble(c, x, y, rx, ry, tx, ty, a, inner, bg = 'rgba(255,250,238,0.94)') { if (a <= 0) return; c.save(); c.globalAlpha *= a; circ(c, tx, ty, 14, bg); circ(c, lerp(tx, x, 0.35), lerp(ty, y, 0.35), 24, bg); ell(c, x, y, rx, ry, bg); c.save(); c.beginPath(); c.ellipse(x, y, rx - 10, ry - 10, 0, 0, Math.PI * 2); c.clip(); inner(c); c.restore(); c.restore() }
function rings(c, x, y, t, n, maxR, col = '255,240,210', w = 5) { for (let i = 0; i < n; i++) { const p = ((t * 0.9 + i / n) % 1); c.strokeStyle = 'rgba(' + col + ',' + (1 - p) * 0.7 + ')'; c.lineWidth = w; c.beginPath(); c.arc(x, y, 30 + p * maxR, 0, Math.PI * 2); c.stroke() } }
function shake(c, t, a, b, amp = 10) { if (t > a && t < b) c.translate(Math.sin(t * 75) * amp * (1 - seg(t, a, b)), Math.cos(t * 60) * amp * 0.4 * (1 - seg(t, a, b))) }
function army(c, P, y, n, col, seed) { const r = rng(seed); for (let i = 0; i < n; i++) { const x = r() * W, sc = 0.6 + r() * 0.3; rrect(c, x - 9 * sc, y - 40 * sc, 18 * sc, 40 * sc, 5, col); circ(c, x, y - 48 * sc, 9 * sc, col); limb(c, x + 8 * sc, y - 30 * sc, x + 10 * sc, y - 95 * sc, 3, col) } }
const zoom = (c, lt, d, z = 0.05, cx = 540, cy = 1250) => { const k = 1 + z * clamp(lt / d); c.translate(cx, cy); c.scale(k, k); c.translate(-cx, -cy) };

// ---------------------------------------------------------------- text
const GOLD = '#ffcc48';
function richText(c, str, cx, y, size, maxW, opts = {}) {
  c.font = `700 ${size}px P`; c.textBaseline = 'alphabetic';
  const toks = []; let hl = false; for (const part of str.split(/(\[|\])/)) { if (part === '[') hl = true; else if (part === ']') hl = false; else if (part) for (const w of part.split(/(\s+)/)) if (w) toks.push({ w, hl }) }
  const groups = []; for (const tk of toks) { const sp = /^\s+$/.test(tk.w); if (sp || !groups.length || groups[groups.length - 1].sp) groups.push({ sp, t: [] }); groups[groups.length - 1].t.push({ ...tk, m: c.measureText(tk.w).width }) }
  const lines = [[]]; let lw = 0;
  for (const g of groups) { const gm = g.t.reduce((a, b) => a + b.m, 0); if (g.sp) { if (lines[lines.length - 1].length) { lines[lines.length - 1].push(...g.t); lw += gm } continue } if (lw + gm > maxW && lines[lines.length - 1].length) { const L = lines[lines.length - 1]; while (L.length && /^\s+$/.test(L[L.length - 1].w)) L.pop(); lines.push([]); lw = 0 } lines[lines.length - 1].push(...g.t); lw += gm }
  const lh = size * 1.34;
  lines.forEach((L, i) => { while (L.length && /^\s+$/.test(L[L.length - 1].w)) L.pop(); const tw = L.reduce((a, b) => a + b.m, 0); let x = cx - tw / 2; const yy = y + i * lh; for (const tk of L) { c.save(); c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 16; c.shadowOffsetY = 5; c.lineJoin = 'round'; c.lineWidth = size * 0.17; c.strokeStyle = '#2a1810'; c.strokeText(tk.w, x, yy); c.restore(); c.fillStyle = tk.hl ? (opts.hl || GOLD) : (opts.col || '#ffffff'); c.fillText(tk.w, x, yy); x += tk.m } });
  return lines.length * lh;
}
function markHL(text, kws) { let best = null; for (const k of kws) { const i = text.indexOf(k); if (i >= 0 && (!best || k.length > best.k.length)) best = { k, i } } if (!best) return text; return text.slice(0, best.i) + '[' + best.k + ']' + text.slice(best.i + best.k.length) }
function heading(c, text, y, size, a, k = 1) {
  if (a <= 0 || !text) return; c.save(); c.globalAlpha = a; c.translate(540, y); c.scale(k, k);
  c.font = `400 ${size}px R`; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  let s = size; while (c.measureText(text).width > 980 && s > 50) { s -= 4; c.font = `400 ${s}px R` }
  c.shadowColor = 'rgba(255,190,80,0.55)'; c.shadowBlur = 40; c.fillStyle = 'rgba(0,0,0,0)';
  const g = c.createLinearGradient(0, -s, 0, 0); g.addColorStop(0, '#fff0b0'); g.addColorStop(0.55, '#ffc94a'); g.addColorStop(1, '#e79a2a');
  c.lineJoin = 'round'; c.lineWidth = s * 0.08; c.strokeStyle = 'rgba(90,45,15,0.85)'; c.strokeText(text, 0, 0);
  c.fillStyle = g; c.fillText(text, 0, 0); c.restore();
}
function header(c) { c.save(); c.font = '500 34px PM'; c.textAlign = 'center'; c.fillStyle = 'rgba(255,255,255,0.9)'; c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 8; c.fillText('महाभारत के योद्धा  ·  EP ' + EPI.ep, W / 2, 92); c.restore() }

// ---------------------------------------------------------------- film look
const GRAIN = [0, 1, 2, 3].map(k => { const b = document.createElement('canvas'); b.width = 540; b.height = 960; const c = b.getContext('2d'), d = c.createImageData(540, 960), r = rng(100 + k); for (let i = 0; i < d.data.length; i += 4) { const v = 110 + r() * 40 | 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255 } c.putImageData(d, 0, 0); return b });
function filmLook(c, t) {
  c.save(); c.globalCompositeOperation = 'soft-light'; c.globalAlpha = 0.5; c.drawImage(GRAIN[Math.floor(t * 12) % 4], 0, 0, W, H); c.restore();
  const g = c.createRadialGradient(W / 2, H * 0.45, H * 0.28, W / 2, H * 0.5, H * 0.78); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(30,15,10,0.5)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
}

// ---------------------------------------------------------------- assemble
let SC = [];
function build() {
  const P = DATA.paras, n = P.length;
  const capsOf = pi => DATA.caps.filter(x => x.p === pi).map(x => x.t0);
  SC.push({ t0: 0, t1: P[0][1], head: EPI.title, big: true, draw: (c, lt, t) => EPI.titleScene(c, lt, t, { t0: 0, t1: P[0][1], d: P[0][1], caps: capsOf(0) }) });
  for (let i = 1; i < n - 1; i++) { const sp = { t0: P[i][0], t1: P[i][1], caps: capsOf(i), d: P[i][1] - P[i][0] }; const fn = EPI.scenes[i - 1]; SC.push({ t0: sp.t0, t1: sp.t1, head: EPI.heads[i - 1], draw: (c, lt, t) => fn(c, lt, t, sp) }) }
  SC.push({ t0: P[n - 1][0], t1: P[n - 1][1], draw: questionCard });
  SC.push({ t0: P[n - 1][1], t1: DATA.dur + 1, draw: endCard, noHeader: true, noCaps: true });
}
function questionCard(c, lt, t) {
  env(c, { pal: 'night', t, sun: false, stars: true, arena: true, pavilion: false });
  dim(c, 0.35);
  const QW = EPI.qWho || ['karna', 'duryo'];
  fig(c, { who: QW[0], x: 330, y: 1730, s: 0.92, dir: 1, t, smile: true });
  fig(c, { who: QW[1], x: 760, y: 1730, s: 0.92, dir: -1, t, smile: true, armN: { u: 50, f: 10 } });
  const by = 760 + Math.sin(t * 2.4) * 16; glow(c, 540, by - 150, 320, '255,200,90', 0.4);
  c.save(); c.font = '400 380px R'; c.textAlign = 'center'; c.fillStyle = GOLD; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 30; c.fillText('?', 540, by); c.restore();
  c.save(); c.globalAlpha = eOut(seg(lt, 0.4, 0.9)); rrect(c, 300, 870, 480, 96, 48, 'rgba(255,255,255,0.16)'); rrect(c, 330, 897, 46, 34, 10, '#ffffff'); poly(c, [340, 929, 350, 929, 338, 943], '#ffffff'); c.font = '700 44px P'; c.fillStyle = '#fff'; c.textAlign = 'left'; c.fillText('कमेंट में बताइए', 395, 933); c.restore();
  sparkles(c, t, 22, '220,210,255', 21);
}
function endCard(c, lt, t) {
  env(c, { pal: 'dusk', t, sunX: 540, sunY: 1000, sunR: 150, trees: true });
  fig(c, { who: EPI.endWho || 'karna', x: 540, y: 1700, s: 1.0, dir: 1, t, smile: true, armN: { u: -60 + Math.sin(t * 8) * 12, f: -95 } });
  const a = eOut(seg(lt, 0.1, 0.5)); c.save(); c.globalAlpha = a;
  if (EPI.next) { richText(c, 'अगला भाग', 540, 420, 54, 900); heading(c, EPI.next, 570, 120, 1); richText(c, 'कल सुबह 10 बजे · Follow करें', 540, 690, 54, 1000) }
  else { richText(c, 'अगला योद्धा', 540, 420, 54, 900); heading(c, 'जल्द आ रहा है', 570, 110, 1); richText(c, 'Follow करें · कोई एपिसोड मिस न करें', 540, 690, 50, 1000) }
  c.font = '700 40px P'; c.textAlign = 'center'; c.fillStyle = GOLD; c.letterSpacing = '4px'; c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 10; c.fillText('KAHANIVERSE', 540, 780); c.letterSpacing = '0px'; c.restore();
}
function captions(c, t) {
  for (const cp of DATA.caps) if (t >= cp.t0 && t < cp.t1) {
    const y = 1330, p = eOut(seg(t, cp.t0, cp.t0 + 0.18));
    c.save(); c.globalAlpha = p; c.translate(W / 2, y); c.scale(0.92 + 0.08 * p, 0.92 + 0.08 * p); c.translate(-W / 2, -y); richText(c, markHL(cp.text, EPI.hl), W / 2, y, 66, 960); c.restore();
  }
}
function drawScene(ctx, sc, t) {
  ctx.save(); ctx.clearRect(0, 0, W, H); sc.draw(ctx, t - sc.t0, t); ctx.restore();
  if (sc.head) { const lt = t - sc.t0, a = eOut(seg(lt, 0.15, 0.6)); heading(ctx, sc.head, sc.big ? 470 : 400, sc.big ? 150 : 118, a, 0.9 + 0.1 * a) }
  if (sc.big && EPI.pill) { const a = eOut(seg(t, 0, 0.4)); ctx.save(); ctx.globalAlpha = a; ctx.font = '700 36px P'; const pw = ctx.measureText(EPI.pill).width + 50; rrect(ctx, 540 - pw / 2, 230, pw, 58, 29, '#a3262e'); ctx.fillStyle = '#f6d28a'; ctx.textAlign = 'center'; ctx.fillText(EPI.pill, 540, 272); ctx.restore() }
}
const FADE = 0.35;
window.render = function (t) {
  TNOW = t; if (!SC.length) build();
  let i = SC.findIndex(s => t >= s.t0 && t < s.t1); if (i < 0) i = SC.length - 1; const sc = SC[i];
  const a = offA.getContext('2d'); drawScene(a, sc, t); X.clearRect(0, 0, W, H);
  const since = t - sc.t0;
  if (i > 0 && since < FADE) { const b = offB.getContext('2d'); drawScene(b, SC[i - 1], t); X.drawImage(offB, 0, 0); X.globalAlpha = ease(since / FADE); X.drawImage(offA, 0, 0); X.globalAlpha = 1 } else X.drawImage(offA, 0, 0);
  filmLook(X, t);
  if (!sc.noHeader) header(X); if (!sc.noCaps) captions(X, t);
};
window.renderCover = function () {
  TNOW = 2; X.save(); EPI.cover(X); X.restore(); filmLook(X, 0);
  X.save(); X.font = '500 40px PM'; X.textAlign = 'center'; X.fillStyle = 'rgba(255,255,255,0.92)'; X.shadowColor = 'rgba(0,0,0,0.5)'; X.shadowBlur = 8; X.fillText('महाभारत के योद्धा  ·  EP ' + EPI.ep, 540, 170); X.restore();
  heading(X, EPI.title, 360, 150, 1); richText(X, EPI.sub, 540, 470, 58, 1000);
};
window.ready = Promise.all([document.fonts.load('700 60px P', 'अ'), document.fonts.load('500 30px PM', 'अ'), document.fonts.load('400 60px R', 'अ')]).then(() => document.fonts.ready).then(() => true);

// ---------------------------------------------------------------- EP16+ cast and props
Object.assign(CH, {
  abhi: { skin: '#c98a55', low: '#2f8a5a', sash: '#e8b03a', hair: '#2a1a12', head: 'crown' },
  abhiBaby: { skin: '#e3a676', low: '#f6efe2', sash: '#f6efe2', hair: '#2a1a12', head: 'bun' },
  subhadra: { skin: '#e3a676', fem: true, top: '#2f6a9a', sari: '#e8a03a', border: '#c8323a', hair: '#1f1712', head: 'veil' },
  uttara: { skin: '#e8b08a', fem: true, top: '#c8406a', sari: '#f26a8a', border: '#e8b03a', hair: '#1f1712', head: 'none' },
  draupadi: { skin: '#c98a60', fem: true, top: '#7a1a2a', sari: '#c8323a', border: '#e8b03a', hair: '#1f1712', head: 'none' },
  hidimbi: { skin: '#b97a55', fem: true, top: '#2f6a3a', sari: '#5aa05a', border: '#e8b03a', hair: '#1a1010', head: 'none' },
  yudhi: { skin: '#c98a55', low: '#f1ead8', sash: '#c8a03a', hair: '#2a1a12', beard: '#2a1a12', head: 'crown' },
  nakul: { skin: '#c98a55', low: '#3d7fc0', sash: '#e8b03a', hair: '#2a1a12', head: 'crown' },
  sahadev: { skin: '#c98a55', low: '#5aa05a', sash: '#e8b03a', hair: '#2a1a12', head: 'crown' },
  jayad: { skin: '#c58a58', low: '#2c5a4a', sash: '#c8323a', hair: '#2a1a12', head: 'crown', mous: true, cape: '#1f3a30' },
  lakshman: { skin: '#c58a58', low: '#8a6ac0', sash: '#e8b03a', hair: '#2a1a12', head: 'crown' },
  drupad: { skin: '#d9a070', low: '#c8403a', sash: '#e8b03a', hair: '#ecebe4', beard: '#ecebe4', head: 'crown', cape: '#8a2a2a' },
  virat: { skin: '#d9a070', low: '#3d7fc0', sash: '#e8b03a', hair: '#3a2418', beard: '#3a2418', head: 'crown', cape: '#2c4a8a' },
  balaram: { skin: '#f0d0aa', low: '#3d5fa8', sash: '#e8b03a', hair: '#2a1a12', head: 'crown', mous: true },
  bhishma: { skin: '#e0a675', low: '#f1ead8', sash: '#e8b03a', hair: '#ecebe4', beard: '#ecebe4', head: 'crown' },
  ashwa: { skin: '#cf8e5a', low: '#8a3a1a', sash: '#e8b03a', hair: '#2a1a12', head: 'bun', mani: true },
  shiva: { skin: '#8fb2d6', low: '#7a5030', sash: '#c9a06a', hair: '#3a2418', head: 'jata', bw: 1.15, shiva: true },
  kirata: { skin: '#9a6a45', low: '#5a3a20', sash: '#2f6a3a', hair: '#3a2418', head: 'jata', bw: 1.18, mous: true },
  hidimb: { skin: '#6f7f5c', low: '#4a2a1a', sash: '#8a2a1a', hair: '#1a1010', head: 'horns', bw: 1.4, fangs: true, mous: true },
  kichaka: { skin: '#c58a58', low: '#c8403a', sash: '#2a2a2a', hair: '#2a1a12', head: 'crown', mous: true, bw: 1.15, cape: '#5a1a1a' },
  vasuki: { skin: '#6aa88a', low: '#2f6a5a', sash: '#e8b03a', hair: '#1f3a30', head: 'crown', hood: '#2f7a5a' },
  bhimaCook: { skin: '#b97a45', low: '#f1ead8', sash: '#d07a2a', hair: '#2a1a12', head: 'bun', mous: true, bw: 1.22 },
  bhimaYoung: { skin: '#b97a45', low: '#d07a2a', sash: '#7a3a9a', hair: '#2a1a12', head: 'bun', bw: 1.22 },
  duryoYoung: { skin: '#c58a58', low: '#5b3a8c', sash: '#e8b03a', hair: '#2a1a12', head: 'crown' },
  kaurava: { skin: '#c58a58', low: '#5b3a8c', sash: '#8a6ac0', hair: '#2a1a12', head: 'crown', mous: true },
  arjunaBrahmin: { skin: '#c98a55', low: '#f1ead8', sash: '#f6efe2', hair: '#2a1a12', head: 'bun' },
  arjunaTapas: { skin: '#c98a55', low: '#c9893a', sash: '#7a5030', hair: '#2a1a12', head: 'jata' },
});
function gadaProp(ang = -60, col = '#e8b03a') { return (c, p) => { const dx = Math.cos(ang * D2R), dy = Math.sin(ang * D2R); limb(c, p.hx - dx * 30, p.hy - dy * 30, p.hx + dx * 150, p.hy + dy * 150, 14, '#8a5a2a'); const gx = p.hx + dx * 190, gy = p.hy + dy * 190; circ(c, gx, gy, 52, col); circ(c, gx - 14, gy - 14, 18, 'rgba(255,255,255,0.35)'); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; circ(c, gx + Math.cos(a) * 50, gy + Math.sin(a) * 50, 9, shade(col, 0.8)) } } }
function swordProp(ang = -70) { return (c, p) => { const dx = Math.cos(ang * D2R), dy = Math.sin(ang * D2R); limb(c, p.hx - dx * 22, p.hy - dy * 22, p.hx + dx * 18, p.hy + dy * 18, 12, '#7a5030'); limb(c, p.hx + dx * 18 - dy * 30, p.hy + dy * 18 + dx * 30, p.hx + dx * 18 + dy * 30, p.hy + dy * 18 - dx * 30, 9, '#e8b03a'); limb(c, p.hx + dx * 20, p.hy + dy * 20, p.hx + dx * 190, p.hy + dy * 190, 15, '#d6dde4'); limb(c, p.hx + dx * 30, p.hy + dy * 30, p.hx + dx * 180, p.hy + dy * 180, 4, '#ffffff') } }
function wheelHold(sp = 0) { return (c, p) => wheel(c, p.hx, p.hy - 40, 85, sp) }
function shankh(c, x, y, s = 1, ang = 0) { c.save(); c.translate(x, y); c.rotate(ang * D2R); c.scale(s, s); ell(c, 0, 0, 60, 34, '#fbf6ea'); poly(c, [40, -20, 90, 0, 40, 20], '#f1e6d0'); stroke(c, '#d8c8a8', 4, () => { c.arc(-10, 0, 20, 0.3, 5.5) }); c.restore() }
function shankhHold() { return (c, p) => shankh(c, p.hx + 20, p.hy - 30, 0.9, -40) }
function birdProp(c, x, y, s = 1, hit = 0) { c.save(); c.translate(x, y); c.scale(s, s); ell(c, 0, 0, 52, 32, '#b5804a'); circ(c, 44, -22, 24, '#c9935a'); poly(c, [64, -24, 92, -16, 64, -10], '#e8a03a'); poly(c, [-44, -6, -96, -30, -86, 12], '#9a6a3a'); ell(c, -6, -4, 30, 16, '#9a6a3a', -0.3); circ(c, 52, -28, 7, '#1a0f0a'); circ(c, 54, -30, 2.5, '#fff'); if (hit) { arrow(c, 50, -28, 180, 120); glow(c, 50, -28, 80, '255,230,150', hit) } limb(c, -10, 30, -10, 46, 4, '#5a3a20'); limb(c, 10, 30, 10, 46, 4, '#5a3a20'); c.restore() }
function branch(c, x0, y0, x1, y1, P) { limb(c, x0, y0, x1, y1, 26, P ? P.trunk : '#6b4a32'); for (let i = 0; i < 6; i++) { const p = 0.3 + i * 0.12; ell(c, lerp(x0, x1, p) + (i % 2 ? 20 : -20), lerp(y0, y1, p) - 30, 60, 30, i % 2 ? '#4d8752' : '#62a060', i * 0.4) } }
function fishProp(c, x, y, s = 1, ang = 0, hit = 0) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); ell(c, 0, 0, 60, 26, '#e8b03a'); poly(c, [-54, 0, -92, -28, -92, 28], '#d49a2a'); circ(c, 34, -6, 7, '#1a0f0a'); if (hit) arrow(c, 34, -6, -90, 110); c.restore() }
function garland(c, x, y, rx, ry, t = 0, start = 0, end = Math.PI) { for (let i = 0; i <= 18; i++) { const a = lerp(start, end, i / 18); circ(c, x + Math.cos(a) * rx, y + Math.sin(a) * ry, 11, i % 2 ? '#f29a2e' : '#f6c03a') } }
function shivling(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); ell(c, 0, 0, 110, 30, '#5a5a66'); rect(c, -110, -30, 220, 30, '#4a4a56'); ell(c, 0, -30, 110, 30, '#6a6a76'); rrect(c, -40, -150, 80, 130, [40, 40, 0, 0], '#3a3a46'); stroke(c, '#fff4e4', 5, () => { for (const yy of [-110, -98, -86]) { c.moveTo(-30, yy); c.lineTo(30, yy) } }); circ(c, 0, -98, 6, '#c8323a'); c.restore() }
function boar(c, x, y, s = 1, dir = 1, t = 0) { c.save(); c.translate(x, y); c.scale(s * dir, s); const b = Math.sin(t * 14) * 6; ell(c, 0, -70, 120, 66, '#5a4a40'); ell(c, 100, -80, 56, 46, '#6a5a50'); ell(c, 148, -74, 18, 22, '#c89a8a'); poly(c, [120, -60, 150, -40, 128, -52], '#fffaf2'); circ(c, 108, -96, 7, '#1a0f0a'); poly(c, [70, -124, 84, -150, 96, -118], '#4a3a30'); for (const lx of [-70, -30, 40, 80]) rect(c, lx, -20 + (lx % 2 ? b : -b), 18, 30, '#4a3a30'); stroke(c, '#3a2a20', 4, () => { c.moveTo(-90, -110); c.lineTo(-40, -130); c.lineTo(10, -112) }); c.restore() }
function snake(c, x, y, s = 1, t = 0, col = '#3a8a5a') { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = col; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 20; i++) { const xx = -160 + i * 14, yy = Math.sin(i * 0.7 + t * 4) * 22; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy) } c.stroke(); ell(c, 128, Math.sin(20 * 0.7 + t * 4) * 22 - 30, 30, 36, col); circ(c, 120, Math.sin(14 + t * 4) * 22 - 38, 5, '#fff6c8'); circ(c, 138, Math.sin(14 + t * 4) * 22 - 38, 5, '#fff6c8'); c.restore() }
function kheer(c, x, y, s = 1, poison = 0) { c.save(); c.translate(x, y); c.scale(s, s); ell(c, 0, 0, 70, 18, '#d8c8a0'); ell(c, 0, -4, 60, 12, '#fff6dc'); rrect(c, -70, 0, 140, 40, [0, 0, 30, 30], '#b5804a'); if (poison) { glow(c, 0, -20, 90, '120,220,90', poison * 0.8); for (let i = 0; i < 3; i++) { const p = ((TNOW * 0.6 + i / 3) % 1); circ(c, -20 + i * 20, -20 - p * 60, 8 * (1 - p) + 2, 'rgba(120,200,90,' + (poison * (1 - p)) + ')') } } c.restore() }
function chakraDisc(c, x, y, r, t, a = 1) { c.save(); c.globalAlpha *= a; glow(c, x, y, r * 2.4, '255,220,120', 0.7); c.translate(x, y); c.rotate(t * 6); circ(c, 0, 0, r, '#f2c14a'); circ(c, 0, 0, r * 0.7, '#e8a03a'); for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); poly(c, [r * 0.9, -10, r * 1.25, 0, r * 0.9, 10], '#fff1b0') } circ(c, 0, 0, r * 0.22, '#fff6dc'); c.restore() }
function vyuh(c, cx, cy, t, a = 1, open = 0, col = '#5b3a8c') { c.save(); c.globalAlpha *= a; for (let ring = 0; ring < 6; ring++) { const R = 70 + ring * 62, n = 8 + ring * 5, sp = (ring % 2 ? 1 : -1) * 0.25; for (let i = 0; i < n; i++) { const ang = i / n * Math.PI * 2 + t * sp; if (open > 0 && Math.abs(((ang + Math.PI / 2) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI) > Math.PI - open * 0.5 && ring >= 5 - Math.floor(open * 6)) continue; const x = cx + Math.cos(ang) * R, y = cy + Math.sin(ang) * R * 0.55; rrect(c, x - 9, y - 22, 18, 26, 5, shade(col, 0.8 + ring * 0.05)); circ(c, x, y - 28, 9, '#c48a58'); limb(c, x + 8, y - 14, x + 10, y - 50, 3, '#cfd6de') } } c.restore() }
function womb(c, x, y, r, t, a = 1, listen = 0) { if (a <= 0) return; c.save(); c.globalAlpha *= a; glow(c, x, y, r * 1.8, '255,200,170', 0.6); circ(c, x, y, r, 'rgba(255,214,190,0.85)'); circ(c, x, y, r * 0.92, 'rgba(255,190,170,0.7)'); c.translate(x, y); c.rotate(0.3); const s = r / 260; ell(c, 30 * s * 2, 40 * s * 2, 110 * s, 80 * s, '#f0b896'); circ(c, -60 * s, -40 * s, 110 * s, '#f0b896'); circ(c, -60 * s, -40 * s, 104 * s, '#f6c4a2'); stroke(c, '#2a1a14', 4 * s * 2, () => { c.moveTo(-90 * s, -40 * s); c.quadraticCurveTo(-76 * s, -30 * s, -62 * s, -40 * s); c.moveTo(-40 * s, -40 * s); c.quadraticCurveTo(-26 * s, -30 * s, -12 * s, -40 * s) }); ell(c, -50 * s, 10 * s, 12 * s, 6 * s, 'rgba(235,110,110,0.5)'); if (listen) arcs(c, -170 * s, -40 * s, t); c.restore() }
function vishwaroop(c, x, y, t, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha *= a; glow(c, x, y - 500, 900, '255,220,140', 0.8); sunRays(c, x, y - 560, 1100, t, 0.9); for (let i = 0; i < 10; i++) { const ang = -150 + i * 13.3; const p = armPts(x, y - 760, ang, ang, 260, 240); limb(c, x, y - 760, p.ex, p.ey, 34, '#5a86d6'); limb(c, p.ex, p.ey, p.hx, p.hy, 30, '#5a86d6'); circ(c, p.hx, p.hy, 24, '#5a86d6'); if (i % 3 === 0) chakraDisc(c, p.hx, p.hy - 30, 30, t) } fig(c, { who: 'krishna', x, y, s: 1.9, t, smile: true, aura: 0.6 }); for (const [dx, dy] of [[-250, -1060], [250, -1060]]) { c.save(); c.translate(x + dx, y + dy); c.scale(0.62, 0.62); face(c, Object.assign({}, CH.krishna, { head: 'crown' }), 0, t, { x: dx, smile: true }); c.restore() } const r = rng(5); for (let i = 0; i < 40; i++) circ(c, r() * W, r() * 900, 2 + r() * 3, 'rgba(255,255,240,' + (0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))) + ')'); c.restore() }
function water(c, y0, t, col1 = '#7fb0c0', col2 = '#4f8094') { const g = c.createLinearGradient(0, y0, 0, H); g.addColorStop(0, col1); g.addColorStop(1, col2); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); for (let i = 0; i < 9; i++) { const yy = y0 + 40 + i * 70, off = (t * 40 + i * 90) % 200; for (let x = -200 + off; x < W; x += 200) limb(c, x, yy, x + 70, yy, 5, 'rgba(255,255,255,0.35)') } }
function underwater(c, t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1f5a6a'); g.addColorStop(1, '#0f2a3a'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = 0.25; for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(200,240,255,0.5)'; c.beginPath(); const x = 100 + i * 180 + Math.sin(t + i) * 30; c.moveTo(x, 0); c.lineTo(x + 80, 0); c.lineTo(x + 200, H); c.lineTo(x + 120, H); c.fill() } c.restore(); for (let i = 0; i < 14; i++) { const p = ((t * 0.3 + i / 14) % 1); circ(c, 80 + (i * 137) % 920, H - p * H, 6 + (i % 3) * 4, 'rgba(220,250,255,0.45)') } rect(c, 0, H - 260, W, 260, '#2a3a2a'); for (let i = 0; i < 12; i++) { const x = i * 95 + 20; stroke(c, '#3a7a4a', 14, () => { c.moveTo(x, H - 250); c.quadraticCurveTo(x + Math.sin(t * 2 + i) * 30, H - 400, x + 10, H - 520 - (i % 3) * 60) }) } }
function palace(c, P, night = 0) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, night ? '#2a1f3a' : '#e8c9a0'); g.addColorStop(1, night ? '#1a1424' : '#c99b6a'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (const px of [90, 330, 750, 990]) { rect(c, px - 34, 260, 68, 1000, night ? '#3a2e4a' : '#f0d6b0'); rect(c, px + 10, 260, 24, 1000, night ? '#2e2440' : '#d9b58a'); rect(c, px - 50, 240, 100, 30, night ? '#4a3a5a' : '#e8b03a') } c.fillStyle = night ? '#3a2e4a' : '#f0d6b0'; c.beginPath(); c.ellipse(540, 260, 230, 200, 0, Math.PI, 0); c.fill(); const fl = c.createLinearGradient(0, HY, 0, H); fl.addColorStop(0, night ? '#2e2638' : '#b5804a'); fl.addColorStop(1, night ? '#1a1424' : '#8a5a34'); c.fillStyle = fl; c.fillRect(0, HY, W, H - HY); for (let x = 0; x < W; x += 120) for (let y = HY; y < H; y += 80) rect(c, x + ((y / 80) % 2) * 60, y, 2, 80, 'rgba(0,0,0,0.12)'); for (const [a, b] of [[0, 540], [540, 1080]]) for (let i = 0; i <= 16; i++) { const p = i / 16; circ(c, lerp(a, b, p), 300 + Math.sin(p * Math.PI) * 60, 10, i % 2 ? '#f29a2e' : '#f6c03a') } }
function lamp(c, x, y, t) { glow(c, x, y - 30, 160, '255,190,90', 0.6 + 0.1 * Math.sin(t * 9)); ell(c, x, y, 34, 12, '#c9893a'); ell(c, x, y - 26 + Math.sin(t * 12) * 2, 9, 20, '#ffd27a') }
function fire(c, x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); glow(c, 0, -80, 260, '255,150,60', 0.7); for (let i = 0; i < 5; i++) { const h = 160 + Math.sin(t * 8 + i) * 30; poly(c, [-80 + i * 40, 0, -60 + i * 40, -h, -40 + i * 40, 0], i % 2 ? '#f2742a' : '#f6c03a') } c.restore() }
