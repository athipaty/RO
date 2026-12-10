// v2.3.194: Brannoc's 3 ore a day are per account (all heroes together), so a second hero cannot buy 3 more
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Orebuyer', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), out = {}, have = () => (invFind('emberore') || {}).n || 0;
      enterZone('town'); P.gold = 100000;
      // a guest: hero one buys 3, then another hero on the same device finds none left
      localStorage.removeItem('embervale.ore.v1'); let n0 = have();
      for (let i = 0; i < 4; i++) PANEL_ACTS.buyore('emberore');
      out.guest1 = have() - n0;
      const hero1 = P; P = { ...P, name: 'Second', oreBuy: undefined, inv: [] }; n0 = have();
      for (let i = 0; i < 3; i++) PANEL_ACTS.buyore('emberore');
      out.guest2 = have() - n0; out.guestLeft = oreLeft('emberore');
      // logged in: the server counts (a stand-in server here)
      const realApi = api, srv = { emberore: 0, glintstone: 0 }; let down = false, calls = 0;
      api = async (m, p, b) => { calls++; await w(20); if (down) throw Object.assign(new Error('x'), { status: 0 });
        if (m === 'GET' && p === '/ore') return { ...srv, max: 3 };
        if (m === 'POST' && p === '/ore/buy') { if (srv[b.id] >= 3) throw Object.assign(new Error('full'), { status: 409, body: { full: true, ...srv } }); srv[b.id]++; return { ok: true, ...srv }; }
        return realApi(m, p, b); };
      ACC.token = 'tok'; ACC.username = 'orefan';
      out.beforeFetch = oreLeft('emberore'); await w(80); out.afterFetch = oreLeft('emberore');
      n0 = have(); for (let i = 0; i < 4; i++) { PANEL_ACTS.buyore('emberore'); await w(50); }
      out.online1 = have() - n0; out.server = srv.emberore;
      P = hero1; n0 = have(); out.hero1Left = oreLeft('emberore');
      PANEL_ACTS.buyore('emberore'); await w(50); out.online2 = have() - n0;
      // the server says the stock is gone even when the game thought there was one left
      ORE_ACC.emberore = 1; PANEL_ACTS.buyore('emberore'); await w(60); out.fullHandled = have() - n0 === 0 && oreLeft('emberore') === 0;
      // no connection: nothing is bought and the hero is told
      ORE_ACC.glintstone = 0; down = true; const gl0 = (invFind('glintstone') || {}).n || 0, gold0 = P.gold;
      PANEL_ACTS.buyore('glintstone'); await w(60);
      out.downSafe = ((invFind('glintstone') || {}).n || 0) === gl0 && P.gold === gold0 && /cannot check his stock/.test(document.body.textContent + (typeof LOG !== 'undefined' ? JSON.stringify(LOG) : ''));
      api = realApi; ACC.token = null; ACC.username = null;
      return out; });
    t.ok(r.guest1 === 3 && r.guest2 === 0 && r.guestLeft === 0, `a guest's second hero on the same device gets none (first ${r.guest1}, second ${r.guest2})`);
    t.ok(r.beforeFetch === 0 && r.afterFetch === 3, 'logged in, the count comes from the server (sold out until it answers)');
    t.ok(r.online1 === 3 && r.server === 3, `logged in: 3 a day (${r.online1})`);
    t.ok(r.hero1Left === 0 && r.online2 === 0, 'another hero on the same account gets none');
    t.ok(r.fullHandled, 'when the server says none are left, nothing is bought');
    t.ok(r.downSafe, 'with no connection nothing is bought and Brannoc says why');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
