// Slow phones (v2.3.698): what made every frame heavy stays away, and monsters may rest a frame only when the game struggles
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Slow', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500); await g.ev(() => { P.tut = 'done'; P.lv = 20; P.jrHi = 1; localStorage.setItem('fullask', '1'); hurtP = () => {}; enterZone('meadow'); }); await wait(800);
    const bad = await g.ev(() => { const out = []; const w = r => { for (const x of r) { if (x.selectorText && /(^|[\s,])(html|body|:root)[^\s,>+~]*:has\([^)]*#panel|(^|,\s*)body[^\s,>+~]*:has\(/.test(x.selectorText)) out.push(x.selectorText); if (x.cssRules) w(x.cssRules); } }; for (const s of document.styleSheets) try { w(s.cssRules); } catch (e) { } return out; });
    t.ok(!bad.length, 'no style rule watches the whole page (body:has) ' + bad.join(' ; '));
    const tb = await g.ev(async () => { let n = 0; const te = document.getElementById('target'), o = new MutationObserver(l => { n += l.length; }); P.target = mobs.find(m => !m.dead && !m.d.boss); SETS.targetBox = false; updateHud(); await 0; o.observe(te, { attributes: true, attributeFilter: ['hidden'] });
      for (let i = 0; i < 10; i++) { updateHud(); await 0; } const off = te.hidden, a = n; SETS.targetBox = true; updateHud(); await 0; const on = !te.hidden; SETS.targetBox = false; updateHud(); o.disconnect(); P.target = null; return { a, off, on }; });
    t.ok(tb.a === 0 && tb.off && tb.on, 'the target box is not shown and hidden again on every update, and its setting still works ' + JSON.stringify(tb));
    const fonts = await g.ev(() => { P.auto = false; const m = mobs.find(m => !m.dead && !m.d.boss && MOB3D[m.d.id]); m.x = P.x + 60; m.y = P.y; if (typeof eliteSet === 'function') eliteSet(m, 1); const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'font'); let n = 0; Object.defineProperty(ctx, 'font', { configurable: true, get() { return d.get.call(this); }, set(v) { n++; d.set.call(this, v); } });
      for (let i = 0; i < 5; i++) drawMob(m); delete ctx.font; return { n, elite: !!m.d.elite }; });
    t.ok(fonts.elite && fonts.n === 0, 'an elite\'s star is a picture, not new text each frame ' + JSON.stringify(fonts));
    // monsters
    const run = f => g.ev(async f => { window.__smForce = f; P.path = []; P.target = null; const near = mobs.filter(m => !m.dead && !m.d.boss && MOB3D[m.d.id]).slice(0, 6); near.forEach((m, i) => { m.x = P.x + 50 + i * 20; m.y = P.y - 40 + i * 15; m.lunge = 0; m.state = 'idle'; m.aggroed = false; }); SLM.drawn = SLM.reused = 0; for (let i = 0; i < 12; i++) { near.forEach(m => { m.lunge = 0; m.hitF = -9; }); render(); } return { d: SLM.drawn, r: SLM.reused }; }, f);
    const off = await run(false), on = await run(true);
    t.ok(off.d + off.r === 0 && on.r > on.d * .6 && on.d > 0, 'only a struggling game lets monsters rest a frame ' + JSON.stringify([off, on]));
    const same = await g.ev(() => { window.__smForce = true; const m = mobs.find(m => !m.dead && !m.d.boss && MOB3D[m.d.id]); let n = 0; const calls = () => { const a = SLM.drawn + SLM.reused; drawMob(m); return SLM.drawn + SLM.reused - a; }; m.lunge = 0; m.hitF = -9; m.elite = 0; const calm = calls(); m.hitF = now; const hit = calls(); m.hitF = -9; P.target = m; const aimed = calls(); P.target = null; return { calm, hit, aimed }; });
    t.ok(same.calm === 1 && same.hit === 0 && same.aimed === 0, 'one that is hit or aimed at is always drawn in full ' + JSON.stringify(same));
    // every kind fits its picture
    const cut = await g.ev(() => { window.__smForce = true; const out = []; const main = ctx; P.target = null; for (const id in MOB3D) { const d = MOBS[id]; if (!d || d.boss || d.world) continue; for (const h of [0, 1.57, 3.14, 4.71]) { const m = { d, idx: -1, face: 1, ph: 0, x: P.x + 20, y: P.y, state: 'idle', hitF: -9, lunge: 0, dying: 0, _m3h: h, _m3idle: now + 99, _m3dist: -1e9 }; SLM.frame += 5; drawMob3d(m, { x: m.x, y: m.y, flash: false, c: main, d, s: d.size || 14 }); const c = m._sm && m._sm.c; if (!c) { out.push(id + ' none'); break; }
        const q = document.createElement('canvas'); q.width = c.width; q.height = c.height; const x = q.getContext('2d', { willReadFrequently: true }); x.drawImage(c, 0, 0); const D = x.getImageData(0, 0, q.width, q.height).data; let e = 0; for (let i = 0; i < q.width; i++) for (const j of [0, q.height - 1]) if (D[(j * q.width + i) * 4 + 3] > 20) e++; for (let j = 0; j < q.height; j++) for (const i of [0, q.width - 1]) if (D[(j * q.width + i) * 4 + 3] > 20) e++; if (e) { out.push(id); break; } } } window.__smForce = undefined; return out; });
    t.ok(!cut.length, 'no monster is cut off at the edge of its picture ' + cut.join());
    t.ok(g.page.errors.length === 0, 'no script errors ' + g.page.errors.join());
  } finally { await g.close(); }
};
