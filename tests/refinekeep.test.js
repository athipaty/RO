// v2.3.174: a failed refine past +4 no longer destroys the piece: it slips back one level, keeping its sigils
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Refy', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {}; P.tut = 'done'; P.gold = 1e7;
      const sm = Z.npcs.find(n => n.role === 'smith'); P.x = sm.x + 40; P.y = sm.y + 40;
      const wid = Object.keys(ITEMS).find(k => ITEMS[k].type === 'weapon' && ITEMS[k].slots >= 1);
      const e = { id: wid, uid: 9901, s: Array(ITEMS[wid].slots).fill(null), r: 6 }; e.s[0] = 'hopper_sig'; P.eq.weapon = e;
      giveItem(refineMat(wid), 5); openPanel('smith'); await sleep(50);
      out.warn = /drops (1|one) level|ลดลง 1 ขั้น/.test(document.getElementById('panel').textContent);
      const real = Math.random; Math.random = () => 0.999; doRefine('eq:weapon'); doRefine('eq:weapon'); Math.random = real; await sleep(4000); // (v2.3.470) a risky refine holds its breath before the answer
      out.still = P.eq.weapon === e; out.r = e.r; out.sig = e.s[0];
      out.log = [...document.querySelectorAll('#log div')].map(d => d.textContent).filter(x => /refine failed/.test(x)).pop();
      return out; });
    t.ok(r.warn, 'the smith says a failure drops one level');
    t.ok(r.still && r.r === 5 && r.sig === 'hopper_sig', `a failed +7 attempt leaves the piece at +5... (+${r.r}), sigils kept`);
    t.ok(/slipped back/.test(r.log || ''), 'the log says it slipped back: ' + r.log);
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
