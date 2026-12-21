'use strict';
/* boot: build every scene, the global overlays, then flag READY for the renderer */
async function boot() {
  const faces = ['500 40px Cairo', '600 40px Cairo', '700 40px Cairo', '800 40px Cairo', '900 40px Cairo',
                 '500 40px Tajawal', '700 40px Tajawal', '800 40px Tajawal'];
  await Promise.all(faces.flatMap(f => [document.fonts.load(f, 'نص عربي'), document.fonts.load(f, '0123:')]));
  for (const build of (window.BUILDERS || [])) build();
  // film grain tile (deterministic noise)
  const cv = document.createElement('canvas'); cv.width = cv.height = 400; const cx = cv.getContext('2d');
  const img = cx.createImageData(400, 400);
  for (let i = 0; i < img.data.length; i += 4) { const v = Math.floor(rnd(i * .37 + 1) * 255); img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
  cx.putImageData(img, 0, 0); GRAIN = document.getElementById('grain'); GRAIN.style.backgroundImage = `url(${cv.toDataURL()})`;
  window.TOTAL = TIMELINE.total; window.SFX_SHEET = SFX; window.CUES = CUE_LOG;
  renderAt(0); window.READY = true;
}
window.BUILDERS = window.BUILDERS || [];
window.addEventListener('load', boot);
