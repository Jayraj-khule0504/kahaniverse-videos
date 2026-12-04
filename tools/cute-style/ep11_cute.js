// EP11 — कर्ण और दुर्योधन (रंगभूमि) — cute cartoon (EP1-6) look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.15, GY = 1660;
function maceProp(ang) { return (c, p) => { const dx = Math.cos(ang * D2R), dy = Math.sin(ang * D2R); limb(c, p.hx - dx * 20, p.hy - dy * 20, p.hx + dx * 100, p.hy + dy * 100, 11, '#7a5030'); circ(c, p.hx + dx * 126, p.hy + dy * 126, 38, '#e8b03a'); circ(c, p.hx + dx * 126 - 10, p.hy + dy * 126 - 12, 13, '#f7d474') } }
const drawPose = pull => ({ armN: { u: 0, f: 0 }, armF: { u: -4, f: lerp(-4, 176, pull) }, propN: (c, p) => bowShape(c, p.hx, p.hy, 0, pull * 80) });
// world position of a figure's local point
const wpt = (x, y, s, dir, lx, ly) => [x + dir * s * lx, y + s * ly];
const EPI = {
  ep: 11, title: 'कर्ण और दुर्योधन', sub: 'एक दोस्ती जो आख़िरी साँस तक चली', pill: 'कर्ण · भाग 2', next: 'परशुराम का श्राप',
  heads: ['रंगभूमि', 'अर्जुन', 'अनजान योद्धा', 'ललकार!', 'तुम्हारा कुल?', 'सूतपुत्र!', 'अंगराज कर्ण', 'दोस्ती', 'अटूट मित्रता'],
  hl: ['जात', 'राजा', 'रंगभूमि', 'द्रोणाचार्य', 'विद्या', 'अर्जुन', 'जय-जयकार', 'अनजान योद्धा', 'करतब', 'कर्ण', 'द्वंद्व युद्ध', 'कृपाचार्य', 'कुल', 'राजकुमार', 'सूतपुत्र', 'दुर्योधन', 'अंग', 'दोस्ती', 'मित्रता', 'आख़िरी साँस', 'सच्चा दोस्त', 'दुश्मन'],
  titleScene(c, lt, t, sp) {
    env(c, { pal: 'dusk', t, sunX: 540, sunY: 640, sunR: 120, arena: true }); zoom(c, lt, sp.d, 0.05);
    const p = eOut(seg(t, K(sp, 1), K(sp, 1) + 0.9));
    fig(c, { who: 'duryo', x: 330, y: GY - 20, s: S1, dir: 1, t, armN: { u: -25, f: -15 }, mouth: talk(t, t > K(sp, 1) - 0.4 && t < K(sp, 1) + 1.4) });
    fig(c, { who: 'karna', x: 690, y: GY, s: S1, dir: -1, kneel: true, t, ov: p < 1 ? { head: 'none' } : {}, sad: p < 1, headTilt: p < 1 ? 10 : 0, smile: p >= 1, aura: p >= 1 ? 0.45 : 0 });
    if (p < 1) crownProp(c, lerp(600, 690, p), lerp(1000, 1093, p), S1);
    if (p >= 1) sparkles(c, t, 26, '255,225,140', 3);
  },
  scenes: [
    // p1 the arena, Drona's students show their skill
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t, sunX: 820, sunY: 560, arena: true, cheer: 0.25 }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'drona', x: 540, y: GY - 60, s: 1.05, dir: 1, t, armN: { u: -40, f: -70 }, mouth: talk(t, t > K(sp, 1) && t < K(sp, 1) + 1.3) });
      fig(c, { who: 'arjuna', x: 230, y: GY + 20, s: 1.1, dir: 1, t, armN: { u: 0, f: 0 }, propN: bowHold(0) });
      fig(c, { who: 'bhima', x: 850, y: GY + 20, s: 1.1, dir: -1, t, armN: { u: 40, f: -30 }, propN: maceProp(-60) });
    },
    // p2 Arjuna hits the target, crowd cheers
    (c, lt, t, sp) => {
      const cheer = t > K(sp, 1) ? 1 : 0.2;
      env(c, { pal: 'day', t, sunX: 820, sunY: 560, arena: true, cheer }); zoom(c, lt, sp.d, 0.05);
      target(c, 860, 1200, 1.05);
      const rel = sp.t0 + 1.3, pull = ease(seg(t, sp.t0 + 0.2, rel - 0.1)) * (t < rel ? 1 : 0);
      fig(c, { who: 'arjuna', x: 280, y: GY, s: S1, dir: 1, t, angry: pull > 0.2, smile: t > rel + 0.4, ...drawPose(pull) });
      const [ax, ay] = wpt(280, GY, S1, 1, 248 + 80, -455), ap = seg(t, rel, rel + 0.28);
      if (ap > 0) arrow(c, lerp(ax, 845, ap), lerp(ay, 1200, ap), Math.atan2(1200 - ay, 845 - ax) / D2R);
      if (ap >= 1) { glow(c, 860, 1200, 130, '255,235,160', 0.7 * (1 - seg(t, rel + 0.3, rel + 1.3))); cheerBurst(c, 540, 700, t, 0.9 * (1 - seg(t, rel + 1.5, rel + 2.5))) }
    },
    // p3 an unknown warrior walks in and repeats every feat
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, sunX: 860, sunY: 600, arena: true, cheer: t > K(sp, 1) + 1.3 ? 0.7 : 0 }); zoom(c, lt, sp.d, 0.05);
      target(c, 140, 1200, 0.95);
      fig(c, { who: 'arjuna', x: 870, y: GY - 30, s: 1.0, dir: -1, t, armN: { u: 0, f: 0 }, propN: bowHold(0), mouth: t > K(sp, 1) + 1.2 ? 0.6 : 0, smile: false });
      const wx = lerp(1250, 620, ease(seg(t, sp.t0, K(sp, 1) - 0.2)));
      const rel = K(sp, 1) + 1.0, pull = ease(seg(t, K(sp, 1), rel - 0.1)) * (t < rel ? 1 : 0);
      const walking = t < K(sp, 1) - 0.2;
      fig(c, { who: 'karna', x: wx, y: GY, s: S1, dir: -1, t, walk: walking ? t * 10 : 0, ...(walking ? {} : drawPose(pull)) });
      const [ax, ay] = wpt(620, GY, S1, -1, 248 + 80, -455), ap = seg(t, rel, rel + 0.25);
      if (ap > 0) arrow(c, lerp(ax, 155, ap), lerp(ay, 1200, ap), Math.atan2(1200 - ay, 155 - ax) / D2R);
      if (ap >= 1) glow(c, 140, 1200, 120, '255,235,160', 0.7 * (1 - seg(t, rel + 0.3, rel + 1.2)));
    },
    // p4 Karna challenges Arjuna to a duel
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 540, sunY: 600, arena: true }); zoom(c, lt, sp.d, 0.07);
      glow(c, 540, 1150, 420, '255,110,60', 0.25 + 0.08 * Math.sin(t * 6));
      const ch = t > K(sp, 1);
      fig(c, { who: 'arjuna', x: 290, y: GY, s: S1, dir: 1, t, angry: ch, smile: !ch, armN: { u: 0, f: 0 }, propN: bowHold(0) });
      fig(c, { who: 'karna', x: 790, y: GY, s: S1, dir: -1, t, angry: ch, mouth: talk(t, ch && t < K(sp, 1) + 1.5), armN: ch ? { u: -12, f: -12 } : { u: 78, f: 86 } });
      if (ch) anger(c, 870, 920, 1.3);
    },
    // p5 Kripacharya: first tell us your lineage
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, sunX: 300, sunY: 620, arena: true }); zoom(c, lt, sp.d, 0.05);
      const asking = t < K(sp, 3) + 1.0;
      fig(c, { who: 'kripa', x: 320, y: GY - 10, s: S1, dir: 1, t, smile: false, angry: true, mouth: talk(t, asking), armN: { u: -20, f: -40 } });
      const hurt = t > K(sp, 2);
      fig(c, { who: 'karna', x: 780, y: GY, s: S1, dir: -1, t, sad: hurt, headTilt: hurt ? 8 : 0, smile: !hurt });
      if (hurt) sweat(c, 700, 900, t);
    },
    // p6 head bowed; Bhima mocks him as "sutaputra"
    (c, lt, t, sp) => {
      env(c, { pal: 'night', t, sunX: 820, sunY: 600, sunR: 90, arena: true, cheer: 0 }); zoom(c, lt, sp.d, 0.06);
      fig(c, { who: 'karna', x: 720, y: GY, s: S1, dir: -1, t, sad: true, headTilt: 16, tears: t > K(sp, 1) });
      if (t > K(sp, 1) - 0.2) { const a = eOut(seg(t, K(sp, 1) - 0.2, K(sp, 1) + 0.3)); fig(c, { who: 'bhima', x: lerp(150, 300, a), y: GY, s: S1, dir: 1, t, alpha: a, mouth: 0.5 + 0.5 * Math.abs(Math.sin(t * 10)), eyesClosed: Math.sin(t * 3) > 0.6, armN: { u: -18, f: -28 }, armF: { u: 115, f: 25 } }); arcs(c, 300 + S1 * 100, GY - S1 * 610, t) }
    },
    // p7 Duryodhana rises and makes Karna king of Anga
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 540, sunY: 600, arena: true, cheer: t > K(sp, 2) ? 1 : 0 }); zoom(c, lt, sp.d, 0.05);
      const wx = lerp(-150, 330, ease(seg(t, sp.t0, K(sp, 1))));
      const p = eOut(seg(t, K(sp, 1) + 0.3, K(sp, 2)));
      fig(c, { who: 'duryo', x: wx, y: GY - 20, s: S1, dir: 1, t, walk: t < K(sp, 1) ? t * 10 : 0, armN: t > K(sp, 1) ? { u: -40, f: -30 } : { u: 78, f: 86 }, mouth: talk(t, t > K(sp, 1) && t < K(sp, 2)) });
      fig(c, { who: 'karna', x: 720, y: GY, s: S1, dir: -1, t, ov: p < 1 ? { head: 'none' } : {}, sad: p <= 0, smile: p > 0, aura: p >= 1 ? 0.45 : 0 });
      if (t > K(sp, 1) && p < 1) crownProp(c, lerp(590, 720, p), lerp(870, 940, p), S1);
      if (p >= 1) { sparkles(c, t, 34, '255,225,140', 7); cheerBurst(c, 720, 800, t, 0.8 * (1 - seg(t, K(sp, 2) + 1.5, K(sp, 2) + 3))) }
    },
    // p8 "What do you want in return?" — "Only your friendship." (handshake)
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, sunX: 760, sunY: 560, temple: 820 }); zoom(c, lt, sp.d, 0.06);
      const shake = t > K(sp, 3);
      fig(c, { who: 'duryo', x: 265, y: GY, s: S1, dir: 1, t, mouth: talk(t, t > K(sp, 2) && t < K(sp, 3) + 1.2), armN: shake ? { u: 20, f: -5 } : { u: 78, f: 86 } });
      fig(c, { who: 'karna', x: 815, y: GY, s: S1, dir: -1, t, mouth: talk(t, t < K(sp, 2)), armN: shake ? { u: 20, f: -5 } : { u: 78, f: 86 } });
      if (shake) { const a = eOut(seg(t, K(sp, 3), K(sp, 3) + 0.4)); glow(c, 540, GY - S1 * 430, 200, '255,225,130', 0.8 * a); sparkles(c, t, 18, '255,225,140', 9) }
    },
    // p9 a friendship that lasted till Karna's last breath
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 540, sunY: 820, sunR: 170, trees: true }); sunRays(c, 540, 820, 900, t, 0.5); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'duryo', x: 400, y: GY, s: S1, dir: 1, t, armN: { u: 10, f: -60 } });
      fig(c, { who: 'karna', x: 680, y: GY, s: S1, dir: 1, t, armN: { u: 0, f: 0 }, propN: bowHold(0) });
      sparkles(c, t, 30, '255,225,140', 11);
    },
  ],
  cover(c) {
    env(c, { pal: 'dusk', t: 2, sunX: 540, sunY: 820, sunR: 170, arena: true, cheer: 1 }); sunRays(c, 540, 820, 900, 2, 0.5);
    fig(c, { who: 'duryo', x: 265, y: 1700, s: S1, dir: 1, t: 2, armN: { u: 20, f: -5 } });
    fig(c, { who: 'karna', x: 815, y: 1700, s: S1, dir: -1, t: 2, armN: { u: 20, f: -5 } });
    glow(c, 540, 1700 - S1 * 430, 200, '255,225,130', 0.8); sparkles(c, 2, 26, '255,225,140', 9);
  },
};
