// EP28 — कीचक वध — cute cartoon look
const K = (sp, k) => sp.caps[Math.min(k, sp.caps.length - 1)];
const talk = (t, on = true) => on ? Math.abs(Math.sin(t * 9)) * 0.75 : 0;
const S1 = 1.1, GY = 1660;
const ladle = (c, p) => { limb(c, p.hx, p.hy, p.hx + 20, p.hy - 120, 8, '#8a5a2a'); ell(c, p.hx + 24, p.hy - 132, 26, 16, '#aab4bf') };
const pot = (c, x, y, s = 1) => { c.save(); c.translate(x, y); c.scale(s, s); ell(c, 0, -60, 90, 70, '#5a5a66'); rect(c, -70, -120, 140, 20, '#4a4a56'); for (let i = 0; i < 3; i++) { const p = ((TNOW * 0.6 + i / 3) % 1); circ(c, -30 + i * 30, -140 - p * 80, 14 * (1 - p) + 4, 'rgba(255,255,255,' + (0.5 * (1 - p)) + ')') } c.restore() };
const hall = (c, t, dark = 0) => { palace(c, null, 1); if (dark) dim(c, dark, '5,3,10'); lamp(c, 160, 1500, t); lamp(c, 920, 1500, t) };
const EPI = {
  ep: 28, title: 'कीचक वध', sub: 'जब रसोइया बना योद्धा', pill: 'भीम · भाग 3', next: 'दुर्योधन का अंत',
  qWho: ['bhima', 'draupadi'], endWho: 'bhima',
  heads: ['अज्ञातवास', 'नए भेस', 'घमंडी कीचक', 'अपमान', 'द्रौपदी के आँसू', 'भीम की योजना', 'आधी रात', 'कुश्ती', 'रहस्य'],
  hl: ['रसोइया', 'भीम', 'असली रूप', 'अज्ञातवास', 'विराट', 'महल', 'भेस', 'बल्लभ', 'द्रौपदी', 'सैरंध्री', 'कीचक', 'सेनापति', 'घमंडी', 'परेशान', 'नृत्यशाला', 'अँधेरे', 'कुश्ती', 'हैरान'],
  titleScene(c, lt, t, sp) {
    hall(c, t, 0.3); zoom(c, lt, sp.d, 0.06, 540, 1300);
    fig(c, { who: 'bhima', x: 540, y: GY, s: 1.25, dir: 1, t, angry: true, smile: false, aura: 0.35, auraCol: '255,140,80', armN: { u: 40, f: -20 }, armF: { u: 140, f: 200 } });
  },
  scenes: [
    // p1 year of hiding: the Pandavas live in disguise in King Virata's palace
    (c, lt, t, sp) => {
      palace(c, null, 0); zoom(c, lt, sp.d, 0.05); throne(c, 540, 1500, 0.9);
      fig(c, { who: 'virat', x: 540, y: 1530, s: 0.9, dir: 1, t, seated: true, smile: true });
      fig(c, { who: 'yudhi', x: 200, y: GY, s: 0.85, dir: 1, t, smile: true, ov: { head: 'bun' } }); fig(c, { who: 'bhimaCook', x: 880, y: GY, s: 0.85, dir: -1, t, smile: true });
    },
    // p2 Bhima becomes the cook Ballabh, Draupadi the maid Sairandhri
    (c, lt, t, sp) => {
      palace(c, null, 0); zoom(c, lt, sp.d, 0.05);
      pot(c, 330, 1640, 1.0); fig(c, { who: 'bhimaCook', x: 230, y: GY, s: 1.0, dir: 1, t, smile: true, armN: { u: 30, f: -40 }, propN: ladle });
      const d = eOut(seg(t, K(sp, 1), K(sp, 1) + 0.6));
      fig(c, { who: 'draupadi', x: 790, y: GY, s: 1.0, dir: -1, t, smile: true, alpha: d, ov: { sari: '#9a7a5a', top: '#6a5a4a' } });
    },
    // p3 the queen's brother Kichaka, commander, very arrogant
    (c, lt, t, sp) => {
      palace(c, null, 0); zoom(c, lt, sp.d, 0.06, 540, 1200);
      fig(c, { who: 'kichaka', x: 540, y: GY, s: 1.25, dir: 1, t, smile: true, eyesClosed: t > K(sp, 1), headTilt: -6, armN: { u: 150, f: 20 }, armF: { u: 30, f: 160 } });
    },
    // p4 he begins to harass Draupadi every day
    (c, lt, t, sp) => {
      palace(c, null, 0); zoom(c, lt, sp.d, 0.05);
      const p = eOut(seg(lt, 0, sp.d));
      fig(c, { who: 'kichaka', x: lerp(740, 640, p), y: GY, s: 1.1, dir: -1, t, smile: true, mouth: talk(t), armN: { u: -10, f: -30 } });
      fig(c, { who: 'draupadi', x: lerp(330, 250, p), y: GY, s: 1.0, dir: 1, t, sad: true, smile: false, ov: { sari: '#9a7a5a', top: '#6a5a4a' }, armN: { u: -30, f: -80 } });
    },
    // p5 in tears, Draupadi goes to Bhima at night
    (c, lt, t, sp) => {
      hall(c, t); zoom(c, lt, sp.d, 0.05);
      fig(c, { who: 'draupadi', x: 330, y: GY, s: 1.0, dir: 1, t, sad: true, tears: true, ov: { sari: '#9a7a5a', top: '#6a5a4a' } });
      fig(c, { who: 'bhimaCook', x: 760, y: GY, s: 1.05, dir: -1, t, sad: t < K(sp, 1), angry: t > K(sp, 1), smile: false });
    },
    // p6 Bhima: call Kichaka to the dance hall, leave the rest to me
    (c, lt, t, sp) => {
      hall(c, t); zoom(c, lt, sp.d, 0.06, 760, 1200);
      fig(c, { who: 'draupadi', x: 280, y: GY, s: 0.95, dir: 1, t, sad: true, ov: { sari: '#9a7a5a', top: '#6a5a4a' } });
      fig(c, { who: 'bhimaCook', x: 740, y: GY, s: 1.15, dir: -1, t, angry: true, smile: false, mouth: talk(t), armN: { u: -10, f: -60 } }); anger(c, 820, 900, 1.2);
    },
    // p7 at midnight Kichaka arrives — Bhima waits in the dark
    (c, lt, t, sp) => {
      hall(c, t, 0.45);
      fig(c, { who: 'kichaka', x: lerp(1000, 720, eOut(seg(lt, 0, 1.6))), y: GY, s: 1.0, dir: -1, t, smile: true, walk: t * 8 });
      fig(c, { who: 'bhima', x: 300, y: 1530, s: 1.0, dir: 1, t, seated: true, angry: true, smile: false, alpha: 0.35 + 0.65 * seg(t, K(sp, 1), K(sp, 1) + 0.8) });
    },
    // p8 a fierce wrestling bout — Bhima ends Kichaka
    (c, lt, t, sp) => {
      hall(c, t, 0.35); shake(c, t, sp.t0, K(sp, 1) + 0.6, 10);
      const fall = eOut(seg(t, K(sp, 1), K(sp, 1) + 0.9));
      fig(c, { who: 'kichaka', x: 1000, y: GY, s: 0.95, dir: -1, t, rot: 85 * fall, angry: fall < 0.5, eyesClosed: fall > 0.5, smile: false, armN: { u: -20, f: -40 } });
      fig(c, { who: 'bhima', x: fall > 0.5 ? 200 : 520, y: GY, s: 1.1, dir: 1, t, angry: fall < 0.5, smile: fall > 0.5, armN: { u: -20 + Math.sin(t * 8) * 20, f: -30 }, armF: { u: -10, f: -40 } });
    },
    // p9 next morning the palace is stunned — no one knows who did it
    (c, lt, t, sp) => {
      palace(c, null, 0); zoom(c, lt, sp.d, 0.04);
      fig(c, { who: 'virat', x: 300, y: GY, s: 0.95, dir: 1, t, smile: false, mouth: 0.9 });
      fig(c, { who: 'kripa', x: 760, y: GY, s: 0.9, dir: -1, t, smile: false, mouth: 0.7, ov: { low: '#c8a03a' } });
      c.save(); c.font = '400 150px R'; c.fillStyle = GOLD; c.textAlign = 'center'; c.fillText('?', 300 + Math.sin(t * 3) * 8, 860); c.fillText('?', 760, 880 + Math.sin(t * 3) * 8); c.restore();
      fig(c, { who: 'bhimaCook', x: 540, y: 1560, s: 0.7, dir: 1, t, smile: true, eyesClosed: true });
    },
  ],
  cover(c) {
    hall(c, 2, 0.3); fig(c, { who: 'kichaka', x: 800, y: 1700, s: 1.0, dir: -1, t: 2, smile: true });
    fig(c, { who: 'bhima', x: 330, y: 1700, s: 1.2, dir: 1, t: 2, angry: true, smile: false, aura: 0.35, auraCol: '255,140,80', armN: { u: 40, f: -20 } });
  },
};
