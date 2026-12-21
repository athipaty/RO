// (v2.3.616) Z turns auto-hunt on and off on a computer; not while typing; a remapped key works; listed in Settings > Keys
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Keyer', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {};
      enterZone('meadow'); await sleep(300); P.auto = false;
      const press = (key, target) => (target || window).dispatchEvent(new KeyboardEvent('keydown', { key, code: 'Key' + key.toUpperCase(), bubbles: true, cancelable: true }));
      press('z'); await sleep(50); out.on = P.auto === true && $('#autoBtn').classList.contains('on') && document.getElementById('autoPick').hidden;
      press('z'); await sleep(50); out.off = P.auto === false && !$('#autoBtn').classList.contains('on');
      openChat(); const i = $('#chatIn'); press('z', i); await sleep(50); out.typing = P.auto === false; i.value = ''; closeChat();
      KEYB.auto = 'f'; saveKeys(); press('f'); await sleep(50); out.remap = P.auto === true; press('f'); await sleep(50); out.remapOff = P.auto === false;
      delete KEYB.auto; saveKeys();
      out.listed = keybindHtml().includes('Auto-hunt on / off');
      return out; });
    t.ok(r.on, 'Z turns auto-hunt on at once (no card)');
    t.ok(r.off, 'Z again turns it off');
    t.ok(r.typing, 'typing z in the chat box does not toggle it');
    t.ok(r.remap && r.remapOff, 'a key changed in Settings works instead');
    t.ok(r.listed, 'the key is listed in Settings > Keys');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
