// (v2.3.300) the whole picture comes back: when the phone wipes the game's stored pictures (seen on an iPhone as a plain
// green field with only the buttons), a tiny test picture notices and everything is drawn again; a broken position is mended
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Blank', newRoom());
  try {
    await g.ev(() => enterZone('meadow')); await wait(1500);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); const z = Z, before = BG.wipes;
      // the phone wipes everything: the canary, the ground and the forest past the edge
      BG.cv.getContext('2d').clearRect(0, 0, 4, 4);
      // (v2.3.547) and the pictures of trees, rocks and the like
      const pics = () => [...Object.values(SPR), ...Object.values(FL_SPR), ...Object.values(CL_SPR), ...Object.values(LW_SPR)].map(e => e && e.c).filter(c => c && c.width);
      const oldPics = new Set(pics()); for (const c of oldPics) c.getContext('2d').clearRect(0, 0, c.width, c.height);
      const old = z._iso; old.getContext('2d').clearRect(0, 0, old.width, old.height); const off = z._off;
      for (let i = 0; i < 40 && BG.wipes === before; i++) await w(250);
      await w(600);
      const now2 = pics(), fresh = now2.filter(c => !oldPics.has(c)), stale = now2.filter(c => oldPics.has(c)).length;
      const drawn = fresh.filter(c => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }).length;
      return { olds: oldPics.size, fresh: fresh.length, drawn, stale, fixed: BG.wipes > before, why: BG.why, newGround: z._iso !== old && !!(z._iso && z._iso.width), newOff: z._off !== off }; });
    t.ok(r.olds > 0 && r.stale === 0 && r.fresh > 0 && r.drawn === r.fresh, `trees, rocks and other kept pictures are drawn again too (${r.olds} wiped, ${r.fresh} redrawn, ${r.drawn} with paint, ${r.stale} still blank)`);
    t.ok(r.fixed && r.newGround && r.newOff, `a wiped picture is noticed within a few seconds and everything is drawn again (${JSON.stringify(r)})`);
    const n = await g.ev(async () => { P.x = NaN; P.y = NaN; await new Promise(r => setTimeout(r, 300)); return { x: Number.isFinite(P.x) && Number.isFinite(P.y), cam: Number.isFinite(camX) && Number.isFinite(camY) }; });
    t.ok(n.x && n.cam, 'a broken position (not a number) is put back on the map, with the camera');
  } finally { await g.browser.close(); }
};
