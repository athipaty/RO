// v2.3.213: the Cleric line can hunt alone at high level: holy hurts holy monsters a little (a quarter, not nothing),
// and from Lv 60 a Cleric-line hero with no party deals +20% (Lv 60) to +40% (Lv 90+) damage; other jobs are unchanged
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Solo', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => { const m = { d: MOBS.starshard }, out = { hh: elemMult('holy', 'holy'), ss: elemMult('shadow', 'shadow'), hs: elemMult('holy', 'shadow'), ff: elemMult('fire', 'fire') };
      const base = j => { P.cls = j; return +sizeRaceMult(m, 'mag').toFixed(3); };
      P.lv = 50; P.cls = 'warden'; const w50 = sizeRaceMult(m, 'mag');
      P.lv = 50; out.c50 = base('starseer') / w50; P.lv = 60; out.c60 = base('dawnknight') / w50; P.lv = 75; out.c75 = base('templar') / w50; P.lv = 99; out.c99 = base('cleric') / w50;
      out.w99 = base('tempestsage') / w50;
      SOC.party = { id: 'x', leader: 'a', members: [{ peer: 'a' }, { peer: 'b' }] }; out.party = base('starseer') / w50; SOC.party = null;
      for (const k in out) out[k] = Math.round(out[k] * 100) / 100; return out; });
    t.ok(r.hh === .25 && r.ss === .25 && r.hs === 2 && r.ff === .25, 'holy on holy and shadow on shadow do a quarter, like other elements on themselves ' + JSON.stringify(r));
    t.ok(r.c50 === 1 && r.c60 === 1.2 && r.c75 === 1.3 && r.c99 === 1.4, 'a Cleric-line hero alone deals +20% at Lv 60, +30% at Lv 75, +40% at Lv 90 and up (nothing below Lv 60)');
    t.ok(r.w99 === 1 && r.party === 1, 'other jobs, and a Cleric in a party, are unchanged');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
