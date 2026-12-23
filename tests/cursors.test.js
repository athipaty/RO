// The mouse pointer (v2.3.688): a sword over a monster you can hit, a speech bubble over a townsperson, plain elsewhere and in a town
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Pointer', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await g.page.setViewport({ width: 1366, height: 768 }); await g.ev(() => { P.tut = 'done'; hurtP = () => {}; enterZone('meadow'); }); await wait(900);
    const spot = await g.ev(() => { P.auto = false; P.path = []; const m = mobs.find(m => !m.dead); for (const o of mobs) if (o !== m) { o.x = 1e5; o.y = 1e5; } window.M1 = m; m.x = P.x + 90; m.y = P.y - 40; m.spd = 0; m.d = { ...m.d, spd: 0, aggro: 0 }; const p = proj(m.x, m.y), r = cv.getBoundingClientRect(), k = r.width / VW; return { x: r.left + (p.x - camX) * k, y: r.top + (p.y - m.d.size * .9 - camY) * k }; });
    const cur = () => g.ev(() => ({ k: HOVER.cur, c: cv.style.cursor.slice(0, 14), real: getComputedStyle(cv).cursor.includes('data:image/png') }));
    await g.page.mouse.move(spot.x, spot.y); await wait(300); const on = await cur();
    await g.ev(() => { M1.x += 600; }); await wait(600); const gone = await cur(); await g.ev(() => { M1.x -= 600; }); await wait(600); const back = await cur();
    await g.ev(() => { AIM = { id: 'x', l: 1 }; cv.style.cursor = 'crosshair'; }); await wait(400); const aim = await g.ev(() => cv.style.cursor); await g.ev(() => aimCancel()); await wait(500); const after = await cur();
    const town = await g.ev(async () => { enterZone('town'); await new Promise(r => setTimeout(r, 400)); const n = Z.npcs[0], o = {}, at = (x, y) => { const p = proj(x, y), r = cv.getBoundingClientRect(), k = r.width / VW; HOVER.ev = { clientX: r.left + (p.x - camX) * k, clientY: r.top + (p.y - 22 - camY) * k }; hoverRun(); return HOVER.cur; };
      o.npc = at(n.x, n.y); const h = { dead: 0, x: 0, y: 0, d: { size: 20 } }, ma = mobAt; mobAt = () => h; o.pet = at(n.x + 500, n.y + 500); h.pvp = 1; o.duel = at(n.x + 500, n.y + 500); mobAt = ma; return o; });
    t.ok(on.k === 'sword' && on.real, 'a sword over a monster ' + JSON.stringify(on));
    t.ok(gone.k !== 'sword' && back.k === 'sword', 'it follows a monster that walks away or comes back while the mouse is still ' + JSON.stringify([gone.k, back.k]));
    t.ok(aim === 'crosshair' && after.k === 'sword', 'aiming a ground skill keeps its crosshair, then the sword returns ' + JSON.stringify([aim, after]));
    t.ok(town.npc === 'talk' && town.pet === 'pointer' && town.duel === 'sword', 'a speech bubble over townspeople; in a town only a duel shows the sword ' + JSON.stringify(town));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
    if (process.env.SHOTS) { await g.ev(() => enterZone('meadow')); await wait(700); require('fs').writeFileSync(process.env.SHOTS + '/cur.json', JSON.stringify(await g.ev(() => [cursDraw('sword', 2), cursDraw('talk', 2)]))); await g.page.screenshot({ path: process.env.SHOTS + '/cur_bg.png' }); require('fs').writeFileSync(process.env.SHOTS + '/cur_pos.json', JSON.stringify(await g.ev(() => { const r = cv.getBoundingClientRect(), k = r.width / VW; return mobs.filter(m => !m.dead).map(m => { const p = proj(m.x, m.y); return [r.left + (p.x - camX) * k, r.top + (p.y - m.d.size * .9 - camY) * k]; }).filter(p => p[0] > 350 && p[0] < 1000 && p[1] > 100 && p[1] < 600); }))); }
  } finally { await g.close(); }
};
