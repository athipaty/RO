// v2.3.142: every set has a working Forge button, Brannoc sells recipes, and scrolls learn themselves
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('RcBuy', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(800); const out = {};
      enterZone('town'); await sleep(600); const sm = Z.npcs.find(n => n.role === 'smith'); P.x = sm.x + 40; P.y = sm.y + 40; out.smith = rcAtSmith();
      P.rcKnown = {}; P.gold = 100000; P.lv = 30;
      const pan = () => document.getElementById('panel');
      openPanel('craft'); PANEL_ACTS.crafttab('region'); await sleep(50);
      const buy = pan().querySelector('[data-act="rcbuy"][data-arg="rc_woods_h"]'); out.buyBtn = !!buy && !buy.disabled; out.price = rcRecipePrice('rc_woods_h');
      // the materials show even before you know the recipe
      out.needShown = !!pan().querySelector('.craftrow [data-item="' + Object.keys(RC_PIECE.rc_woods_h.r[2])[0] + '"]');
      const g0 = P.gold; PANEL_ACTS.rcbuy('rc_woods_h'); out.bought = [rcKnown('rc_woods_h'), g0 - P.gold]; await sleep(50); // measured at once: nothing else can change the gold in between
      // now a Forge button (the bug: sets after the first had none)
      for (const [id, k] of Object.entries(RC_PIECE.rc_woods_h.r[2])) giveItem(id, k);
      refreshPanel(); await sleep(50);
      const fb = pan().querySelector('[data-act="rcmake"][data-arg="rc_woods_h"]'); out.forgeBtn = !!fb && !fb.disabled;
      out.forgeAll = RC_SETS.every(s => pan().querySelector(`[data-arg="rc_${s.id}_h"]`));
      PANEL_ACTS.rcmake('rc_woods_h'); await sleep(50); out.forged = P.inv.some(e => e.id === 'rc_woods_h');
      closePanel();
      // a scroll in the bag is learned by itself
      giveItem('rcp_rc_woods_s'); await sleep(1500); out.auto = [rcKnown('rc_woods_s'), !P.inv.some(e => e.id === 'rcp_rc_woods_s')];
      // a scroll you already know stays (you can sell it)
      giveItem('rcp_rc_woods_s'); await sleep(1300); out.keep = P.inv.some(e => e.id === 'rcp_rc_woods_s');
      // away from the smithy you cannot buy
      enterZone('meadow'); await sleep(500); const g1 = P.gold; rcBuy('rc_woods_a'); out.away = !rcKnown('rc_woods_a') && P.gold === g1;
      return out; });
    t.ok(r.smith, 'standing at Brannoc\'s smithy');
    t.ok(r.buyBtn && r.needShown, `an unknown recipe has a "Buy recipe" button (${r.price} gold) and still shows what the piece needs`);
    t.ok(r.bought[0] && r.bought[1] === r.price, `buying learns the recipe on the spot (−${r.bought[1]} gold)`);
    t.ok(r.forgeBtn && r.forgeAll, 'every set has its Forge / Buy button, not only the first one');
    t.ok(r.forged, 'the bought recipe forges the piece');
    t.ok(r.auto[0] && r.auto[1], 'a picked-up recipe scroll is learned by itself');
    t.ok(r.keep, 'a scroll you already know stays in the bag');
    t.ok(r.away, 'recipes are only sold at the smithy');
  } finally { await A.close(); }
};
