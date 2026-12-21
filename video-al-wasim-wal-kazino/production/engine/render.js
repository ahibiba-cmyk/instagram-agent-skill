/* Renderer.
   node render.js shots  <out_dir> t1,t2,...          -> PNG stills (QA)
   node render.js video  <out.mp4> <t_start> <t_end>  -> H.264 1080p30 chunk (no audio)
   node render.js sfx    <out.json>                    -> sound-effect cue sheet + cue warnings
   node render.js layers <out.json>                    -> shot list: every scene and its layers (t0, t1) */
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs');
(async () => {
  const [mode, out, a, b] = process.argv.slice(2);
  const browser = await chromium.launch({ args: ['--disable-web-security', '--allow-file-access-from-files', '--font-render-hinting=none'] });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('PAGE ERROR', e.message));
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') console.error('console:', m.text()); });
  await page.goto('file://' + path.join(__dirname, 'index.html'));
  await page.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  const stage = await page.$('#stage');
  if (mode === 'shots') {
    fs.mkdirSync(out, { recursive: true });
    for (const t of a.split(',').map(Number)) {
      await page.evaluate(t => renderAt(t), t);
      await stage.screenshot({ path: path.join(out, `t${t.toFixed(2).padStart(7, '0')}.png`) });
    }
  } else if (mode === 'sfx') {
    const r = await page.evaluate(() => ({ sfx: window.SFX_SHEET, cues: window.CUES, total: window.TOTAL }));
    fs.writeFileSync(out, JSON.stringify(r, null, 1)); console.log('sfx', r.sfx.length, 'cue warnings', r.cues.length); r.cues.forEach(c => console.log(c));
  } else if (mode === 'layers') {
    const r = await page.evaluate(() => ({ scenes: SCENES.map(s => ({ id: s.id, t0: s.t0, t1: s.t1 })), layers: window.LAYERS || [] }));
    fs.writeFileSync(out, JSON.stringify(r, null, 1)); console.log('scenes', r.scenes.length, 'layers', r.layers.length);
  } else if (mode === 'video') {
    const fps = 30, f0 = Math.round(+a * fps), f1 = Math.round(+b * fps);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(fps), out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const t0 = Date.now();
    for (let f = f0; f < f1; f++) {
      await page.evaluate(t => renderAt(t), f / fps);
      const buf = await stage.screenshot({ type: 'jpeg', quality: 94 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if ((f - f0) % 300 === 0) console.log(path.basename(out), `${f - f0}/${f1 - f0}`, ((Date.now() - t0) / 1000).toFixed(0) + 's');
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  await browser.close();
})();
