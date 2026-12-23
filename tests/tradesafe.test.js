// v2.3.177 (anti-cheat): trades and player shops need an account, the game saves before it asks and sends its slot,
// and a shop sale that went through after the shop closed still takes the item out of the bag
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Safey', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {}, sent = [];
      soc = (ev, m) => sent.push([ev, m]); P.tut = 'done';
      const logHas = re => [...document.querySelectorAll('#log div')].some(d => re.test(d.textContent));
      // a guest
      ACC.token = null; tradeWith('Nobody'); PANEL_ACTS.vendsetup();
      out.guest = logHas(/need an account/) && !sent.length && panelKind !== 'vendsetup';
      // with an account: Trade saves first, then sends the slot
      ACC.token = 'test'; CS.slot = 3; let saved = 0; const realSave = save; save = f => { saved++; return realSave(f); };
      TR.trade = { peer: 'p1', name: 'Peer', mine: { items: [], gold: 0 }, state: { me: { locked: true }, them: { items: [], gold: 0, locked: true } } };
      PANEL_ACTS.tradeConfirm(); await sleep(400);
      const c = sent.find(x => x[0] === 'tradeConfirm'); out.confirm = !!c && c[1].slot === 3 && saved >= 1;
      TR.trade = null; save = realSave;
      // a sale reported after the shop closed: the tonics leave the bag and the gold comes in
      P.inv = P.inv.filter(e => e.id !== 'red'); giveItem('red', 5); TR.vend = null;
      return out; });
    t.ok(r.guest, 'a guest is told trading needs an account, and nothing is sent');
    t.ok(r.confirm, 'pressing Trade saves first and sends the hero slot');
    // logging in again while the shop is open: the unsold part joins the rest of the stack, and nothing is gained or lost
    const d = await A.ev(() => { const keep = P.inv, sum = (l, id) => l.filter(e => e.id === id).reduce((n, e) => n + e.n, 0), cnt = (l, id) => l.filter(e => e.id === id).length;
      P.inv = [{ id: 'waystone', n: 5 }, { id: 'club', uid: 901, s: [] }, { id: 'club', uid: 902, s: [] }]; TR.vend = { title: 'x', items: [{ k: 1, e: { id: 'waystone', n: 17 }, price: 9, left: 12, got: 45 }] };
      const s = snapshot().p.inv, bag = P.inv[0].n, left = TR.vend.items[0].left; TR.vend = null;
      const old = snapshot(); old.p.inv = [{ id: 'waystone', n: 5 }, { id: 'club', uid: 901, s: [] }, { id: 'club', uid: 902, s: [] }, { id: 'waystone', n: 12 }]; startWith(old);
      const o = { save: [cnt(s, 'waystone'), sum(s, 'waystone'), cnt(s, 'club')], same: bag === 5 && left === 12, load: [cnt(P.inv, 'waystone'), sum(P.inv, 'waystone'), cnt(P.inv, 'club')] };
      P.inv = keep; return o; });
    t.ok(d.same && String(d.save) === '1,17,2', `with a shop open the save holds one stack with everything (${d.save})`);
    t.ok(String(d.load) === '1,17,2', `an older save with two stacks of one thing loads as one, gear untouched (${d.load})`);
    // the closed-shop sale goes through the real socket handler
    const s = await A.ev(() => {
      const hs = {}; tradeAttach({ on: (e, f) => hs[e] = f }); const g0 = P.gold, n0 = invFind('red').n;
      hs.vendSold({ k: 9, n: 2, gold: 80, buyer: 'Bob', e: { id: 'red', n: 2 }, closed: true });
      return { gold: P.gold - g0, left: n0 - invFind('red').n }; });
    t.ok(s.gold === 80 && s.left === 2, `a sale after the shop closed takes 2 tonics out of the bag and adds 80 gold (${s.left}, ${s.gold})`);
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
