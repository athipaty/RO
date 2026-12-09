// v2.3.147: the Library's Equipment tab takes several abilities at once, shows map-set text in full and labels set pieces
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('GearAb', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(400); const out = {};
      CODEX.tab = 'gear'; CODEX.gab = 'all'; CODEX.gsort = 'lv'; openPanel('library'); await sleep(100);
      PANEL_ACTS.gxslot('head'); PANEL_ACTS.gxsrc('all'); PANEL_ACTS.gxab('agi'); await sleep(50);
      const names = () => [...document.querySelectorAll('#panel .gxcard .nm')].map(e => e.textContent);
      const one = names().length; PANEL_ACTS.gxab('hit'); await sleep(50); const both = names();
      out.narrow = one > both.length && both.length > 0 && both.every(n => { const id = Object.keys(ITEMS).find(k => ITEMS[k].name === n); return gearStat(ITEMS[id], 'agi') && gearStat(ITEMS[id], 'hit'); });
      out.sorts = [...document.querySelectorAll('#panel [data-act="gxsort"]')].map(b => b.textContent).filter(s => /^Most (AGI|HIT)$/.test(s)).length;
      PANEL_ACTS.gxsort('stat:agi'); await sleep(50); const ags = both.length ? names().map(n => gearStat(ITEMS[Object.keys(ITEMS).find(k => ITEMS[k].name === n)], 'agi')) : [];
      out.sorted = ags.every((v, i) => !i || ags[i - 1] >= v);
      const card = [...document.querySelectorAll('#panel .gxcard')].find(c => /Breezeleaf Circlet/.test(c.textContent));
      out.rcLabel = !!card && /Map Set · forged by Brannoc/.test(card.textContent) && !/Quests, festivals/.test(card.textContent);
      out.full = !!card && /Windrunner/.test(card.querySelector('.gxhead>.grow>.ds').textContent);
      PANEL_ACTS.gxab('hit'); await sleep(50); out.removed = CODEX.gab === 'agi' && names().length === one;
      PANEL_ACTS.gxab('all'); await sleep(50); out.cleared = CODEX.gab === 'all' && !/^stat/.test(CODEX.gsort);
      PANEL_ACTS.gxsrc('forge'); await sleep(50); out.forgeHas = names().includes('Breezeleaf Circlet');
      closePanel(); return out; });
    t.ok(r.narrow, 'picking AGI then HIT shows only gear with both');
    t.ok(r.sorts === 2 && r.sorted, 'each picked ability gets its own "Most ..." sort, and it sorts by that ability');
    t.ok(r.rcLabel && r.forgeHas, 'map-set pieces are labelled "Map Set · forged by Brannoc" and listed under Forge');
    t.ok(r.full, 'the card text includes the set bonus and power');
    t.ok(r.removed && r.cleared, 'tapping an ability again removes it; All clears them');
  } finally { await A.close(); }
};
