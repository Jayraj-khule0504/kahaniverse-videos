// EP17 — अर्जुन का वीर पुत्र — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.15, GY = 1660;
const shootPose = pull => ({ armN: { u: 0, f: 0 }, armF: { u: -4, f: lerp(-4, 176, pull) }, propN: (c, p) => bowShape(c, p.hx, p.hy, 0, pull * 80) });
function darkClouds(c, t, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; for (let i = 0; i < 5; i++) { const x = 100 + i * 220 + Math.sin(t * 0.5 + i) * 20; ell(c, x, 300 + (i % 2) * 60, 190, 80, 'rgba(50,40,60,0.85)') } c.restore(); dim(c, 0.25 * a, '40,20,40') }
const EPI = {
  ep: 17, title: 'अर्जुन का वीर पुत्र', sub: 'सोलह साल का महायोद्धा', pill: 'अभिमन्यु · भाग 2', next: 'चक्रव्यूह की चुनौती',
  qWho: ['krishna', 'arjuna'], endWho: 'abhi',
  heads: ['द्वारका', 'कृष्ण गुरु', 'हवा से तेज़', 'पिता जैसा', 'राजा विराट', 'मेरी शिष्या', 'विवाह', 'युद्ध के बादल', 'नन्हा योद्धा'],
  hl: ['सोलह साल', 'योद्धा', 'अभिमन्यु', 'द्वारका', 'कृष्ण', 'बलराम', 'अर्जुन', 'वनवास', 'धनुष', 'बाण', 'हवा', 'पिता', 'विराट', 'उत्तरा', 'विवाह', 'शिष्या', 'बेटी', 'शादी', 'कुरुक्षेत्र', 'युद्ध', 'अमर'],
  titleScene(c, lt, t, sp) {
    env(c, { pal: 'warm', t, sunX: 540, sunY: 760, sunR: 140 }); zoom(c, lt, sp.d, 0.06, 540, 1400);
    sunRays(c, 540, 1000, 900, t, 0.5);
    fig(c, { who: 'abhi', x: 540, y: GY, s: S1, dir: 1, t, smile: true, aura: 0.4, ...shootPose(0.7) });
  },
  scenes: [
    // p1 childhood in Dwarka with Krishna and Balaram
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t, temple: 540 }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'krishna', x: 260, y: GY, s: 1.0, dir: 1, t, smile: true, armN: { u: 20, f: 0 } });
      fig(c, { who: 'balaram', x: 820, y: GY, s: 1.0, dir: -1, t, smile: true });
      fig(c, { who: 'abhi', x: 540, y: GY, s: 0.72, dir: 1, t, smile: true, armN: { u: -60 + Math.sin(t * 6) * 15, f: -100 } });
      hearts(c, 540, 1150, t, 3);
    },
    // p2 Arjuna far away in exile, Krishna teaches him the bow
    (c, lt, t, sp) => {
      env(c, { pal: 'warm', t }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'krishna', x: 760, y: GY, s: 1.05, dir: -1, t, smile: true, mouth: talk(t, t > K(sp, 1)), armN: { u: -30, f: -60 } });
      fig(c, { who: 'abhi', x: 360, y: GY, s: 0.8, dir: 1, t, smile: true, ...shootPose(t > K(sp, 1) ? Math.abs(Math.sin(t * 2)) : 0) });
      bubble(c, 300, 620, 190, 140, 380, 860, 1 - eOut(seg(t, K(sp, 1), K(sp, 1) + 0.5)), cc => { cc.fillStyle = '#4d8752'; cc.fillRect(100, 470, 400, 300); fig(cc, { who: 'arjunaTapas', x: 300, y: 760, s: 0.45, dir: 1, t, eyesClosed: true, seated: true }) });
    },
    // p3 at a young age his arrows flew faster than the wind
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t }); zoom(c, lt, sp.d, 0.04);
      rect(c, 893, 1050, 14, GY - 1050, '#7a5030'); target(c, 900, 1050, 1.1);
      const cyc = (lt % 1.1) / 1.1, pull = cyc < 0.6 ? ease(cyc / 0.6) : 0, fly = cyc >= 0.6 ? (cyc - 0.6) / 0.4 : 0;
      fig(c, { who: 'abhi', x: 260, y: GY, s: 1.0, dir: 1, t, angry: true, smile: false, ...shootPose(pull) });
      if (fly > 0) { const ax = lerp(420, 880, fly), ay = lerp(1150, 1050, fly); arrow(c, ax, ay, -12, 110); for (let i = 1; i < 5; i++) limb(c, ax - i * 60, ay + i * 13, ax - i * 60 - 40, ay + i * 13, 4, 'rgba(255,255,255,0.5)') }
      for (let i = 0; i < Math.min(4, Math.floor(lt / 1.1)); i++) arrow(c, 895 + i * 4, 1045 + i * 6, -12 + 8 * (i % 2 ? 1 : -1), 80);
    },
    // p4 "just like his father… perhaps even greater"
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t, arena: true, cheer: 1 }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'abhi', x: 540, y: GY, s: S1, dir: 1, t, smile: true, ...shootPose(0) });
      cheerBurst(c, 540, 1000, t, 0.8);
      bubble(c, 820, 640, 180, 140, 720, 860, eOut(seg(t, K(sp, 1) - 0.3, K(sp, 1) + 0.2)), cc => { fig(cc, { who: 'arjuna', x: 820, y: 900, s: 0.5, dir: -1, t, smile: true }) });
    },
    // p5 exile ends; King Virat wants Uttara to marry Arjuna
    (c, lt, t, sp) => {
      palace(c); zoom(c, lt, sp.d, 0.05);
      throne(c, 540, 1520, 0.9, 0.6);
      fig(c, { who: 'virat', x: 300, y: GY, s: 1.05, dir: 1, t, smile: true, mouth: talk(t), armN: { u: -10, f: -20 } });
      fig(c, { who: 'uttara', x: 540, y: GY, s: 0.9, dir: 1, t, smile: true });
      fig(c, { who: 'arjuna', x: 800, y: GY, s: 1.05, dir: -1, t, smile: false });
    },
    // p6 Arjuna: Uttara is my student, like my daughter
    (c, lt, t, sp) => {
      palace(c); zoom(c, lt, sp.d, 0.05, 700, 1300);
      fig(c, { who: 'virat', x: 230, y: GY, s: 0.95, dir: 1, t, smile: true });
      fig(c, { who: 'uttara', x: 520, y: GY, s: 0.9, dir: 1, t, smile: true });
      fig(c, { who: 'arjuna', x: 790, y: GY, s: 1.05, dir: -1, t, smile: true, mouth: talk(t), armN: { u: -150, f: -170 } });
      hearts(c, 520, 1050, t, 2);
    },
    // p7 Uttara marries Abhimanyu
    (c, lt, t, sp) => {
      palace(c); zoom(c, lt, sp.d, 0.06);
      fig(c, { who: 'abhi', x: 380, y: GY, s: 1.05, dir: 1, t, smile: true });
      fig(c, { who: 'uttara', x: 700, y: GY, s: 0.95, dir: -1, t, smile: true });
      const g = eOut(seg(t, K(sp, 1), K(sp, 1) + 0.6));
      if (g > 0) { c.save(); c.globalAlpha = g; garland(c, 390, 1215, 70, 60, t, 0.2, Math.PI - 0.2); garland(c, 700, 1240, 64, 55, t, 0.2, Math.PI - 0.2); c.restore() }
      hearts(c, 540, 1050, t, 5); sparkles(c, t, 16, '255,230,160', 5);
    },
    // p8 a grand wedding, but war clouds gather over Kurukshetra
    (c, lt, t, sp) => {
      const dk = seg(t, K(sp, 1) - 0.4, K(sp, 1) + 1);
      palace(c);
      fig(c, { who: 'abhi', x: 380, y: GY, s: 1.0, dir: 1, t, smile: dk < 0.5, sad: dk >= 0.5 });
      fig(c, { who: 'uttara', x: 700, y: GY, s: 0.92, dir: -1, t, smile: dk < 0.5 });
      garland(c, 390, 1235, 66, 56, t, 0.2, Math.PI - 0.2); garland(c, 700, 1260, 60, 52, t, 0.2, Math.PI - 0.2);
      darkClouds(c, t, dk);
      if (dk > 0.5) bubble(c, 540, 560, 260, 150, 540, 820, dk, cc => { cc.save(); cc.translate(0, -560); env(cc, { pal: 'dusk', t, battle: true, sunX: 540, sunY: 900 }); cc.restore() });
    },
    // p9 this little warrior was about to become immortal
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, sunX: 540, sunY: 820, sunR: 160, battle: true }); zoom(c, lt, sp.d, 0.07, 540, 1400);
      sunRays(c, 540, 820, 1000, t, 0.6);
      fig(c, { who: 'abhi', x: 540, y: GY, s: S1, dir: 1, t, angry: true, smile: false, aura: 0.5, ...shootPose(0.4) });
      sparkles(c, t, 22, '255,215,130', 9);
    },
  ],
  cover(c) {
    env(c, { pal: 'warm', t: 2, sunX: 540, sunY: 820, sunR: 150 });
    sunRays(c, 540, 820, 900, 2, 0.5);
    fig(c, { who: 'abhi', x: 540, y: 1700, s: S1, dir: 1, t: 2, smile: true, aura: 0.4, ...shootPose(0.7) });
  },
};
