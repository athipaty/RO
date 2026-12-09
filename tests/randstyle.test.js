// v2.3.188: Surprise me picks from all 12 hairstyles, always a new one, and a new hair colour
const { openGame, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await openGame(newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => { localStorage.clear(); const seen = new Set(); let same = 0, sameHair = 0;
      for (let i = 0; i < 300; i++) { const s0 = newLook.style, h0 = newLook.hair; document.getElementById('lkRand').click();
        seen.add(newLook.style); if (newLook.style === s0) same++; if (newLook.hair === h0) sameHair++; }
      return { seen: seen.size, n: STYLE_NAMES.length, same, sameHair, label: document.getElementById('lkStyle').textContent === STYLE_NAMES[newLook.style] }; });
    t.ok(r.seen === r.n, `Surprise me reaches every hairstyle (${r.seen} of ${r.n})`);
    t.ok(r.same === 0 && r.sameHair === 0, `each press changes the hairstyle and the hair colour (repeats: ${r.same}, ${r.sameHair})`);
    t.ok(r.label, 'the Hair row shows the new style');
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
