// The gift button, the region card and the achievement card at the top centre never cover each other (js/topstack.js).
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Stack', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    await g.page.setViewport({ width: 1200, height: 760, deviceScaleFactor: 1 });
    await g.ev(() => { P.lv = 60; S = computeStats(); achCheck = () => {}; });
    const shown = () => g.ev(() => ['giftPill', 'launchPill', 'backPill', 'zoneCard', 'achToast'].map(id => [id, document.getElementById(id)]).filter(([id, e]) => e && e.getClientRects().length && (!/zoneCard|achToast/.test(id) || e.classList.contains('show')))
      .map(([id, e]) => { const b = e.getBoundingClientRect(); return [id, Math.round(b.top), Math.round(b.bottom)]; }).sort((a, b) => a[1] - b[1]));
    const waitFor = async id => { for (let i = 0; i < 50; i++) { if (await g.ev(id => { const e = document.getElementById(id); return !!e && e.classList.contains('show'); }, id)) { await wait(600); return true; } await wait(200); } return false; };
    const apart = r => r.length >= 2 && r.some(x => /Pill/.test(x[0])) && r.every((x, i) => !i || x[1] >= r[i - 1][2]);
    await wait(1500);
    await g.ev(() => { P.visited = P.visited.filter(z => z !== 'woods'); enterZone('woods'); });
    const z = await waitFor('zoneCard') && await shown(); t.ok(z && apart(z), 'the region card opens under the gift button ' + JSON.stringify(z));
    await g.ev(() => achToast('Battle-Tested', 'Veteran', 1500));
    const a = await waitFor('achToast') && await shown(); t.ok(a && apart(a), 'so does the achievement card ' + JSON.stringify(a));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
