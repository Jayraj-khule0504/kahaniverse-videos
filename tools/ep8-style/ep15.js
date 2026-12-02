// EP15 — कर्ण का अंत
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
function pushWheel(c, t, x = 560) {
  chariot(c, 820, 1470, 1.3, -1, { tilt: 8, flag: true, t, flagCol: '#b8323a' });
  const wy = 1430 + Math.sin(t * 6) * 3; wheel(c, 650, wy, 125, 0.2);
  rect(c, 0, 1450, W, 60, SKY.dusk.g1); rect(c, 0, 1510, W, H - 1510, SKY.dusk.g2); ell(c, 650, 1452, 170, 14, 'rgba(40,25,20,0.5)');
  fig(c, { who: 'karna', x: 380, y: 1640, s: 1.3, dir: 1, t, kneel: true, bend: 8, armN: { u: 15, f: 25 }, armF: { u: 20, f: 30 }, lift: Math.sin(t * 6) * 3 });
}
const EPI = {
  ep: 15, title: 'कर्ण का अंत', sub: 'सूर्यपुत्र का आख़िरी युद्ध', pill: 'कर्ण · भाग 6', next: null,
  hl: ['रथ', 'किस्मत', 'सत्रहवाँ', 'कर्ण और अर्जुन', 'बाणों', 'बारिश', 'आसमान', 'पहिया', 'धँस गया', 'ब्रह्मास्त्र', 'परशुराम', 'श्राप', 'रुको', 'निहत्थे', 'धर्म', 'कृष्ण', 'अभिमन्यु', 'अर्जुन', 'सूर्यपुत्र', 'सूरज', 'बड़े भाई', 'महान योद्धा', 'कर्ण'],
  titleScene(c, lt, t, sp) {
    env(c, { sky: 'dusk', t, sunX: 820, sunY: HY - 300, flags: true }); rays(c, t, 0.6); zoom(c, lt, sp.t1, 0.05);
    pushWheel(c, t); dust(c, 560, 1600, 0.3, t, 8, 60);
  },
  scenes: [
    // p1 day 17, Karna vs Arjuna
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 540, sunY: HY - 330, flags: true }); rays(c, t, 0.7); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'karna', x: 230, y: 1450, s: 1.1, dir: 1, t, armN: { u: -8, f: -8 }, propN: bowHold(0) }); chariot(c, 250, 1540, 0.95, 1, { flag: true, t, flagCol: '#b8323a' });
      fig(c, { who: 'arjuna', x: 860, y: 1450, s: 1.1, dir: -1, armN: { u: -8, f: -8 }, propN: bowHold(0) }); fig(c, { who: 'krishna', x: 760, y: 1450, s: 1.0, dir: -1 }); chariot(c, 830, 1540, 0.95, -1, { flag: true, t, flagCol: '#e3a63b' });
      if (t > K(sp, 1)) glow(c, 540, 1100, 260, '255,120,60', 0.35 + 0.15 * Math.sin(t * 6));
    },
    // p2 arrow rain covers the sky
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 540, sunY: HY - 330, flags: true }); rays(c, t, 0.5);
      arrowRain(c, t, Math.round(lerp(10, 60, seg(t, sp.t0, K(sp, 2)))), 0.35 * seg(t, K(sp, 1), sp.t1));
      fig(c, { who: 'karna', x: 230, y: 1450, s: 1.1, dir: 1, t, armN: { u: -8, f: -8 }, armF: { u: -5, f: 175 }, propN: bowHold(50) }); chariot(c, 250, 1540, 0.95, 1, { flag: true, t, flagCol: '#b8323a' });
      fig(c, { who: 'arjuna', x: 860, y: 1450, s: 1.1, dir: -1, armN: { u: -8, f: -8 }, armF: { u: -5, f: 175 }, propN: bowHold(50) }); chariot(c, 830, 1540, 0.95, -1, { flag: true, t, flagCol: '#e3a63b' });
    },
    // p3 the wheel sinks
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 820, sunY: HY - 300, flags: true }); rays(c, t, 0.6); shake(c, t, K(sp, 1), K(sp, 1) + 0.6, 10); zoom(c, lt, sp.d, 0.06, 540, 1450);
      const s = eIn(seg(t, K(sp, 1) - 0.3, K(sp, 1) + 0.5));
      fig(c, { who: 'karna', x: 520, y: 1460 + s * 30, s: 1.2, dir: 1, t, rot: -s * 10, armN: { u: -8, f: -8 }, propN: bowHold(0) });
      chariot(c, 540, 1560, 1.05, 1, { tilt: -10 * s, sink: 40 * s, flag: true, t, flagCol: '#b8323a' });
      rect(c, 0, 1555, W, 365, SKY.dusk.g1); dust(c, 520, 1560, K(sp, 1), t, 9, 70);
    },
    // p4 he gets down and tries to lift the wheel
    (c, lt, t, sp) => { env(c, { sky: 'dusk', t, sunX: 820, sunY: HY - 300, flags: true }); rays(c, t, 0.6); zoom(c, lt, sp.d, 0.05, 540, 1450); pushWheel(c, t) },
    // p5 tries to recall Brahmastra, forgets (Parashurama's curse)
    (c, lt, t, sp) => {
      env(c, { sky: 'night', t, sunX: 820, sunY: HY - 300, sunR: 100, flags: true }); rays(c, t, 0.4); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'karna', x: 480, y: 1580, s: 1.4, dir: 1, t, headTilt: t > K(sp, 2) ? 10 : -6, armN: { u: -40, f: -110 }, armF: { u: 95, f: 90 } });
      const fade = 1 - seg(t, K(sp, 1), K(sp, 2) + 0.5); const fl = 0.5 + 0.5 * Math.abs(Math.sin(t * 13));
      glyph(c, 'ॐ', 540, 760, 120, Math.max(0, fade * fl));
      const p = eOut(seg(t, K(sp, 2), K(sp, 2) + 0.5));
      bubble(c, 820, 640, 190, 150, 700, 820, p, cc => { bands(cc, SKY.night.st, 500, 780, 10); glow(cc, 820, 640, 160, '255,60,40', 0.5); fig(cc, { who: 'parashu', x: 820, y: 780, s: 0.38, dir: -1, angry: true, armN: { u: -5, f: -10 } }) });
    },
    // p6 "Arjuna, stop! striking the unarmed is not dharma"
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 540, sunY: HY - 300, flags: true }); rays(c, t, 0.6); zoom(c, lt, sp.d, 0.05);
      chariot(c, 150, 1600, 1.0, 1, { tilt: -10, sink: 40 }); rect(c, 0, 1595, W, 325, SKY.dusk.g1);
      fig(c, { who: 'karna', x: 400, y: 1600, s: 1.35, dir: 1, t, mouth: Math.abs(Math.sin(t * 9)) * 0.6, armN: { u: -20, f: -85 }, armF: { u: 95, f: 90 } });
      fig(c, { who: 'arjuna', x: 860, y: 1560, s: 1.25, dir: -1, armN: { u: -8, f: -8 }, armF: { u: -5, f: 175 }, propN: bowHold(60) });
    },
    // p7 Krishna: where was dharma when Abhimanyu was surrounded?
    (c, lt, t, sp) => {
      env(c, { sky: 'night', t, sunX: 820, sunY: HY - 300, sunR: 100, flags: true }); rays(c, t, 0.4); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'krishna', x: 760, y: 1560, s: 1.4, dir: -1, mouth: Math.abs(Math.sin(t * 9)) * 0.55, armN: { u: -15, f: -25 }, armF: { u: 95, f: 90 } });
      fig(c, { who: 'karna', x: 280, y: 1600, s: 1.25, dir: 1, t, headTilt: t > K(sp, 2) ? 10 : 0 });
      const p = eOut(seg(t, sp.t0 + 0.3, sp.t0 + 0.8));
      bubble(c, 420, 680, 250, 190, 600, 900, p, cc => { bands(cc, SKY.dusk.st, 500, 860, 10); fig(cc, { who: 'abhi', x: 420, y: 830, s: 0.4, dir: 1, armN: { u: -30, f: -60 }, propN: (c2, pp) => wheel(c2, pp.hx, pp.hy - 20, 30) }); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.3; fig(cc, { who: 'sil', x: 420 + Math.cos(a) * 190, y: 830 + Math.sin(a) * 30, s: 0.33, dir: Math.cos(a) > 0 ? -1 : 1 }) } });
    },
    // p8 Arjuna shoots; Karna falls
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 540, sunY: HY - 250, sunR: 150, flags: true }); rays(c, t, 0.5); zoom(c, lt, sp.d, 0.05);
      const rel = K(sp, 0) + 0.8, ap = seg(t, rel, rel + 0.35), fall = eIn(seg(t, K(sp, 2) - 0.2, K(sp, 2) + 0.7));
      fig(c, { who: 'arjuna', x: 880, y: 1560, s: 1.25, dir: -1, armN: { u: -8, f: -8 }, armF: { u: -5, f: t < rel ? lerp(-5, 175, ease(seg(t, sp.t0, rel - 0.1))) : -5 }, propN: (cc, p) => bowShape(cc, p.hx, p.hy, 0, t < rel ? 70 * ease(seg(t, sp.t0, rel - 0.1)) : 0, undefined, '255,200,120') });
      if (ap > 0 && ap < 1) arrow(c, lerp(700, 420, ap), lerp(1560 - 1.25 * 496, 1600 - 1.35 * 420, ap), 180, 110);
      if (ap >= 1) glow(c, 400, 1030, 200, '255,240,200', 0.8 * (1 - seg(t, rel + 0.35, rel + 1.2)));
      fig(c, { who: 'karna', x: 360 - fall * 60, y: 1600, s: 1.35, dir: 1, t, rot: -fall * 88, eyesClosed: fall > 0.5, armN: { u: lerp(85, 40, fall), f: 90 }, armF: { u: 95, f: 90 } });
      if (fall >= 1) dust(c, 200, 1600, K(sp, 2) + 0.7, t, 8, 60);
    },
    // p9 sun sets; the Pandavas learn he was their elder brother
    (c, lt, t, sp) => {
      const p = seg(t, sp.t0, K(sp, 1));
      env(c, { sky: t > K(sp, 1) ? 'night' : 'dusk', t, sunX: 540, sunY: lerp(HY - 250, HY + 40, p), sunR: 150 }); rays(c, t, 0.4); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'karna', x: 760, y: 1640, s: 1.3, dir: 1, t, rot: -88, eyesClosed: true, ov: { armor: false } });
      glow(c, 600, 1600, 260, '255,220,140', 0.25);
      if (t > K(sp, 1)) { const q = eOut(seg(t, K(sp, 1), K(sp, 1) + 0.6)); const P = [['yudh', 160], ['bhima', 280], ['arjuna', 400], ['nakul', 940], ['nakul', 1050]]; c.save(); c.globalAlpha = q; P.forEach(([w, x], i) => fig(c, { who: w, x, y: 1560, s: 0.95, dir: x < 600 ? 1 : -1, headTilt: 16, tears: i === 2 || i === 0, t, armN: { u: 85, f: 90 } })); c.restore() }
      sparkles(c, t, 20, '255,220,170', 11);
    },
  ],
  cover(c) {
    env(c, { sky: 'dusk', t: 2, sunX: 820, sunY: HY - 300, sunR: 150, flags: true }); rays(c, 2, 0.6);
    c.translate(540, 1500); c.scale(1.08, 1.08); c.translate(-540, -1500); pushWheel(c, 2);
  },
};
