// EP25 — जयद्रथ वध — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.1, GY = 1660;
const drawPose = pull => ({ armN: { u: 0, f: 0 }, armF: { u: -4, f: lerp(-4, 176, pull) }, propN: (c, p) => bowShape(c, p.hx, p.hy, 0, pull * 80) });
const field = (c, t, o = {}) => env(c, Object.assign({ pal: 'dusk', t, sunX: 760, sunY: 620, battle: true }, o));
const EPI = {
  ep: 25, title: 'जयद्रथ वध', sub: 'सूरज डूबने से पहले', pill: 'अर्जुन · भाग 5', next: 'विष और नागलोक',
  qWho: ['krishna', 'arjuna'], endWho: 'arjuna',
  heads: ['अर्जुन की कसम', 'छिपा जयद्रथ', 'दिनभर युद्ध', 'ढलता सूरज', 'कृष्ण की माया', 'धोखा', 'सूरज अभी बाकी है', 'गांडीव', 'बदला पूरा'],
  hl: ['सूरज', 'जयद्रथ', 'अर्जुन', 'अग्नि', 'अभिमन्यु', 'प्रतिज्ञा', 'चौदहवें', 'कौरवों', 'सेना', 'दिनभर', 'कृष्ण', 'माया', 'डूब', 'गांडीव', 'बाण', 'बदला'],
  titleScene(c, lt, t, sp) {
    field(c, t, { sunX: 760, sunY: 760, sunR: 130 }); zoom(c, lt, sp.d, 0.06, 540, 1500);
    fig(c, { who: 'arjuna', x: 320, y: GY, s: S1, dir: 1, t, angry: true, smile: false, ...drawPose(0.8) });
    fig(c, { who: 'krishna', x: 820, y: GY, s: 0.95, dir: -1, t, smile: false, armN: { u: -60, f: -100 } });
  },
  scenes: [
    // p1 after Abhimanyu was gone, Arjuna made this vow
    (c, lt, t, sp) => {
      env(c, { pal: 'night', t, sun: false, stars: true, battle: true }); zoom(c, lt, sp.d, 0.05);
      fire(c, 540, 1680, 1.3, t);
      fig(c, { who: 'arjuna', x: 540, y: 1600, s: 1.1, dir: 1, t, angry: true, smile: false, mouth: talk(t, t > K(sp, 1)), armN: { u: -70, f: -100 }, aura: 0.3, auraCol: '255,150,80' });
    },
    // p2 day fourteen: the Kauravas hide Jayadratha at the very back
    (c, lt, t, sp) => {
      field(c, t); zoom(c, lt, sp.d, 0.06, 540, 1350);
      fig(c, { who: 'jayad', x: 540, y: 1360, s: 0.55, dir: 1, t, sad: true, smile: false });
      army(c, PAL.dusk, 1450, 60, '#4a3a60', 3); army(c, PAL.dusk, 1520, 50, '#3a2a50', 4);
      fig(c, { who: 'drona', x: 260, y: GY, s: 0.95, dir: 1, t, angry: true, smile: false }); fig(c, { who: 'karna', x: 820, y: GY, s: 0.95, dir: -1, t, angry: true, smile: false, propN: bowHold(0) });
    },
    // p3 Arjuna fights all day but cannot reach him
    (c, lt, t, sp) => {
      field(c, t); fig(c, { who: 'arjuna', x: 380, y: GY, s: S1, dir: 1, t, angry: true, smile: false, ...drawPose(Math.abs(Math.sin(t * 3))) });
      arrowRain(c, t, 22, 0.15); sweat(c, 450, 1080, t);
      fig(c, { who: 'jayad', x: 900, y: 1350, s: 0.4, dir: -1, t, smile: true });
    },
    // p4 the sun begins to set and the Kauravas rejoice
    (c, lt, t, sp) => {
      const p = seg(t, sp.t0, sp.t1); field(c, t, { sunX: 540, sunY: Math.round(lerp(760, 960, p) / 20) * 20, sunR: 140 });
      fig(c, { who: 'duryo', x: 330, y: GY, s: S1, dir: 1, t, smile: true, mouth: talk(t, t > K(sp, 1)), armN: { u: -70, f: -110 } });
      fig(c, { who: 'jayad', x: 760, y: GY, s: S1, dir: -1, t, smile: true, mouth: talk(t + 0.2, t > K(sp, 1)), armN: { u: -70, f: -110 } });
    },
    // p5 Krishna, with his maya, covers the sun
    (c, lt, t, sp) => {
      const p = eOut(seg(t, sp.t0 + 0.4, sp.t1 - 0.2));
      field(c, t, { pal: p > 0.6 ? 'night' : 'dusk', sunX: 540, sunY: 900, sunR: 140 }); dim(c, 0.35 * p);
      chakraDisc(c, lerp(900, 540, p), lerp(1300, 900, p), 120, t, 1);
      fig(c, { who: 'krishna', x: 760, y: GY, s: S1, dir: -1, t, smile: true, aura: 0.3, armN: { u: -50, f: -80 } });
    },
    // p6 all think the sun has set — Jayadratha steps out
    (c, lt, t, sp) => {
      env(c, { pal: 'night', t, sun: false, stars: true, battle: true }); chakraDisc(c, 540, 900, 120, t, 0.5); dim(c, 0.2);
      const out = eOut(seg(t, K(sp, 1), K(sp, 1) + 1.0));
      fig(c, { who: 'jayad', x: lerp(980, 640, out), y: GY, s: S1, dir: -1, t, smile: true, mouth: talk(t, out > 0.5), armN: { u: -70, f: -110 }, walk: t * 8 * (out < 1 ? 1 : 0) });
      fig(c, { who: 'duryo', x: 240, y: GY, s: 0.9, dir: 1, t, smile: true });
    },
    // p7 Krishna: look, Arjuna! the sun has not set yet
    (c, lt, t, sp) => {
      const p = eOut(seg(t, sp.t0 + 0.4, sp.t0 + 1.4));
      field(c, t, { pal: p > 0.5 ? 'dusk' : 'night', sunX: 540, sunY: 900, sunR: 140 });
      chakraDisc(c, lerp(540, 980, p), lerp(900, 380, p), 120 * (1 - p * 0.6), t, 1 - p);
      fig(c, { who: 'krishna', x: 780, y: GY, s: S1, dir: -1, t, smile: true, mouth: talk(t), armN: { u: -100, f: -140 } });
      fig(c, { who: 'arjuna', x: 300, y: GY, s: 1.0, dir: 1, t, angry: true, smile: false, ...drawPose(0.5) });
    },
    // p8 Arjuna looses an arrow from Gandiva and ends Jayadratha
    (c, lt, t, sp) => {
      field(c, t, { sunX: 540, sunY: 900, sunR: 140 }); zoom(c, lt, sp.d, 0.05);
      const rel = sp.t0 + 1.0, ap = seg(t, rel, rel + 0.35), fall = eOut(seg(t, K(sp, 1), K(sp, 1) + 0.8));
      fig(c, { who: 'arjuna', x: 200, y: GY, s: 1.0, dir: 1, t, angry: true, smile: false, ...drawPose(t < rel ? ease(seg(t, sp.t0, rel)) : 0) });
      fig(c, { who: 'jayad', x: 960, y: GY, s: 0.85, dir: -1, t, rot: 85 * fall, eyesClosed: fall > 0.5, sad: true, smile: false });
      if (ap > 0 && ap < 1) arrow(c, lerp(400, 900, ap), 1330, 0, 110);
    },
    // p9 the vow fulfilled, Abhimanyu avenged
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 540, sunY: 1000, sunR: 150, battle: true }); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'abhi', x: 540, y: 1020, s: 0.6, dir: 1, t, smile: true, alpha: 0.55 * eOut(seg(t, K(sp, 1), K(sp, 1) + 1)), aura: 0.6 });
      fig(c, { who: 'arjuna', x: 380, y: GY, s: 1.05, dir: 1, t, smile: true, tears: true, headTilt: -8 });
      fig(c, { who: 'krishna', x: 760, y: GY, s: 1.0, dir: -1, t, smile: true, armN: { u: 60, f: 110 } });
      sparkles(c, t, 20, '255,215,130', 9);
    },
  ],
  cover(c) {
    field(c, 2, { sunX: 540, sunY: 900, sunR: 140 }); chakraDisc(c, 640, 860, 110, 2, 0.9);
    fig(c, { who: 'arjuna', x: 330, y: 1700, s: S1, dir: 1, t: 2, angry: true, smile: false, ...drawPose(0.8) });
    fig(c, { who: 'krishna', x: 820, y: 1700, s: 0.95, dir: -1, t: 2, smile: true, armN: { u: -60, f: -100 } });
  },
};
