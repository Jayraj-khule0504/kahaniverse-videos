// EP16 — गर्भ में चक्रव्यूह — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.15, GY = 1660;
function zzz(c, x, y, t) { c.save(); c.font = '400 70px R'; c.fillStyle = '#ffffff'; for (let i = 0; i < 3; i++) { const p = ((t * 0.6 + i / 3) % 1); c.globalAlpha = 1 - p; c.fillText('Z', x + p * 80 + i * 10, y - p * 160) } c.restore() }
function nightRoom(c, t) { palace(c, null, 1); lamp(c, 540, 1500, t); sparkles(c, t, 10, '220,210,255', 3) }
const EPI = {
  ep: 16, title: 'गर्भ में चक्रव्यूह', sub: 'जन्म से पहले सीखा युद्ध', pill: 'अभिमन्यु · भाग 1', next: 'अर्जुन का वीर पुत्र',
  qWho: ['subhadra', 'arjuna'], endWho: 'abhi',
  heads: ['अर्जुन का पुत्र', 'एक रात', 'चक्रव्यूह', 'एक-एक द्वार', 'नन्हा श्रोता', 'नींद', 'अधूरी कहानी', 'अंदर… पर बाहर नहीं', 'किस्मत'],
  hl: ['अभिमन्यु', 'गर्भ', 'युद्ध', 'अर्जुन', 'सुभद्रा', 'श्रीकृष्ण', 'भांजा', 'कहानी', 'चक्रव्यूह', 'कठिन', 'द्वार', 'नन्हा', 'शब्द', 'नींद', 'बाहर', 'रास्ता', 'अंदर', 'अधूरा', 'किस्मत'],
  titleScene(c, lt, t, sp) {
    env(c, { pal: 'night', t, sun: false, stars: true, trees: true }); zoom(c, lt, sp.d, 0.06, 540, 1100);
    vyuh(c, 540, 1350, t, 0.55);
    womb(c, 540, 1050, 230, t, 1, 1);
    sparkles(c, t, 18, '255,230,170', 2);
  },
  scenes: [
    // p1 son of Arjuna and Subhadra, nephew of Krishna
    (c, lt, t, sp) => {
      env(c, { pal: 'day', t, temple: 540 }); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'arjuna', x: 290, y: GY, s: 1.0, dir: 1, t, smile: true });
      fig(c, { who: 'subhadra', x: 540, y: GY, s: 1.0, dir: 1, t, smile: true });
      const kp = eOut(seg(t, K(sp, 1), K(sp, 1) + 0.6));
      fig(c, { who: 'krishna', x: 800, y: GY, s: 1.0, dir: -1, t, smile: true, alpha: kp, armN: { u: -40, f: -80 } });
      hearts(c, 540, 1050, t, 4);
    },
    // p2 one night Arjuna tells the pregnant Subhadra a story
    (c, lt, t, sp) => {
      nightRoom(c, t); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'subhadra', x: 330, y: 1530, s: 1.0, dir: 1, t, seated: true, smile: true, armN: { u: 90, f: 150 } });
      womb(c, 330, 1420, 62, t, 0.85);
      fig(c, { who: 'arjuna', x: 760, y: 1530, s: 1.0, dir: -1, t, seated: true, mouth: talk(t), armN: { u: -20, f: -60 } });
    },
    // p3 the story of the Chakravyuh, the hardest formation of war
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 540, sunY: 520 }); zoom(c, lt, sp.d, 0.07, 540, 1300);
      vyuh(c, 540, 1350, t, eOut(seg(lt, 0.2, 1.2)));
      if (t > K(sp, 1)) { glow(c, 540, 1350, 380, '255,80,60', 0.25 + 0.1 * Math.sin(t * 5)) }
    },
    // p4 how to enter, how to break each gate
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 540, sunY: 520 });
      const op = seg(t, K(sp, 1), sp.t1 - 0.3);
      vyuh(c, 540, 1350, t, 1, op);
      const ax = 540, ay = lerp(1720, 1350, op); arrow(c, ax, ay, -90, 120, '#fff6c8'); glow(c, ax, ay, 90, '255,230,150', 0.6);
      bubble(c, 790, 640, 200, 150, 700, 860, 1, cc => { fig(cc, { who: 'arjuna', x: 790, y: 980, s: 0.6, dir: -1, t, mouth: talk(t), armN: { u: -60, f: -100 } }) });
    },
    // p5 the little Abhimanyu in the womb listens to every word
    (c, lt, t, sp) => {
      env(c, { pal: 'night', t, sun: false, stars: true }); zoom(c, lt, sp.d, 0.08, 540, 1000);
      womb(c, 540, 1000, 300, t, 1, 1);
      bubble(c, 820, 520, 170, 120, 720, 720, eOut(seg(lt, 0.6, 1.1)), cc => { vyuh(cc, 820, 540, t, 0.9, 0.5) });
    },
    // p6 but then Subhadra fell asleep
    (c, lt, t, sp) => {
      nightRoom(c, t); zoom(c, lt, sp.d, 0.05, 330, 1300);
      const sl = t > K(sp, 1) - 0.2;
      fig(c, { who: 'subhadra', x: 330, y: 1530, s: 1.05, dir: 1, t, seated: true, eyesClosed: sl, headTilt: sl ? 14 : 0, smile: true });
      if (sl) zzz(c, 420, 1000, t);
      fig(c, { who: 'arjuna', x: 760, y: 1530, s: 1.0, dir: -1, t, seated: true, mouth: talk(t, !sl), armN: { u: -20, f: -60 } });
    },
    // p7 Arjuna stopped the story and never told the way out
    (c, lt, t, sp) => {
      nightRoom(c, t); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'subhadra', x: 330, y: 1530, s: 1.0, dir: 1, t, seated: true, eyesClosed: true, headTilt: 14 });
      fig(c, { who: 'arjuna', x: 760, y: 1530, s: 1.0, dir: -1, t, seated: true, smile: true, armN: { u: -70, f: -100 } });
      bubble(c, 560, 640, 210, 160, 680, 880, eOut(seg(lt, 0.4, 0.9)), cc => {
        vyuh(cc, 560, 680, t, 0.9, 0.5); const a = seg(t, K(sp, 1), K(sp, 1) + 0.5);
        cc.save(); cc.globalAlpha = a; cc.font = '400 160px R'; cc.textAlign = 'center'; cc.fillStyle = '#ffcc48'; cc.fillText('?', 560, 700); cc.restore();
      });
    },
    // p8 he learned to go in… but not to come out
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 540, sunY: 520 });
      vyuh(c, 540, 1350, t, 1, 1);
      const pin = seg(t, sp.t0 + 0.3, sp.t0 + 1.4); arrow(c, 540, lerp(1760, 1380, pin), -90, 120, '#9ef08a');
      const nb = t > K(sp, 1);
      if (nb) { arrow(c, 540, lerp(1300, 1500, seg(t, K(sp, 1), K(sp, 1) + 0.6)), 90, 120, '#ff8a7a'); c.save(); c.translate(540, 1560); stroke(c, '#e8322e', 22, () => { c.moveTo(-60, -60); c.lineTo(60, 60); c.moveTo(60, -60); c.lineTo(-60, 60) }); c.restore() }
    },
    // p9 this half-knowledge would one day become his destiny
    (c, lt, t, sp) => {
      env(c, { pal: 'dusk', t, battle: true, sunX: 540, sunY: 760, sunR: 150 }); zoom(c, lt, sp.d, 0.06, 540, 1400);
      vyuh(c, 540, 1420, t, 0.8, 0.6);
      fig(c, { who: 'abhi', x: 540, y: 1560, s: 0.95, dir: 1, t, angry: true, smile: false, armN: { u: 0, f: 0 }, propN: bowHold(0), aura: 0.35 * eOut(seg(lt, 0.4, 1.4)) });
    },
  ],
  cover(c) {
    env(c, { pal: 'night', t: 2, sun: false, stars: true });
    vyuh(c, 540, 1500, 2, 0.6);
    womb(c, 540, 1100, 250, 2, 1, 1);
  },
};
