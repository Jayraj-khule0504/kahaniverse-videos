// EP21 — चिड़िया की आँख — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.15, GY = 1660, BX = 760, BY = 760;
const aimUp = pull => ({ armN: { u: -28, f: -28 }, armF: { u: -32, f: lerp(-32, 150, pull) }, propN: (c, p) => bowShape(c, p.hx, p.hy, -28, pull * 80) });
function tree(c, t, hit = 0) { branch(c, 1120, 660, 600, 850); birdProp(c, BX, BY, 1.3, hit) }
function eyeFocus(c, x, y, r, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(15,10,20,0.88)'; c.beginPath(); c.rect(0, 0, W, H); c.arc(x, y, r, 0, Math.PI * 2, true); c.fill('evenodd'); c.strokeStyle = 'rgba(255,90,70,0.9)'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, r * 0.55, 0, Math.PI * 2); c.moveTo(x - r * 0.8, y); c.lineTo(x + r * 0.8, y); c.moveTo(x, y - r * 0.8); c.lineTo(x, y + r * 0.8); c.stroke(); c.restore() }
const EPI = {
  ep: 21, title: 'चिड़िया की आँख', sub: 'अर्जुन की एकाग्रता', pill: 'अर्जुन · भाग 1', next: 'द्रौपदी स्वयंवर',
  qWho: ['drona', 'arjuna'], endWho: 'arjuna',
  heads: ['गुरु की परीक्षा', 'लकड़ी की चिड़िया', 'निशाना', 'युधिष्ठिर', 'सब कुछ दिखा', 'सबका एक जवाब', 'अर्जुन की बारी', 'बस एक आँख', 'चलाओ बाण!'],
  hl: ['पेड़', 'अर्जुन', 'आँख', 'द्रोणाचार्य', 'परीक्षा', 'चिड़िया', 'लकड़ी', 'निशाना', 'युधिष्ठिर', 'द्रोण', 'गुरुदेव', 'भीम', 'दुर्योधन', 'जवाब', 'बाण'],
  titleScene(c, lt, t, sp) {
    env(c, { pal: 'day', t }); zoom(c, lt, sp.d, 0.06, 600, 1100);
    tree(c, t);
    fig(c, { who: 'arjuna', x: 300, y: GY, s: S1, dir: 1, t, angry: true, smile: false, ...aimUp(0.8) });
  },
  scenes: [
    // p1 Guru Drona wants to test his students
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'drona', x: 200, y: GY, s: 1.05, dir: 1, t, smile: true, mouth: talk(t), armN: { u: -20, f: -40 } });
      [['yudhi', 460], ['bhimaYoung', 640], ['duryoYoung', 800], ['arjuna', 950]].forEach(([w, x], i) => fig(c, { who: w, x, y: GY - (i % 2) * 30, s: 0.72, dir: -1, t, smile: true }));
    },
    // p2 he places a wooden bird on a branch
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t }); zoom(c, lt, sp.d, 0.08, BX, BY);
      branch(c, 1120, 660, 600, 850);
      const a = eOut(seg(t, sp.t0 + 0.4, K(sp, 1) + 0.3)); birdProp(c, BX, lerp(BY + 120, BY, a), 1.3 * a + 0.01);
      fig(c, { who: 'drona', x: 330, y: GY, s: 1.05, dir: 1, t, smile: true, armN: { u: -50, f: -50 } });
      sparkles(c, t, 8, '255,240,180', 2);
    },
    // p3 "you must aim at the eye of this bird"
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t }); zoom(c, lt, sp.d, 0.06, BX, BY);
      tree(c, t);
      fig(c, { who: 'drona', x: 300, y: GY, s: S1, dir: 1, t, smile: false, mouth: talk(t), armN: { u: -40, f: -40 } });
      if (t > K(sp, 1)) rings(c, BX + 68, BY - 36, t, 3, 70, '255,90,70', 4);
    },
    // p4 Yudhishthira first: "what do you see?"
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t }); tree(c, t);
      fig(c, { who: 'yudhi', x: 330, y: GY, s: 1.0, dir: 1, t, smile: false, ...aimUp(0.7) });
      fig(c, { who: 'drona', x: 120, y: GY, s: 0.9, dir: 1, t, smile: false, mouth: talk(t, t > K(sp, 1)) });
    },
    // p5 "the tree, branches, leaves, the bird… and you too, Gurudev"
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t }); tree(c, t);
      fig(c, { who: 'yudhi', x: 330, y: GY, s: 1.0, dir: 1, t, smile: true, mouth: talk(t), ...aimUp(0.7) });
      const n = Math.min(5, 1 + Math.floor((t - sp.t0) / ((sp.t1 - sp.t0) / 5)));
      bubble(c, 560, 560, 230, 140, 440, 800, 1, cc => {
        const items = [() => { limb(cc, 400, 640, 400, 500, 18, '#6b4a32'); ell(cc, 400, 490, 60, 50, '#4d8752') }, () => limb(cc, 470, 540, 560, 500, 10, '#6b4a32'), () => { ell(cc, 520, 600, 22, 12, '#62a060'); ell(cc, 560, 620, 22, 12, '#4d8752') }, () => birdProp(cc, 640, 520, 0.5), () => fig(cc, { who: 'drona', x: 720, y: 680, s: 0.22, dir: -1, t })];
        for (let i = 0; i < n; i++) items[i]();
      });
    },
    // p6 Drona sends him away; Bhima, Duryodhana… all say the same
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t }); tree(c, t);
      fig(c, { who: 'drona', x: 160, y: GY, s: 0.95, dir: 1, t, smile: false, headTilt: Math.sin(t * 6) * 8 });
      const who = t < K(sp, 1) ? 'yudhi' : t < K(sp, 2) ? 'bhimaYoung' : 'duryoYoung';
      fig(c, { who, x: 460, y: GY, s: 0.95, dir: 1, t, smile: true, mouth: talk(t), armN: { u: -40, f: -120 }, armF: { u: -140, f: -60 } });
      fig(c, { who: 'arjuna', x: 900, y: GY, s: 0.8, dir: -1, t, smile: false, eyesClosed: t % 4 > 3.8 });
    },
    // p7 finally Arjuna comes: "what do you see?"
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t }); zoom(c, lt, sp.d, 0.04); tree(c, t);
      fig(c, { who: 'arjuna', x: 330, y: GY, s: S1, dir: 1, t, angry: true, smile: false, ...aimUp(ease(seg(t, sp.t0, sp.t0 + 1)) * 0.85) });
      fig(c, { who: 'drona', x: 110, y: GY, s: 0.9, dir: 1, t, smile: false, mouth: talk(t, t > K(sp, 1)) });
    },
    // p8 "I see only the eye of the bird"
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t }); zoom(c, lt, sp.d, 0.1, BX + 68, BY - 36); tree(c, t);
      fig(c, { who: 'arjuna', x: 330, y: GY, s: S1, dir: 1, t, angry: true, smile: false, mouth: talk(t, t < K(sp, 1) + 1), ...aimUp(0.85) });
      eyeFocus(c, BX + 68, BY - 36, 110, eOut(seg(t, sp.t0 + 0.5, K(sp, 1))));
    },
    // p9 Drona smiles: "shoot!" — the arrow strikes the eye
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t }); zoom(c, lt, sp.d, 0.05, 600, 1100);
      const rel = K(sp, 1), ap = seg(t, rel, rel + 0.35);
      tree(c, t, t > rel + 0.35 ? 1 : 0);
      fig(c, { who: 'drona', x: 110, y: GY, s: 0.9, dir: 1, t, smile: true, mouth: talk(t, t < rel) });
      fig(c, { who: 'arjuna', x: 330, y: GY, s: S1, dir: 1, t, smile: t > rel + 0.35, angry: t <= rel, ...aimUp(t < rel ? 0.85 : 0) });
      if (ap > 0 && ap < 1) arrow(c, lerp(470, BX + 68, ap), lerp(1110, BY - 36, ap), -28, 110);
      if (t > rel + 0.35) cheerBurst(c, BX, BY, t, 1 - seg(t, rel + 0.35, rel + 1.4));
    },
  ],
  cover(c) {
    env(c, { pal: 'day', t: 2 }); tree(c, 2);
    fig(c, { who: 'arjuna', x: 300, y: 1700, s: S1, dir: 1, t: 2, angry: true, smile: false, ...aimUp(0.85) });
    eyeFocus(c, BX + 68, BY - 36, 150, 0.35);
  },
};
