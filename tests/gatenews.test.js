// (v2.3.98, user request) a gate arch between Hearthvale and Aurelmark, with a news ticker and a notice board
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('News', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(600);
      const out = {}, pan = () => document.getElementById('panel');
      const b = Z.npcs.find(n => n.role === 'news'); out.town = !!b && canStand(b.x, b.y, 10);
      out.gates = Z.buildings.filter(gnGate).length;
      // the arch draws without errors
      let err = null; try { gnArch(Z.buildings.find(gnGate)); } catch (e) { err = String(e); } out.draw = !err; out.err = err;
      // no server: the built-in news
      openNpc(b); await sleep(300); out.builtin = /Map Sets/.test(pan().textContent) && !pan().querySelector('#gn_title');
      { const u = () => pan().querySelectorAll('.gnver'); out.upd = u().length === 4 && u()[0].textContent.includes(VERSION) && gnUpdLines(WHATSNEW[0]).every(s => u()[0].textContent.includes(s));
        pan().querySelector('[data-act="gnmore"]').click(); await sleep(50); out.more = u().length === 14; out.tick = gnList().map(gnTitle).join(' ').includes(gnUpdLines(WHATSNEW[0])[0]); }
      // a stand-in server, as an admin
      const store = [{ id: 'n1', title: 'Double EXP weekend', titleTh: 'สุดสัปดาห์ EXP x2', text: 'Sat and Sun', textTh: 'เสาร์และอาทิตย์', pin: false, at: new Date().toISOString() }];
      api = async (m, p, body) => { await sleep(10);
        if (m === 'GET') return { news: store.slice(), admin: true, maxTitle: 60, maxText: 500 };
        if (m === 'POST') { const x = { id: 'n' + (store.length + 1), ...body, at: new Date().toISOString() }; store.push(x); return { post: x }; }
        if (m === 'PUT') { const x = store.find(s => p.endsWith(s.id)); Object.assign(x, body); return { post: x }; }
        if (m === 'DELETE') { store.splice(store.findIndex(s => p.endsWith(s.id)), 1); return { ok: true }; } };
      await gnLoad(true); await sleep(50);
      out.server = /Double EXP weekend/.test(pan().textContent) && !/Leap over trees/.test(pan().textContent);
      out.form = !!pan().querySelector('#gn_title');
      const set = (k, v) => { const el = document.getElementById('gn_' + k); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };
      set('title', 'Gate opened'); set('titleTh', 'เปิดประตูเมือง'); set('text', 'Welcome');
      const k0 = panelKind; document.getElementById('gn_text').dispatchEvent(new KeyboardEvent('keydown', { key: 'i', bubbles: true })); out.keys = panelKind === k0;
      await PANEL_ACTS.gnsave(); await sleep(30); out.posted = store.length === 2 && /Gate opened/.test(pan().textContent);
      PANEL_ACTS.gnedit('n1'); await sleep(20); out.prefill = document.getElementById('gn_title').value === 'Double EXP weekend';
      set('title', 'Triple EXP weekend'); await PANEL_ACTS.gnsave(); await sleep(30); out.edited = /Triple EXP weekend/.test(pan().textContent);
      window.confirm = () => true; await PANEL_ACTS.gndel('n1'); await sleep(30); out.removed = !/Triple EXP/.test(pan().textContent) && store.length === 1;
      // the other side, in the capital
      closePanel(); enterZone('capital'); await sleep(600); const c = Z.npcs.find(n => n.role === 'news'); out.cap = !!c && canStand(c.x, c.y, 10) && Z.buildings.filter(gnGate).length === 1;
      const portal = Z.portals.find(p => p.to === 'town'); out.clear = Math.hypot(c.x - portal.x, c.y - portal.y) > 80;
      return out; });
    t.ok(r.town && r.gates === 1, 'Hearthvale\'s west gate has the arch and a notice board on open ground');
    t.ok(r.draw, 'the arch and its ticker draw ' + (r.err || ''));
    t.ok(r.builtin, 'without the server the board shows the built-in news, and players cannot post');
    t.ok(r.upd && r.more && r.tick, 'the board lists the updates by itself, with earlier ones a tap away, and the arch carries the newest');
    t.ok(r.server && r.form, 'news from the server shows; an admin gets the post form');
    t.ok(r.keys, 'typing news does not set off game keys');
    t.ok(r.posted && r.prefill && r.edited && r.removed, 'an admin can post, change and remove news');
    t.ok(r.cap && r.clear, 'Aurelmark\'s east gate has the arch too, the board clear of the gate');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
