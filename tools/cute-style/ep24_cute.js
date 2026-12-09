// EP24 — गीता का उपदेश — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.1, GY = 1660;
const field = (c, t, pal = 'dusk', o = {}) => env(c, Object.assign({ pal, t, sunX: 540, sunY: 560, battle: true }, o));
function rathMid(c, t, o = {}) {
  fig(c, { who: 'krishna', x: 430, y: 1560, s: 0.85, dir: 1, t, smile: o.ks !== false, mouth: o.km ? talk(t) : 0, armN: o.kArm || { u: 20, f: 0 } });
  fig(c, { who: 'arjuna', x: 650, y: 1560, s: 0.85, dir: -1, t, sad: !!o.sad, smile: !o.sad, mouth: o.am ? talk(t) : 0, armN: o.aArm || { u: 78, f: 86 } });
  chariot(c, 560, 1640, 1.35, 1, { t });
}
const EPI = {
  ep: 24, title: 'गीता का उपदेश', sub: 'जब कृष्ण ने अर्जुन को राह दिखाई', pill: 'अर्जुन · भाग 4', next: 'जयद्रथ वध',
  qWho: ['krishna', 'arjuna'], endWho: 'arjuna',
  heads: ['पहला दिन', 'सेनाओं के बीच', 'अपने ही सामने', 'गांडीव गिरा', 'गीता', 'कर्म करो', 'अमर आत्मा', 'विराट रूप', 'गांडीव उठा'],
  hl: ['धनुर्धर', 'काँप', 'कुरुक्षेत्र', 'पहला दिन', 'सेनाएँ', 'कृष्ण', 'रथ', 'भीष्म', 'द्रोण', 'गांडीव', 'अपनों', 'गीता', 'कर्म', 'फल', 'आत्मा', 'विराट रूप', 'ब्रह्मांड', 'मोह'],
  titleScene(c, lt, t, sp) {
    field(c, t); zoom(c, lt, sp.d, 0.06, 540, 1500);
    fig(c, { who: 'krishna', x: 700, y: GY, s: S1, dir: -1, t, smile: true, aura: 0.35, armN: { u: -30, f: -70 } });
    fig(c, { who: 'arjuna', x: 320, y: GY, s: 1.0, dir: 1, t, kneel: true, sad: true, headTilt: 8 });
  },
  scenes: [
    // p1 day one of Kurukshetra: two armies face to face
    (c, lt, t, sp) => {
      field(c, t); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'yudhi', x: 170, y: 1600, s: 0.75, dir: 1, t, smile: false }); fig(c, { who: 'bhima', x: 330, y: 1610, s: 0.78, dir: 1, t, angry: true, smile: false, propN: gadaProp(-70) });
      fig(c, { who: 'duryo', x: 760, y: 1600, s: 0.78, dir: -1, t, angry: true, smile: false, propN: gadaProp(-110) }); fig(c, { who: 'bhishma', x: 920, y: 1600, s: 0.75, dir: -1, t, smile: false });
      shankh(c, 540, 1050, 1.2 + 0.05 * Math.sin(t * 6), -20); arcs(c, 640, 1040, t);
    },
    // p2 Arjuna: Krishna, take the chariot between the two armies
    (c, lt, t, sp) => { field(c, t); zoom(c, lt, sp.d, 0.05, 560, 1400); rathMid(c, t, { am: true, aArm: { u: -20, f: -40 } }) },
    // p3 facing him: Bhishma, Drona, brothers, kin and friends
    (c, lt, t, sp) => {
      field(c, t, 'dusk'); zoom(c, lt, sp.d, 0.05);
      const list = [['bhishma', 220], ['drona', 430], ['kripa', 640], ['karna', 860]];
      list.forEach(([w, x], i) => fig(c, { who: w, x, y: GY, s: 0.85, dir: -1, t, smile: false, alpha: eOut(seg(t, sp.t0 + i * 0.5, sp.t0 + i * 0.5 + 0.5)) }));
    },
    // p4 Gandiva slips from his hand — I cannot kill my own
    (c, lt, t, sp) => {
      field(c, t, 'night', { sunR: 90 }); zoom(c, lt, sp.d, 0.06, 540, 1300);
      const fall = eOut(seg(t, sp.t0 + 0.3, sp.t0 + 1.2));
      fig(c, { who: 'arjuna', x: 540, y: GY, s: 1.2, dir: 1, t, kneel: fall > 0.5, sad: true, tears: fall > 0.5, headTilt: 10 * fall });
      bowShape(c, lerp(640, 760, fall), lerp(1300, 1640, fall), lerp(0, 90, fall), 0);
    },
    // p5 Krishna smiles and gives the knowledge of the Gita
    (c, lt, t, sp) => {
      field(c, t, 'warm', { battle: true }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'krishna', x: 720, y: GY, s: S1, dir: -1, t, smile: true, mouth: talk(t), aura: 0.45, armN: { u: -20, f: -60 } });
      fig(c, { who: 'arjuna', x: 300, y: GY, s: 1.0, dir: 1, t, kneel: true, smile: false, armN: { u: 60, f: 120 } });
      sparkles(c, t, 18, '255,230,160', 7);
    },
    // p6 do your duty, do not worry about the fruit
    (c, lt, t, sp) => {
      field(c, t, 'warm'); zoom(c, lt, sp.d, 0.05);
      sunRays(c, 720, 1100, 700, t, 0.5);
      fig(c, { who: 'krishna', x: 720, y: GY, s: S1, dir: -1, t, smile: true, mouth: talk(t), aura: 0.4, armN: { u: -45, f: -80 } });
      fig(c, { who: 'arjuna', x: 300, y: GY, s: 1.0, dir: 1, t, kneel: true, smile: true, eyesClosed: true });
    },
    // p7 the soul is neither born nor ever dies
    (c, lt, t, sp) => {
      env(c, { pal: 'night', t, sun: false, stars: true }); zoom(c, lt, sp.d, 0.06, 540, 900);
      const y = 900 + Math.sin(t * 2) * 30; glow(c, 540, y, 260, '255,240,190', 0.9); circ(c, 540, y, 40, '#fffbe8');
      for (let i = 0; i < 3; i++) fig(c, { who: 'sil', x: 260 + i * 280, y: GY, s: 0.7, dir: 1, t, alpha: 0.35 + 0.25 * Math.sin(t * 2 + i * 2) });
      rings(c, 540, y, t, 3, 220, '255,240,200', 4);
    },
    // p8 Krishna reveals his Vishwaroop, the whole universe within him
    (c, lt, t, sp) => {
      env(c, { pal: 'night', t, sun: false, stars: true }); shake(c, t, sp.t0, sp.t0 + 0.8, 8);
      vishwaroop(c, 540, 1760, t, eOut(seg(lt, 0, 0.8)));
      fig(c, { who: 'arjuna', x: 180, y: 1820, s: 0.6, dir: 1, t, kneel: true, eyesClosed: t > K(sp, 1), mouth: t > K(sp, 1) ? 0 : 0.8 });
    },
    // p9 his doubt broken, Arjuna lifts Gandiva once more
    (c, lt, t, sp) => {
      field(c, t, 'dusk', { sunY: 600, sunR: 150 }); zoom(c, lt, sp.d, 0.05);
      const up = eOut(seg(t, sp.t0 + 0.3, K(sp, 1) + 0.3));
      fig(c, { who: 'krishna', x: 820, y: GY, s: 0.95, dir: -1, t, smile: true, armN: { u: -40, f: -70 } });
      fig(c, { who: 'arjuna', x: 400, y: GY, s: 1.15, dir: 1, t, angry: up > 0.5, smile: false, aura: 0.4 * up, armN: { u: lerp(80, -60, up), f: lerp(90, -90, up) }, propN: bowHold(0) });
    },
  ],
  cover(c) {
    env(c, { pal: 'night', t: 2, sun: false, stars: true });
    vishwaroop(c, 540, 1760, 2, 1);
    fig(c, { who: 'arjuna', x: 180, y: 1820, s: 0.6, dir: 1, t: 2, kneel: true, eyesClosed: true });
  },
};
