// The world bosses' new levels, places and gear (v2.3.786): js/data.js, js/bossgear.js, js/worldgear.js, js/bosses.js
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Wbgear', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => { const o = {}, W = Object.values(MOBS).filter(m => m.world);
      o.at = W.map(m => [m.id, m.lv, m.world, m.enrage].join(' ')).sort().join('|');
      const L = { motherrose: 5, tyrantplate: 10, tyrantrobe: 10, rimeblade: 15, rimeaxew: 15, rimedagger: 15, rimemace: 15, rimebow: 15, rimestaff: 15 };
      o.marks = Object.entries(L).every(([id, n]) => ITEMS[id] && BC_BY[id] && BC_BY[id].marks === n && MOBS[BC_BY[id].boss].world);
      o.rose = ITEMS.motherrose.b.maxhp === 250; o.old = BC_BY.frostcap.marks === 5; o.kinds = [...new Set(Object.keys(L).filter(id => /^rime/.test(id)).map(id => ITEMS[id].wt))].length;
      const top = {}; for (const [id, i] of Object.entries(ITEMS)) if (i.type === 'weapon' && !L[id] && !i.radiant) top[i.wt] = Math.max(top[i.wt] || 0, i.wt === 'wand' ? i.matk || 0 : i.atk || 0);
      o.best = Object.keys(L).filter(id => ITEMS[id].type === 'weapon').every(id => { const i = ITEMS[id]; return (i.wt === 'wand' ? i.matk : i.atk) > top[i.wt]; });
      o.art = Object.keys(L).every(id => ['tyrantplate', 'tyrantrobe'].includes(id) || typeof IV.art[id] === 'function') && Object.keys(L).every(id => !!itemIconURL(id));
      // the HP the server says; one more fighter: the same share left
      enterZone('glacier'); mobs.length = 3; const host = h => ({ wb: { t: 'rimeheart', i: 3, s: [500, 500, 800, 8], h } });
      syncWorldBoss(host(1800000), 3); o.one = wbMob.d.hp === 1800000 && Math.round(wbMob.hp) === 1440000; syncWorldBoss(host(3060000), 3); o.two = wbMob.d.hp === 3060000 && Math.round(wbMob.hp) === 2448000 && MOBS.rimeheart.hp === 1800000;
      dropWorldBoss(); syncWorldBoss({ wb: { t: 'rimeheart', i: 3, s: [500, 500, 1000, 0] } }, 3); o.oldsrv = wbMob.d.hp === 1800000;
      const n = bcMarks('rimeheart'); mvpWin(wbMob); o.mvp = bcMarks('rimeheart') === n + 1; dropWorldBoss();
      P.lv = 20; onWorldBoss({ k: 'up', b: 'rimeheart', z: 'glacier', left: 1200 }); const txt = document.getElementById('log').textContent; o.said = /Rimeheart Colossus \(Lv 90\)/.test(txt); o.warn = /เลเวลสูงกว่าคุณมาก|far above your level/.test(txt); o.txt = txt.slice(-260);
      return o; });
    t.ok(r.at === 'dunetyrant 60 steppe 0.5|rimeheart 90 glacier 0.5|thornmother 24 woods 0.5', 'levels, places and rage line: ' + r.at);
    t.ok(r.marks && r.old && r.rose, 'nine new pieces forge from 5, 10 or 15 marks; the older ones still ask 5');
    t.ok(r.kinds === 6 && r.best, 'a Lv 90 weapon of all six kinds, each the strongest of its kind');
    t.ok(r.art, 'every piece has a picture');
    t.ok(r.one && r.two && r.oldsrv, 'its HP follows the server as fighters join, and the base stays as it is');
    t.ok(r.mvp, 'the MVP gets one more Boss Mark');
    t.ok(r.said && r.warn, 'the call says the level and warns a much weaker hero: ' + (r.said && r.warn ? 'yes' : r.txt));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
