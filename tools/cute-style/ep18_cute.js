// EP18 — चक्रव्यूह की चुनौती — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.15, GY = 1660;
function noEntry(c, x, y, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); stroke(c, '#e8322e', 20, () => { c.moveTo(-50, -50); c.lineTo(50, 50); c.moveTo(50, -50); c.lineTo(-50, 50) }); c.restore() }
const EPI = {
  ep: 18, title: 'चक्रव्यूह की चुनौती', sub: 'एक बालक, एक असंभव जाल', pill: 'अभिमन्यु · भाग 3', next: 'अकेला योद्धा',
  qWho: ['yudhi', 'abhi'], endWho: 'abhi',
  heads: ['तेरहवाँ दिन', 'भूलभुलैया', 'बस दो योद्धा', 'संशप्तक', 'कौन तोड़ेगा?', 'मैं जानता हूँ', 'पर बाहर…', 'हम पीछे आएँगे', 'शंखनाद'],
  hl: ['जाल', 'हिम्मत', 'बालक', 'कुरुक्षेत्र', 'तेरहवाँ दिन', 'द्रोणाचार्य', 'चक्रव्यूह', 'घेरे', 'भूलभुलैया', 'अर्जुन', 'कृष्ण', 'संशप्तक', 'युधिष्ठिर', 'व्यूह', 'अभिमन्यु', 'अंदर', 'बाहर', 'भीम', 'द्वार', 'शंख', 'रथ'],
  titleScene(c, lt, t, sp) {
    env(c, { pal: 'dusk', t, battle: true, sunX: 540, sunY: 560 }); zoom(c, lt, sp.d, 0.06, 540, 1400);
    vyuh(c, 540, 1300, t, 0.9);
    fig(c, { who: 'abhi', x: 540, y: 1760, s: 0.9, dir: 1, t, angry: true, smile: false, armN: { u: 0, f: 0 }, propN: bowHold(0), aura: 0.3 });
  },
  scenes: [
    // p1 day 13: Drona builds the Chakravyuh
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 820, sunY: 560 }); zoom(c, lt, sp.d, 0.05);
      vyuh(c, 620, 1320, t, eOut(seg(t, K(sp, 1) - 0.2, K(sp, 1) + 0.8)));
      fig(c, { who: 'drona', x: 220, y: GY, s: 1.0, dir: 1, t, smile: false, angry: true, mouth: talk(t, t < K(sp, 1)), armN: { u: -40, f: -60 } });
    },
    // p2 whirling rings, one inside another, like a maze
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 540, sunY: 520 }); zoom(c, lt, sp.d, 0.12, 540, 1300);
      vyuh(c, 540, 1300, t * 2.2, 1); rings(c, 540, 1300, t, 3, 360, '255,200,150', 4);
    },
    // p3 only Arjuna and Krishna knew how to break it
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'krishna', x: 340, y: GY, s: 1.05, dir: 1, t, smile: true, aura: 0.3 });
      fig(c, { who: 'arjuna', x: 740, y: GY, s: 1.05, dir: -1, t, smile: true, aura: 0.3, armN: { u: 0, f: 0 }, propN: bowHold(0) });
      bubble(c, 540, 560, 210, 150, 540, 800, 1, cc => { vyuh(cc, 540, 600, t, 0.9, 0.7) });
    },
    // p4 the Samshaptakas lure Arjuna far away
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 300, sunY: 560 });
      const mv = ease(seg(t, sp.t0 + 0.4, sp.t1 - 0.2)), x = lerp(420, 1000, mv);
      fig(c, { who: 'arjuna', x: x, y: 1590, s: 0.8, dir: 1, t, angry: true, smile: false, armN: { u: 0, f: 0 }, propN: bowHold(0) });
      chariot(c, x + 10, 1640, 1.25, 1, { flag: true, flagCol: '#f6efe2', t, spin: t * 6 });
      for (let i = 0; i < 6; i++) fig(c, { who: 'sil', x: x + 260 + i * 70, y: 1600, s: 0.4, dir: -1, t });
      for (let i = 0; i < 6; i++) circ(c, x - 160 - i * 60, 1640 - (i % 2) * 20, 30 + i * 8, 'rgba(210,180,140,' + (0.5 - i * 0.07) + ')');
    },
    // p5 Yudhishthira worries: who will break it now?
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 820, sunY: 600 }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'bhima', x: 230, y: GY, s: 0.95, dir: 1, t, sad: true, smile: false });
      fig(c, { who: 'yudhi', x: 540, y: GY, s: S1, dir: 1, t, sad: true, mouth: talk(t, t > K(sp, 1)), armN: { u: -100, f: -150 } });
      fig(c, { who: 'nakul', x: 850, y: GY, s: 0.95, dir: -1, t, sad: true, smile: false });
      sweat(c, 640, 1060, t);
    },
    // p6 Abhimanyu steps forward: I know how to go in
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 820, sunY: 600 }); zoom(c, lt, sp.d, 0.06, 600, 1300);
      fig(c, { who: 'yudhi', x: 250, y: GY, s: 1.0, dir: 1, t, sad: t < K(sp, 1), smile: true });
      const st = eOut(seg(t, sp.t0, sp.t0 + 0.8));
      fig(c, { who: 'abhi', x: lerp(1000, 720, st), y: GY, s: 1.05, dir: -1, t, smile: true, mouth: talk(t, t > K(sp, 1)), aura: 0.35, armN: { u: -150, f: -100 } });
    },
    // p7 …but I don't know how to come out
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 820, sunY: 600 }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'abhi', x: 540, y: GY, s: S1, dir: 1, t, sad: true, mouth: talk(t, t < sp.t1 - 0.6), armN: { u: 60, f: 100 } });
      bubble(c, 540, 560, 230, 160, 560, 800, 1, cc => { vyuh(cc, 540, 600, t, 0.9, 1); arrow(cc, 540, lerp(640, 720, (t * 0.8) % 1), 90, 80, '#ff8a7a'); noEntry(cc, 540, 650, seg(t, sp.t0 + 0.5, sp.t0 + 1)) });
    },
    // p8 Bhima: you break the gate, we'll be right behind you
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 820, sunY: 600 }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'bhima', x: 300, y: GY, s: S1, dir: 1, t, smile: true, mouth: talk(t), propN: gadaProp(-70), armN: { u: -20, f: -60 } });
      fig(c, { who: 'abhi', x: 780, y: GY, s: 1.0, dir: -1, t, smile: true, headDy: Math.sin(t * 5) * 4 });
    },
    // p9 the conch sounds; his chariot races toward the Chakravyuh
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 540, sunY: 520 });
      const blow = t < K(sp, 1), mv = ease(seg(t, K(sp, 1), sp.t1));
      vyuh(c, 820, 1300, t, 0.9);
      if (blow) { zoom(c, lt, sp.d, 0.08, 400, 1200); fig(c, { who: 'abhi', x: 400, y: GY, s: S1, dir: 1, t, eyesClosed: true, smile: false, propN: shankhHold(), armN: { u: -70, f: -150 } }); arcs(c, 520, 1020, t) }
      else { const x = lerp(200, 640, mv); fig(c, { who: 'abhi', x, y: 1590, s: 0.8, dir: 1, t, angry: true, smile: false, armN: { u: 0, f: 0 }, propN: bowHold(0) }); chariot(c, x + 10, 1640, 1.25, 1, { flag: true, flagCol: '#2f8a5a', t, spin: t * 8 }); for (let i = 0; i < 5; i++) circ(c, x - 170 - i * 60, 1640 - (i % 2) * 20, 30 + i * 8, 'rgba(210,180,140,' + (0.5 - i * 0.08) + ')') }
    },
  ],
  cover(c) {
    env(c, { pal: 'dusk', t: 2, battle: true, sunX: 540, sunY: 560 });
    vyuh(c, 540, 1350, 2, 0.95);
    fig(c, { who: 'abhi', x: 540, y: 1780, s: 1.0, dir: 1, t: 2, angry: true, smile: false, armN: { u: 0, f: 0 }, propN: bowHold(0), aura: 0.3 });
  },
};
