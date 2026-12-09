// EP22 — द्रौपदी स्वयंवर — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.15, GY = 1660, FX = 540, FY = 690;
function fishWheel(c, t, hit = 0, x = FX, y = FY) { rect(c, x - 6, y, 12, 480, '#7a5030'); wheel(c, x, y, 95, t * 2); const a = t * 2; fishProp(c, x + Math.cos(a) * 150, y + Math.sin(a) * 30, 1.4, 0, hit) }
function pool(c, t, x = 540, y = 1560, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); ell(c, 0, 0, 260, 64, '#c9893a'); ell(c, 0, -4, 240, 52, '#5f9ab0'); ell(c, -60, -14, 70, 10, 'rgba(255,255,255,0.4)'); c.save(); c.globalAlpha = 0.55; const a = t * 2; fishProp(c, Math.cos(a) * 80, -2 - Math.sin(a) * 10, 0.45, Math.PI, 0); c.restore(); c.restore() }
const EPI = {
  ep: 22, title: 'द्रौपदी स्वयंवर', sub: 'मछली की आँख और एक ब्राह्मण', pill: 'अर्जुन · भाग 2', next: 'पाशुपतास्त्र',
  qWho: ['kunti', 'draupadi'], endWho: 'arjuna',
  heads: ['स्वयंवर', 'घूमती मछली', 'परछाईं', 'कोई नहीं उठा पाया', 'छिपे पांडव', 'एक ब्राह्मण', 'एक ही बाण', 'वरमाला', 'माँ की बात'],
  hl: ['ब्राह्मणों', 'ब्राह्मण युवक', 'एक ब्राह्मण', 'सभा', 'पांचाल', 'द्रुपद', 'द्रौपदी', 'स्वयंवर', 'मछली', 'परछाईं', 'आँख', 'राजा', 'धनुष', 'अर्जुन', 'पानी', 'बाण', 'वरमाला', 'कुंती', 'पाँचों भाई'],
  titleScene(c, lt, t, sp) {
    env(c, { pal: 'warm', t, arena: true, pavilion: false }); zoom(c, lt, sp.d, 0.06, 540, 1300);
    fishWheel(c, t); pool(c, t, 640, 1640, 0.9);
    fig(c, { who: 'arjunaBrahmin', x: 330, y: GY, s: 1.05, dir: 1, t, angry: true, smile: false, headTilt: 12, armN: { u: -70, f: -70 }, propN: (cc, p) => bowShape(cc, p.hx, p.hy, -70, 60) });
  },
  scenes: [
    // p1 King Drupad arranges Draupadi's swayamvar
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, arena: true, cheer: 0.4 }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'drupad', x: 330, y: GY, s: 1.05, dir: 1, t, smile: true, mouth: talk(t), armN: { u: -20, f: -40 } });
      fig(c, { who: 'draupadi', x: 720, y: GY, s: 1.0, dir: -1, t, smile: true, propN: (cc, p) => garland(cc, p.hx, p.hy + 20, 40, 50, t, 0, Math.PI) });
    },
    // p2 a fish spinning above… and its reflection in the water below
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, arena: true, pavilion: false }); zoom(c, lt, sp.d, 0.05, 540, 900);
      fishWheel(c, t); if (t > K(sp, 1) - 0.3) pool(c, t, 540, 1640, eOut(seg(t, K(sp, 1) - 0.3, K(sp, 1) + 0.3)));
    },
    // p3 the eye must be pierced while looking at the reflection
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, arena: true, pavilion: false }); fishWheel(c, t); pool(c, t, 540, 1640);
      stroke(c, 'rgba(255,240,180,0.8)', 5, () => { c.setLineDash([16, 14]); c.moveTo(540, 1630); c.lineTo(540, 1460); c.moveTo(540, 1300); c.lineTo(FX, FY + 60); c.setLineDash([]) });
      rings(c, FX + Math.cos(t * 2) * 150 + 48, FY + Math.sin(t * 2) * 30 - 8, t, 3, 50, '255,90,70', 4);
    },
    // p4 mighty kings came — none could even lift the bow
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, arena: true, cheer: 0.2 }); zoom(c, lt, sp.d, 0.05);
      bowShape(c, 560, 1600, 90, 0, '#8a5a2a');
      const who = t < K(sp, 1) ? 'kaurava' : 'jayad', strain = Math.sin(t * 20) * 3;
      fig(c, { who, x: 560, y: GY, s: 1.0, dir: 1, t, angry: true, smile: false, mouth: 0.4, lift: strain, armN: { u: 80, f: 90 }, armF: { u: 100, f: 90 } });
      sweat(c, 650, 1110, t); sweat(c, 450, 1120, t + 0.5);
      fig(c, { who: 'draupadi', x: 900, y: GY, s: 0.85, dir: -1, t, smile: false });
    },
    // p5 at that time the Pandavas lived disguised as Brahmins
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, hut: 800 }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'yudhi', x: 200, y: GY, s: 0.85, dir: 1, t, smile: true, ov: { low: '#f1ead8', sash: '#f6efe2', head: 'bun' } });
      fig(c, { who: 'bhima', x: 420, y: GY, s: 0.9, dir: 1, t, smile: true, ov: { low: '#f1ead8', sash: '#f6efe2' } });
      fig(c, { who: 'arjunaBrahmin', x: 640, y: GY, s: 0.9, dir: -1, t, smile: true });
      fig(c, { who: 'nakul', x: 850, y: GY, s: 0.8, dir: -1, t, smile: true, ov: { low: '#f1ead8', sash: '#f6efe2', head: 'bun' } });
    },
    // p6 then a young Brahmin stood up — it was Arjuna
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, arena: true, cheer: t > K(sp, 1) ? 0.6 : 0 }); zoom(c, lt, sp.d, 0.07, 540, 1100);
      const up = eOut(seg(t, sp.t0 + 0.2, sp.t0 + 1.0));
      fig(c, { who: 'arjunaBrahmin', x: 540, y: GY, s: lerp(0.9, 1.15, up), dir: 1, t, smile: true, aura: 0.4 * up });
      if (t > K(sp, 1)) sparkles(c, t, 18, '255,230,160', 6);
    },
    // p7 he looked into the water and pierced the eye with one arrow
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, arena: true, pavilion: false, cheer: t > K(sp, 1) + 0.4 ? 1 : 0 });
      const rel = K(sp, 1), hit = t > rel + 0.35, ap = seg(t, rel, rel + 0.35);
      fishWheel(c, hit ? 0 : t, hit ? 1 : 0); pool(c, hit ? 0 : t, 680, 1650, 0.8);
      fig(c, { who: 'arjunaBrahmin', x: 320, y: GY, s: 1.05, dir: 1, t, angry: !hit, smile: hit, headTilt: 14, armN: { u: -70, f: -70 }, propN: (cc, p) => bowShape(cc, p.hx, p.hy, -70, t < rel ? 60 : 0) });
      if (ap > 0 && ap < 1) arrow(c, lerp(400, FX + 198, ap), lerp(1000, FY - 8, ap), -70, 110);
      if (hit) cheerBurst(c, FX + 190, FY, t, 1 - seg(t, rel + 0.35, rel + 1.5));
    },
    // p8 Draupadi smiles and places the varmala around Arjuna's neck
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, arena: true, cheer: 0.8 }); zoom(c, lt, sp.d, 0.06);
      fig(c, { who: 'arjunaBrahmin', x: 380, y: GY, s: 1.05, dir: 1, t, smile: true });
      fig(c, { who: 'draupadi', x: 700, y: GY, s: 1.0, dir: -1, t, smile: true, armN: { u: -150, f: -170 } });
      const g = eOut(seg(t, sp.t0 + 0.6, sp.t0 + 1.4)); garland(c, lerp(650, 389, g), lerp(1100, 1230, g), 70, 60, t, 0.2, Math.PI - 0.2);
      hearts(c, 540, 1000, t, 5);
    },
    // p9 "Mother, look what we brought!" — Kunti, without looking: share it among all five
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, hut: 820 }); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'kunti', x: 850, y: GY, s: 0.95, dir: 1, t, smile: true, eyesClosed: true, mouth: talk(t, t > K(sp, 1)) });
      fig(c, { who: 'arjunaBrahmin', x: 200, y: GY, s: 0.9, dir: 1, t, smile: true, mouth: talk(t, t < K(sp, 1)), armN: { u: -30, f: -20 } });
      fig(c, { who: 'draupadi', x: 420, y: GY, s: 0.85, dir: 1, t, smile: false, sad: t > K(sp, 2) });
      fig(c, { who: 'bhima', x: 620, y: GY, s: 0.85, dir: -1, t, smile: false, ov: { low: '#f1ead8', sash: '#f6efe2' }, mouth: t > K(sp, 2) ? 0.5 : 0 });
    },
  ],
  cover(c) {
    env(c, { pal: 'warm', t: 2, arena: true, pavilion: false });
    fishWheel(c, 2); pool(c, 2, 640, 1680, 0.9);
    fig(c, { who: 'arjunaBrahmin', x: 330, y: 1700, s: 1.05, dir: 1, t: 2, angry: true, smile: false, headTilt: 12, armN: { u: -70, f: -70 }, propN: (cc, p) => bowShape(cc, p.hx, p.hy, -70, 60) });
  },
};
