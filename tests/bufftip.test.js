// (v2.3.317, owner request) tap an active buff: a card says what it does, with a live countdown, placed where it does not
// cover the HUD or the controls, fully on screen; tap elsewhere to close. Also: frozen monsters are drawn as ice crystals.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Tipper', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1500);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms));
      P.skills.ironwill = 5; buff('ironwill', 'Iron Will', 60, { def: 20 }); await w(300);
      const el = document.querySelector('#buffs .buff[data-buff="ironwill"]'); el.click(); await w(350);
      const c = document.getElementById('buffCard'), q = c.getBoundingClientRect(), txt = c.innerText;
      const onScreen = q.left >= 0 && q.top >= 0 && q.right <= innerWidth && q.bottom <= innerHeight;
      const hud = document.getElementById('hud').getBoundingClientRect();
      const overHud = Math.max(0, Math.min(q.right, hud.right) - Math.max(q.left, hud.left)) * Math.max(0, Math.min(q.bottom, hud.bottom) - Math.max(q.top, hud.top));
      const open = !c.hidden && el.classList.contains('open');
      document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); await w(100); const closed = c.hidden;
      el.click(); await w(100); el.click(); await w(100); const toggled = c.hidden;
      // an ice crystal draws without errors at every stage
      let iceOk = true; try { for (const [a, l] of [[0, 5], [.1, 5], [2, 5], [2, .2]]) iceCrystal(100, 100, 12, 3, a, l); } catch (e) { iceOk = e.message; }
      return { open, txt, onScreen, overHud, closed, toggled, iceOk }; });
    t.ok(r.open && /Iron Will/.test(r.txt) && /\+20 DEF/.test(r.txt) && /(1:00|59s)/.test(r.txt), `tapping a buff opens a card with its name, what it does and the time left (${r.txt.replace(/\n/g, ' | ').slice(0, 120)})`);
    t.ok(r.onScreen && r.overHud === 0, `the card is fully on screen and does not cover the status box (${r.overHud})`);
    t.ok(r.closed && r.toggled, 'a tap elsewhere closes it, and tapping the same buff again opens and closes it');
    t.ok(r.iceOk === true, `frozen monsters' ice crystals draw at every stage (${r.iceOk})`);
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
