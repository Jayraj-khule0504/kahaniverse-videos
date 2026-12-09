// EP26 — विष और नागलोक — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.1, GY = 1660;
function elephant(c, x, y, s, a = 1) { c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); ell(c, 0, -70, 90, 60, '#8a8a96'); circ(c, 80, -95, 46, '#9a9aa6'); limb(c, 112, -80, 128, -12, 18, '#9a9aa6'); for (const lx of [-60, -22, 28, 60]) rect(c, lx - 10, -30, 20, 30, '#7a7a86'); ell(c, 58, -100, 24, 34, '#7a7a86'); circ(c, 94, -104, 5, '#1a1a1a'); c.restore() }
function ganga(c, t) { env(c, { pal: 'warm', t, water: true, sunX: 800, sunY: 520 }); water(c, HY + 40, t, '#9cc4c8', '#6f9ea6') }
const EPI = {
  ep: 26, title: 'विष और नागलोक', sub: 'ज़हर से मिली दस हज़ार हाथियों की ताक़त', pill: 'भीम · भाग 1', next: 'हिडिम्ब वध',
  qWho: ['bhima', 'duryo'], endWho: 'bhima',
  heads: ['सबसे ताक़तवर', 'जलन', 'ज़हरीली खीर', 'नदी में', 'नागलोक', 'ज़हर का इलाज', 'नागराज वासुकि', 'दिव्य शक्ति', 'वापसी'],
  hl: ['ज़हर', 'नदी', 'भीम', 'ताक़तवर', 'कौरवों', 'दुर्योधन', 'गंगा', 'भोज', 'खीर', 'बेहोश', 'नागलोक', 'नागों', 'डसा', 'वासुकि', 'दिव्य रस', 'दस हज़ार हाथियों', 'होश'],
  titleScene(c, lt, t, sp) {
    underwater(c, t); zoom(c, lt, sp.d, 0.06, 540, 1100);
    fig(c, { who: 'bhimaYoung', x: 330, y: 1480 + Math.sin(t) * 20, s: 0.95, dir: 1, t, rot: 70, eyesClosed: true, smile: false });
    snake(c, 300, 1650, 1.0, t); snake(c, 820, 1720, 0.8, t + 1, '#4a7a3a');
  },
  scenes: [
    // p1 young Bhima, strongest of all, beats the Kauravas in play
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'bhimaYoung', x: 540, y: GY, s: 0.95, dir: 1, t, smile: true, mouth: 0.5, armN: { u: -70, f: -100 }, armF: { u: -110, f: -80 } });
      for (let i = 0; i < 3; i++) { const p = ((t * 0.7 + i / 3) % 1); fig(c, { who: 'duryoYoung', x: 200 + i * 340 + Math.sin(i) * 40, y: 1700 - Math.sin(p * Math.PI) * 300, s: 0.5, dir: i % 2 ? -1 : 1, t, rot: p * 360, mouth: 0.8, smile: false }) }
    },
    // p2 Duryodhana does not like this one bit
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t, temple: 800 }); zoom(c, lt, sp.d, 0.06, 360, 1200);
      fig(c, { who: 'duryoYoung', x: 360, y: GY, s: 1.1, dir: 1, t, angry: true, smile: false, armN: { u: 100, f: 160 }, armF: { u: 80, f: 20 } }); anger(c, 460, 960, 1.4);
      fig(c, { who: 'bhimaYoung', x: 840, y: GY, s: 0.75, dir: -1, t, smile: true, mouth: talk(t) });
    },
    // p3 a feast by the Ganga — poison in Bhima's kheer
    (c, lt, t, sp) => {
      ganga(c, t); zoom(c, lt, sp.d, 0.05, 540, 1500);
      const pz = t > K(sp, 1); kheer(c, 540, 1560, 1.4, pz ? 1 : 0);
      fig(c, { who: 'duryoYoung', x: 780, y: GY, s: 1.0, dir: -1, t, smile: true, eyesClosed: pz, armN: pz ? { u: 160, f: 140 } : { u: 78, f: 86 } });
      fig(c, { who: 'bhimaYoung', x: 260, y: 1560, s: 0.95, dir: 1, t, seated: true, smile: true, mouth: talk(t, !pz) });
    },
    // p4 Bhima faints and is tied and thrown into the river
    (c, lt, t, sp) => {
      ganga(c, t);
      const thrown = t > K(sp, 1), p = eOut(seg(t, K(sp, 1), K(sp, 1) + 1.0));
      if (!thrown) fig(c, { who: 'bhimaYoung', x: 420, y: 1600, s: 0.9, dir: 1, t, rot: 80, eyesClosed: true, smile: false });
      else { fig(c, { who: 'bhimaYoung', x: lerp(420, 640, p), y: lerp(1600, 1820, p), s: 0.9, dir: 1, t, rot: 80, eyesClosed: true, smile: false, alpha: 1 - p * 0.6 }); rings(c, 640, 1700, t, 3, 200, '255,255,255', 4) }
      fig(c, { who: 'duryoYoung', x: 220, y: GY, s: 1.0, dir: 1, t, smile: true, mouth: talk(t, thrown) });
    },
    // p5 drifting, Bhima reaches the world of the Nagas
    (c, lt, t, sp) => {
      underwater(c, t); zoom(c, lt, sp.d, 0.06, 540, 1200);
      const p = seg(t, sp.t0, sp.t1); fig(c, { who: 'bhimaYoung', x: 360 + Math.sin(t) * 40, y: lerp(1000, 1500, p), s: 0.9, dir: 1, t, rot: 60 + Math.sin(t) * 10, eyesClosed: true, smile: false });
      if (t > K(sp, 1)) { glow(c, 540, 1650, 400, '120,230,180', 0.5); temple(c, 540, 1760, 0.6, PAL.night) }
    },
    // p6 the snakes bite — and their venom cancels the poison
    (c, lt, t, sp) => {
      underwater(c, t);
      const cure = seg(t, K(sp, 1), K(sp, 1) + 1.2);
      glow(c, 540, 1350, 300, '120,220,90', 0.8 * (1 - cure)); glow(c, 540, 1350, 300, '255,240,180', 0.6 * cure);
      fig(c, { who: 'bhimaYoung', x: 540, y: 1600, s: 0.9, dir: 1, t, rot: 70 * (1 - cure), eyesClosed: cure < 0.9, smile: cure > 0.9 });
      snake(c, 220, 1500, 0.9, t); snake(c, 860, 1400, 0.8, t + 2, '#4a7a3a'); snake(c, 300, 1780, 0.7, t + 1, '#2f6a5a');
    },
    // p7 Naga-king Vasuki recognises him and gives the divine elixir
    (c, lt, t, sp) => {
      underwater(c, t); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'vasuki', x: 730, y: GY, s: 1.05, dir: -1, t, smile: true, mouth: talk(t, t < K(sp, 1)), armN: { u: 20, f: -30 }, propN: (cc, p) => { glow(cc, p.hx, p.hy - 30, 90, '150,230,255', 0.8); kheer(cc, p.hx - 20, p.hy - 20, 0.6) } });
      fig(c, { who: 'bhimaYoung', x: 300, y: 1560, s: 0.95, dir: 1, t, seated: true, smile: true });
    },
    // p8 that elixir gives Bhima the strength of ten thousand elephants
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, sunX: 540, sunY: 560 }); zoom(c, lt, sp.d, 0.06, 540, 1300);
      for (let i = 0; i < 8; i++) elephant(c, 60 + i * 135, 1250 + (i % 2) * 30, 0.6, eOut(seg(t, sp.t0 + i * 0.25, sp.t0 + i * 0.25 + 0.4)));
      fig(c, { who: 'bhimaYoung', x: 540, y: GY, s: 1.2, dir: 1, t, smile: true, aura: 0.5 + 0.1 * Math.sin(t * 5), armN: { u: -40, f: -120 }, armF: { u: -140, f: -60 } });
    },
    // p9 Bhima returns home — Duryodhana is stunned
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t, temple: 540 }); zoom(c, lt, sp.d, 0.05);
      const shock = t > K(sp, 1);
      fig(c, { who: 'bhimaYoung', x: lerp(1000, 720, eOut(seg(t, sp.t0, sp.t0 + 1.2))), y: GY, s: 1.1, dir: -1, t, smile: true, walk: t * 8 * (t < sp.t0 + 1.2 ? 1 : 0) });
      fig(c, { who: 'duryoYoung', x: 300, y: GY, s: 1.0, dir: 1, t, smile: false, mouth: shock ? 1 : 0 }); if (shock) sweat(c, 380, 1110, t);
    },
  ],
  cover(c) {
    underwater(c, 2); glow(c, 540, 1300, 500, '150,230,200', 0.5);
    fig(c, { who: 'vasuki', x: 780, y: 1700, s: 1.0, dir: -1, t: 2, smile: true });
    fig(c, { who: 'bhimaYoung', x: 330, y: 1700, s: 1.05, dir: 1, t: 2, smile: true, aura: 0.5, armN: { u: -40, f: -120 } });
    snake(c, 540, 1820, 0.8, 2);
  },
};
