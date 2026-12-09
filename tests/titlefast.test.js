// v2.3.152: the front screen is lighter: the portrait redraws 25 times a second (not every frame) and the empty game
// canvas behind the menus is painted once, not every frame
const { openGame, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await openGame(newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(2500);
    const r = await g.ev(() => new Promise(res => { let look = 0, fills = 0; const dl = window.drawLookPreview; window.drawLookPreview = function () { look++; return dl.apply(this, arguments); };
      const ctx0 = document.getElementById('cv').getContext('2d'), fr = ctx0.fillRect; ctx0.fillRect = function () { fills++; return fr.apply(this, arguments); };
      let frames = 0; const f = () => { frames++; if (frames < 90) requestAnimationFrame(f); else { window.drawLookPreview = dl; ctx0.fillRect = fr; res({ look, fills, frames, sec: 0 }); } }; const t0 = performance.now(); requestAnimationFrame(f); }));
    t.ok(r.look < r.frames * .75 && r.look > 5, `the portrait is redrawn less often than every frame (${r.look} times in ${r.frames} frames)`);
    t.ok(r.fills === 0, `the empty game canvas is not repainted every frame (${r.fills} fills)`);
    // starting to play draws the world again
    const w = await g.ev(async () => { localStorage.clear(); document.getElementById('nameIn').value = 'Fast'; document.getElementById('newBtn').click(); await new Promise(r => setTimeout(r, 1200));
      const c = document.getElementById('cv'), x = c.getContext('2d').getImageData(c.width >> 1, c.height >> 1, 1, 1).data; return { running, idle: render.idle, px: [...x].slice(0, 3) }; });
    t.ok(w.running && w.idle === '' && w.px.some(v => v > 20), 'starting to play draws the world as before ' + JSON.stringify(w));
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
