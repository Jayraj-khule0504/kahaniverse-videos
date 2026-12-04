// EP12 — परशुराम का श्राप — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.15, GY = 1660;
const wpt = (x, y, s, dir, lx, ly) => [x + dir * s * lx, y + s * ly];
function lapScene(c, t, o = {}) {
  fig(c, { who: 'karnaBrahmin', x: 380, y: 1580, s: S1, dir: 1, seated: true, t, eyesClosed: o.pain && Math.sin(t * 2.5) > 0.2, angry: o.pain, smile: !o.pain, tears: o.tears, armN: { u: 40, f: 10 }, armF: { u: 112, f: 60 } });
  fig(c, { who: 'parashu', x: 1044, y: 1445, s: 0.9, dir: 1, rot: -90, t, eyesClosed: !o.wake, smile: !o.wake, mouth: o.wake ? 0.6 : 0, armN: { u: 90, f: 90 }, armF: { u: 90, f: 90 } });
  if (o.insect) insect(c, 300, 1520, 1.4, t);
  if (o.blood) drops(c, 290, 1532, t, 3);
}
const EPI = {
  ep: 12, title: 'परशुराम का श्राप', sub: 'एक कीड़ा… और एक झूठ', pill: 'कर्ण · भाग 3', next: 'कवच-कुंडल का दान',
  qWho: ['karnaBrahmin', 'parashu'], endWho: 'karna',
  heads: ['गुरु की खोज', 'एक झूठ', 'ब्रह्मास्त्र', 'गुरु की नींद', 'असहनीय दर्द', 'सच सामने आया', 'श्राप!', 'कुरुक्षेत्र'],
  hl: ['कीड़ा', 'विद्या', 'द्रोण', 'मना', 'परशुराम', 'ब्राह्मणों', 'ब्राह्मण', 'ब्रह्मास्त्र', 'गोद', 'जाँघ', 'खून', 'नींद', 'दर्द', 'श्राप', 'भूल जाओगे', 'हार', 'कुरुक्षेत्र', 'झूठ', 'कर्ण'],
  titleScene(c, lt, t, sp) {
    env(c, { pal: 'dusk', t, sunX: 800, sunY: 640, hut: 860 }); zoom(c, lt, sp.d, 0.07, 480, 1500);
    lapScene(c, t, { pain: t > K(sp, 1), insect: true, blood: t > K(sp, 2) });
  },
  scenes: [
    // p1 Drona refuses; Karna goes to Parashurama
    (c, lt, t, sp) => {
      if (t < K(sp, 2)) {
        env(c, { pal: 'warm', t, sunX: 820, sunY: 600, arena: true }); zoom(c, lt, sp.d, 0.04);
        fig(c, { who: 'drona', x: 320, y: GY - 10, s: S1, dir: 1, t, angry: true, smile: false, mouth: talk(t, t > K(sp, 1)), armN: { u: -20, f: -60 + Math.sin(t * 8) * 20 } });
        fig(c, { who: 'karna', x: 780, y: GY, s: S1, dir: -1, t, ov: { head: 'bun' }, sad: t > K(sp, 1) });
      } else {
        env(c, { pal: 'day', t, sunX: 800, sunY: 560, hut: 840 }); zoom(c, lt, sp.d, 0.04);
        fig(c, { who: 'parashu', x: 780, y: GY, s: S1, dir: -1, t, armN: { u: 60, f: -80 }, propN: axeProp(-100) });
        const wx = lerp(-120, 330, ease(seg(t, K(sp, 2), K(sp, 3))));
        fig(c, { who: 'karna', x: wx, y: GY, s: S1, dir: 1, t, ov: { head: 'bun' }, walk: t < K(sp, 3) ? t * 10 : 0 });
      }
    },
    // p2 Parashurama teaches only Brahmins — "I am a Brahmin"
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t, sunX: 800, sunY: 560, hut: 840 }); zoom(c, lt, sp.d, 0.05);
      const lie = t > K(sp, 2);
      fig(c, { who: 'parashu', x: 760, y: GY, s: S1, dir: -1, t, smile: lie, mouth: talk(t, t < K(sp, 2)), armN: lie ? { u: 60, f: -80 } : { u: -20, f: -50 }, propN: lie ? axeProp(-100) : undefined, propF: lie ? undefined : axeProp(-100) });
      fig(c, { who: 'karnaBrahmin', x: 320, y: GY, s: S1, dir: 1, t, ov: lie ? {} : { low: '#b5383a', sash: '#e8b03a' }, mouth: talk(t, t > K(sp, 3)), armN: lie ? { u: 30, f: -70 } : { u: 78, f: 86 } });
      if (lie) sweat(c, 250, 980, t);
    },
    // p3 he learns everything up to the Brahmastra
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, sunX: 540, sunY: 560, sunR: 130 }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'parashu', x: 800, y: GY - 20, s: 1.0, dir: -1, t, smile: true, armN: { u: -30, f: -60 } });
      const rel = sp.t0 + 1.6, pull = ease(seg(t, sp.t0 + 0.2, rel - 0.1)) * (t < rel ? 1 : 0);
      fig(c, { who: 'karnaBrahmin', x: 330, y: GY, s: S1, dir: 1, t, angry: pull > 0.2, armN: { u: -50, f: -50 }, armF: { u: -40, f: lerp(-40, 140, pull) }, propN: (cc, p) => bowShape(cc, p.hx, p.hy, -50, pull * 80) });
      const ap = seg(t, rel, rel + 0.5);
      if (ap > 0 && ap < 1) { const x = lerp(560, 900, ap), y = lerp(1030, 300, ap); glow(c, x, y, 120, '255,230,150', 0.9); arrow(c, x, y, -65, 120, '#fff6c8') }
      if (ap >= 1) { rings(c, 900, 300, t, 4, 400, '255,225,140', 6); sparkles(c, t, 30, '255,225,140', 5) }
    },
    // p4 the guru sleeps on Karna's lap; an insect starts biting
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, sunX: 820, sunY: 600, hut: 860 }); zoom(c, lt, sp.d, 0.08, 480, 1500);
      lapScene(c, t, { insect: t > K(sp, 2), pain: t > K(sp, 3) });
    },
    // p5 blood flows, but Karna does not move
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 820, sunY: 620, hut: 860 }); zoom(c, lt, sp.d, 0.1, 400, 1500);
      lapScene(c, t, { insect: true, blood: true, pain: true, tears: t > K(sp, 1) });
    },
    // p6 the warm blood wakes Parashurama — he understands
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 820, sunY: 620, hut: 860 }); zoom(c, lt, sp.d, 0.05);
      if (t < K(sp, 1)) lapScene(c, t, { blood: true, pain: true, wake: t > sp.t0 + 0.8 });
      else {
        fig(c, { who: 'karnaBrahmin', x: 330, y: GY, s: S1, dir: 1, kneel: true, t, sad: true, headTilt: 10 }); drops(c, 360, 1600, t, 2);
        fig(c, { who: 'parashu', x: 780, y: GY, s: S1, dir: -1, t, angry: true, smile: false, mouth: talk(t, t > K(sp, 1) + 0.3), armN: { u: -15, f: -20 }, propF: axeProp(-100) });
      }
    },
    // p7 the curse
    (c, lt, t, sp) => {
      env(c, { pal: 'night', t, sunX: 540, sunY: 600, sunR: 110, sunCol: '#e0604a', hut: 860 }); shake(c, t, sp.t0, sp.t0 + 0.6, 12); zoom(c, lt, sp.d, 0.06);
      glow(c, 780, 900, 420, '255,80,50', 0.3 + 0.1 * Math.sin(t * 7));
      fig(c, { who: 'karnaBrahmin', x: 320, y: GY, s: S1, dir: 1, kneel: true, t, sad: true, tears: true, headTilt: 14 });
      fig(c, { who: 'parashu', x: 780, y: GY, s: S1, dir: -1, t, angry: true, smile: false, mouth: talk(t), armN: { u: -70, f: -95 }, propN: axeProp(-95) });
      anger(c, 860, 880, 1.4);
    },
    // p8 at Kurukshetra this curse caused his defeat
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 760, sunY: 640, battle: true }); zoom(c, lt, sp.d, 0.05);
      chariot(c, 700, 1650, 1.55, -1, { flag: true, t, tilt: 8, sink: 30 });
      fig(c, { who: 'karnaPlain', x: 380, y: GY, s: S1, dir: 1, t, sad: true, armN: { u: -70, f: -150 } });
      bubble(c, 620, 620, 150, 110, 470, 840, 1, cc => { glow(cc, 620, 620, 120, '255,230,150', 0.4 + 0.3 * Math.sin(t * 6)); cc.font = '400 140px R'; cc.textAlign = 'center'; cc.fillStyle = '#c99327'; cc.fillText('?', 620, 670) });
    },
  ],
  cover(c) {
    env(c, { pal: 'dusk', t: 2, sunX: 800, sunY: 640, hut: 860 });
    TNOW = 2; lapScene(c, 2, { pain: true, insect: true, blood: true });
  },
};
