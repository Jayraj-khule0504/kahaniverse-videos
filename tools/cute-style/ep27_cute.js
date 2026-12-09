// EP27 — हिडिम्ब वध — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.1, GY = 1660;
const forest = (c, t, pal = 'night') => { env(c, { pal, t, sun: pal !== 'night', stars: pal === 'night', sunX: 800, sunY: 500 }); const P = PAL[pal]; banyan(c, 200, HY + 120, 0.8, P); banyan(c, 900, HY + 140, 0.75, P) };
function eyesGlow(c, x, y, t) { const a = 0.6 + 0.3 * Math.sin(t * 4); glow(c, x - 30, y, 50, '255,80,60', a); glow(c, x + 30, y, 50, '255,80,60', a); circ(c, x - 30, y, 9, '#ffd0a0'); circ(c, x + 30, y, 9, '#ffd0a0') }
function flyingTree(c, x, y, ang, P) { c.save(); c.translate(x, y); c.rotate(ang); banyan(c, 0, 200, 0.45, P); c.restore() }
const ghat = { who: 'hidimb', ov: { head: 'bun', fangs: false, mous: false, bw: 1.1 } };
const EPI = {
  ep: 27, title: 'हिडिम्ब वध', sub: 'जंगल के राक्षस से भीम का युद्ध', pill: 'भीम · भाग 2', next: 'कीचक वध',
  qWho: ['bhima', 'hidimbi'], endWho: 'bhima',
  heads: ['घना जंगल', 'पहरेदार भीम', 'नरभक्षी राक्षस', 'हिडिम्बा', 'पहली नज़र', 'ग़ुस्सा', 'भयंकर युद्ध', 'जीत', 'घटोत्कच'],
  hl: ['राक्षस', 'भीम', 'लाक्षागृह', 'आग', 'पांडव', 'जंगल', 'पहरा', 'नरभक्षी', 'हिडिम्ब', 'हिडिम्बा', 'बहन', 'प्रेम', 'ग़ुस्से', 'युद्ध', 'पेड़', 'धरती', 'विवाह', 'घटोत्कच'],
  titleScene(c, lt, t, sp) {
    forest(c, t); zoom(c, lt, sp.d, 0.06, 540, 1500);
    fig(c, { who: 'bhima', x: 300, y: GY, s: S1, dir: 1, t, angry: true, smile: false, propN: gadaProp(-60) });
    fig(c, { who: 'hidimb', x: 790, y: GY, s: S1, dir: -1, t, angry: true, smile: false, armN: { u: -30, f: -60 } });
  },
  scenes: [
    // p1 escaping the fire of the lac house, the Pandavas reach a dense forest
    (c, lt, t, sp) => {
      forest(c, t); fire(c, 980, 1250, 0.7, t);
      const p = eOut(seg(t, sp.t0, sp.t1)), wk = t * 8;
      ['kunti', 'yudhi', 'bhima', 'arjuna'].forEach((w, i) => fig(c, { who: w, x: lerp(820, 340, p) - i * 160 + 300, y: GY, s: 0.75, dir: -1, t, walk: wk + i, sad: true, smile: false }));
    },
    // p2 everyone sleeps, Bhima keeps watch
    (c, lt, t, sp) => {
      forest(c, t); zoom(c, lt, sp.d, 0.05);
      [['kunti', 200], ['yudhi', 380], ['arjuna', 560]].forEach(([w, x]) => fig(c, { who: w, x, y: 1530, s: 0.7, dir: 1, t, seated: true, eyesClosed: true, headTilt: 12 }));
      fig(c, { who: 'bhima', x: 850, y: GY, s: 1.05, dir: -1, t, smile: false, propN: gadaProp(-70) });
    },
    // p3 in that forest lived the man-eating rakshasa Hidimb
    (c, lt, t, sp) => {
      forest(c, t); dim(c, 0.35); zoom(c, lt, sp.d, 0.07, 540, 1200);
      const a = eOut(seg(t, K(sp, 1), K(sp, 1) + 0.8));
      eyesGlow(c, 540, 1060, t);
      fig(c, { who: 'hidimb', x: 540, y: GY, s: 1.25, dir: 1, t, angry: true, smile: false, alpha: a, armN: { u: -30, f: -70 }, armF: { u: -150, f: -110 } });
    },
    // p4 he sends his sister Hidimbaa to catch the humans
    (c, lt, t, sp) => {
      forest(c, t); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'hidimb', x: 280, y: GY, s: 1.15, dir: 1, t, angry: true, smile: false, mouth: talk(t), armN: { u: 0, f: 0 } });
      fig(c, { who: 'hidimbi', x: lerp(640, 820, eOut(seg(t, K(sp, 1), sp.t1))), y: GY, s: 1.0, dir: 1, t, smile: false, walk: t * 8 });
    },
    // p5 Hidimbaa sees Bhima and falls in love
    (c, lt, t, sp) => {
      forest(c, t); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'bhima', x: 760, y: GY, s: 1.05, dir: -1, t, smile: false, propN: gadaProp(-70) });
      const love = t > K(sp, 1);
      fig(c, { who: 'hidimbi', x: 300, y: GY, s: 1.0, dir: 1, t, smile: true, eyesClosed: love, armN: love ? { u: -100, f: -150 } : { u: 78, f: 86 } });
      if (love) hearts(c, 380, 1000, t, 5);
    },
    // p6 enraged, Hidimb himself comes running
    (c, lt, t, sp) => {
      forest(c, t); shake(c, t, sp.t0 + 0.3, sp.t0 + 1.5, 8);
      fig(c, { who: 'hidimb', x: lerp(1000, 620, eOut(seg(lt, 0, 1.3))), y: GY, s: 1.2, dir: -1, t, angry: true, smile: false, mouth: 0.9, walk: t * 12, armN: { u: -40, f: -80 } }); anger(c, 520, 900, 1.5);
      fig(c, { who: 'hidimbi', x: 220, y: GY, s: 0.9, dir: 1, t, sad: true, smile: false });
    },
    // p7 a terrible fight — trees uprooted, the earth shakes
    (c, lt, t, sp) => {
      forest(c, t); shake(c, t, sp.t0, sp.t1, 9); const P = PAL.night;
      flyingTree(c, 200 + ((t * 300) % 700), 700 - Math.sin(t * 2) * 100, t * 3, P);
      fig(c, { who: 'bhima', x: 380, y: GY, s: 1.05, dir: 1, t, angry: true, smile: false, propN: gadaProp(-60 + Math.sin(t * 6) * 50) });
      fig(c, { who: 'hidimb', x: 720, y: GY, s: 1.1, dir: -1, t, angry: true, smile: false, armN: { u: -20 + Math.cos(t * 6) * 40, f: -40 } });
    },
    // p8 at last Bhima defeats Hidimb
    (c, lt, t, sp) => {
      forest(c, t, 'dusk'); zoom(c, lt, sp.d, 0.05);
      const fall = eOut(seg(t, sp.t0 + 0.4, sp.t0 + 1.4));
      fig(c, { who: 'hidimb', x: 980, y: GY, s: 0.95, dir: -1, t, rot: 85 * fall, eyesClosed: fall > 0.5, smile: false });
      fig(c, { who: 'bhima', x: 300, y: GY, s: 1.1, dir: 1, t, smile: true, aura: 0.3 * fall, propN: gadaProp(-110) });
    },
    // p9 Bhima marries Hidimbaa, and the brave Ghatotkacha is born
    (c, lt, t, sp) => {
      forest(c, t, 'warm'); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'bhima', x: 320, y: GY, s: 1.05, dir: 1, t, smile: true }); garland(c, 320, 1180, 70, 70, t, 0.1, Math.PI - 0.1);
      fig(c, { who: 'hidimbi', x: 760, y: GY, s: 1.0, dir: -1, t, smile: true });
      const bb = eOut(seg(t, K(sp, 1), K(sp, 1) + 0.6));
      if (bb > 0) { fig(c, Object.assign({}, ghat, { x: 540, y: GY + 40, s: 0.58 * bb, dir: 1, t, smile: true, armN: { u: -70, f: -110 } })); sparkles(c, t, 18, '255,220,150', 3) }
    },
  ],
  cover(c) {
    forest(c, 2); fig(c, { who: 'bhima', x: 300, y: 1700, s: S1, dir: 1, t: 2, angry: true, smile: false, propN: gadaProp(-60) });
    fig(c, { who: 'hidimb', x: 790, y: 1700, s: S1, dir: -1, t: 2, angry: true, smile: false, armN: { u: -30, f: -60 } });
  },
};
