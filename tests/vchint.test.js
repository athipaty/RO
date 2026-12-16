// v2.3.469 the first time a hero is in a party with someone, a bubble points at 🎙 (party voice chat), once per hero
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Hinty', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const solo = await A.ev(() => { P.vcHint = 0; SOC.party = { leader: selfPeer(), mode: 'share', members: [{ peer: selfPeer(), n: 'Hinty' }] }; renderParty(); const e = document.getElementById('vcHint'); return !e || e.hidden; });
    t.ok(solo, 'no hint while alone in a party');
    const on = await A.ev(async () => { SOC.party.members.push({ peer: 'pal', n: 'Pal' }); renderParty(); await new Promise(r => setTimeout(r, 300));
      const e = document.getElementById('vcHint'), b = document.getElementById('pVoice').getBoundingClientRect(), r = e.getBoundingClientRect();
      return { shown: !e.hidden, txt: e.textContent, glow: document.getElementById('pVoice').classList.contains('vchglow'), below: r.top >= b.bottom, inside: r.left >= 0 && r.right <= innerWidth }; });
    t.ok(on.shown && on.glow && /Tap this button/.test(on.txt), 'with a party member the hint shows and 🎙 glows ' + JSON.stringify(on));
    t.ok(on.below && on.inside, 'the bubble sits under the button, on the screen');
    const gone = await A.ev(async () => { await new Promise(r => setTimeout(r, 900)); document.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); const e = document.getElementById('vcHint');
      const h = e.hidden; renderParty(); await new Promise(r => setTimeout(r, 300)); return { h, flag: P.vcHint, again: !e.hidden }; });
    t.ok(gone.h && gone.flag === 1 && !gone.again, 'a tap closes it for good ' + JSON.stringify(gone));
    const th = await A.ev(() => { P.vcHint = 0; VCH.until = 0; renderParty(); const e = document.getElementById('vcHint'); const s = vchCheck.toString(); const was = !e.hidden; VC.on = true; vchCheck(); const off = e.hidden && was; VC.on = false; return { s: s.includes('เปิดไมค์คุยกับเพื่อน') ? 'ไมค์' : '', off, flag: P.vcHint }; });
    t.ok(/ไมค์/.test(th.s) && th.off && th.flag === 1, 'Thai text, and joining voice chat closes it ' + JSON.stringify(th));
    t.ok(A.page.errors.length === 0, 'no script errors' + A.page.errors.map(e => ': ' + e).join(''));
  } finally { await A.close(); }
};
