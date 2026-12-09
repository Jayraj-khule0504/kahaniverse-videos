// EP20 — अभिमन्यु का बलिदान — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.15, GY = 1660;
const wheelUp = sp => (c, p) => wheel(c, p.hx - 50, p.hy - 110, 85, sp);
const SEVEN = ['drona', 'karnaPlain', 'ashwa', 'kripa', 'duryo', 'kaurava', 'jayad'];
function ring7(c, t, r = 400, s = 0.62) { SEVEN.forEach((w, i) => { const a = Math.PI + i / 6 * Math.PI; fig(c, { who: w, x: 540 + Math.cos(a) * r, y: 1560 - Math.sin(a) * 30 + (i % 2) * 40, s, dir: Math.cos(a) > 0 ? -1 : 1, t, angry: true, smile: false }) }) }
const EPI = {
  ep: 20, title: 'अभिमन्यु का बलिदान', sub: 'सात महारथी, एक वीर', pill: 'अभिमन्यु · भाग 5', next: 'चिड़िया की आँख',
  qWho: ['abhi', 'arjuna'], endWho: 'abhi',
  heads: ['सात महारथी', 'पीछे से वार', 'रथ टूटा', 'तलवार', 'रथ का पहिया', 'वीर गति', 'अर्जुन लौटे', 'अर्जुन की कसम', 'अमर वीर'],
  hl: ['सात महारथी', 'बालक', 'द्रोण', 'अभिमन्यु', 'कर्ण', 'धनुष', 'घोड़े', 'सारथी', 'रथ भी', 'तलवार', 'पहिया', 'दुःशासन', 'गदा', 'अर्जुन', 'प्रतिज्ञा', 'जयद्रथ', 'अग्नि', 'वीरता', 'अमर'],
  titleScene(c, lt, t, sp) {
    env(c, { pal: 'dusk', t, battle: true, sunX: 540, sunY: 700, sunR: 150 }); zoom(c, lt, sp.d, 0.06, 540, 1400);
    ring7(c, t, 420, 0.55);
    fig(c, { who: 'abhi', x: 540, y: GY, s: 1.05, dir: 1, t, angry: true, smile: false, aura: 0.4, armN: { u: -55, f: -115 }, armF: { u: -125, f: -65 }, propN: wheelUp(t) });
  },
  scenes: [
    // p1 on Drona's advice, seven great warriors surround him together
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 540, sunY: 560 }); zoom(c, lt, sp.d, 0.06);
      const r = lerp(560, 400, eOut(seg(t, sp.t0 + 0.3, K(sp, 1) + 0.5)));
      ring7(c, t, r);
      fig(c, { who: 'abhi', x: 540, y: GY, s: 1.0, dir: 1, t, angry: true, smile: false, armN: { u: 0, f: 0 }, propN: bowHold(0) });
    },
    // p2 Karna shoots from behind and Abhimanyu's bow breaks
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 820, sunY: 560 }); zoom(c, lt, sp.d, 0.05, 600, 1300);
      const hit = K(sp, 1), ap = seg(t, hit - 0.4, hit), br = t > hit;
      fig(c, { who: 'karnaPlain', x: 190, y: GY, s: 0.95, dir: 1, t, angry: true, smile: false, armN: { u: 0, f: 0 }, propN: bowHold(t < hit ? 60 : 0) });
      fig(c, { who: 'abhi', x: 700, y: GY, s: 1.05, dir: 1, t, sad: br, smile: false, armN: { u: 0, f: 0 }, propN: br ? (cc, p) => { const d = seg(t, hit, hit + 0.8) * 120; cc.save(); cc.translate(p.hx, p.hy); limb(cc, 0, -20 - d * 0.3, 40, -150 - d, 9, '#c9893a'); limb(cc, 0, 20 + d * 0.3, 40, 150 + d * 0.6, 9, '#c9893a'); cc.restore() } : bowHold(0) });
      if (ap > 0 && ap < 1) arrow(c, lerp(380, 860, ap), 1250, 0, 110);
      if (br) cheerBurst(c, 880, 1250, t, 1 - seg(t, hit, hit + 0.8));
    },
    // p3 horses, charioteer… and then the chariot itself is broken
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 820, sunY: 560 }); zoom(c, lt, sp.d, 0.05); shake(c, t, K(sp, 2), K(sp, 2) + 0.5, 12);
      const brk = t > K(sp, 2), roll = seg(t, K(sp, 2), sp.t1);
      chariot(c, 640, 1650, 1.4, -1, { tilt: brk ? 18 : 0, flag: !brk, flagCol: '#2f8a5a', t, sink: brk ? 60 : 0 });
      if (brk) wheel(c, lerp(560, 960, roll), 1560, 80, roll * 12);
      fig(c, { who: 'abhi', x: 230, y: GY, s: 1.0, dir: 1, t, sad: true, smile: false });
      arrowRain(c, t, 14, 0.15);
    },
    // p4 Abhimanyu does not stop — he raises a sword
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 540, sunY: 620 }); zoom(c, lt, sp.d, 0.07, 540, 1200);
      fig(c, { who: 'abhi', x: 540, y: GY, s: S1, dir: 1, t, angry: true, smile: false, aura: 0.35, armN: { u: -70 + Math.sin(t * 4) * 6, f: -80 }, propN: swordProp(-80) });
      sparkles(c, t, 14, '255,215,130', 3);
    },
    // p5 the sword breaks, so he lifts a chariot wheel and keeps fighting
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 540, sunY: 620 }); zoom(c, lt, sp.d, 0.05);
      const lift = eOut(seg(t, K(sp, 1), K(sp, 1) + 0.6));
      if (lift < 0.05) fig(c, { who: 'abhi', x: 540, y: GY, s: S1, dir: 1, t, sad: true, smile: false, armN: { u: -40, f: -60 }, propN: (cc, p) => limb(cc, p.hx, p.hy, p.hx + 30, p.hy - 70, 12, '#d6dde4') });
      else fig(c, { who: 'abhi', x: 540, y: GY, s: S1, dir: 1, t, angry: true, smile: false, aura: 0.4, armN: { u: -55, f: -115 }, armF: { u: -125, f: -65 }, propN: wheelUp(t * 3) });
      for (let i = 0; i < 4; i++) fig(c, { who: 'sil', x: i < 2 ? 120 + i * 90 : 870 + (i - 2) * 90, y: 1620, s: 0.55, dir: i < 2 ? 1 : -1, t });
    },
    // p6 Dushasana's son strikes with a mace and the brave Abhimanyu falls
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 540, sunY: 800, sunR: 150, battle: true }); zoom(c, lt, sp.d, 0.04);
      const hit = K(sp, 1) + 0.2, fall = eOut(seg(t, hit, hit + 0.9)), sw = seg(t, sp.t0 + 0.3, hit);
      fig(c, { who: 'kaurava', x: 900, y: GY, s: 0.95, dir: -1, t, angry: true, smile: false, armN: { u: lerp(-120, 20, sw), f: lerp(-120, 20, sw) }, propN: gadaProp(lerp(-120, 20, sw)) });
      fig(c, { who: 'abhi', x: 600, y: GY, s: 0.85, dir: 1, t, rot: -85 * fall, eyesClosed: fall > 0.5, sad: true, smile: false, aura: 0.35 * fall });
      if (fall > 0.6) sparkles(c, t, 20, '255,215,130', 7);
    },
    // p7 in the evening Arjuna returns and breaks down
    (c, lt, t, sp) => {
      env(c, { pal: 'night', t, sunX: 540, sunY: 900, sunR: 90, battle: true }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'abhi', x: 900, y: 1690, s: 0.85, dir: 1, t, rot: -90, eyesClosed: true, aura: 0.4 });
      const ar = eOut(seg(t, sp.t0, sp.t0 + 1));
      fig(c, { who: 'arjuna', x: lerp(150, 330, ar), y: GY, s: 1.05, dir: 1, t, kneel: t > K(sp, 1), sad: true, tears: t > K(sp, 1), headTilt: 8 });
    },
    // p8 the vow: kill Jayadratha before sunset tomorrow, or enter the fire
    (c, lt, t, sp) => {
      env(c, { pal: 'night', t, sun: false, stars: true, battle: true }); zoom(c, lt, sp.d, 0.07, 540, 1100);
      if (t > K(sp, 1)) fire(c, 540, 1700, 1.6 * eOut(seg(t, K(sp, 1), K(sp, 1) + 0.6)), t);
      fig(c, { who: 'arjuna', x: 540, y: GY, s: S1, dir: 1, t, angry: true, smile: false, mouth: talk(t), armN: { u: -100, f: -95 }, propF: (cc, p) => bowShape(cc, p.hx, p.hy, -80, 0) });
      bubble(c, 820, 560, 160, 120, 700, 780, 1, cc => { env(cc, { pal: 'dusk', t, sunX: 820, sunY: lerp(520, 620, (t * 0.2) % 1), sunR: 70, trees: false }) });
    },
    // p9 Abhimanyu is gone, but his courage lives forever
    (c, lt, t, sp) => {
      env(c, { pal: 'night', t, sun: false, stars: true }); zoom(c, lt, sp.d, 0.06, 540, 900);
      const a = eOut(seg(lt, 0.2, 1.4)); glow(c, 540, 800, 600, '255,215,130', 0.5 * a);
      fig(c, { who: 'abhi', x: 540, y: 1500 - a * 80, s: 1.05, dir: 1, t, smile: true, alpha: a, aura: 0.6, armN: { u: 0, f: 0 }, propN: bowHold(0) });
      sparkles(c, t, 30, '255,225,150', 12);
    },
  ],
  cover(c) {
    env(c, { pal: 'dusk', t: 2, battle: true, sunX: 540, sunY: 700, sunR: 150 });
    ring7(c, 2, 420, 0.55);
    fig(c, { who: 'abhi', x: 540, y: 1700, s: 1.05, dir: 1, t: 2, angry: true, smile: false, aura: 0.4, armN: { u: -55, f: -115 }, armF: { u: -125, f: -65 }, propN: wheelUp(0) });
  },
};
