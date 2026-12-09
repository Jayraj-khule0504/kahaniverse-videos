// EP23 — पाशुपतास्त्र — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.1, GY = 1660;
const drawPose = pull => ({ armN: { u: 0, f: 0 }, armF: { u: -4, f: lerp(-4, 176, pull) }, propN: (c, p) => bowShape(c, p.hx, p.hy, 0, pull * 80) });
function snowy(c, t, pal = 'day') {
  env(c, { pal, t, trees: false, sunX: 800, sunY: 420 });
  const P = PAL[pal];
  for (const [x, w, h, col] of [[150, 380, 620, '#9fb4c8'], [560, 460, 760, '#8aa2b8'], [960, 400, 600, '#9fb4c8']]) {
    poly(c, [x - w, HY + 5, x, HY - h, x + w, HY + 5], pal === 'night' ? '#3a3a5a' : col);
    poly(c, [x - w * 0.28, HY - h * 0.72, x, HY - h, x + w * 0.28, HY - h * 0.72, x + w * 0.12, HY - h * 0.66, x, HY - h * 0.74, x - w * 0.14, HY - h * 0.65], pal === 'night' ? '#c8c8e0' : '#f6f8fc');
  }
  banyan(c, -40, HY + 30, 0.9, P, 1); banyan(c, 1110, HY + 20, 0.85, P, 1);
}
function bounce(c, x, y, t, a) { for (let i = 0; i < 4; i++) { const p = ((t * 1.5 + i / 4) % 1); arrow(c, x - 40 - p * 60, y - 40 + i * 30 - p * 80 * (i % 2 ? 1 : -1), 200 + i * 40, 70) } }
const EPI = {
  ep: 23, title: 'पाशुपतास्त्र', sub: 'जब अर्जुन महादेव से हारे', pill: 'अर्जुन · भाग 3', next: 'गीता का उपदेश',
  qWho: ['arjunaTapas', 'kirata'], endWho: 'arjunaTapas',
  heads: ['हिमालय पर तपस्या', 'शिव का अस्त्र', 'जंगली सूअर', 'दो बाण', 'शिकार मेरा है!', 'बेअसर बाण', 'हार', 'माला का रहस्य', 'महादेव'],
  hl: ['अर्जुन', 'शिकारी', 'महादेव', 'वनवास', 'हिमालय', 'तपस्या', 'शिव', 'पाशुपतास्त्र', 'सूअर', 'बाण', 'शिकार', 'युद्ध', 'बेअसर', 'धनुष', 'कुश्ती', 'हार', 'शिवलिंग', 'माला', 'प्रसन्न'],
  titleScene(c, lt, t, sp) {
    snowy(c, t); zoom(c, lt, sp.d, 0.06, 540, 1500);
    fig(c, { who: 'arjunaTapas', x: 280, y: GY, s: S1, dir: 1, t, angry: true, smile: false, ...drawPose(0.6) });
    fig(c, { who: 'kirata', x: 800, y: GY, s: S1, dir: -1, t, smile: true, ...drawPose(0.6) });
  },
  scenes: [
    // p1 in exile Arjuna goes to the Himalaya to do penance
    (c, lt, t, sp) => { snowy(c, t); zoom(c, lt, sp.d, 0.05, 540, 1400); fig(c, { who: 'arjunaTapas', x: 540, y: 1530, s: 1.15, dir: 1, t, seated: true, eyesClosed: true, aura: 0.3 + 0.1 * Math.sin(t * 2), armN: { u: 60, f: 120 }, armF: { u: 120, f: 60 } }); sparkles(c, t, 14, '255,240,200', 4) },
    // p2 he wanted Shiva's mightiest weapon, the Pashupatastra
    (c, lt, t, sp) => {
      snowy(c, t); zoom(c, lt, sp.d, 0.05, 540, 1400);
      fig(c, { who: 'arjunaTapas', x: 540, y: 1530, s: 1.15, dir: 1, t, seated: true, eyesClosed: true, armN: { u: 60, f: 120 }, armF: { u: 120, f: 60 } });
      bubble(c, 540, 600, 230, 170, 560, 880, eOut(seg(lt, 0.4, 0.9)), cc => { glow(cc, 540, 600, 200, '255,230,150', 0.8); spearProp(-20, 0.9)(cc, { hx: 440, hy: 640 }) });
    },
    // p3 a wild boar charges at Arjuna
    (c, lt, t, sp) => {
      snowy(c, t); shake(c, t, sp.t0 + 0.4, sp.t0 + 1.4, 6);
      fig(c, { who: 'arjunaTapas', x: 260, y: GY, s: S1, dir: 1, t, sweat: true, smile: false, mouth: 0.6, armN: { u: -30, f: -60 } });
      boar(c, lerp(1150, 640, eOut(seg(lt, 0, 1.6))), 1700, 1.3, -1, t);
    },
    // p4 Arjuna shoots — and at the same instant a hunter too
    (c, lt, t, sp) => {
      snowy(c, t);
      const rel = sp.t0 + 0.9, pa = seg(t, rel, rel + 0.35);
      fig(c, { who: 'arjunaTapas', x: 200, y: GY, s: 0.95, dir: 1, t, angry: true, smile: false, ...drawPose(t < rel ? ease(seg(t, sp.t0, rel)) : 0) });
      const kp = eOut(seg(t, K(sp, 1), K(sp, 1) + 0.5));
      fig(c, { who: 'kirata', x: 900, y: GY, s: 0.95, dir: -1, t, alpha: kp, smile: false, ...drawPose(t < K(sp, 1) + 0.8 ? 0.8 : 0) });
      boar(c, 560, 1720, 1.0, -1, t, 0);
      if (pa > 0) { arrow(c, lerp(300, 560, Math.min(1, pa)), 1620, 0, 90); arrow(c, lerp(800, 600, Math.min(1, pa)), 1630, 180, 90) }
    },
    // p5 both: "this prey is mine!" and the fight begins
    (c, lt, t, sp) => {
      snowy(c, t); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'arjunaTapas', x: 280, y: GY, s: S1, dir: 1, t, angry: true, smile: false, mouth: talk(t), armN: { u: -10, f: -40 } });
      fig(c, { who: 'kirata', x: 800, y: GY, s: S1, dir: -1, t, angry: true, smile: false, mouth: talk(t + 0.3), armN: { u: -10, f: -40 } });
      anger(c, 360, 950, 1.3); anger(c, 720, 950, 1.3);
    },
    // p6 all of Arjuna's arrows have no effect on the hunter
    (c, lt, t, sp) => {
      snowy(c, t);
      fig(c, { who: 'arjunaTapas', x: 220, y: GY, s: 1.0, dir: 1, t, angry: true, smile: false, ...drawPose(Math.abs(Math.sin(t * 3))) });
      fig(c, { who: 'kirata', x: 820, y: GY, s: 1.05, dir: -1, t, smile: true, aura: 0.35, armN: { u: 60, f: 100 } });
      bounce(c, 720, 1300, t); rings(c, 820, 1300, t, 3, 160);
    },
    // p7 the bow breaks, they wrestle… and Arjuna loses
    (c, lt, t, sp) => {
      snowy(c, t); shake(c, t, sp.t0 + 0.2, sp.t0 + 1.0, 10);
      const lost = t > K(sp, 1);
      fig(c, { who: 'kirata', x: 700, y: GY, s: 1.1, dir: -1, t, smile: lost, angry: !lost, armN: lost ? { u: -60, f: -100 } : { u: 0, f: 10 } });
      fig(c, { who: 'arjunaTapas', x: lost ? 280 : 420, y: GY, s: 1.0, dir: 1, t, kneel: lost, sad: lost, angry: !lost, smile: false, armN: { u: 10, f: 20 } });
      if (lost) { bowShape(c, 160, 1640, 80, 0); sweat(c, 330, 1100, t) }
    },
    // p8 Arjuna offers a garland on the Shivling — it appears on the hunter's neck
    (c, lt, t, sp) => {
      snowy(c, t); zoom(c, lt, sp.d, 0.04);
      shivling(c, 280, 1650, 1.0);
      fig(c, { who: 'arjunaTapas', x: 520, y: GY, s: 0.95, dir: -1, t, kneel: true, eyesClosed: true, armN: { u: -10, f: -60 } });
      const g = t < K(sp, 1); if (g) garland(c, 280, 1540, 50, 22, t, 0, Math.PI);
      fig(c, { who: 'kirata', x: 880, y: GY, s: 1.0, dir: -1, t, smile: true, aura: g ? 0 : 0.4 });
      if (!g) { garland(c, 880, 1225, 70, 70, t, 0.1, Math.PI - 0.1); sparkles(c, t, 16, '255,230,160', 5) }
    },
    // p9 the hunter was Mahadev himself — he grants the Pashupatastra
    (c, lt, t, sp) => {
      snowy(c, t, 'warm'); zoom(c, lt, sp.d, 0.05, 540, 1200);
      const r = eOut(seg(lt, 0, 0.8)); glow(c, 680, 1000, 700, '255,230,170', 0.5 * r);
      fig(c, { who: 'shiva', x: 700, y: GY, s: 1.15, dir: -1, t, smile: true, aura: 0.6 * r, armN: { u: 30, f: -10 }, propN: t > K(sp, 1) ? spearProp(-160, 0.8) : undefined });
      fig(c, { who: 'arjunaTapas', x: 270, y: GY, s: 0.95, dir: 1, t, kneel: true, smile: true, eyesClosed: true, armN: { u: -20, f: -60 } });
      sparkles(c, t, 24, '255,232,160', 6);
    },
  ],
  cover(c) {
    snowy(c, 2, 'warm'); glow(c, 680, 1000, 700, '255,230,170', 0.5);
    fig(c, { who: 'shiva', x: 700, y: 1700, s: 1.15, dir: -1, t: 2, smile: true, aura: 0.6, armN: { u: 30, f: -10 }, propN: spearProp(-160, 0.8) });
    fig(c, { who: 'arjunaTapas', x: 270, y: 1700, s: 0.95, dir: 1, t: 2, kneel: true, smile: true, eyesClosed: true, armN: { u: -20, f: -60 } });
  },
};
