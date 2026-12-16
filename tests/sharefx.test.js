// (v2.3.312, owner request) js/sharefx.js: other heroes' skills and refines are seen (and heard) by everyone nearby.
// A skill use goes out as sc (numbered), a refine as rf; the others draw the skill's name and effect over that hero,
// and play the anvil show. What a hero did before you met them is skipped.
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Watcher', newRoom(), { server: 'http://127.0.0.1:9', zone: 'meadow' });
  try {
    await wait(800);
    const r = await g.ev(async () => {
      const w = ms => new Promise(r => setTimeout(r, ms));
      const m = mobs.find(x => !x.dead) || mobs[0];
      const pres = extra => ({ v: 1, n: 'Pal', c: 'warden', z: zoneId, x: P.x + 60, y: P.y, lv: 30, lk: [1, 2, 3, 4], ts: Date.now(), ...extra });
      const room0 = NET.room; NET.room = NET.room || { fake: true, presence() { return Promise.resolve(); }, onPeers() {} };
      const texts = []; const f0 = floatT; floatT = function (x, y, txt) { texts.push(txt); return f0.apply(this, arguments); };
      const sounds = []; const s0 = sfx; sfx = function (n) { sounds.push(n); return s0.apply(this, arguments); };
      // first sight: an old skill and an old refine are not replayed
      ingest({ peer: 'p1', presence: pres({ sc: [{ i: 3, k: 'cleave', m: m.idx }], rf: { i: 2, ok: 1, id: 'club', n: 4 } }) });
      const oldShown = texts.includes('Cleave') || RSHOW.others.size > 0;
      // a new skill use, then a new refine
      ingest({ peer: 'p1', presence: pres({ sc: [{ i: 3, k: 'cleave', m: m.idx }, { i: 4, k: 'cleave', m: m.idx }], rf: { i: 2, ok: 1, id: 'club', n: 4 } }) });
      const skillShown = texts.filter(x => x === 'Cleave').length;
      ingest({ peer: 'p1', presence: pres({ sc: [{ i: 4, k: 'cleave', m: m.idx }], rf: { i: 3, ok: 1, id: 'club', n: 5 } }) });
      const showOn = RSHOW.others.size === 1;
      await w(4000); // (v2.3.470) a risky refine holds its breath before the answer
      const burst = texts.includes('+5!'), strikes = sounds.filter(n => /^rsStrike/.test(n)).length, win = sounds.includes('rsWin');
      // my own skills go out
      const sc0 = NET.sc.length; P.target = m; m.hp = 1e7; P.cls = 'warden'; P.skills = { cleave: 5 }; S = computeStats(); P.sp = S.maxsp; P.cd = {}; P.x = m.x - 30; P.y = m.y;
      useSkill('cleave'); await w(300);
      const sent = NET.sc.length > sc0 && NET.sc[NET.sc.length - 1].k === 'cleave' && NET.sc[NET.sc.length - 1].m === m.idx;
      floatT = f0; sfx = s0; NET.room = room0; NET.others.clear(); RSHOW.others.clear(); P.cls = 'novice'; P.skills = {}; S = computeStats();
      return { oldShown, skillShown, showOn, burst, strikes, win, sent };
    });
    t.ok(!r.oldShown, 'a skill or refine from before you met is not replayed');
    t.ok(r.skillShown === 1, `a new skill use shows its name over that hero, once (${r.skillShown})`);
    t.ok(r.showOn && r.burst && r.strikes === 3 && r.win, `another hero's refine plays nearby: three strikes, the chime and +5! (show ${r.showOn}, strikes ${r.strikes}, chime ${r.win}, burst ${r.burst})`);
    t.ok(r.sent, 'my own skill use goes out with my presence (sc)');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
