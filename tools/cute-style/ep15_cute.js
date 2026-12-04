// EP15 — कर्ण का अंत — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.15, GY = 1660;
const wpt = (x, y, s, dir, lx, ly) => [x + dir * s * lx, y + s * ly];
const drawPose = pull => ({ armN: { u: 0, f: 0 }, armF: { u: -4, f: lerp(-4, 176, pull) }, propN: (c, p) => bowShape(c, p.hx, p.hy, 0, pull * 80) });
function duel(c, t, o = {}) {
  const sk = o.sink || 0;
  if (!o.karnaOff) fig(c, { who: 'karnaPlain', x: 230, y: 1590 + sk, s: 0.85, dir: 1, t, angry: true, smile: false, ...(o.kPose || { armN: { u: 0, f: 0 }, propN: bowHold(0) }) });
  chariot(c, 250, 1640, 1.3, 1, { flag: true, flagCol: '#e8b03a', t, tilt: o.tilt || 0, sink: sk });
  fig(c, { who: 'krishna', x: 760, y: 1580, s: 0.8, dir: -1, t, smile: false });
  fig(c, { who: 'arjuna', x: 880, y: 1590, s: 0.85, dir: -1, t, angry: true, smile: false, ...(o.aPose || { armN: { u: 0, f: 0 }, propN: bowHold(0) }) });
  chariot(c, 830, 1640, 1.3, -1, { flag: true, flagCol: '#f6efe2', t });
}
const EPI = {
  ep: 15, title: 'कर्ण का अंत', sub: 'सूर्यपुत्र का आख़िरी युद्ध', pill: 'कर्ण · भाग 6', next: null,
  qWho: ['karna', 'arjuna'], endWho: 'karna',
  heads: ['सत्रहवाँ दिन', 'बाणों की बारिश', 'धँसा पहिया', 'संघर्ष', 'मंत्र भूल गए', 'रुको!', 'धर्म कहाँ था?', 'सूर्यपुत्र', 'बड़ा भाई'],
  hl: ['रथ', 'धँस', 'किस्मत', 'कुरुक्षेत्र', 'सत्रहवाँ दिन', 'कर्ण', 'अर्जुन', 'बाणों', 'बारिश', 'आसमान', 'पहिया', 'ब्रह्मास्त्र', 'परशुराम', 'श्राप', 'मंत्र', 'निहत्थे', 'धर्म', 'कृष्ण', 'अभिमन्यु', 'सूर्यपुत्र', 'सूरज', 'बड़े भाई', 'पांडवों'],
  titleScene(c, lt, t, sp) {
    env(c, { pal: 'dusk', t, sunX: 820, sunY: 640, battle: true }); zoom(c, lt, sp.d, 0.06, 540, 1500);
    chariot(c, 640, 1650, 1.55, -1, { flag: true, flagCol: '#e8b03a', t, tilt: 10, sink: 40 });
    fig(c, { who: 'karnaPlain', x: 330, y: GY, s: S1, dir: 1, t, kneel: true, sad: true, armN: { u: 10, f: 10 } });
  },
  scenes: [
    // p1 Kurukshetra, day 17: Karna versus Arjuna
    (c, lt, t, sp) => { env(c, { pal: 'dusk', t, sunX: 540, sunY: 620, battle: true }); zoom(c, lt, sp.d, 0.05); duel(c, t) },
    // p2 a rain of arrows covers the sky
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 540, sunY: 620, battle: true }); duel(c, t, { kPose: drawPose(Math.abs(Math.sin(t * 3))), aPose: drawPose(Math.abs(Math.cos(t * 3))) });
      arrowRain(c, t, 26, 0.25 * seg(t, sp.t0, K(sp, 2) + 0.8));
    },
    // p3 Karna's chariot wheel sinks into the earth
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 820, sunY: 640, battle: true }); shake(c, t, K(sp, 1), K(sp, 1) + 0.6, 12); zoom(c, lt, sp.d, 0.07, 300, 1500);
      const p = ease(seg(t, K(sp, 1), K(sp, 1) + 0.8)); duel(c, t, { tilt: 10 * p, sink: 40 * p });
      if (p > 0 && p < 1) for (let i = 0; i < 6; i++) circ(c, 240 + Math.cos(i) * 90 * p, 1640 - Math.abs(Math.sin(i)) * 40 * p, 30 * (1 - p) + 10, 'rgba(200,170,130,' + (0.6 * (1 - p)) + ')');
    },
    // p4 Karna gets down and tries to lift the wheel
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 820, sunY: 640, battle: true }); zoom(c, lt, sp.d, 0.05, 540, 1500);
      chariot(c, 680, 1650, 1.55, -1, { flag: true, flagCol: '#e8b03a', t, tilt: 10, sink: 40 });
      const push = t > K(sp, 1);
      fig(c, { who: 'karnaPlain', x: push ? 470 : 380, y: GY, s: S1, dir: 1, t, kneel: push, angry: push, smile: false, armN: push ? { u: 15 + Math.sin(t * 6) * 4, f: 5 } : { u: 78, f: 86 }, armF: push ? { u: 25, f: 10 } : undefined });
      if (push) sweat(c, 420, 1090, t);
    },
    // p5 he tries to recall the Brahmastra — the curse makes him forget
    (c, lt, t, sp) => {
      env(c, { pal: 'night', t, sunX: 820, sunY: 640, sunR: 100, battle: true }); zoom(c, lt, sp.d, 0.06);
      const forget = t > K(sp, 2);
      fig(c, { who: 'karnaPlain', x: 540, y: GY, s: 1.25, dir: 1, t, sad: forget, eyesClosed: !forget, smile: false, armN: { u: -60, f: -150 }, armF: { u: -120, f: -30 } });
      bubble(c, 760, 640, 190, 150, 640, 860, 1, cc => { const a = forget ? Math.max(0, 0.9 - (t - K(sp, 2)) * 0.8) : 0.9; glow(cc, 760, 640, 160, '255,230,150', a); cc.save(); cc.globalAlpha = a; arrow(cc, 840, 640, 0, 160, '#fff6c8'); cc.restore(); if (forget) { cc.font = '400 130px R'; cc.textAlign = 'center'; cc.fillStyle = '#c99327'; cc.fillText('?', 760, 690) } });
    },
    // p6 "Arjuna, stop! Striking the unarmed is not dharma"
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 540, sunY: 620, battle: true }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'karnaPlain', x: 300, y: GY, s: S1, dir: 1, t, smile: false, mouth: talk(t), armN: { u: -20, f: -85 } });
      fig(c, { who: 'arjuna', x: 800, y: GY, s: S1, dir: -1, t, angry: true, smile: false, ...drawPose(0.8) });
    },
    // p7 Krishna: where was dharma when Abhimanyu was surrounded?
    (c, lt, t, sp) => {
      env(c, { pal: 'night', t, sunX: 540, sunY: 620, sunR: 100, battle: true }); zoom(c, lt, sp.d, 0.06);
      fig(c, { who: 'krishna', x: 760, y: GY, s: 1.2, dir: -1, t, angry: true, smile: false, mouth: talk(t), armN: { u: -15, f: -25 } });
      fig(c, { who: 'karnaPlain', x: 290, y: GY, s: 1.05, dir: 1, t, sad: true, headTilt: 8 });
      bubble(c, 520, 660, 230, 170, 640, 900, eOut(seg(t, sp.t0 + 0.6, sp.t0 + 1.1)), cc => {
        cc.fillStyle = '#5a3a4a'; cc.fillRect(280, 480, 480, 360);
        fig(cc, { who: 'arjuna', x: 520, y: 800, s: 0.4, dir: 1, t, sad: true, ov: { head: 'bun' } });
        for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; fig(cc, { who: 'sil', x: 520 + Math.cos(a) * 180, y: 800 + Math.sin(a) * 30, s: 0.32, dir: Math.cos(a) > 0 ? -1 : 1, t }) }
      });
    },
    // p8 Arjuna shoots — Suryaputra Karna falls
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 540, sunY: 700, sunR: 150, battle: true }); zoom(c, lt, sp.d, 0.05);
      const rel = sp.t0 + 1.0, pull = ease(seg(t, sp.t0 + 0.1, rel - 0.1)) * (t < rel ? 1 : 0), ap = seg(t, rel, rel + 0.3);
      const fall = eOut(seg(t, K(sp, 1), K(sp, 2) + 0.4));
      fig(c, { who: 'arjuna', x: 905, y: GY, s: 1.0, dir: -1, t, angry: t < rel, smile: false, ...drawPose(pull) });
      fig(c, { who: 'karnaPlain', x: 200, y: GY, s: 0.95, dir: 1, t, rot: 85 * fall, eyesClosed: fall > 0.5, sad: true, aura: 0.3 * fall, auraCol: '255,200,110' });
      if (ap > 0 && ap < 1) arrow(c, lerp(660, 260, ap), 1290, 180, 110);
      if (fall > 0.6) sparkles(c, t, 24, '255,215,130', 8);
    },
    // p9 the sun sets — the Pandavas learn they killed their own elder brother
    (c, lt, t, sp) => {
      const p = seg(t, sp.t0, K(sp, 1) + 0.5);
      env(c, { pal: t > K(sp, 1) ? 'night' : 'dusk', t, sunX: 540, sunY: Math.round(lerp(700, 1100, p) / 20) * 20, sunR: 150, battle: true }); zoom(c, lt, sp.d, 0.04);
      if (t > K(sp, 1)) {
        fig(c, { who: 'kunti', x: 540, y: GY, s: S1, dir: 1, t, sad: true, tears: true });
        fig(c, { who: 'arjuna', x: 230, y: GY, s: 1.0, dir: 1, t, kneel: true, sad: true, tears: t > K(sp, 2), headTilt: 10 });
        fig(c, { who: 'bhima', x: 860, y: GY, s: 1.0, dir: -1, t, sad: true, smile: false });
      } else fig(c, { who: 'karnaPlain', x: 860, y: 1600, s: 1.0, dir: 1, rot: -90, t, eyesClosed: true, aura: 0.3 });
    },
  ],
  cover(c) {
    env(c, { pal: 'dusk', t: 2, sunX: 820, sunY: 640, battle: true });
    chariot(c, 640, 1690, 1.55, -1, { flag: true, flagCol: '#e8b03a', t: 2, tilt: 10, sink: 40 });
    fig(c, { who: 'karnaPlain', x: 330, y: 1700, s: S1, dir: 1, t: 2, kneel: true, angry: true, smile: false, armN: { u: 10, f: 10 } });
  },
};
