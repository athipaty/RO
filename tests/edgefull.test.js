// v2.3.812: the black strip round the camera in the installed Android app: the first tap goes properly full screen
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Edge', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(400);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), out = { offHere: !EDGE.app }; let gap = 40, full = false, asked = 0;
      const set = (o, k, f) => Object.defineProperty(o, k, { configurable: true, get: f });
      set(screen, 'width', () => innerWidth); set(screen, 'height', () => innerHeight + (full ? 0 : gap)); if (innerWidth > innerHeight) { set(screen, 'height', () => innerHeight); set(screen, 'width', () => innerWidth + (full ? 0 : gap)); }
      set(document, 'fullscreenElement', () => full ? document.documentElement : null); document.documentElement.requestFullscreen = () => { asked++; full = true; document.dispatchEvent(new Event('fullscreenchange')); return Promise.resolve(); };
      out.gap = edgeGap(); out.browser = edgeGo(document.body) || asked; EDGE.app = true; EDGE.wait = 0;
      const i = document.createElement('input'); document.body.appendChild(i); i.focus(); out.typing = edgeGo(i); i.remove();
      gap = 0; out.nogap = edgeGo(cv); gap = 300; out.keyboard = edgeGo(cv); gap = 40; out.tap = edgeGo(cv); await w(50); out.full = full; out.again = edgeGo(cv);
      full = false; EDGE.wait = performance.now() + 60000; out.afterBack = edgeGo(cv); EDGE.wait = 0; out.later = edgeGo(cv); await w(50);
      const m = document.querySelector('meta[name="viewport"]'), c0 = m.content; set(screen, innerWidth > innerHeight ? 'width' : 'height', () => Math.max(innerWidth, innerHeight) + 40); edgeRefit(); const mid = m.content; await w(200); out.refit = mid !== c0 && m.content === c0 && /viewport-fit=cover/.test(c0); EDGE.app = false; return out; });
    t.ok(r.offHere && r.browser === 0, 'in a browser nothing changes');
    t.ok(r.gap === 40 && r.tap && r.full, 'in the app a tap with a 40 px strip goes full screen');
    t.ok(!r.nogap && !r.keyboard && !r.typing && !r.again, 'not without a strip, with the keyboard open, while typing, or twice');
    t.ok(!r.afterBack && r.later, 'Back out of full screen is respected for a while');
    t.ok(r.refit, 'a strip that is still there gets one more try');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
