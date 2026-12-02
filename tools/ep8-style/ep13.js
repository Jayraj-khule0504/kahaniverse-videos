// EP13 — कवच-कुंडल का दान
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
function armorPlate(c, x, y, s = 1, a = 1, t = 0) { c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); glow(c, 0, 0, 160, '255,215,110', 0.6); rrect(c, -55, -75, 110, 150, 16, '#e9b743'); for (let r = 0; r < 5; r++) for (let q = 0; q < 4; q++) circ(c, -40 + q * 27, -58 + r * 28, 9, r % 2 ? '#d49a2a' : '#f5cf6a'); circ(c, -80, -40, 14, '#f2c14a'); circ(c, -80, -40, 7, 'rgba(0,0,0,0)'); circ(c, 80, -40, 14, '#f2c14a'); c.restore() }
const noK = { armor: false, kundal: false, top: null };
const EPI = {
  ep: 13, title: 'कवच-कुंडल का दान', sub: 'दानवीर कर्ण', pill: 'कर्ण · भाग 4', next: 'माँ का सच',
  hl: ['देवता', 'कवच', 'दान', 'नियम', 'सूर्य पूजा', 'खाली हाथ', 'कुंडल', 'अजेय', 'इंद्र', 'सूर्यदेव', 'सपने', 'भिक्षा', 'मना', 'दानवीर', 'वचन', 'ब्राह्मण', 'मुस्कुराए', 'लज्जित', 'अमोघ शक्ति', 'सुरक्षा', 'कर्ण'],
  titleScene(c, lt, t, sp) {
    env(c, { sky: 'dawn', t, sunX: 540, sunY: HY - 360, sunR: 150 }); sunRays(c, 540, HY - 360, 700, t, 0.5); rays(c, t); zoom(c, lt, sp.t1, 0.05);
    fig(c, { who: 'karna', x: 330, y: 1560, s: 1.35, dir: 1, t, ov: noK, smile: true, armN: { u: 20, f: -10 }, armF: { u: 25, f: -5 } });
    armorPlate(c, 560, 1560 - 1.35 * 420, 1.0, 1, t);
    fig(c, { who: 'brahmin', x: 800, y: 1560, s: 1.3, dir: -1, armN: { u: 20, f: -10 }, propF: staffProp });
  },
  scenes: [
    // p1 sun worship at river, whoever asks after it is never refused
    (c, lt, t, sp) => {
      env(c, { sky: 'dawn', t, sunX: 760, sunY: HY - 380, sunR: 150, river: true, riverY: HY + 40, riverH: 300 }); sunRays(c, 760, HY - 380, 700, t, 0.5); rays(c, t); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'karna', x: 520, y: 1420, s: 1.3, dir: 1, t, armN: { u: -45, f: -70 }, armF: { u: -50, f: -75 } });
      if (t > K(sp, 1)) { const r = rng(2); for (let i = 0; i < 3; i++) { const p = eOut(seg(t, K(sp, 1) + i * 0.4, K(sp, 1) + i * 0.4 + 0.8)); fig(c, { who: 'brahmin', x: lerp(-80, 120 + i * 110, p), y: 1640 + i * 20, s: 0.8, dir: 1, armN: { u: 10, f: -10 } }) } }
      if (t > K(sp, 2)) for (let i = 0; i < 3; i++) circ(c, 220 + i * 110, 1640 - 0.8 * 470, 14, '#f2c14a');
    },
    // p2 armour makes him invincible; Indra knows
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 300, sunY: HY - 330, flags: true }); rays(c, t, 0.7); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'karna', x: 420, y: 1560, s: 1.4, dir: 1, t, aura: 0.3, armN: { u: 88, f: 80 }, propN: bowHold(0) });
      for (let i = 0; i < 4; i++) { const p = ((t - sp.t0) * 1.4 + i / 4) % 1; const ax = lerp(1100, 470, p), ay = 1000 + i * 60; if (p < 0.85) arrow(c, ax, ay, 180); else { glow(c, 470, ay, 50, '255,230,150', 0.9); } }
      if (t > K(sp, 2)) { const p = eOut(seg(t, K(sp, 2), K(sp, 2) + 0.6)); c.save(); c.globalAlpha = p; cloud(c, 820, 720, 1.1); fig(c, { who: 'indra', x: 820, y: 700, s: 0.55, dir: -1, armN: { u: -40, f: -80 }, propN: (cc, pp) => { glow(cc, pp.hx, pp.hy - 30, 50, '180,210,255', 0.9); limb(cc, pp.hx, pp.hy, pp.hx + 10, pp.hy - 60, 6, '#cfe0ff') } }); c.restore() }
    },
    // p3 Surya warns in a dream
    (c, lt, t, sp) => {
      env(c, { sky: 'navy', t, sun: false, stars: true }); rays(c, t, 0.3); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'karna', x: 900, y: 1500, s: 1.1, dir: 1, rot: -90, t, eyesClosed: true });
      const p = eOut(seg(t, sp.t0 + 0.2, sp.t0 + 1.0));
      bubble(c, 520, 800, 300, 240, 600, 1150, p, cc => { bands(cc, SKY.dawn.st, 560, 1040, 12); sunRays(cc, 520, 760, 300, t, 0.6); fig(cc, { who: 'surya', x: 520, y: 1010, s: 0.65, dir: 1, aura: 0.6, mouth: Math.abs(Math.sin(t * 9)) * 0.6, armN: { u: t > K(sp, 3) ? -10 : 20, f: t > K(sp, 3) ? -70 : -40 }, armF: { u: 95, f: 90 } }) });
    },
    // p4 "a Danveer does not break his word"
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 540, sunY: HY - 330, sunR: 160 }); sunRays(c, 540, HY - 330, 800, t, 0.5); rays(c, t); zoom(c, lt, sp.d, 0.07, 540, 1000);
      fig(c, { who: 'karna', x: 540, y: 1600, s: 1.55, dir: 1, t, aura: 0.4, mouth: Math.abs(Math.sin(t * 9)) * 0.5, armN: { u: 40, f: -150 }, armF: { u: 95, f: 90 } });
    },
    // p5 next morning the Brahmin asks for kavach-kundal
    (c, lt, t, sp) => {
      env(c, { sky: 'dawn', t, sunX: 300, sunY: HY - 360 }); rays(c, t); zoom(c, lt, sp.d, 0.04);
      const wx = lerp(1150, 760, ease(seg(t, sp.t0, K(sp, 1))));
      fig(c, { who: 'brahmin', x: wx, y: 1560, s: 1.3, dir: -1, walk: t < K(sp, 1) ? t * 7 : 0, mouth: t > K(sp, 1) ? Math.abs(Math.sin(t * 9)) * 0.5 : 0, armN: t > K(sp, 1) ? { u: 10, f: -15 } : { u: 85, f: 90 }, propF: staffProp });
      fig(c, { who: 'karna', x: 330, y: 1560, s: 1.35, dir: 1, t, armN: { u: 55, f: -55 }, armF: { u: 60, f: -50 } });
    },
    // p6 smiles, removes the armour and gives it
    (c, lt, t, sp) => {
      env(c, { sky: 'dawn', t, sunX: 300, sunY: HY - 360 }); rays(c, t); zoom(c, lt, sp.d, 0.05);
      const p = ease(seg(t, K(sp, 1) + 0.2, sp.t1 - 0.2));
      fig(c, { who: 'brahmin', x: 780, y: 1560, s: 1.3, dir: -1, armN: { u: 10, f: -15 }, propF: staffProp });
      fig(c, { who: 'karna', x: 330, y: 1560, s: 1.35, dir: 1, t, smile: true, ov: p > 0 ? noK : {}, armN: p > 0 ? { u: 20, f: -10 } : { u: 85, f: 90 }, armF: { u: 95, f: 90 } });
      if (p > 0) { armorPlate(c, lerp(330, 640, p), lerp(1560 - 1.35 * 410, 1560 - 1.35 * 440, p), 1.0, 1, t); glow(c, 330, 1000, 260, '255,230,150', 0.5 * (1 - p)) }
      if (p > 0.2) sparkles(c, t, 26, '255,225,140', 9);
    },
    // p7 Indra ashamed, gives Amogh Shakti
    (c, lt, t, sp) => {
      env(c, { sky: 'forest', t, sunX: 820, sunY: HY - 360 }); rays(c, t); zoom(c, lt, sp.d, 0.04);
      const tr = eOut(seg(t, sp.t0, sp.t0 + 0.9)), give = ease(seg(t, K(sp, 1), K(sp, 2) + 0.4));
      fig(c, { who: 'karna', x: 330, y: 1560, s: 1.35, dir: 1, t, ov: noK, armN: give > 0.9 ? { u: -30, f: -60 } : { u: 85, f: 90 }, armF: { u: 95, f: 90 }, propN: (cc, p) => { if (give > 0.9) spearProp(-85, 0.7)(cc, p) } });
      glow(c, 780, 1100, 380, '180,210,255', 0.5 * tr);
      if (tr < 1) fig(c, { who: 'brahmin', x: 780, y: 1560, s: 1.3, dir: -1, alpha: 1 - tr, headTilt: 10, propF: staffProp });
      fig(c, { who: 'indra', x: 780, y: 1560, s: 1.35, dir: -1, alpha: tr, headTilt: t < K(sp, 1) ? 10 : 0, armN: give < 0.9 ? { u: lerp(85, 0, give), f: lerp(90, -60, give) } : { u: 85, f: 90 }, propN: (cc, p) => { if (give < 0.9) spearProp(-85, 0.7)(cc, p) } });
    },
    // p8 lost his protection, but became Danveer Karna
    (c, lt, t, sp) => {
      env(c, { sky: 'dusk', t, sunX: 540, sunY: HY - 330, sunR: 180 }); sunRays(c, 540, HY - 330, 850, t, 0.6); rays(c, t); zoom(c, lt, sp.d, 0.06);
      fig(c, { who: 'karna', x: 540, y: 1580, s: 1.5, dir: 1, t, ov: noK, aura: t > K(sp, 1) ? 0.6 : 0.2, armN: { u: -30, f: -60 }, armF: { u: 95, f: 90 }, propN: spearProp(-85, 0.6) });
      if (t > K(sp, 1)) sparkles(c, t, 34, '255,225,140', 10);
    },
  ],
  cover(c) {
    env(c, { sky: 'dawn', t: 2, sunX: 540, sunY: HY - 360, sunR: 160 }); sunRays(c, 540, HY - 360, 750, 2, 0.6); rays(c, 2);
    fig(c, { who: 'karna', x: 320, y: 1600, s: 1.4, dir: 1, t: 2, ov: noK, smile: true, armN: { u: 20, f: -10 }, armF: { u: 25, f: -5 } });
    armorPlate(c, 560, 1600 - 1.4 * 420, 1.05, 1, 2);
    fig(c, { who: 'brahmin', x: 810, y: 1600, s: 1.35, dir: -1, armN: { u: 20, f: -10 }, propF: staffProp }); sparkles(c, 2, 26);
  },
};
