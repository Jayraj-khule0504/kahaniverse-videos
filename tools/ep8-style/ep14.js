// EP14 — माँ का सच (कुंती और कर्ण)
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
function orbs(c, x, y, t, hiIdx = -1, flick = false) { for (let i = 0; i < 5; i++) { const ox = x + (i - 2) * 80, oy = y + Math.sin(t * 2 + i) * 8; let col = '255,230,160', a = 0.8; if (i === hiIdx) { col = '255,150,90'; if (flick) a = 0.4 + 0.5 * Math.abs(Math.sin(t * 3)) } glow(c, ox, oy, 55, col, a); circ(c, ox, oy, 16, 'rgba(255,250,235,0.95)') } }
const EPI = {
  ep: 14, title: 'माँ का सच', sub: 'जब कुंती ने कर्ण को सच बताया', pill: 'कर्ण · भाग 5', next: 'कर्ण का अंत',
  hl: ['युद्ध', 'माँ', 'सच', 'कृष्ण', 'कुंती', 'बड़े पुत्र', 'पांडवों', 'सिंहासन', 'मना', 'सम्मान', 'दुर्योधन', 'धोखा', 'गंगा', 'बेटा', 'आँखें', 'पक्ष', 'वचन', 'अर्जुन', 'पाँच पुत्र', 'कर्ण'],
  titleScene(c, lt, t, sp) {
    env(c, { sky: 'dusk', t, sunX: 540, sunY: HY - 330, sunR: 150, river: true, riverY: HY + 40 }); rays(c, t, 0.7); zoom(c, lt, sp.t1, 0.05);
    fig(c, { who: 'kuntiOld', x: 330, y: 1580, s: 1.35, dir: 1, tears: true, t, armN: { u: 10, f: -10 }, armF: { u: 95, f: 90 } });
    fig(c, { who: 'karna', x: 760, y: 1580, s: 1.4, dir: -1, t, armN: { u: 85, f: 90 }, armF: { u: 95, f: 90 } });
  },
  scenes: [
    // p1 Krishna meets Karna: "you are Kunti's eldest"
    (c, lt, t, sp) => {
      env(c, { sky: 'forest', t, sunX: 540, sunY: HY - 330 }); rays(c, t); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'krishna', x: 330, y: 1560, s: 1.35, dir: 1, mouth: t > K(sp, 2) ? Math.abs(Math.sin(t * 9)) * 0.5 : 0, armN: { u: 20, f: -40 + Math.sin(t * 3) * 10 }, armF: { u: 95, f: 90 } });
      fig(c, { who: 'karna', x: 760, y: 1560, s: 1.35, dir: -1, t, mouth: 0, armN: { u: 85, f: 90 }, armF: { u: 95, f: 90 } });
      const p = eOut(seg(t, K(sp, 2), K(sp, 2) + 0.5));
      bubble(c, 560, 640, 210, 170, 420, 850, p, cc => { bands(cc, SKY.dawn.st, 480, 800, 10); fig(cc, { who: 'kunti', x: 560, y: 790, s: 0.42, dir: 1, armN: { u: 60, f: -20 } }); babyBundle(cc, 585, 790 - 0.42 * 370, 0.42) });
    },
    // p2 join the Pandavas; the throne is yours
    (c, lt, t, sp) => {
      env(c, { sky: 'forest', t, sunX: 820, sunY: HY - 330 }); rays(c, t); zoom(c, lt, sp.d, 0.04);
      const p = eOut(seg(t, K(sp, 1), K(sp, 1) + 0.6)); throne(c, 560, 1420, 1.0, p);
      fig(c, { who: 'krishna', x: 260, y: 1560, s: 1.35, dir: 1, mouth: Math.abs(Math.sin(t * 9)) * 0.5, armN: { u: -10, f: -20 }, armF: { u: 95, f: 90 } });
      fig(c, { who: 'karna', x: 840, y: 1560, s: 1.35, dir: -1, t, armN: { u: 85, f: 90 }, armF: { u: 95, f: 90 } });
    },
    // p3 Karna refuses: loyal to Duryodhana
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 540, sunY: HY - 330 }); rays(c, t, 0.8); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'krishna', x: 300, y: 1560, s: 1.3, dir: 1, armN: { u: 85, f: 90 }, armF: { u: 95, f: 90 } });
      fig(c, { who: 'karna', x: 760, y: 1560, s: 1.4, dir: -1, t, mouth: Math.abs(Math.sin(t * 9)) * 0.5, armN: { u: -20, f: -85 }, armF: { u: 95, f: 90 } });
      const p = eOut(seg(t, K(sp, 2), K(sp, 2) + 0.5));
      bubble(c, 600, 640, 200, 160, 720, 860, p, cc => { bands(cc, SKY.dusk.st, 480, 800, 10); fig(cc, { who: 'duryo', x: 600, y: 790, s: 0.42, dir: 1, smile: true, armN: { u: 5, f: 0 } }) });
    },
    // p4 Kunti comes to the Ganga bank
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 760, sunY: HY - 330, sunR: 140, river: true, riverY: HY + 40 }); rays(c, t, 0.7); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'karna', x: 720, y: 1600, s: 1.35, dir: 1, t, armN: { u: -45, f: -70 }, armF: { u: -50, f: -75 } });
      fig(c, { who: 'kuntiOld', x: lerp(-80, 320, ease(seg(t, K(sp, 1) - 0.3, sp.t1))), y: 1600, s: 1.3, dir: 1, walk: t * 7 });
    },
    // p5 "son… I am your mother"
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 540, sunY: HY - 330, sunR: 140, river: true, riverY: HY + 40 }); rays(c, t, 0.7); zoom(c, lt, sp.d, 0.07, 540, 1100);
      fig(c, { who: 'kuntiOld', x: 340, y: 1600, s: 1.4, dir: 1, tears: true, t, mouth: Math.abs(Math.sin(t * 9)) * 0.45, armN: { u: 0, f: -15 }, armF: { u: 10, f: -10 } });
      fig(c, { who: 'karna', x: 760, y: 1600, s: 1.4, dir: -1, t, armN: { u: 85, f: 90 }, armF: { u: 95, f: 90 } });
    },
    // p6 Karna's eyes fill, but he does not change sides
    (c, lt, t, sp) => {
      env(c, { sky: 'night', t, sunX: 540, sunY: HY - 300, sunR: 110, river: true, riverY: HY + 40 }); rays(c, t, 0.4); zoom(c, lt, sp.d, 0.09, 700, 900);
      fig(c, { who: 'kuntiOld', x: 340, y: 1600, s: 1.4, dir: 1, tears: true, t, armN: { u: 30, f: 0 }, armF: { u: 40, f: 10 } });
      fig(c, { who: 'karna', x: 760, y: 1600, s: 1.45, dir: -1, t, tears: t < K(sp, 1) + 0.5, headTilt: t < K(sp, 1) ? 10 : 0, armN: { u: 85, f: 90 }, armF: { u: 95, f: 90 } });
    },
    // p7 promise: will not kill any son but Arjuna
    (c, lt, t, sp) => {
      env(c, { sky: 'night', t, sunX: 540, sunY: HY - 300, sunR: 110, river: true, riverY: HY + 40 }); rays(c, t, 0.4); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'kuntiOld', x: 330, y: 1600, s: 1.35, dir: 1, t, armN: { u: 55, f: -55 }, armF: { u: 60, f: -50 } });
      fig(c, { who: 'karna', x: 760, y: 1600, s: 1.4, dir: -1, t, mouth: Math.abs(Math.sin(t * 9)) * 0.5, armN: { u: 40, f: -150 }, armF: { u: 95, f: 90 } });
      const p = eOut(seg(t, sp.t0 + 0.3, sp.t0 + 0.9)); c.save(); c.globalAlpha = p; orbs(c, 540, 680, t, t > K(sp, 1) ? 2 : -1); c.restore();
    },
    // p8 you will still have five sons — Arjuna or Karna
    (c, lt, t, sp) => {
      env(c, { sky: 'navy', t, sun: false, stars: true }); rays(c, t, 0.3); zoom(c, lt, sp.d, 0.04);
      orbs(c, 540, 640, t, 2, true);
      const alt = Math.floor((t - sp.t0) * 1.2) % 2;
      fig(c, { who: 'kuntiOld', x: 540, y: 1600, s: 1.35, dir: 1, tears: true, t, headTilt: 8 });
      fig(c, { who: 'arjuna', x: 220, y: 1560, s: 1.15, dir: 1, alpha: t > K(sp, 2) ? (alt ? 1 : 0.35) : 0.8, armN: { u: 88, f: 80 }, propN: bowHold(0) });
      fig(c, { who: 'karna', x: 860, y: 1560, s: 1.15, dir: -1, t, alpha: t > K(sp, 2) ? (alt ? 0.35 : 1) : 0.8, armN: { u: 88, f: 80 }, propN: bowHold(0) });
    },
  ],
  cover(c) {
    env(c, { sky: 'dusk', t: 2, sunX: 540, sunY: HY - 330, sunR: 160, river: true, riverY: HY + 40 }); sunRays(c, 540, HY - 330, 750, 2, 0.4); rays(c, 2, 0.7);
    fig(c, { who: 'kuntiOld', x: 320, y: 1620, s: 1.45, dir: 1, tears: true, t: 0.3, armN: { u: 0, f: -15 }, armF: { u: 10, f: -10 } });
    fig(c, { who: 'karna', x: 780, y: 1620, s: 1.5, dir: -1, t: 2, tears: true, armN: { u: 85, f: 90 }, armF: { u: 95, f: 90 } }); sparkles(c, 2, 22);
  },
};
