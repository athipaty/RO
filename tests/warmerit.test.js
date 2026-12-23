// The last minutes of the war, the points on the war bar and the stars card (js/warmerit.js), with the server's messages played by hand.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Merit', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    await wait(400);
    const r = await g.ev(() => { const h = {}, out = [], sock = { connected: true, on: (e, f) => (h[e] = h[e] || []).push(f), emit: (e, m) => out.push([e, m]) }, fire = (e, m) => (h[e] || []).forEach(f => f(m)); const old = GW.sock; guildwarAttach(sock);
      GD.g = { id: 'g1', name: 'Red', emblem: [1, 2, 3], members: [] }; const songs = [], mp = AU; const o = {}; enterZone('keep1', 'town');
      const st = x => ({ on: true, left: 170, holder: null, top: [], ...x });
      fire('gwState', st({})); o.oldServer = !WMR.known && !/★/.test(document.getElementById('gwBar').textContent);
      fire('gwState', st({ me: 42, rush: false })); o.pts = /★ 42/.test(document.getElementById('gwBar').textContent); o.noRush = !WMR.rush;
      fire('gwState', st({ me: 43, rush: true })); o.rush = WMR.rush && /x2/.test(document.getElementById('gwBar').textContent) && document.getElementById('gwEdge').classList.contains('on') && AU.want === 'boss';
      const res = { id: 'w1', pts: 87, parts: { ko: 20, ring: 60, mob: 7, warden: 0, heal: 0 }, medals: 18, won: true, stars: { ko: { name: 'Merit', guild: 'Red', emblem: [1, 2, 3], n: 2 }, ring: { name: '<b>x', guild: 'Blue', emblem: [0, 1, 2], n: 185 }, heal: null }, owner: { guildId: 'g1', name: 'Red', emblem: [1, 2, 3] } };
      fire('gwAnnounce', { k: 'end', owner: res.owner, pts: 100 }); o.over = !WMR.rush && !document.getElementById('gwEdge').classList.contains('on') && AU.want !== 'boss';
      fire('gwResult', res); fire('gwResult', res); const c = document.getElementById('gwCard'); o.medals = P.gwMedals; o.safe = !!c && !c.querySelector('.wmp b b') && /3:05/.test(c.textContent); o.ack = out.filter(x => x[0] === 'gwGot').length; o.saved = SAVE_EXTRA.includes('gwMedals') && SAVE_EXTRA.includes('gwRes'); GW.sock = old; return o; });
    t.ok(r.oldServer, 'an older server: nothing new shows');
    t.ok(r.pts && r.noRush, 'my points are on the war bar');
    t.ok(r.rush && r.over, 'the last minutes: x2, other music and a warm edge; all gone when the war ends ' + JSON.stringify(r));
    t.ok(r.medals === 18 && r.ack === 2 && r.saved, 'a result pays its medals once');
    t.ok(r.safe, 'the card shows the stars, names as plain text');
    if (process.env.SHOTS) for (const [n, w, h] of [['pc', 1200, 760], ['wide', 844, 390], ['tall', 390, 780]]) { await g.page.setViewport({ width: w, height: h, deviceScaleFactor: 2 }); await wait(900); await g.page.screenshot({ path: `${process.env.SHOTS}/wm_${n}.png` }); }
    for (const [w, h] of [[844, 390], [390, 780]]) { await g.page.setViewport({ width: w, height: h, deviceScaleFactor: 1 }); await wait(300);
      t.ok(await g.ev(() => { const c = document.querySelector('#gwCard .wmc'), b = c.querySelector('button').getBoundingClientRect(); return b.bottom <= innerHeight && c.getBoundingClientRect().width <= innerWidth && c.scrollWidth <= c.clientWidth + 1; }), `the card fits ${w}x${h}`); }
    await g.ev(() => document.querySelector('#gwCard button').click()); t.ok(await g.ev(() => !document.getElementById('gwCard')), 'and closes');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
