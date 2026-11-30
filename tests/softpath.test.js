// (v1.99.0) dirt paths fade into the grass (no hard square edge), and the grass shades blend instead of showing squares
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Softy', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(() => { const z = getZone('town'), W = z.w, T = TILE, keep = { img: z.img, mini: z.mini, objs: z.objs }; renderZone(z, null); const c = z.img.getContext('2d'); const img = z.img; Object.assign(z, keep); let found = null;
      for (let y = 2; y < z.h - 2 && !found; y++) for (let x = 2; x < W - 3; x++) { const i = y * W + x;
        if (z.t[i] === 0 && z.t[i + 1] === 1 && z.t[i + 2] === 1 && z.t[i - 1] === 0 && z.t[i - W] === 0 && z.t[i + W] === 0) { found = [x, y]; break; } }
      if (!found) return { none: true };
      const [x, y] = found, d = c.getImageData((x - 1) * T, y * T + 16, T * 3, 1).data, px = []; for (let k = 0; k < T * 3; k++) px.push([d[k * 4], d[k * 4 + 1], d[k * 4 + 2]]);
      const greenish = p => p[1] > p[0] + 10, steps = []; for (let k = 1; k < px.length; k++) steps.push(Math.abs(px[k][0] - px[k - 1][0]) + Math.abs(px[k][1] - px[k - 1][1]) + Math.abs(px[k][2] - px[k - 1][2]));
      return { at: found, startGreen: greenish(px[0]), endDirt: !greenish(px[px.length - 1]), maxJump: Math.max(...steps) }; });
    t.ok(r.none || (r.startGreen && r.endDirt && r.maxJump < 60), `grass fades into the dirt path over several pixels (${JSON.stringify(r)})`);
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
