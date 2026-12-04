// EP14 — माँ का सच — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.15, GY = 1660;
const stop = { armN: { u: -20, f: -85 } };
const heart = { armN: { u: 120, f: -165 } };
const EPI = {
  ep: 14, title: 'माँ का सच', sub: 'जब कुंती ने कर्ण को सच बताया', pill: 'कर्ण · भाग 5', next: 'कर्ण का अंत',
  qWho: ['karna', 'kunti'], endWho: 'karna',
  heads: ['कृष्ण का रहस्य', 'सिंहासन', 'इनकार', 'गंगा किनारे', 'मैं तुम्हारी माँ हूँ', 'आँसू', 'माँ को वचन', 'पाँच पुत्र'],
  hl: ['युद्ध', 'माँ', 'सच', 'कृष्ण', 'कुंती', 'बड़े पुत्र', 'पांडवों', 'सिंहासन', 'मना', 'सम्मान', 'दुर्योधन', 'धोखा', 'गंगा', 'बेटा', 'आँखें', 'पक्ष', 'वचन', 'अर्जुन', 'पाँच पुत्र', 'कर्ण'],
  titleScene(c, lt, t, sp) {
    env(c, { pal: 'dusk', t, sunX: 540, sunY: 660, sunR: 150, water: true }); zoom(c, lt, sp.d, 0.05);
    fig(c, { who: 'kunti', x: 330, y: GY, s: S1, dir: 1, t, sad: true, tears: t > K(sp, 1), mouth: talk(t, t > K(sp, 1)), armN: { u: 10, f: -20 } });
    fig(c, { who: 'karna', x: 780, y: GY, s: S1, dir: -1, t, smile: false, mouth: t > K(sp, 1) + 1 ? 0.5 : 0 });
  },
  scenes: [
    // p1 Krishna meets Karna: you are Kunti's eldest son
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, sunX: 800, sunY: 600, battle: true }); zoom(c, lt, sp.d, 0.05);
      const shock = t > K(sp, 3);
      fig(c, { who: 'krishna', x: 320, y: GY, s: S1, dir: 1, t, smile: !shock, mouth: talk(t, t > K(sp, 2)), armN: t > K(sp, 2) ? { u: -10, f: -40 } : { u: 78, f: 86 } });
      fig(c, { who: 'karna', x: 790, y: GY, s: S1, dir: -1, t, smile: !shock, mouth: shock ? 0.9 : 0, ...(shock ? { armN: { u: -60, f: -150 } } : {}) });
      if (shock) { rings(c, 790, 950, t, 2, 120, '255,240,200', 5); sparkles(c, t, 14, '255,240,200', 3) }
    },
    // p2 come to the Pandavas — the throne will be yours
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, sunX: 540, sunY: 600, battle: true }); zoom(c, lt, sp.d, 0.05);
      const th = eOut(seg(t, K(sp, 1) - 0.2, K(sp, 1) + 0.6));
      throne(c, 560, 1500, 0.95, th);
      fig(c, { who: 'krishna', x: 250, y: GY, s: S1, dir: 1, t, smile: true, mouth: talk(t), armN: { u: -30, f: -20 } });
      fig(c, { who: 'karna', x: 860, y: GY, s: S1, dir: -1, t, smile: false });
    },
    // p3 Karna refuses — he will not betray Duryodhana
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 540, sunY: 620, battle: true }); zoom(c, lt, sp.d, 0.06);
      fig(c, { who: 'krishna', x: 280, y: GY, s: 1.05, dir: 1, t, smile: false });
      fig(c, { who: 'karna', x: 760, y: GY, s: 1.2, dir: -1, t, angry: true, smile: false, mouth: talk(t), ...(t < K(sp, 2) ? stop : heart), aura: 0.25 });
      bubble(c, 820, 640, 170, 140, 760, 860, eOut(seg(t, K(sp, 2), K(sp, 2) + 0.5)), cc => { cc.fillStyle = '#f3dcb4'; cc.fillRect(640, 480, 360, 320); fig(cc, { who: 'duryo', x: 820, y: 900, s: 0.5, dir: -1, t, smile: true }) });
    },
    // p4 on the bank of the Ganga, Kunti herself comes to Karna
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 760, sunY: 640, sunR: 140, water: true }); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'karna', x: 760, y: GY, s: S1, dir: -1, t, eyesClosed: t < K(sp, 1) + 0.6, armN: { u: -55, f: -105 }, armF: { u: -125, f: -75 } });
      const wx = lerp(-150, 320, ease(seg(t, sp.t0 + 0.3, K(sp, 1) + 0.8)));
      fig(c, { who: 'kunti', x: wx, y: GY, s: S1, dir: 1, t, walk: t < K(sp, 1) + 0.8 ? t * 8 : 0, sad: true });
    },
    // p5 "Son… I am your mother"
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 540, sunY: 660, sunR: 140, water: true }); zoom(c, lt, sp.d, 0.08, 540, 1100);
      fig(c, { who: 'kunti', x: 340, y: GY, s: 1.2, dir: 1, t, sad: true, tears: true, mouth: talk(t), armN: { u: 15, f: -15 } });
      fig(c, { who: 'karna', x: 770, y: GY, s: 1.2, dir: -1, t, smile: false, mouth: t > K(sp, 1) + 0.5 ? 0.7 : 0 });
      if (t > K(sp, 1)) hearts(c, 540, 1000, t, 3);
    },
    // p6 tears fill his eyes, but he does not change sides
    (c, lt, t, sp) => {
      env(c, { pal: 'night', t, sunX: 540, sunY: 640, sunR: 110, water: true }); zoom(c, lt, sp.d, 0.09, 700, 950);
      fig(c, { who: 'kunti', x: 300, y: GY, s: S1, dir: 1, t, sad: true, tears: true, armN: { u: 15, f: -15 } });
      fig(c, { who: 'karna', x: 760, y: GY, s: 1.2, dir: -1, t, sad: true, tears: true, headTilt: t > K(sp, 1) ? -4 : 8, ...(t > K(sp, 1) ? heart : {}) });
    },
    // p7 his promise: except Arjuna, I will not kill any of your sons
    (c, lt, t, sp) => {
      env(c, { pal: 'night', t, sunX: 540, sunY: 640, sunR: 110, water: true }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'kunti', x: 300, y: GY, s: S1, dir: 1, t, sad: true, armN: { u: 15, f: -15 } });
      fig(c, { who: 'karna', x: 760, y: GY, s: 1.2, dir: -1, t, smile: false, mouth: talk(t), armN: { u: -60, f: -90 }, aura: 0.3 });
      sparkles(c, t, 16, '220,210,255', 7);
    },
    // p8 you will still have five sons — Arjuna or Karna
    (c, lt, t, sp) => {
      env(c, { pal: 'navy' in PAL ? 'navy' : 'night', t, sun: false, stars: true }); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'kunti', x: 540, y: GY + 20, s: 1.0, dir: 1, t, sad: true });
      const which = t > K(sp, 2) ? Math.floor((t - K(sp, 2)) * 1.2) % 2 : -1;
      fig(c, { who: 'arjuna', x: 200, y: GY - 40, s: 0.95, dir: 1, t, alpha: which === 1 ? 0.35 : 1, armN: { u: 0, f: 0 }, propN: bowHold(0) });
      fig(c, { who: 'karna', x: 880, y: GY - 40, s: 0.95, dir: -1, t, alpha: which === 0 ? 0.35 : 1, armN: { u: 0, f: 0 }, propN: bowHold(0) });
      for (let i = 0; i < 5; i++) { const lit = i < 4 || which !== -1; circ(c, 380 + i * 80, 780, 22, lit ? '#ffcc48' : 'rgba(255,255,255,0.25)'); glow(c, 380 + i * 80, 780, 50, '255,220,120', lit ? 0.5 : 0) }
    },
  ],
  cover(c) {
    env(c, { pal: 'dusk', t: 2, sunX: 540, sunY: 660, sunR: 150, water: true });
    fig(c, { who: 'kunti', x: 330, y: 1700, s: S1, dir: 1, t: 2, sad: true, tears: true, armN: { u: 10, f: -20 } });
    fig(c, { who: 'karna', x: 780, y: 1700, s: S1, dir: -1, t: 2, sad: true, tears: true });
    hearts(c, 540, 1050, 2, 3);
  },
};
