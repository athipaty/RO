// (v2.3.300) the whole picture comes back: when the phone wipes the game's stored pictures (seen on an iPhone as a plain
// green field with only the buttons), a tiny test picture notices and everything is drawn again; a broken position is mended
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Blank', newRoom());
  try {
    await g.ev(() => enterZone('meadow')); await wait(1500);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); const z = Z, before = BG.wipes;
      // the phone wipes everything: the canary, the ground and the forest past the edge
      BG.cv.getContext('2d').clearRect(0, 0, 4, 4); const old = z._iso; old.getContext('2d').clearRect(0, 0, old.width, old.height); const off = z._off;
      for (let i = 0; i < 40 && BG.wipes === before; i++) await w(250);
      await w(400); return { fixed: BG.wipes > before, why: BG.why, newGround: z._iso !== old && !!(z._iso && z._iso.width), newOff: z._off !== off }; });
    t.ok(r.fixed && r.newGround && r.newOff, `a wiped picture is noticed within a few seconds and everything is drawn again (${JSON.stringify(r)})`);
    const n = await g.ev(async () => { P.x = NaN; P.y = NaN; await new Promise(r => setTimeout(r, 300)); return { x: Number.isFinite(P.x) && Number.isFinite(P.y), cam: Number.isFinite(camX) && Number.isFinite(camY) }; });
    t.ok(n.x && n.cam, 'a broken position (not a number) is put back on the map, with the camera');
  } finally { await g.browser.close(); }
};
