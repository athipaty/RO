// (v2.3.87, user request) Wren the Listener takes players' feedback notes; you can change your own
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Fb', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; enterZone('town'); await sleep(600);
      const out = {};
      const n = Z.npcs.find(x => x.role === 'feedback'); out.here = !!n && canStand(n.x, n.y, 10);
      // a stand-in game server
      const store = [{ id: 'a1', name: 'Other', text: 'more pets', at: new Date().toISOString(), edited: null, mine: false }]; const calls = [];
      api = async (m, p, b) => { calls.push(m + ' ' + p); await sleep(20);
        if (m === 'GET') return { notes: store.slice(), admin: false, max: 5, maxText: 300 };
        if (m === 'POST') { const x = { id: 'm' + store.length, name: b.name, text: b.text, at: new Date().toISOString(), edited: null, mine: true }; store.unshift(x); return { note: x }; }
        if (m === 'PUT') { const x = store.find(s => p.endsWith(s.id)); x.text = b.text; x.edited = new Date().toISOString(); return { note: x }; }
        if (m === 'DELETE') { store.splice(store.findIndex(s => p.endsWith(s.id)), 1); return { ok: true }; } };
      ACC.token = 'fake';
      openNpc(n); await sleep(200);
      out.read = /more pets/.test(document.getElementById('panel').textContent);
      // typing does not move or open windows
      const ta = document.getElementById('fbText'); ta.focus(); ta.value = 'Please add fishing'; ta.dispatchEvent(new Event('input', { bubbles: true }));
      const kind0 = panelKind; ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'i', bubbles: true })); out.keysStay = panelKind === kind0;
      PANEL_ACTS.fbsend(); await sleep(150);
      out.posted = store[0].text === 'Please add fishing' && /Please add fishing/.test(document.getElementById('panel').textContent);
      out.otherNoEdit = !document.querySelector('[data-act="fbedit"][data-arg="a1"]');
      PANEL_ACTS.fbedit(store[0].id); await sleep(50); const t2 = document.getElementById('fbText'); out.prefill = t2 && t2.value === 'Please add fishing';
      t2.value = 'Please add fishing in the Mere'; t2.dispatchEvent(new Event('input', { bubbles: true })); PANEL_ACTS.fbsend(); await sleep(150);
      out.edited = store[0].text === 'Please add fishing in the Mere' && /edited/.test(document.getElementById('panel').textContent);
      window.confirm = () => true; PANEL_ACTS.fbdel(store[0].id); await sleep(150); out.removed = store.length === 1 && !/in the Mere/.test(document.getElementById('panel').textContent);
      out.calls = calls.join(',');
      ACC.token = null; FBK.at = 0; closePanel && closePanel(); openNpc(n); await sleep(150); out.guest = /Log in/.test(document.getElementById('panel').textContent) && !document.getElementById('fbText');
      return out; });
    t.ok(r.here, 'Wren the Listener stands in Hearthvale on open ground');
    t.ok(r.read, 'her board shows what other players wrote');
    t.ok(r.keysStay, 'typing a note does not set off game keys');
    t.ok(r.posted, 'you can post a note');
    t.ok(r.otherNoEdit, 'you cannot edit someone else\'s note');
    t.ok(r.prefill && r.edited, 'you can change your own note, and it says edited');
    t.ok(r.removed, 'you can remove your own note ' + r.calls);
    t.ok(r.guest, 'without a login you can read but not write');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
