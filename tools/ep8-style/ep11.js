// EP11 — कर्ण और दुर्योधन (रंगभूमि)
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const kBand = { head: 'band' };
const EPI = {
  ep: 11, title: 'कर्ण और दुर्योधन', sub: 'एक दोस्ती जो आख़िरी साँस तक चली', pill: 'कर्ण · भाग 2', next: 'परशुराम का श्राप',
  hl: ['जात', 'राजा', 'रंगभूमि', 'द्रोणाचार्य', 'विद्या', 'अर्जुन', 'जय-जयकार', 'अनजान योद्धा', 'करतब', 'कर्ण', 'द्वंद्व युद्ध', 'कृपाचार्य', 'कुल', 'राजकुमार', 'सूतपुत्र', 'दुर्योधन', 'अंग', 'दोस्ती', 'मित्रता', 'आख़िरी साँस', 'सच्चा दोस्त', 'दुश्मन'],
  titleScene(c, lt, t, sp) {
    env(c, { sky: 'dusk', t, sunX: 540, sunY: HY - 330, arena: true }); rays(c, t, 0.7); zoom(c, lt, sp.t1, 0.05);
    const p = eOut(seg(t, K(sp, 1), K(sp, 1) + 0.8));
    fig(c, { who: 'karna', x: 640, y: 1560, s: 1.3, dir: -1, kneel: true, t, ov: p < 1 ? kBand : {}, headTilt: 10 });
    fig(c, { who: 'duryo', x: 330, y: 1540, s: 1.35, dir: 1, armN: { u: -25, f: -20 }, armF: { u: 95, f: 90 } });
    if (p < 1) crownProp(c, lerp(520, 640, p), lerp(820, 992, p), 1, 1);
    if (p >= 1) glow(c, 640, 1560 - 1.3 * 500, 200, '255,220,120', 0.5);
  },
  scenes: [
    // p1 arena, Drona's students
    (c, lt, t, sp) => {
      env(c, { sky: 'forest', t, sunX: 820, sunY: HY - 380, arena: true, cheer: 0.3 }); rays(c, t); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'drona', x: 540, y: 1420, s: 1.05, dir: 1, armN: { u: 40, f: -20 }, armF: { u: 95, f: 90 } });
      fig(c, { who: 'arjuna', x: 260, y: 1560, s: 1.25, dir: 1, armN: { u: 88, f: 80 }, propN: bowHold(0) });
      fig(c, { who: 'bhima', x: 820, y: 1560, s: 1.25, dir: -1, armN: { u: 60, f: 30 }, propN: (cc, p) => maceProp(30)(cc, p) });
    },
    // p2 Arjuna shoots, crowd cheers
    (c, lt, t, sp) => {
      const cheer = t > K(sp, 1) ? 1 : 0.2;
      env(c, { sky: 'forest', t, sunX: 820, sunY: HY - 380, arena: true, cheer }); rays(c, t); zoom(c, lt, sp.d, 0.04);
      target(c, 860, 1180, 1.1);
      const rel = sp.t0 + 1.2, pull = ease(seg(t, sp.t0 + 0.2, rel - 0.1)) * (t < rel ? 1 : 0);
      fig(c, { who: 'arjuna', x: 280, y: 1560, s: 1.3, dir: 1, armN: { u: -8, f: -8 }, armF: { u: -5, f: lerp(-5, 175, pull) }, propN: (cc, p) => bowShape(cc, p.hx, p.hy, 0, pull * 70) });
      const ap = seg(t, rel, rel + 0.3); if (ap > 0) arrow(c, lerp(560, 850, ap), lerp(1560 - 1.3 * 496, 1180, ap), 4);
      if (ap >= 1) glow(c, 860, 1180, 120, '255,230,150', 0.6 * (1 - seg(t, rel + 0.3, rel + 1.2)));
    },
    // p3 unknown warrior Karna repeats the feat
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 820, sunY: HY - 380, arena: true, cheer: t > K(sp, 1) + 0.8 ? 0.6 : 0 }); rays(c, t, 0.8); zoom(c, lt, sp.d, 0.04);
      target(c, 300, 1180, 1.1);
      const wx = lerp(1180, 760, ease(seg(t, sp.t0, K(sp, 1))));
      const rel = K(sp, 1) + 0.9, pull = ease(seg(t, K(sp, 1), rel - 0.1)) * (t < rel ? 1 : 0);
      fig(c, { who: 'karna', x: wx, y: 1560, s: 1.3, dir: -1, t, walk: t < K(sp, 1) ? t * 9 : 0, armN: { u: -8, f: -8 }, armF: { u: -5, f: lerp(-5, 175, pull) }, propN: (cc, p) => bowShape(cc, p.hx, p.hy, 0, pull * 70) });
      fig(c, { who: 'arjuna', x: 150, y: 1600, s: 1.2, dir: 1, mouth: 0.4, armN: { u: 88, f: 80 }, propN: bowHold(0) });
      const ap = seg(t, rel, rel + 0.3); if (ap > 0) arrow(c, lerp(500, 312, ap), lerp(1560 - 1.3 * 496, 1180, ap), 184);
    },
    // p4 Karna challenges Arjuna
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 540, sunY: HY - 330, arena: true }); rays(c, t, 0.8); zoom(c, lt, sp.d, 0.06);
      glow(c, 540, 1000, 300, '255,120,60', 0.3 + 0.1 * Math.sin(t * 6));
      fig(c, { who: 'arjuna', x: 300, y: 1560, s: 1.35, dir: 1, armN: { u: 88, f: 80 }, propN: bowHold(0) });
      fig(c, { who: 'karna', x: 780, y: 1560, s: 1.35, dir: -1, t, mouth: t > K(sp, 1) ? Math.abs(Math.sin(t * 9)) * 0.6 : 0, armN: t > K(sp, 1) ? { u: -10, f: -15 } : { u: 88, f: 80 }, armF: { u: 95, f: 90 } });
    },
    // p5 Kripacharya asks lineage
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 820, sunY: HY - 330, arena: true }); rays(c, t, 0.7); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'kripa', x: 330, y: 1550, s: 1.35, dir: 1, mouth: Math.abs(Math.sin(t * 9)) * 0.6, armN: { u: -15, f: -25 }, armF: { u: 95, f: 90 } });
      fig(c, { who: 'karna', x: 780, y: 1560, s: 1.3, dir: -1, t, headTilt: t > K(sp, 2) ? 6 : 0, armN: { u: 88, f: 80 }, armF: { u: 95, f: 90 } });
    },
    // p6 head bowed, Bhima taunts
    (c, lt, t, sp) => {
      env(c, { sky: 'night', t, sunX: 820, sunY: HY - 330, sunR: 100, arena: true }); rays(c, t, 0.4); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'karna', x: 700, y: 1560, s: 1.35, dir: -1, t, headTilt: 16, armN: { u: 88, f: 80 }, armF: { u: 95, f: 90 } });
      if (t > K(sp, 1)) { fig(c, { who: 'bhima', x: 300, y: 1560, s: 1.35, dir: 1, mouth: 0.5 + 0.5 * Math.abs(Math.sin(t * 10)), armN: { u: -15, f: -20 }, armF: { u: 60, f: -40 } }); arcs(c, 300 + 1.35 * 45, 1560 - 1.35 * 515, t) }
    },
    // p7 Duryodhana rises, crowns Karna king of Anga
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 540, sunY: HY - 330, arena: true, cheer: t > K(sp, 2) ? 1 : 0 }); rays(c, t); zoom(c, lt, sp.d, 0.05);
      const wx = lerp(-100, 330, ease(seg(t, sp.t0, K(sp, 1))));
      const p = eOut(seg(t, K(sp, 1) + 0.2, K(sp, 2)));
      fig(c, { who: 'duryo', x: wx, y: 1550, s: 1.35, dir: 1, walk: t < K(sp, 1) ? t * 9 : 0, armN: t > K(sp, 1) ? { u: -25, f: -20 } : { u: 85, f: 90 }, armF: { u: 95, f: 90 } });
      fig(c, { who: 'karna', x: 680, y: 1560, s: 1.3, dir: -1, t, ov: p < 1 ? kBand : {}, headTilt: p < 1 ? 10 : 0, aura: p >= 1 ? 0.4 : 0 });
      if (t > K(sp, 1) && p < 1) crownProp(c, lerp(520, 680, p), lerp(760, 796, p), 1);
      if (p >= 1) sparkles(c, t, 30, '255,225,140', 7);
    },
    // p8 what in return? only your friendship (handshake)
    (c, lt, t, sp) => {
      env(c, { sky: 'forest', t, sunX: 540, sunY: HY - 330 }); rays(c, t); zoom(c, lt, sp.d, 0.06);
      const shake_ = t > K(sp, 3);
      fig(c, { who: 'duryo', x: 360, y: 1550, s: 1.35, dir: 1, smile: t > K(sp, 2), mouth: t > K(sp, 2) && t < K(sp, 3) + 0.8 ? 0.5 : 0, armN: shake_ ? { u: 5, f: 0 } : { u: 85, f: 90 }, armF: { u: 95, f: 90 } });
      fig(c, { who: 'karna', x: 720, y: 1560, s: 1.35, dir: -1, t, mouth: t < K(sp, 2) ? Math.abs(Math.sin(t * 9)) * 0.5 : 0, armN: shake_ ? { u: 5, f: 0 } : { u: 85, f: 90 }, armF: { u: 95, f: 90 } });
      if (shake_) glow(c, 540, 1560 - 1.35 * 470, 160, '255,225,130', 0.7);
    },
    // p9 friendship till the last breath
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 540, sunY: HY - 330, sunR: 170 }); sunRays(c, 540, HY - 330, 800, t, 0.5); rays(c, t); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'duryo', x: 430, y: 1560, s: 1.35, dir: 1, armN: { u: 85, f: 90 }, armF: { u: -10, f: 10 } });
      fig(c, { who: 'karna', x: 650, y: 1560, s: 1.35, dir: 1, t, armN: { u: 88, f: 80 }, propN: bowHold(0) });
      sparkles(c, t, 26);
    },
  ],
  cover(c) {
    env(c, { sky: 'dusk', t: 2, sunX: 540, sunY: HY - 330, sunR: 160, arena: true }); sunRays(c, 540, HY - 330, 800, 2, 0.5); rays(c, 2);
    fig(c, { who: 'duryo', x: 330, y: 1580, s: 1.4, dir: 1, smile: true, armN: { u: 5, f: 0 }, armF: { u: 95, f: 90 } });
    fig(c, { who: 'karna', x: 750, y: 1590, s: 1.4, dir: -1, t: 2, smile: true, armN: { u: 5, f: 0 }, armF: { u: 95, f: 90 } });
    glow(c, 540, 1580 - 1.4 * 470, 170, '255,225,130', 0.7); sparkles(c, 2, 24);
  },
};
