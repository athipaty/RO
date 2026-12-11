// (v2.3.309, owner request) the server's helper bots (routes/embervale/worldbots.js): the server marks their updates
// bot:1 and their names end in (bot). The game shows them, counts them in "N online" (v2.3.310) but leaves out the chat's
// "is online" / level-up lines, and lists them last in the online list as helpers without Invite/Trade/Duel buttons.
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Watcher', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(800);
    const r = await g.ev(async () => {
      const w = ms => new Promise(r => setTimeout(r, ms)), pres = (n, extra) => ({ v: 1, n, c: 'warden', z: zoneId, x: P.x + 80, y: P.y, lv: 6, lk: [1, 2, 3, 4], ts: Date.now(), ...extra });
      const room0 = NET.room; NET.room = NET.room || { fake: true, presence() { return Promise.resolve(); }, onPeers() {} };
      const logN = () => document.querySelectorAll('#log div').length, l0 = logN();
      ingest({ peer: 'b1', presence: pres('Mira (bot)', { bot: 1 }) }); ingest({ peer: 'b2', presence: pres('Kade (bot)', { bot: 1 }) });
      const botLines = logN() - l0;
      ingest({ peer: 'h1', presence: pres('RealPal', {}) });
      updateWho(); const badge = document.getElementById('onlineBadge').textContent;
      const rows = [...document.querySelectorAll('#whoList .who')].map(d => d.textContent);
      ingest({ peer: 'b1', presence: pres('Mira (bot)', { bot: 1, lv: 7 }) }); await w(200);
      const lvLine = [...document.querySelectorAll('#log div')].some(d => /Mira \(bot\) reached/.test(d.textContent));
      const bot = NET.others.get('b1').bot, human = NET.others.get('h1').bot; NET.room = room0; NET.others.clear();
      return { botLines, badge, rows, lvLine, bot, human };
    });
    t.ok(r.bot === true && r.human === false, 'an update marked bot:1 is a helper bot; others are players');
    t.ok(/● 4 online/.test(r.badge), `bots are counted in the online number (${r.badge})`);
    t.ok(r.botLines === 0 && !r.lvLine, 'no "is online" or level-up chat lines for bots');
    const last = r.rows.slice(-2).join(' | ');
    t.ok(/Mira \(bot\)/.test(last) && /Helper bot/.test(last) && /RealPal/.test(r.rows.join(' ')) && !/Invite|Trade|Duel/.test(last), `the online list shows bots last, as helpers (${last.slice(0, 160)})`);
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
