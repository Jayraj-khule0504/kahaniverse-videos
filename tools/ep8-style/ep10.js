// EP10 — कर्ण का जन्म
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const EPI = {
  ep: 10, title: 'कर्ण का जन्म', sub: 'एक माँ का सबसे बड़ा त्याग', pill: 'कर्ण · भाग 1', next: 'कर्ण और दुर्योधन',
  hl: ['कुंती', 'दुर्वासा', 'दिव्य मंत्र', 'देवता', 'सूर्यदेव', 'तेजस्वी', 'कवच', 'अविवाहित', 'टोकरी', 'गंगा', 'अधिरथ', 'राधा', 'बेटा', 'वसुषेण', 'राधेय', 'सूतपुत्र', 'कर्ण', 'नदी', 'बेटे', 'सही'],
  titleScene(c, lt, t, sp) {
    env(c, { sky: 'night', t, sunX: 780, sunY: HY - 300, sunR: 100, river: true, riverY: HY + 60 }); rays(c, t, 0.4);
    zoom(c, lt, 4.2, 0.05);
    const bx = lerp(560, 900, eOut(seg(lt, 0.3, 4.2)));
    basket(c, bx, HY + 160 + Math.sin(t * 2) * 6, 0.9, true, t);
    fig(c, { who: 'kunti', x: 260, y: 1560, s: 1.35, dir: 1, kneel: true, tears: true, t, headTilt: 8, armN: { u: 10, f: 5 }, armF: { u: 30, f: 10 } });
    sparkles(c, t, 20, '255,220,170', 3);
  },
  scenes: [
    // p1 Kunti serves Durvasa, receives mantra
    (c, lt, t, sp) => {
      env(c, { sky: 'forest', t, sunX: 820, sunY: HY - 320 }); rays(c, t); zoom(c, lt, sp.d, 0.04);
      const give = t > K(sp, 2);
      fig(c, { who: 'durvasa', x: 760, y: 1515, s: 1.3, dir: -1, seated: true, eyesClosed: !give, armN: give ? { u: -10, f: -30 } : { u: 75, f: 25 }, armF: { u: 80, f: 20 } });
      fig(c, { who: 'kunti', x: 330, y: 1500, s: 1.3, dir: 1, armN: { u: 40, f: -10 }, armF: { u: 45, f: -5 }, propN: (cc, p) => { if (!give) { rect(cc, p.hx - 10, p.hy - 30, 50, 22, '#c99233'); circ(cc, p.hx + 15, p.hy - 36, 14, '#f4d06a') } } });
      if (give) { const p = eOut(seg(t, K(sp, 2), K(sp, 2) + 1.2)); glyph(c, 'ॐ', lerp(680, 440, p), lerp(880, 800, p) - Math.sin(p * Math.PI) * 120, 110, 1) }
      sparkles(c, t, 14);
    },
    // p2 mantra can call any deva
    (c, lt, t, sp) => {
      env(c, { sky: 'navy', t, sunX: 540, sunY: HY - 420, sunR: 70, stars: true }); rays(c, t, 0.4); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'kunti', x: 540, y: 1520, s: 1.35, dir: 1, armN: { u: -40, f: -70 }, armF: { u: -50, f: -80 } });
      glyph(c, 'ॐ', 560, 760, 120, 1);
      const orbs = [['☀', '255,200,90'], ['⚡', '160,200,255'], ['🌬', '200,255,230'], ['🔥', '255,140,80']];
      for (let i = 0; i < 4; i++) { const a = t * 0.8 + i * Math.PI / 2, x = 560 + Math.cos(a) * 300, y = 760 + Math.sin(a) * 140; glow(c, x, y, 70, orbs[i][1], 0.8); circ(c, x, y, 22, 'rgba(255,250,235,0.9)') }
    },
    // p3 Kunti calls Surya, Surya appears
    (c, lt, t, sp) => {
      const ap = eOut(seg(t, K(sp, 2) - 0.2, K(sp, 2) + 0.9));
      env(c, { sky: 'dawn', t, sunX: 720, sunY: HY - 420, sunR: 150 }); sunRays(c, 720, HY - 420, 700, t, 0.6 + ap); rays(c, t); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'kunti', x: 300, y: 1520, s: 1.3, dir: 1, mouth: t < K(sp, 2) ? Math.abs(Math.sin(t * 9)) * 0.5 : 0, armN: { u: -20, f: -60 }, armF: { u: -30, f: -70 } });
      if (ap > 0) { glow(c, 740, 1200, 500, '255,210,110', 0.5 * ap); fig(c, { who: 'surya', x: 740, y: lerp(1300, 1520, ap), s: 1.4, dir: -1, alpha: ap, aura: 0.7, armN: { u: 20, f: -40 }, armF: { u: 95, f: 90 } }) }
    },
    // p4 radiant baby with kavach-kundal
    (c, lt, t, sp) => {
      env(c, { sky: 'dawn', t, sunX: 540, sunY: HY - 360, sunR: 130 }); rays(c, t); zoom(c, lt, sp.d, 0.07, 540, 1100);
      sunRays(c, 540, 1050, 600, t, 0.5);
      fig(c, { who: 'kunti', x: 500, y: 1560, s: 1.45, dir: 1, smile: true, armN: { u: 60, f: -20 }, armF: { u: 65, f: -15 } });
      babyBundle(c, 560, 1560 - 1.45 * 370, 1.2);
      if (t > K(sp, 2)) { const p = eOut(seg(t, K(sp, 2), K(sp, 2) + 0.6)); glow(c, 600, 1560 - 1.45 * 380, 200 * p, '255,225,120', 0.6); sparkles(c, t, 30, '255,225,140', 5) }
    },
    // p5 unmarried, fear, places baby in basket, river
    (c, lt, t, sp) => {
      env(c, { sky: 'night', t, sunX: 820, sunY: HY - 300, sunR: 95, river: true, riverY: HY + 120 }); rays(c, t, 0.35); zoom(c, lt, sp.d, 0.04);
      const place = seg(t, K(sp, 3) - 0.3, K(sp, 3) + 0.4), go = eOut(seg(t, K(sp, 4), sp.t1 + 0.3));
      const bx = place < 1 ? lerp(470, 560, place) : lerp(560, 1100, go), by = place < 1 ? lerp(1560 - 400, HY + 230, eIn(place)) : HY + 230 + Math.sin(t * 2) * 6;
      fig(c, { who: 'kunti', x: 330, y: 1580, s: 1.35, dir: 1, kneel: t > K(sp, 2), tears: true, t, headTilt: 8, armN: place > 0 && place < 1 ? { u: 40, f: 20 } : { u: 60, f: -20 }, armF: { u: 65, f: -15 } });
      if (t < K(sp, 2) - 0.2) babyBundle(c, 390, 1580 - 1.35 * 370, 1.0); else basket(c, bx, by, 0.85, true, t);
      if (t < K(sp, 1)) { c.save(); c.globalAlpha = 0.6; fig(c, { who: 'sil', x: 900, y: 1400, s: 0.8, dir: -1 }); fig(c, { who: 'sil', x: 980, y: 1420, s: 0.8, dir: -1 }); c.restore() }
    },
    // p6 Adhiratha and Radha see the basket
    (c, lt, t, sp) => {
      env(c, { sky: 'dawn', t, sunX: 300, sunY: HY - 330, river: true, riverY: HY + 60 }); rays(c, t); zoom(c, lt, sp.d, 0.04);
      basket(c, lerp(120, 420, eOut(seg(lt, 0, sp.d))), HY + 170 + Math.sin(t * 2) * 6, 0.85, true, t);
      const see = t > K(sp, 1);
      fig(c, { who: 'adhi', x: 700, y: 1560, s: 1.3, dir: -1, armN: see ? { u: -10, f: -15 } : { u: 85, f: 90 }, armF: { u: 95, f: 90 } });
      fig(c, { who: 'radha', x: 900, y: 1570, s: 1.25, dir: -1, mouth: see ? 0.6 : 0, armN: see ? { u: -30, f: -80 } : { u: 85, f: 90 }, armF: { u: 95, f: 90 } });
    },
    // p7 adopt, name Vasushena
    (c, lt, t, sp) => {
      env(c, { sky: 'forest', t, sunX: 540, sunY: HY - 330 }); rays(c, t); zoom(c, lt, sp.d, 0.05);
      glow(c, 540, 1150, 380, '255,215,130', 0.35);
      fig(c, { who: 'adhi', x: 720, y: 1530, s: 1.3, dir: -1, smile: true, armN: { u: 50, f: -10 }, armF: { u: 95, f: 90 } });
      fig(c, { who: 'radha', x: 400, y: 1530, s: 1.3, dir: 1, smile: true, armN: { u: 60, f: -20 }, armF: { u: 65, f: -15 } });
      babyBundle(c, 460, 1530 - 1.3 * 370, 1.0);
      if (t > K(sp, 2)) { const p = eOut(seg(t, K(sp, 2), K(sp, 2) + 0.6)); c.save(); c.globalAlpha = p; richText(c, '[वसुषेण]', 540, 700, 110, 900); c.restore() }
    },
    // p8 Radheya, Sutaputra... history knows him as Karna
    (c, lt, t, sp) => {
      const big = t > K(sp, 3) - 0.1;
      env(c, { sky: big ? 'dusk' : 'night', t, sunX: 540, sunY: HY - 330, sunR: big ? 170 : 110 }); if (big) sunRays(c, 540, HY - 330, 800, t, 0.7); rays(c, t); zoom(c, lt, sp.d, 0.06);
      if (!big) { const r = rng(4); for (let i = 0; i < 6; i++) { const x = 120 + i * 170; fig(c, { who: 'sil', x, y: 1440 + (i % 2) * 40, s: 0.6, dir: i < 3 ? 1 : -1, armN: { u: -10, f: -20 } }) } c.save(); c.globalAlpha = 0.9; fig(c, { who: 'karna', x: 540, y: 1560, s: 1.3, dir: 1, headTilt: 10, t, armN: { u: 85, f: 90 }, armF: { u: 95, f: 90 } }); c.restore() }
      else fig(c, { who: 'karna', x: 540, y: 1560, s: 1.45, dir: 1, t, aura: 0.5, armN: { u: -8, f: -8 }, armF: { u: 95, f: 90 }, propN: bowHold(0) });
      if (big) sparkles(c, t, 30, '255,225,140', 6);
    },
  ],
  cover(c) {
    env(c, { sky: 'dawn', t: 2, sunX: 540, sunY: HY - 330, sunR: 150, river: true, riverY: HY + 60 }); sunRays(c, 540, HY - 330, 700, 2, 0.6); rays(c, 2);
    basket(c, 640, HY + 175, 1.1, true, 2);
    fig(c, { who: 'kunti', x: 280, y: 1600, s: 1.35, dir: 1, kneel: true, tears: true, t: 0.3, headTilt: 8, armN: { u: 10, f: 5 }, armF: { u: 30, f: 10 } });
    sparkles(c, 2, 24);
  },
};
