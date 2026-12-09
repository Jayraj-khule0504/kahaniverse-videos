// EP29 — दुर्योधन का अंत — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.1, GY = 1660;
const field = (c, t, o = {}) => env(c, Object.assign({ pal: 'dusk', t, sunX: 760, sunY: 640, battle: true }, o));
function lake(c, t) { env(c, { pal: 'dusk', t, sunX: 760, sunY: 640, trees: true }); water(c, HY + 60, t, '#8fb4c0', '#5a8494') }
function brokenRath(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(14 * D2R); rrect(c, -135, -150, 260, 130, 16, '#7a4a2a'); rect(c, -135, -150, 260, 16, '#b08a3a'); c.restore(); wheel(c, x + 120 * s, y + 10, 70 * s, 0.4) }
const EPI = {
  ep: 29, title: 'दुर्योधन का अंत', sub: 'भीम की प्रतिज्ञा पूरी हुई', pill: 'भीम · भाग 4', next: null,
  qWho: ['bhima', 'krishna'], endWho: 'bhima',
  heads: ['द्यूत सभा', 'भीम की कसम', 'अठारहवाँ दिन', 'झील में छिपा', 'गदा युद्ध', 'वज्र जैसा शरीर', 'कृष्ण का इशारा', 'जंघा टूटी', 'युद्ध समाप्त'],
  hl: ['प्रतिज्ञा', 'अठारहवें', 'भीम', 'द्यूत सभा', 'दुर्योधन', 'द्रौपदी', 'अपमान', 'जंघा', 'कुरुक्षेत्र', 'अठारहवाँ दिन', 'सेना', 'झील', 'ललकारा', 'गदा युद्ध', 'गांधारी', 'वज्र', 'कृष्ण', 'इशारा', 'ताक़त', 'महाभारत'],
  titleScene(c, lt, t, sp) {
    field(c, t); zoom(c, lt, sp.d, 0.06, 540, 1500);
    fig(c, { who: 'bhima', x: 300, y: GY, s: S1, dir: 1, t, angry: true, smile: false, propN: gadaProp(-50) });
    fig(c, { who: 'duryo', x: 790, y: GY, s: S1, dir: -1, t, angry: true, smile: false, propN: gadaProp(-50, '#c99327') });
  },
  scenes: [
    // p1 in the dice hall Duryodhana insulted Draupadi
    (c, lt, t, sp) => {
      palace(c, null, 0); zoom(c, lt, sp.d, 0.05); throne(c, 760, 1520, 0.9);
      fig(c, { who: 'duryo', x: 760, y: 1530, s: 0.95, dir: -1, t, seated: true, smile: true, mouth: talk(t), armN: { u: -20, f: -40 } });
      fig(c, { who: 'draupadi', x: 300, y: GY, s: 1.0, dir: 1, t, sad: true, tears: true, armN: { u: -60, f: -120 } });
    },
    // p2 then Bhima vowed: one day I will break your thigh
    (c, lt, t, sp) => {
      palace(c, null, 1); zoom(c, lt, sp.d, 0.07, 540, 1200); fire(c, 540, 1700, 1.2, t);
      fig(c, { who: 'bhima', x: 540, y: 1620, s: 1.2, dir: 1, t, angry: true, smile: false, mouth: talk(t), aura: 0.35, auraCol: '255,130,70', armN: { u: -80, f: -100 }, propF: gadaProp(110) });
    },
    // p3 day eighteen of Kurukshetra: the Kaurava army is gone
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 540, sunY: 700, sunR: 140, battle: false, trees: false }); zoom(c, lt, sp.d, 0.05);
      const sg = c.createLinearGradient(0, HY, 0, H); sg.addColorStop(0, PAL.dusk.sand2); sg.addColorStop(1, shade(PAL.dusk.sand, 0.8)); c.fillStyle = sg; c.fillRect(0, HY, W, H - HY);
      brokenRath(c, 260, 1560, 0.9); brokenRath(c, 820, 1620, 0.8);
      for (let i = 0; i < 5; i++) { const x = 120 + i * 210; rect(c, x, HY - 160 + (i % 2) * 30, 6, 200, '#3a2418'); poly(c, [x + 6, HY - 160 + (i % 2) * 30, x + 50, HY - 130, x + 6, HY - 120], '#7a6a5a') }
      sparkles(c, t, 10, '255,200,150', 11);
    },
    // p4 Duryodhana flees and hides in a lake
    (c, lt, t, sp) => {
      lake(c, t); zoom(c, lt, sp.d, 0.05);
      const p = eOut(seg(t, K(sp, 1), K(sp, 1) + 1.2));
      fig(c, { who: 'duryo', x: lerp(200, 560, p), y: lerp(GY, 2050, p), s: 0.9, dir: 1, t, sad: true, smile: false, walk: t * 10 * (1 - p) });
      c.save(); c.globalAlpha = 0.88; water(c, 1590, t, '#8fb4c0', '#5a8494'); c.restore();
      if (p > 0.5) for (let i = 0; i < 4; i++) { const q = ((t * 0.8 + i / 4) % 1); circ(c, 560 + Math.sin(i * 2) * 30, 1500 - q * 160, 10 * (1 - q) + 4, 'rgba(255,255,255,' + 0.6 * (1 - q) + ')') }
    },
    // p5 the Pandavas challenge him and the mace duel begins
    (c, lt, t, sp) => {
      lake(c, t); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'yudhi', x: 160, y: 1560, s: 0.6, dir: 1, t, smile: false }); fig(c, { who: 'krishna', x: 920, y: 1560, s: 0.6, dir: -1, t, smile: false });
      fig(c, { who: 'bhima', x: 330, y: GY, s: 1.05, dir: 1, t, angry: true, smile: false, mouth: talk(t, t < K(sp, 1)), propN: gadaProp(-50) });
      fig(c, { who: 'duryo', x: 750, y: GY, s: 1.05, dir: -1, t, angry: true, smile: false, propN: gadaProp(-50, '#c99327') });
    },
    // p6 equal warriors — but Gandhari's blessing made Duryodhana's body like vajra
    (c, lt, t, sp) => {
      field(c, t); shake(c, t, sp.t0 + 0.2, sp.t0 + 0.9, 8);
      const v = t > K(sp, 1);
      fig(c, { who: 'bhima', x: 360, y: GY, s: 1.05, dir: 1, t, angry: true, smile: false, propN: gadaProp(-40 + Math.sin(t * 6) * 30) }); if (v) sweat(c, 420, 1060, t);
      fig(c, { who: 'duryo', x: 720, y: GY, s: 1.05, dir: -1, t, angry: !v, smile: v, aura: v ? 0.5 + 0.1 * Math.sin(t * 5) : 0, propN: gadaProp(-40 + Math.cos(t * 6) * 30, '#c99327') });
      if (v) rings(c, 720, 1300, t, 3, 200, '255,220,120');
    },
    // p7 Krishna strikes his own thigh — a signal to Bhima
    (c, lt, t, sp) => {
      field(c, t); zoom(c, lt, sp.d, 0.07, 760, 1300);
      const slap = Math.abs(Math.sin(t * 4));
      fig(c, { who: 'krishna', x: 760, y: GY, s: 1.15, dir: -1, t, smile: false, eyesClosed: false, armN: { u: 60 + slap * 20, f: 80 + slap * 30 } });
      if (slap > 0.8) arcs(c, 820, 1520, t);
      fig(c, { who: 'bhima', x: 300, y: GY, s: 1.0, dir: 1, t, smile: false, headTilt: -8, propN: gadaProp(-60) });
    },
    // p8 Bhima swings with all his might and breaks Duryodhana's thigh
    (c, lt, t, sp) => {
      field(c, t); shake(c, t, K(sp, 1), K(sp, 1) + 0.6, 14);
      const sw = ease(seg(t, sp.t0 + 0.3, K(sp, 1))), fall = eOut(seg(t, K(sp, 1), K(sp, 1) + 0.9));
      fig(c, { who: 'duryo', x: 1000, y: GY, s: 0.95, dir: -1, t, rot: 85 * fall, eyesClosed: fall > 0.5, sad: fall > 0.5, angry: fall < 0.3, smile: false });
      fig(c, { who: 'bhima', x: 260, y: GY, s: 1.1, dir: 1, t, angry: true, smile: false, propN: gadaProp(lerp(-120, 40, sw)) });
      if (fall > 0 && fall < 0.6) cheerBurst(c, 640, 1500, t, 1 - fall);
    },
    // p9 Bhima's vow fulfilled — and the Mahabharata war ends
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 540, sunY: 1000, sunR: 160, battle: true }); zoom(c, lt, sp.d, 0.04);
      [['yudhi', 150, 0.75], ['arjuna', 320, 0.8], ['krishna', 760, 0.8], ['nakul', 920, 0.7]].forEach(([w, x, s]) => fig(c, { who: w, x, y: 1620, s, dir: x < 540 ? 1 : -1, t, smile: true }));
      fig(c, { who: 'bhima', x: 540, y: GY, s: 1.1, dir: 1, t, smile: true, aura: 0.35, armN: { u: -70, f: -100 }, propN: gadaProp(-80) });
      sparkles(c, t, 26, '255,215,130', 12);
    },
  ],
  cover(c) {
    field(c, 2); fig(c, { who: 'bhima', x: 300, y: 1700, s: S1, dir: 1, t: 2, angry: true, smile: false, propN: gadaProp(-50) });
    fig(c, { who: 'duryo', x: 790, y: 1700, s: S1, dir: -1, t: 2, angry: true, smile: false, propN: gadaProp(-50, '#c99327') });
  },
};
