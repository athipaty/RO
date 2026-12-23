// Founding a guild takes level 40, 500,000 gold and a Guild Seal: the checklist in the game, and the server's own check
// (needs a local game server: EMBER_SERVER). And the cart window saying what is missing.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Seal', newRoom(), { zone: 'town', ...(process.env.EMBER_SERVER ? {} : { server: 'http://127.0.0.1:9' }) });
  try {
    await wait(300);
    const c = await g.ev(() => { const o = {}; P.inv = []; P.gold = 100; delete P.cart; P.storage = [{ id: 'pelt', n: 9 }]; giveItem('sap', 25); giveItem('thorn', 8); giveItem('shell', 12); giveItem('tuft', 15); giveItem('pelt', 2);
      openPanel('smith'); PANEL_ACTS.smtab('cart'); const w = panel.querySelector('.ccwhy').textContent; o.why = /Lupe Pelt ×4/.test(w) && !/Sap/.test(w) && /700/.test(w) && /Storage.*Lupe Pelt ×9/.test(w); o.jobs = /Every job/.test(panel.textContent);
      closePanel(); P.x = 40; P.y = 40; openPanel('craft'); PANEL_ACTS.crafttab('cart'); o.tab = !!panel.querySelector('.ccboard') && /Brannoc the Smith in Hearthvale/.test(panel.textContent); giveItem('pelt', 4); P.gold = 5000; refreshPanel(); const b = panel.querySelector('[data-act="cartbuild"]'); o.far = b.disabled; PANEL_ACTS.cartbuild(); o.far = o.far && !P.cart;
      PANEL_ACTS.crafttab('forge'); o.back = !panel.querySelector('.ccboard') && !!panel.querySelector('.craftrow'); closePanel(); openPanel('smith'); PANEL_ACTS.smtab('cart'); o.none = !panel.querySelector('.ccwhy'); panel.querySelector('[data-act="cartbuild"]').click(); o.built = P.cartTier === 1; closePanel(); return o; });
    t.ok(c.why && c.jobs, 'the cart window lists what is missing, the gold, and what is in Storage ' + JSON.stringify(c));
    t.ok(c.tab && c.far && c.back, '/craft shows the Cart tab, but building needs a smith');
    t.ok(c.none && c.built, 'with everything in the bag nothing is missing and the cart is built');
    t.ok(await g.ev(() => { P.lv = 30; P.gold = 1e6; P.inv = []; const a = gfMissing().length; P.reborn = 1; const b = gfMissing().length; delete P.reborn; P.lv = 40; giveItem('guildseal', 1); return a === 2 && b === 1 && gfMissing().length === 0; }), 'level 40 or reborn, the gold, the seal');
    t.ok(await g.ev(() => !!itemIconURL('guildseal') && !MOBS.gatewarden.drops.some(d => d[0] === 'guildseal') && MOBS.ignarok.drops.some(d => d[0] === 'guildseal')), 'the seal has a picture and region bosses carry it');
    if (process.env.EMBER_SERVER) {
      const u = 'gs' + Math.random().toString(36).slice(2, 10), j = await (await fetch(process.env.EMBER_SERVER + '/api/embervale/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ username: u, password: 'secret1' }) })).json();
      await g.ev((tok, u) => { ACC.token = tok; ACC.username = u; NET.room.relogin(); }, j.token, u); await wait(1800);
      const stored = async () => { const r = await (await fetch(process.env.EMBER_SERVER + '/api/embervale/character?slot=0', { headers: { authorization: 'Bearer ' + j.token } })).json(); const p = (r.character || r).p || {}; return { gold: p.gold, seal: ((p.inv || []).find(e => e.id === 'guildseal') || {}).n || 0 }; };
      const nm = 'T' + Math.random().toString(36).slice(2, 8);
      // a changed game asks without the price in its save
      const tryIt = async set => { await g.ev(set); await g.ev(() => new Promise(r => mkAfterSave(r))); return g.ev(async n => { let m = null; const f = x => { m = x.error; }; SOCK.on('socialError', f); SOCK.emit('guildCreate', { name: n, emblem: [0, 0, 0], slot: CS.slot | 0 }); for (let i = 0; i < 70 && !m && !GD.g; i++) await new Promise(r => setTimeout(r, 100)); SOCK.off('socialError', f); return m; }, nm); };
      t.ok(/level 40/.test(await tryIt(() => { P.lv = 20; P.gold = 1e6; }) || ''), 'the server refuses a low level');
      t.ok(/Guild Seal/.test(await tryIt(() => { P.lv = 40; P.gold = 600000; P.inv = P.inv.filter(e => e.id !== 'guildseal'); }) || ''), 'and a hero without a seal');
      const s0 = await stored(); t.ok(s0.gold === 600000, 'with nothing taken ' + JSON.stringify(s0));
      await g.ev(n => { giveItem('guildseal', 2); openPanel('guild'); document.getElementById('gName').value = n; }, nm);
      if (process.env.SHOTS) { await g.page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 }); await wait(400); await g.page.screenshot({ path: process.env.SHOTS + '/gf.png' }); }
      await g.ev(() => panel.querySelector('[data-act="gcreate"]').click()); for (let i = 0; i < 60 && !(await g.ev(() => !!GD.g)); i++) await wait(150); await wait(1500);
      const me = await g.ev(() => ({ g: GD.g && GD.g.name, gold: P.gold, seal: (invFind('guildseal') || {}).n })), s1 = await stored();
      t.ok(me.g === nm && me.gold >= 100000 && me.gold < 200000 && me.seal === 1 && s1.gold >= 100000 && s1.gold <= me.gold && s1.seal === 1, 'a proper founding takes 500,000 gold and one seal, once ' + JSON.stringify([me, s1])); }
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.join());
  } finally { await g.close(); }
};
