// EP12 — परशुराम का श्राप
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
// Karna seated, guru sleeping with head on his lap (lying to the right)
function lapScene(c, t, o = {}) {
  fig(c, { who: 'karnaBrahmin', x: 420, y: 1520, s: 1.3, dir: 1, seated: true, t, eyesClosed: o.pain, angry: o.pain, armN: { u: 70, f: 10 }, armF: { u: 80, f: 20 } });
  fig(c, { who: 'parashu', x: 1085, y: 1465, s: 0.95, dir: 1, rot: -90, eyesClosed: !o.wake, armN: { u: 90, f: 90 }, armF: { u: 90, f: 90 } });
  if (o.insect) insect(c, 545, 1468, 1.3, t);
  if (o.blood) drops(c, 540, 1478, t, 3);
}
const EPI = {
  ep: 12, title: 'परशुराम का श्राप', sub: 'एक कीड़ा… और एक झूठ', pill: 'कर्ण · भाग 3', next: 'कवच-कुंडल का दान',
  hl: ['कीड़ा', 'विद्या', 'द्रोण', 'मना', 'परशुराम', 'ब्राह्मणों', 'ब्राह्मण', 'ब्रह्मास्त्र', 'गोद', 'जाँघ', 'खून', 'नींद', 'दर्द', 'श्राप', 'भूल जाओगे', 'हार', 'कुरुक्षेत्र', 'झूठ', 'कर्ण'],
  titleScene(c, lt, t, sp) {
    env(c, { sky: 'dusk', t, sunX: 820, sunY: HY - 330, mountains: true }); rays(c, t, 0.7); zoom(c, lt, sp.t1, 0.06, 560, 1400);
    lapScene(c, t, { insect: true }); glow(c, 560, 1490, 90, '255,80,60', 0.4 + 0.2 * Math.sin(t * 8));
  },
  scenes: [
    // p1 Drona refuses, Karna goes to Parashurama
    (c, lt, t, sp) => {
      if (t < K(sp, 2)) {
        env(c, { sky: 'forest', t, sunX: 820, sunY: HY - 330 }); rays(c, t); zoom(c, lt, sp.d, 0.04);
        fig(c, { who: 'drona', x: 760, y: 1550, s: 1.35, dir: -1, mouth: t > K(sp, 1) ? 0.4 : 0, armN: t > K(sp, 1) ? { u: -40, f: -80 } : { u: 85, f: 90 }, armF: { u: 95, f: 90 } });
        fig(c, { who: 'karna', x: 330, y: 1560, s: 1.3, dir: 1, t, headTilt: t > K(sp, 1) ? 12 : 0, armN: { u: 55, f: -55 }, armF: { u: 60, f: -50 } });
      } else {
        env(c, { sky: 'dawn', t, sunX: 760, sunY: HY - 380, mountains: true }); rays(c, t);
        fig(c, { who: 'parashu', x: 800, y: 1550, s: 1.4, dir: -1, armN: { u: 70, f: 60 }, propN: (cc, p) => axeProp(-80)(cc, p) });
        fig(c, { who: 'karna', x: lerp(80, 420, ease(seg(t, K(sp, 2), sp.t1))), y: 1560, s: 1.3, dir: 1, t, walk: t * 9 });
      }
    },
    // p2 only Brahmins; Karna says "I am a Brahmin"
    (c, lt, t, sp) => {
      env(c, { sky: 'dawn', t, sunX: 760, sunY: HY - 380, mountains: true }); rays(c, t); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'parashu', x: 760, y: 1550, s: 1.4, dir: -1, mouth: t < K(sp, 2) ? Math.abs(Math.sin(t * 9)) * 0.5 : 0, armN: { u: 70, f: 60 }, propN: (cc, p) => axeProp(-80)(cc, p) });
      fig(c, { who: 'karnaBrahmin', x: 330, y: 1560, s: 1.3, dir: 1, t, mouth: t > K(sp, 3) ? Math.abs(Math.sin(t * 9)) * 0.5 : 0, armN: { u: 55, f: -55 }, armF: { u: 60, f: -50 } });
      if (t > K(sp, 3)) { c.save(); c.globalAlpha = 0.35; fig(c, { who: 'sil', x: 330, y: 1560, s: 1.3, dir: 1, ov: { head: 'crown' } }); c.restore() }
    },
    // p3 teaches Brahmastra
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 540, sunY: HY - 380, mountains: true }); rays(c, t); zoom(c, lt, sp.d, 0.05);
      const pull = ease(seg(t, sp.t0 + 0.6, sp.t0 + 1.6));
      fig(c, { who: 'parashu', x: 800, y: 1550, s: 1.3, dir: -1, armN: { u: -40, f: -80 }, armF: { u: 70, f: 60 }, propF: (cc, p) => axeProp(-80)(cc, p) });
      glow(c, 800 - 1.3 * 80, 1550 - 1.3 * 700, 160, '255,200,90', 0.6);
      fig(c, { who: 'karnaBrahmin', x: 300, y: 1560, s: 1.3, dir: 1, t, armN: { u: -8, f: -8 }, armF: { u: -5, f: lerp(-5, 175, pull) }, propN: (cc, p) => bowShape(cc, p.hx, p.hy, 0, pull * 70, undefined, pull > 0.5 ? '255,170,80' : null) });
      if (pull > 0.5) { c.strokeStyle = 'rgba(255,220,140,0.6)'; c.lineWidth = 6; c.beginPath(); c.moveTo(800 - 1.3 * 80, 1550 - 1.3 * 700); c.quadraticCurveTo(600, 700, 300 + 1.3 * 280, 1560 - 1.3 * 496); c.stroke(); sparkles(c, t, 30, '255,200,120', 8) }
    },
    // p4 guru sleeps on lap; insect bites
    (c, lt, t, sp) => {
      env(c, { sky: 'forest', t, sunX: 820, sunY: HY - 330, mountains: true }); rays(c, t); zoom(c, lt, sp.d, 0.08, 560, 1450);
      lapScene(c, t, { insect: t > K(sp, 2) });
      if (t > K(sp, 2)) glow(c, 560, 1490, 80, '255,80,60', 0.3);
    },
    // p5 blood flows, Karna does not move
    (c, lt, t, sp) => {
      env(c, { sky: 'night', t, sunX: 820, sunY: HY - 330, sunR: 100, mountains: true }); rays(c, t, 0.4); zoom(c, lt, sp.d, 0.1, 560, 1450);
      lapScene(c, t, { insect: true, blood: true, pain: true });
      dim(c, 0.15 + 0.08 * Math.sin(t * 5), '120,10,10');
    },
    // p6 guru wakes, realises
    (c, lt, t, sp) => {
      env(c, { sky: 'night', t, sunX: 820, sunY: HY - 330, sunR: 100, mountains: true }); rays(c, t, 0.4); zoom(c, lt, sp.d, 0.05);
      if (t < K(sp, 1)) lapScene(c, t, { insect: true, blood: true, wake: true, pain: true });
      else {
        fig(c, { who: 'karnaBrahmin', x: 330, y: 1580, s: 1.3, dir: 1, kneel: true, t, headTilt: 10, armN: { u: 55, f: -55 }, armF: { u: 60, f: -50 } });
        fig(c, { who: 'parashu', x: 770, y: 1550, s: 1.4, dir: -1, angry: true, mouth: 0.3, armN: { u: 70, f: 60 }, propN: (cc, p) => axeProp(-80)(cc, p) });
        glow(c, 770, 1000, 300, '255,60,40', 0.35);
      }
    },
    // p7 the curse
    (c, lt, t, sp) => {
      env(c, { sky: 'night', t, sunX: 540, sunY: HY - 330, sunR: 100, sunCol: '#d0604a', mountains: true }); rays(c, t, 0.3); shake(c, t, sp.t0, sp.t0 + 0.6, 10); zoom(c, lt, sp.d, 0.05);
      const pt = { x: 770 - 1.4 * 200, y: 1550 - 1.4 * 475 };
      fig(c, { who: 'parashu', x: 770, y: 1550, s: 1.4, dir: -1, angry: true, mouth: Math.abs(Math.sin(t * 10)) * 0.7, armN: { u: -5, f: -10 }, armF: { u: 70, f: 60 }, propF: (cc, p) => axeProp(-80)(cc, p) });
      glow(c, pt.x, pt.y, 140, '255,80,50', 0.8);
      c.strokeStyle = 'rgba(255,120,90,0.85)'; c.lineWidth = 6; c.beginPath(); c.moveTo(pt.x, pt.y); const r = rng(Math.floor(t * 12)); for (let i = 1; i <= 6; i++) c.lineTo(lerp(pt.x, 380, i / 6) + (r() - 0.5) * 40, lerp(pt.y, 1250, i / 6) + (r() - 0.5) * 40); c.stroke();
      fig(c, { who: 'karnaBrahmin', x: 330, y: 1580, s: 1.3, dir: 1, kneel: true, t, headTilt: 14, armN: { u: 55, f: -55 }, armF: { u: 60, f: -50 } });
      if (t > K(sp, 3)) glyph(c, 'ॐ', 360, 900, 100, Math.max(0, 1 - seg(t, K(sp, 3), sp.t1)));
      dim(c, 0.12, '120,10,10');
    },
    // p8 this curse caused defeat at Kurukshetra
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 760, sunY: HY - 300, flags: true }); rays(c, t, 0.6); zoom(c, lt, sp.d, 0.05);
      chariot(c, 680, 1560, 1.05, 1, { tilt: -8, sink: 30, flag: true, t });
      fig(c, { who: 'karna', x: 380, y: 1570, s: 1.3, dir: 1, t, headTilt: 10, armN: { u: 70, f: 80 }, propN: (cc, p) => bowShape(cc, p.hx, p.hy + 60, -60, 0) });
      dust(c, 680, 1570, sp.t0 + 0.2, t, 8, 60);
    },
  ],
  cover(c) {
    env(c, { sky: 'dusk', t: 2, sunX: 820, sunY: HY - 330, mountains: true }); rays(c, 2, 0.8);
    c.translate(540, 1450); c.scale(1.12, 1.12); c.translate(-540, -1450);
    lapScene(c, 2, { insect: true, blood: true, pain: true }); glow(c, 560, 1490, 90, '255,80,60', 0.5);
  },
};
