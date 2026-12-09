// v2.3.147 desktop lag: the "was this picture wiped?" checks read pixels in a background worker, so a region change no
// longer waits for the graphics card (it froze Hearthvale's entry for ~1.7 s on a Ryzen laptop)
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Pix', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(800);
    const r = await g.ev(async () => {
      const c = document.createElement('canvas'); c.width = 300; c.height = 200; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(10, 10, 5, 5);
      const px = await pixRead([{ src: c, x: 12, y: 12 }, { src: c, x: 100, y: 100 }, { src: c, x: 0, y: 0, w: 300, h: 200, ow: 30, oh: 20 }]);
      return { worker: PIX.ok === true, painted: px[0][3], blank: px[1][3], small: px[2].length };
    });
    t.ok(r.worker, 'pixels are read by a background worker');
    t.ok(r.painted === 255 && r.blank === 0 && r.small === 30 * 20 * 4, 'it reads the right pixels, and shrinks a whole picture on request ' + JSON.stringify(r));
    // region changes: the building, ground and map-edge checks all go through the worker
    const z = await g.ev(async () => { const s0 = PIX.syncReads, r0 = PIX.reads, sleep = ms => new Promise(r => setTimeout(r, ms));
      enterZone('town'); await sleep(1600); enterZone('capital'); await sleep(1600);
      const e = [...BLD_CACHE.map.values()][0]; const mark = e ? (await pixRead([{ src: e.c, x: e.cx, y: e.cy }]))[0][3] : -1;
      const ok = await gkBlankSoon(Z);
      return { reads: PIX.reads - r0, sync: PIX.syncReads - s0, mark, groundBlank: ok, off: Z._off && Z._off.col }; });
    t.ok(z.reads > 2 && z.sync === 0, 'entering Hearthvale and Aurelmark reads pixels only in the background ' + JSON.stringify(z));
    t.ok(z.mark > 0, 'each building picture carries its marker pixel, so the wipe check passes on a healthy picture');
    t.ok(z.groundBlank === false && /^rgba/.test(z.off || ''), 'the ground is seen as healthy and the edge of the map gets the ground colour');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
