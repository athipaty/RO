// Every hat has a picture of its own: no two head items share an icon, and none is a bare head
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Hatter', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(400);
    const r = await g.ev(() => { const ids = Object.keys(ITEMS).filter(id => ITEMS[id].type === 'head'), seen = {};
      for (const id of ids) { const u = itemIconURL(id); (seen[u] = seen[u] || []).push(id); }
      const same = Object.values(seen).filter(a => a.length > 1).map(a => a.join('+'));
      // a bare head: draw the icon base with no hat, and compare
      const bare = (() => { const k = '__barehat'; ITEMS[k] = { name: 'x', type: 'head', col: '#888', g: '^' }; const u = itemIconURL(k); delete ITEMS[k]; return u; })();
      return { n: ids.length, same, bare: ids.filter(id => itemIconURL(id) === bare) }; });
    t.ok(!r.same.length, `all ${r.n} hats have their own picture` + (r.same.length ? ': same ' + r.same.join(', ') : ''));
    t.ok(!r.bare.length, 'no hat shows a bare head' + (r.bare.length ? ': ' + r.bare.join(', ') : ''));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
