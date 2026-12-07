// (v2.3.112, user request) Wren's notes show in the player's game language: a Thai note reads in English for English players
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('FbTr', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; enterZone('town'); await sleep(600); const out = {};
      const at = new Date().toISOString();
      const notes = [{ id: 'a1', name: 'Somchai', text: 'อยากให้มีสัตว์เลี้ยงเพิ่ม', tr: { to: 'en', text: 'I want more pets' }, at, mine: false,
        replies: [{ id: 'r1', name: 'Amy', text: 'Me too!', tr: { to: 'th', text: 'ฉันด้วย!' }, at, mine: false }] },
        { id: 'a2', name: 'Ben', text: 'Good game', tr: null, at, mine: false, replies: [] }];
      api = async (m) => m === 'GET' ? { notes, admin: false, max: 5, maxText: 300 } : {};
      ACC.token = 'fake'; FBK.notes = null; openNpc(Z.npcs.find(x => x.role === 'feedback')); await sleep(250);
      const txt = () => document.getElementById('panel').textContent;
      out.en = /I want more pets/.test(txt()) && !/อยากให้มี/.test(txt()) && /Translated from Thai/.test(txt());
      out.ownLang = /Me too!/.test(txt()) && !/ฉันด้วย/.test(txt()) && /Good game/.test(txt()); // already English: shown as written
      PANEL_ACTS.fborig('a1'); await sleep(30); out.orig = /อยากให้มีสัตว์เลี้ยงเพิ่ม/.test(txt()) && /show translation/.test(txt());
      PANEL_ACTS.fborig('a1'); await sleep(30); out.back = /I want more pets/.test(txt());
      return out; });
    t.ok(r.en, 'an English player reads a Thai note in English, marked as translated');
    t.ok(r.ownLang, 'notes already in English show as written');
    t.ok(r.orig && r.back, 'a tap shows the original, and back');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
