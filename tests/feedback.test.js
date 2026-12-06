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
      const mkR = (name, text, extra) => ({ id: 'r' + Math.random().toString(36).slice(2, 7), name, text, at: new Date().toISOString(), edited: null, mine: false, poster: false, ...extra });
      store[0].replies = [mkR('B', 'and cats'), mkR('C', 'dogs too'), mkR('Other', 'yes!', { poster: true })];
      api = async (m, p, b) => { calls.push(m + ' ' + p); await sleep(20);
        const rm = p.match(/^\/feedback\/([^/]+)\/replies(?:\/([^/]+))?$/);
        if (rm) { const x = store.find(s => s.id === rm[1]);
          if (m === 'POST') x.replies.push(mkR(b.name, b.text, { mine: true }));
          if (m === 'PUT') { const r = x.replies.find(r => r.id === rm[2]); r.text = b.text; r.edited = new Date().toISOString(); }
          if (m === 'DELETE') x.replies.splice(x.replies.findIndex(r => r.id === rm[2]), 1);
          return { note: x }; }
        if (m === 'GET') return { notes: store.slice(), admin: false, max: 5, maxText: 300 };
        if (m === 'POST') { const x = { id: 'm' + store.length, name: b.name, text: b.text, at: new Date().toISOString(), edited: null, mine: true, replies: [] }; store.unshift(x); return { note: x }; }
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
      // replies: a thread of 3 starts folded, with the count on the toggle
      const pan = () => document.getElementById('panel');
      const tog = () => pan().querySelector('[data-act="fbtog"][data-arg="a1"]');
      out.folded = !!tog() && /💬 3 replies ▸/.test(tog().textContent) && !/and cats/.test(pan().textContent);
      PANEL_ACTS.fbtog('a1'); await sleep(30); out.unfolded = /and cats/.test(pan().textContent) && /poster/.test(pan().textContent);
      // reply to someone else's note, then change it
      PANEL_ACTS.fbreply('a1'); await sleep(30); const rb = document.getElementById('fbReply'); rb.value = 'a fishing rod shop'; rb.dispatchEvent(new Event('input', { bubbles: true }));
      PANEL_ACTS.fbrsend('a1'); await sleep(150);
      const myR = store.find(x => x.id === 'a1').replies.find(r => r.mine); out.replied = !!myR && /a fishing rod shop/.test(pan().textContent) && /💬 4 replies/.test(tog().textContent);
      out.otherRNoEdit = !pan().querySelector('[data-act="fbredit"]:not([data-arg$="' + myR.id + '"])');
      PANEL_ACTS.fbredit('a1:' + myR.id); await sleep(30); const rb2 = document.getElementById('fbReply'); out.rPrefill = rb2 && rb2.value === 'a fishing rod shop';
      rb2.value = 'a fishing rod shop by the Mere'; rb2.dispatchEvent(new Event('input', { bubbles: true })); PANEL_ACTS.fbrsend('a1'); await sleep(150);
      out.rEdited = /by the Mere/.test(pan().textContent);
      PANEL_ACTS.fbrdel('a1:' + myR.id); await sleep(150); out.rRemoved = !/by the Mere/.test(pan().textContent) && store[0].replies.length === 3;
      // a long note folds behind "more"
      store[0].text = 'x '.repeat(200); FBK.notes = store.slice(); refreshPanel(); out.long = !!pan().querySelector('[data-act="fbmore"][data-arg="a1"]'); PANEL_ACTS.fbmore('a1'); await sleep(20); out.longOpen = !pan().querySelector('[data-act="fbmore"][data-arg="a1"]');
      out.sign = FB_SIGN();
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
    t.ok(r.folded && r.unfolded, 'a long thread folds behind "💬 3 replies", and opens to show them, the poster marked');
    t.ok(r.replied, 'you can reply to someone else\'s note, and the count goes up');
    t.ok(r.otherRNoEdit && r.rPrefill && r.rEdited && r.rRemoved, 'you can change or remove only your own reply');
    t.ok(r.long && r.longOpen, 'a long note shows "more" to read the rest');
    t.ok(r.sign === '💬 Feedback & ideas · talk to me!', 'the sign over Wren is in the game\'s language ' + r.sign);
    t.ok(r.guest, 'without a login you can read but not write');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
