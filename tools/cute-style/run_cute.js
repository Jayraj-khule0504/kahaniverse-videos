// node run_cute.js EP preview t1,t2 | video | cover
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const fs = require('fs'), path = require('path');
(async () => {
  const [ep, mode, a1] = process.argv.slice(2); const D = path.join(__dirname, '..', 'build', 'cute' + ep);
  const data = JSON.parse(fs.readFileSync(path.join(D, 'data.json')));
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', e => { console.error('PAGEERR', e.message); process.exit(1); });
  await page.goto('file://' + path.join(__dirname, 'page_cute.html'));
  await page.addScriptTag({ content: 'window.DATA=' + JSON.stringify(data) + ';' });
  await page.addScriptTag({ content: fs.readFileSync(path.join(__dirname, 'engine_cute.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, 'ep' + ep + '_cute.js'), 'utf8') });
  await page.evaluate(() => window.ready);
  const grab = async (expr, q = 0.94) => Buffer.from((await page.evaluate(([e, qq]) => { eval(e); return document.getElementById('c').toDataURL('image/jpeg', qq); }, [expr, q])).split(',')[1], 'base64');
  if (mode === 'preview') { const ts = a1 ? a1.split(',').map(Number) : (() => { const r = []; for (const c of data.caps) r.push(+((c.t0 + c.t1) / 2).toFixed(2)); r.push(data.dur - 1); return r })(); fs.mkdirSync(path.join(D, 'prev'), { recursive: true }); let i = 0; for (const t of ts) fs.writeFileSync(path.join(D, 'prev', `p${String(i++).padStart(2, '0')}.jpg`), await grab(`render(${t})`, 0.8)); }
  else if (mode === 'cover') fs.writeFileSync(path.join(D, 'cover.jpg'), await grab('renderCover()', 0.92));
  else if (mode === 'video') {
    const FPS = 30, N = Math.round(data.dur * FPS);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-i', path.join(D, 'mix.m4a'), '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-c:a', 'copy', '-t', String(data.dur), '-movflags', '+faststart', path.join(D, 'video.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < N; i++) { const buf = await grab(`render(${(i / FPS).toFixed(4)})`); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  await browser.close();
})();
