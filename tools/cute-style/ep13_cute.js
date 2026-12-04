// EP13 — कवच-कुंडल का दान — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.15, GY = 1660;
const pray = { armN: { u: -55, f: -105 }, armF: { u: -125, f: -75 } };
const give = { armN: { u: 15, f: -10 }, armF: { u: 30, f: -10 } };
const EPI = {
  ep: 13, title: 'कवच-कुंडल का दान', sub: 'दानवीर कर्ण', pill: 'कर्ण · भाग 4', next: 'माँ का सच',
  qWho: ['karnaPlain', 'indra'], endWho: 'karnaPlain',
  heads: ['दानवीर का नियम', 'अजेय कवच', 'सूर्यदेव की चेतावनी', 'दानवीर का वचन', 'भिक्षा', 'महादान', 'अमोघ शक्ति', 'दानवीर कर्ण'],
  hl: ['देवता', 'कवच', 'दान', 'नियम', 'सूर्य', 'खाली हाथ', 'कुंडल', 'अजेय', 'अर्जुन', 'इंद्र', 'सूर्यदेव', 'सपने', 'भिक्षा', 'मना', 'दानवीर', 'वचन', 'ब्राह्मण', 'मुस्कुराए', 'लज्जित', 'अमोघ शक्ति', 'सुरक्षा', 'कर्ण'],
  titleScene(c, lt, t, sp) {
    env(c, { pal: 'warm', t, sunX: 540, sunY: 640, sunR: 150, water: true }); sunRays(c, 540, 640, 800, t, 0.5); zoom(c, lt, sp.d, 0.05);
    const gave = t > K(sp, 1) + 0.6;
    fig(c, { who: 'brahmin', x: 820, y: GY, s: S1, dir: -1, t, smile: true, armN: { u: 30, f: -20 } });
    fig(c, { who: 'karna', x: 330, y: GY, s: S1, dir: 1, t, smile: true, noArmor: gave, ...give });
    if (gave) kavachProp(c, lerp(560, 640, seg(t, K(sp, 1) + 0.6, K(sp, 1) + 1.4)), 1140, 1.0);
    sparkles(c, t, 20, '255,225,140', 2);
  },
  scenes: [
    // p1 his rule: after the Surya puja, nobody leaves empty-handed
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, sunX: 760, sunY: 600, sunR: 150, water: true }); sunRays(c, 760, 600, 800, t, 0.45); zoom(c, lt, sp.d, 0.04);
      const giving = t > K(sp, 2) - 0.3;
      fig(c, { who: 'karna', x: giving ? 360 : 540, y: GY, s: S1, dir: 1, t, eyesClosed: !giving, ...(giving ? give : pray) });
      if (giving) { fig(c, { who: 'brahmin', x: 800, y: GY, s: 1.0, dir: -1, t, smile: true, armN: { u: 30, f: -20 } }); for (let i = 0; i < 3; i++) { const p = ((t * 1.2 + i / 3) % 1); circ(c, lerp(600, 690, p), 1230 - Math.sin(p * Math.PI) * 60, 12, '#f2c14a') } }
    },
    // p2 the armour and earrings made him invincible; Indra knew it
    (c, lt, t, sp) => {
      if (t < K(sp, 2)) {
        env(c, { pal: 'dusk', t, sunX: 540, sunY: 620, battle: true }); zoom(c, lt, sp.d, 0.05);
        fig(c, { who: 'karna', x: 540, y: GY, s: 1.25, dir: 1, t, aura: 0.4 + 0.15 * Math.sin(t * 5), armN: { u: 0, f: 0 }, propN: bowHold(0) });
        for (let i = 0; i < 4; i++) { const p = ((t * 1.4 + i / 4) % 1), y = 900 + i * 90, side = i % 2 ? 1 : -1; if (p < 0.6) arrow(c, 540 + side * lerp(560, 120, p / 0.6), y, side > 0 ? 180 : 0, 90); else rings(c, 540 + side * 110, y, t + i, 1, 60, '255,230,150', 6) }
      } else {
        env(c, { pal: 'day', t, sunX: 760, sunY: 560, trees: false }); zoom(c, lt, sp.d, 0.05);
        for (const [x, y, s] of [[200, 1500, 1.3], [880, 1520, 1.4], [540, 1600, 1.6]]) { c.save(); c.globalAlpha = 0.95; c.drawImage(CLOUD, x - 260 * s, y - 110 * s, 520 * s, 220 * s); c.restore() }
        throne(c, 760, 1560, 0.9);
        fig(c, { who: 'indra', x: 420, y: GY, s: S1, dir: 1, t, smile: false, sad: true, mouth: talk(t, t > K(sp, 3)), armN: { u: 40, f: -110 } });
        sweat(c, 330, 960, t);
      }
    },
    // p3 Surya warns Karna in a dream
    (c, lt, t, sp) => {
      env(c, { pal: 'night', t, sun: false, stars: true, hut: 860 }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'karna', x: 860, y: 1560, s: 0.95, dir: 1, rot: -90, t, eyesClosed: true, armN: { u: 90, f: 90 }, armF: { u: 90, f: 90 } });
      bubble(c, 540, 820, 330, 300, 360, 1300, eOut(seg(t, sp.t0, sp.t0 + 0.6)), cc => {
        const g = cc.createLinearGradient(0, 520, 0, 1120); g.addColorStop(0, '#f7c77a'); g.addColorStop(1, '#f0a45e'); cc.fillStyle = g; cc.fillRect(200, 500, 680, 640);
        sunRays(cc, 540, 760, 400, t, 0.6);
        fig(cc, { who: 'surya', x: 540, y: 1160, s: 0.75, dir: 1, t, smile: false, mouth: talk(t, t > K(sp, 1)), armN: { u: -30, f: -80 } });
      });
      for (let i = 0; i < 3; i++) { const p = ((t * 0.4 + i / 3) % 1); c.save(); c.globalAlpha = 1 - p; c.font = '700 44px P'; c.fillStyle = '#e8e2f5'; c.fillText('z', 300 + i * 30, 1350 - p * 120); c.restore() }
    },
    // p4 "a Danveer never breaks his word"
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 540, sunY: 700, sunR: 170 }); sunRays(c, 540, 700, 900, t, 0.5); zoom(c, lt, sp.d, 0.07, 540, 1100);
      fig(c, { who: 'karna', x: 540, y: GY, s: 1.25, dir: 1, t, angry: true, smile: false, mouth: talk(t, t > K(sp, 1)), armN: { u: 120, f: -160 }, aura: 0.35 });
      sparkles(c, t, 24, '255,225,140', 4);
    },
    // p5 next morning a Brahmin asks for the armour and earrings
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, sunX: 760, sunY: 600, sunR: 150, water: true }); zoom(c, lt, sp.d, 0.05);
      const wx = lerp(1220, 780, ease(seg(t, sp.t0, K(sp, 1) - 0.3)));
      fig(c, { who: 'brahmin', x: wx, y: GY, s: S1, dir: -1, t, walk: t < K(sp, 1) - 0.3 ? t * 9 : 0, smile: false, mouth: talk(t, t > K(sp, 1)), armN: t > K(sp, 1) ? { u: 20, f: -30 } : { u: 78, f: 86 } });
      fig(c, { who: 'karna', x: 320, y: GY, s: S1, dir: 1, t, ...(t < sp.t0 + 0.8 ? pray : {}), mouth: t > K(sp, 1) + 1.2 ? 0.5 : 0, smile: false });
    },
    // p6 Karna smiles and gives away his armour
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t, sunX: 540, sunY: 620, sunR: 160, water: true }); sunRays(c, 540, 620, 850, t, 0.5); zoom(c, lt, sp.d, 0.06);
      const gave = t > K(sp, 1) + 0.6, p = seg(t, K(sp, 1) + 0.6, K(sp, 1) + 1.6);
      fig(c, { who: 'brahmin', x: 800, y: GY, s: S1, dir: -1, t, mouth: gave ? 0.6 : 0, smile: false, armN: { u: 20, f: -30 } });
      fig(c, { who: 'karna', x: 320, y: GY, s: S1, dir: 1, t, smile: true, noArmor: gave, ov: gave ? { kundal: false } : {}, ...give, aura: gave ? 0.35 : 0 });
      if (gave) kavachProp(c, lerp(560, 640, p), 1140, 1.0);
      if (t > K(sp, 1) && !gave) glow(c, 320, 1150, 220, '255,230,150', 0.8);
    },
    // p7 Indra, ashamed, gives the one-time Amogh Shakti
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t, sunX: 760, sunY: 560, water: true }); zoom(c, lt, sp.d, 0.05);
      const reveal = eOut(seg(t, sp.t0, sp.t0 + 0.8)), gives = t > K(sp, 1);
      glow(c, 780, 1150, 380, '255,240,190', 0.6 * reveal);
      fig(c, { who: 'indra', x: 780, y: GY, s: S1, dir: -1, t, sad: !gives, smile: gives, mouth: talk(t, gives && t < K(sp, 2) + 1), armN: gives ? { u: 10, f: -20 } : { u: 78, f: 86 }, propN: gives && t < K(sp, 2) + 0.6 ? spearProp(-80, 0.7) : undefined });
      fig(c, { who: 'karnaPlain', x: 320, y: GY, s: S1, dir: 1, t, smile: true, armN: t > K(sp, 2) + 0.6 ? { u: 10, f: -20 } : { u: 78, f: 86 }, propN: t > K(sp, 2) + 0.6 ? spearProp(-80, 0.8) : undefined });
    },
    // p8 he lost his protection — but became Danveer Karna
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 540, sunY: 760, sunR: 180 }); sunRays(c, 540, 760, 950, t, 0.6); zoom(c, lt, sp.d, 0.06);
      fig(c, { who: 'karnaPlain', x: 540, y: GY, s: 1.3, dir: 1, t, smile: true, aura: 0.4, armN: { u: 10, f: -80 }, propN: spearProp(-85, 0.5) });
      sparkles(c, t, 34, '255,225,140', 6);
    },
  ],
  cover(c) {
    env(c, { pal: 'warm', t: 2, sunX: 540, sunY: 640, sunR: 150, water: true }); sunRays(c, 540, 640, 800, 2, 0.5);
    fig(c, { who: 'brahmin', x: 820, y: 1700, s: S1, dir: -1, t: 2, smile: true, armN: { u: 30, f: -20 } });
    fig(c, { who: 'karna', x: 330, y: 1700, s: S1, dir: 1, t: 2, smile: true, noArmor: true, ...give });
    kavachProp(c, 600, 1180, 1.05); sparkles(c, 2, 24, '255,225,140', 2);
  },
};
