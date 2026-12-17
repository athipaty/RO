// v2.3.72 (user request: "fix the storage on desktop view, my friend said it overlaps"): on a computer Storage shows the
// bag and the storage side by side in a wide window: no name runs under its button, the tabs stay in their column, and
// no screen chip (gift, goal, weight) is drawn over the window.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Keeper', newRoom(), { server: 'http://127.0.0.1:9' }); const page = g.page, errors = page.errors;
  try {
    await wait(1500);
    for (const [W, H] of [[1366, 768], [1024, 700]]) {
      await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 }); await page.evaluate(() => { if (typeof closePanel === 'function' && panelKind) closePanel(); P.inv = []; P.storage = []; }); await wait(400);
      const r = await page.evaluate(async () => { P.tut = 'done'; const ids = Object.keys(ITEMS);
        for (const ty of ['weapon', 'armor', 'sigil', 'etc']) ids.filter(k => ITEMS[k].type === ty).slice(0, 5).forEach(k => giveItem(k, 2));
        for (const k of ids.filter(k => ITEMS[k].type === 'etc').slice(5, 15)) P.storage.push({ id: k, n: 3 });
        openPanel('storage'); await new Promise(res => setTimeout(res, 500));
        const pn = document.getElementById('panel'), pr = pn.getBoundingClientRect();
        // every row: the name ends before its button starts
        // (v2.3.465) tiles: every tile's name stays inside its tile
        let clash = 0, rows = 0; for (const tl of pn.querySelectorAll('.sgrid .stile')) { const nm = tl.querySelector('.tn'); if (!nm) continue; rows++; const a = nm.getBoundingClientRect(), b = tl.getBoundingClientRect(); if (a.right > b.right + 1 || a.left < b.left - 1) clash++; }
        // the tabs stay inside the left column
        // (v2.3.480) the kinds stay inside the side list, the side list inside the board
        const col = pn.querySelector('.sside'), cr = col.getBoundingClientRect(), br = pn.querySelector('.sboard').getBoundingClientRect(); let spill = 0; for (const b of col.querySelectorAll('[data-act^="sto"]')) if (b.getBoundingClientRect().right > cr.right + 1) spill++; if (cr.right > br.right) spill++;
        // nothing from outside the window drawn over it
        const over = new Set(); for (let x = pr.left + 8; x < pr.right - 8; x += 30) for (let y = pr.top + 6; y < pr.bottom - 6; y += 24) { const el = document.elementFromPoint(x, y); if (el && !pn.contains(el)) over.add(el.id || el.className || el.tagName); }
        return { w: Math.round(pr.width), rows, clash, spill, over: [...over] }; });
      t.ok(r.w >= 560 || r.w >= W - 40, `${W}x${H}: Storage gets a wide window (${r.w}px)`);
      t.ok(r.rows > 10 && r.clash === 0, `${W}x${H}: no item name runs out of its tile (${r.clash} of ${r.rows})`);
      t.ok(r.spill === 0, `${W}x${H}: the kinds stay in the side list`);
      t.ok(r.over.length === 0, `${W}x${H}: nothing is drawn over the window` + (r.over.length ? ': ' + r.over.join(', ') : ''));
      t.ok(errors.length === 0, `${W}x${H}: no script errors` + errors.map(e => ': ' + e).join(''));
    }
  } finally { await g.close(); }
};
