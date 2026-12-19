// smooth fights: live quality steps down when frames run slow and back up after; boss fights skip small hit-freezes;
// damage numbers and effects are capped; the shake is a smooth wobble; the camera eases and snaps on big jumps
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Smooth', newRoom());
  try {
    /* (v2.3.374) a small window, so a test machine without a graphics card can really draw quick frames again (at 1000x600 2x a
       software renderer manages ~15 a second, and the quality rightly stays low) */
    await g.page.setViewport({ width: 640, height: 400, deviceScaleFactor: 1.5 }); await wait(800);
    await g.ev(() => { window.__bsForce = 0; }); await wait(200);
    /* read the full-quality start while it is still pinned: a busy machine could step it down in the moment after */
    const d0 = await g.ev(() => ({ level: BS.level, dpr: DPR }));
    await g.ev(() => { delete window.__bsForce; BS.lastChange = performance.now() - 1000; });
    await g.ev(() => { const _r = render; window.__slowR = true; render = function () { const t = performance.now(); while (window.__slowR && performance.now() - t < 28); return _r.apply(this, arguments); }; });
    await wait(2500);
    const low = await g.ev(() => ({ level: BS.level, dpr: DPR, w: cv.width, lite: window.LITE }));
    t.ok(d0.level === 0 && low.level >= 2 && low.dpr < d0.dpr && low.lite, `slow frames lower the drawing resolution within seconds (level ${low.level}, ${d0.dpr}x -> ${low.dpr}x) and lighten weather`);
    await g.ev(() => { window.__slowR = false; }); await wait(7500);
    const back = await g.ev(() => ({ level: BS.level, dpr: DPR }));
    t.ok(back.level < low.level, `when frames are quick again it steps back up (level ${low.level} -> ${back.level})`);
    const r = await g.ev(() => { enterZone('crypt'); P.lv = 90; P.hp = 1e9; S = computeStats(); const boss = mobs.find(m => m.d.boss && !m.dead); P.x = boss.x - 100; P.y = boss.y; boss.state = 'chase'; P.target = boss;
      // check while the boss is on us (poll a few frames; a boss pulled far from home soon walks back)
      return new Promise(res => { const t0 = performance.now(); const go = () => { if (!BS.bossOn && performance.now() - t0 < 1500) return requestAnimationFrame(go); const b0 = hitStopUntil; hitStop(.09); const skipped = hitStopUntil === b0; hitStop(.12); const bossKill = hitStopUntil > b0;
        for (let i = 0; i < 300; i++) { floatT(P.x, P.y, '9', '#fff'); fx.push({ k: 'spark', x: P.x, y: P.y, t0: now, dur: 9, r: 0 }); }
        const bossOn = BS.bossOn; setTimeout(() => res({ bossOn, skipped, bossKill, texts: texts.length, fx: fx.length }), 200); }; go(); }); });
    t.ok(r.bossOn && r.skipped && r.bossKill, 'in a boss fight crit freezes are skipped, the boss death still freezes ' + JSON.stringify(r));
    t.ok(r.texts <= 30 && r.fx <= 150, `damage numbers and effects are capped (${r.texts}, ${r.fx})`);
    // the first frames after the jump: snapped (not gliding) — waits for frames rather than a fixed 120 ms, as a busy machine can delay them
    const cam = await g.ev(() => new Promise(res => { P.x -= 1500; let n = 0; const t0 = performance.now();
      const look = () => { const tp = proj(P.x, P.y), off = Math.abs(camX - (tp.x - VW / 2)); n++;
        if (n >= 3 || performance.now() - t0 > 1000) return res(off < 3); requestAnimationFrame(look); }; requestAnimationFrame(look); }));
    t.ok(cam, 'the camera snaps straight to the hero after a long jump');
    // (v2.3.551) a quality step from outside the drawing (a timer, another animation callback) no longer wipes the canvas
    // there and then (a black frame on phones): the new size waits for the next drawing
    const kept = await g.ev(() => new Promise(res => setTimeout(() => { window.__bsForce = BS.level ? 0 : 1; const w0 = cv.width; bsSet(window.__bsForce);
      const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d'); x.drawImage(cv, cv.width >> 1, cv.height >> 1, 1, 1, 0, 0, 1, 1);
      const a = x.getImageData(0, 0, 1, 1).data[3], same = cv.width === w0; requestAnimationFrame(() => requestAnimationFrame(() => { const moved = cv.width !== w0; delete window.__bsForce; res({ a, same, moved }); })); }, 30)));
    t.ok(kept.a > 0 && kept.same && kept.moved, 'a quality step keeps the picture on screen until the next drawing, then resizes ' + JSON.stringify(kept));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
