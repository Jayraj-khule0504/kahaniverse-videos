// EP19 — अकेला योद्धा — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.15, GY = 1660;
const shootPose = pull => ({ armN: { u: 0, f: 0 }, armF: { u: -4, f: lerp(-4, 176, pull) }, propN: (c, p) => bowShape(c, p.hx, p.hy, 0, pull * 80) });
function wall(c, x, t, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a * (0.55 + 0.15 * Math.sin(t * 6)); const g = c.createLinearGradient(x - 40, 0, x + 40, 0); g.addColorStop(0, 'rgba(120,200,255,0)'); g.addColorStop(0.5, 'rgba(160,220,255,0.9)'); g.addColorStop(1, 'rgba(120,200,255,0)'); c.fillStyle = g; c.fillRect(x - 40, 700, 80, 1000); c.restore() }
const EPI = {
  ep: 19, title: 'अकेला योद्धा', sub: 'चक्रव्यूह के अंदर अभिमन्यु', pill: 'अभिमन्यु · भाग 4', next: 'अभिमन्यु का बलिदान',
  qWho: ['jayad', 'abhi'], endWho: 'abhi',
  heads: ['पहला द्वार', 'जयद्रथ', 'शिव का वरदान', 'सब रुक गए', 'अकेला', 'महारथी पीछे हटे', 'लक्ष्मण', 'रोको इसे!', 'द्रोण की बात'],
  hl: ['द्वार', 'अभिमन्यु', 'अकेला', 'चक्रव्यूह', 'जयद्रथ', 'शिव', 'वरदान', 'भीम', 'युधिष्ठिर', 'नकुल', 'सहदेव', 'सोलह साल', 'कौरव सेना', 'द्रोण', 'कर्ण', 'अश्वत्थामा', 'लक्ष्मण', 'दुर्योधन', 'बालक', 'धनुष'],
  titleScene(c, lt, t, sp) {
    env(c, { pal: 'dusk', t, battle: true, sunX: 540, sunY: 560 }); zoom(c, lt, sp.d, 0.07, 540, 1400);
    vyuh(c, 540, 1400, t, 0.85);
    fig(c, { who: 'abhi', x: 540, y: 1640, s: 0.95, dir: 1, t, angry: true, smile: false, aura: 0.35, ...shootPose(Math.abs(Math.sin(t * 2))) });
  },
  scenes: [
    // p1 Abhimanyu breaks the first gate and goes in
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 540, sunY: 520 });
      const op = seg(t, sp.t0 + 0.3, K(sp, 1)), mv = ease(seg(t, K(sp, 1) - 0.3, sp.t1));
      vyuh(c, 540, 1300, t, 1, op);
      const y = lerp(1820, 1460, mv), s = lerp(0.9, 0.55, mv);
      fig(c, { who: 'abhi', x: 540, y: y - 50 * s, s: s * 0.85, dir: 1, t, angry: true, smile: false, armN: { u: 0, f: 0 }, propN: bowHold(0) });
      chariot(c, 550, y, s * 1.3, 1, { flag: true, flagCol: '#2f8a5a', t });
      if (op > 0 && op < 1) shake(c, t, sp.t0 + 0.3, sp.t0 + 0.8, 8);
    },
    // p2 the Pandavas follow — but Jayadratha guards the gate
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 820, sunY: 560 }); zoom(c, lt, sp.d, 0.05);
      const jp = eOut(seg(t, K(sp, 1) - 0.2, K(sp, 1) + 0.5));
      fig(c, { who: 'bhima', x: 230, y: GY, s: 0.95, dir: 1, t, angry: true, smile: false, walk: t < K(sp, 1) ? t * 8 : 0, propN: gadaProp(-70) });
      fig(c, { who: 'jayad', x: 720, y: GY, s: S1, dir: -1, t, angry: true, smile: false, alpha: jp, armN: { u: -10, f: -10 }, armF: { u: 190, f: 190 } });
    },
    // p3 Jayadratha had a boon from Shiva
    (c, lt, t, sp) => {
      env(c, { pal: 'night', t, sun: false, stars: true }); zoom(c, lt, sp.d, 0.06);
      fig(c, { who: 'jayad', x: 360, y: GY, s: 1.0, dir: 1, t, kneel: true, eyesClosed: true, smile: false, armN: { u: -70, f: -110 } });
      fig(c, { who: 'shiva', x: 760, y: GY, s: 1.05, dir: -1, t, smile: true, aura: 0.6, auraCol: '170,210,255', armN: { u: -40, f: -80 } });
      sparkles(c, t, 18, '190,220,255', 4);
    },
    // p4 he stopped Bhima, Yudhishthira, Nakul and Sahadev outside
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 820, sunY: 560 }); zoom(c, lt, sp.d, 0.04);
      const W2 = [['bhima', 110], ['yudhi', 260], ['nakul', 400], ['sahadev', 530]];
      W2.forEach(([w, x], i) => fig(c, { who: w, x, y: GY - (i % 2) * 40, s: 0.72, dir: 1, t, angry: true, smile: false, walk: Math.sin(t * 9) }));
      wall(c, 640, t);
      fig(c, { who: 'jayad', x: 820, y: GY, s: 1.0, dir: -1, t, smile: true, armN: { u: -10, f: -10 } });
    },
    // p5 inside, the sixteen-year-old fights the whole Kaurava army alone
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 540, sunY: 520 }); zoom(c, lt, sp.d, 0.06);
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + t * 0.2; fig(c, { who: 'sil', x: 540 + Math.cos(a) * 430, y: 1600 + Math.sin(a) * 90, s: 0.5, dir: Math.cos(a) > 0 ? -1 : 1, t }) }
      fig(c, { who: 'abhi', x: 540, y: GY, s: 1.0, dir: Math.sin(t * 1.5) > 0 ? 1 : -1, t, angry: true, smile: false, aura: 0.3, ...shootPose(Math.abs(Math.sin(t * 3))) });
      arrowRain(c, t, 10, 0);
    },
    // p6 Drona, Karna and Ashwatthama are all pushed back
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 820, sunY: 560 }); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'abhi', x: 210, y: GY, s: 1.0, dir: 1, t, angry: true, smile: false, ...shootPose(Math.abs(Math.sin(t * 3))) });
      const back = eOut(seg(t, sp.t0 + 0.5, sp.t1)) * 45;
      [['drona', 500], ['karnaPlain', 690], ['ashwa', 870]].forEach(([w, x], i) => { fig(c, { who: w, x: x + back, y: GY - 20 * (i % 2), s: 0.85, dir: -1, t, sad: true, smile: false, armN: { u: -100, f: -140 } }); sweat(c, x + back - 60, 1180, t + i) });
    },
    // p7 Duryodhana's son Lakshman falls to Abhimanyu's arrow
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 540, sunY: 620 }); zoom(c, lt, sp.d, 0.05);
      const rel = K(sp, 1), pull = ease(seg(t, sp.t0 + 0.2, rel)) * (t < rel ? 1 : 0), fall = eOut(seg(t, rel + 0.3, rel + 1.0)), ap = seg(t, rel, rel + 0.3);
      fig(c, { who: 'abhi', x: 190, y: GY, s: 0.95, dir: 1, t, angry: t < rel, smile: false, ...shootPose(pull) });
      fig(c, { who: 'lakshman', x: 920, y: GY, s: 0.85, dir: -1, t, angry: fall < 0.3, smile: false, rot: 85 * fall, eyesClosed: fall > 0.5, propN: swordProp(-70) });
      if (ap > 0 && ap < 1) arrow(c, lerp(420, 760, ap), 1240, 0, 110);
    },
    // p8 Duryodhana screams: stop this boy, any way you can!
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 820, sunY: 560 }); shake(c, t, sp.t0 + 0.2, sp.t0 + 0.8, 10); zoom(c, lt, sp.d, 0.08, 540, 1100);
      fig(c, { who: 'duryo', x: 540, y: GY, s: 1.25, dir: 1, t, angry: true, smile: false, mouth: 0.6 + talk(t) * 0.4, armN: { u: -40, f: -30 }, armF: { u: -140, f: -150 } });
      anger(c, 700, 980, 1.4);
    },
    // p9 Drona: while that bow is in his hand, no one can defeat him
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 820, sunY: 560 }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'drona', x: 300, y: GY, s: 1.05, dir: 1, t, smile: false, mouth: talk(t), armN: { u: -30, f: -70 } });
      fig(c, { who: 'duryo', x: 800, y: GY, s: 1.0, dir: -1, t, angry: true, smile: false });
      bubble(c, 560, 600, 210, 160, 420, 860, eOut(seg(lt, 0.3, 0.8)), cc => { glow(cc, 560, 600, 200, '255,220,120', 0.6); fig(cc, { who: 'abhi', x: 560, y: 900, s: 0.55, dir: 1, t, angry: true, smile: false, aura: 0.4, ...shootPose(0.6) }) });
    },
  ],
  cover(c) {
    env(c, { pal: 'dusk', t: 2, battle: true, sunX: 540, sunY: 560 });
    vyuh(c, 540, 1450, 2, 0.9);
    fig(c, { who: 'abhi', x: 540, y: 1700, s: 1.0, dir: 1, t: 2, angry: true, smile: false, aura: 0.35, ...shootPose(0.8) });
  },
};
