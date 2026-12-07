// (v2.3.109, user report) phone held sideways: the Waystone Shard window fits the screen, map and Go button both in view
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Way', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    for (const [w, h] of [[870, 396], [740, 340]]) {
      await A.page.setViewport({ width: w, height: h });
      const r = await A.ev(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; document.body.classList.add('touchui');
        P.visited = Object.keys(ZONES); WSMAP.sel = Object.keys(ZONES).find(k => ZONES[k].name === 'Starfall Expanse'); P.lv = 95; giveItem('waystone', 1); openPanel('waystone'); await sleep(500);
        const b = e => e.getBoundingClientRect(), go = b(panel.querySelector('#wsDet [data-act="waygo"]')), map = b(panel.querySelector('.wsmscroll'));
        const out = { m: [map.top, map.bottom, go.top, go.bottom, innerHeight], fit: panel.scrollHeight <= panel.clientHeight + 1, go: go.bottom <= innerHeight - 8 && go.top > 40, map: map.bottom <= innerHeight - 8 };
        closePanel(); return out; });
      t.ok(r.fit && r.go && r.map, `${w}x${h}: both sides fit, the Go button is in view ` + JSON.stringify(r));
    }
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
