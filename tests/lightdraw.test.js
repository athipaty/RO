// The pose book and light drawing (v2.3.700): on for phones that struggle, off for the rest, and nothing goes missing
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Light', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500); await g.ev(() => { P.tut = 'done'; P.lv = 30; P.jrHi = 1; localStorage.setItem('fullask', '1'); hurtP = () => {}; window.__bsForce = 0; window.__pbForce = false; enterZone('meadow'); P.auto = false; P.path = []; }); await wait(800);
    const setup = () => { const near = mobs.filter(m => !m.dead && !m.d.boss && MOB3D[m.d.id]).slice(0, 6); near.forEach((m, i) => { m.x = P.x + 50 + i * 20; m.y = P.y - 40 + i * 15; m.lunge = 0; m.hitF = -9; }); return near; };
    const run = on => g.ev(async (on, setup) => { eval('(' + setup + ')()'); window.__pbForce = on; render(); PB.stamped = 0; for (let i = 0; i < 10; i++) render(); return { n: PB.stamped, sheets: PB.sheets.size, baked: !!(Z._iso && Z._iso._ld === 2), objs: standObjs(Z).length, all: Z.objs.length }; }, on, setup.toString());
    const off = await run(false), on = await run(true);
    t.ok(off.n === 0 && !off.baked && off.objs === off.all, 'a device that keeps up draws everything live ' + JSON.stringify(off));
    t.ok(on.n >= 40 && on.sheets > 0, 'a struggling one stamps its monsters ' + JSON.stringify(on));
    t.ok(on.baked && on.objs < on.all, 'the grass is in the ground picture there');
    const back = await run(false); t.ok(!back.baked && back.objs === back.all, 'and comes back when it is switched off');
    // every kind: a pose is there, not cut off, in every heading
    const cut = await g.ev(() => { window.__pbForce = true; const out = [], q = document.createElement('canvas'), x = q.getContext('2d', { willReadFrequently: true }); let n = 0;
      for (const id in MOB3D) { const B = MOB3D[id], d0 = MOBS[id]; if (!d0 || d0.boss || d0.world || BOSS3D[id] || !(B.bug || B.shag || B.robe || M3_RIG[B.rig])) continue; const d = { ...d0, id }, k = B.k * Math.max(.8, (d.size || 14) / 14); n++; let e = 0, fill = 0;
        for (const hd of [0, 2, 11, 14]) for (const go of [true, false]) { PB.f++; const s = pbSheet(d, B, k, hd, go, true, 0); for (const i of [0, 4]) if (!pbPose(__pbBase, d, s, i)) { out.push(id + ' none'); }
          q.width = s.w; q.height = s.h; x.drawImage(s.c, 0, 0, s.w, s.h, 0, 0, s.w, s.h); const D = x.getImageData(0, 0, s.w, s.h).data; for (let i = 3; i < D.length; i += 4) if (D[i] > 40) { fill++; const p = (i - 3) / 4, X = p % s.w, Y = (p / s.w) | 0; if (!X || !Y || X === s.w - 1 || Y === s.h - 1) e++; } }
        if (e > 24) out.push(id + ' cut ' + e); if (fill < 200) out.push(id + ' empty'); } return { n, out }; });
    t.ok(cut.n > 100 && !cut.out.length, cut.n + ' kinds fit their pictures ' + cut.out.join());
    // memory stays inside its limit however many kinds go by, and leaving the switch gives it back
    const mem = await g.ev(() => { let max = 0; const ids = Object.keys(MOB3D).filter(i => MOBS[i]); for (let r = 0; r < 700; r++) { PB.f += 4; const id = ids[r % ids.length], B = MOB3D[id]; if (!(B.bug || B.shag || B.robe || M3_RIG[B.rig])) continue; pbSheet({ ...MOBS[id], id }, B, B.k, r % 16, true, !!(r & 1), 0); max = Math.max(max, PB.bytes); } const real = [...PB.sheets.values()].reduce((s, e) => s + e.c.width * e.c.height * 4, 0); pbClear(); return { max, budget: PB.BUDGET, real, left: PB.bytes }; });
    t.ok(mem.max <= mem.budget && mem.real <= mem.budget && mem.left === 0, 'the pictures stay inside their memory limit ' + JSON.stringify(mem));
    // it shows a hit, and the walk follows the ground
    const hit = await g.ev(() => { window.__pbForce = true; const m = mobs.find(m => !m.dead && !m.d.boss && MOB3D[m.d.id]); m.x = P.x + 50; m.y = P.y; let c = 0; const o = pbFlash; pbFlash = function () { c++; return o.apply(this, arguments); }; m.hitF = now; render(); pbFlash = o; const h = c; m.hitF = -9; return { h }; });
    t.ok(hit.h > 0, 'a hit still flashes white');
    const flat = await g.ev(() => { window.__pbForce = true; const id = Object.keys(MOBS).find(i => !MOB3D[i] && !BOSS3D[i] && !MOBS[i].boss && !MOBS[i].world && MOB_LOOKS[i]); const m = mobs.find(m => !m.dead && !m.d.boss); const d0 = m.d, n0 = now; m.d = { ...MOBS[id], id }; m.hitF = -9; m.x = P.x + 40; m.y = P.y; const k = () => [...CROWD.pics.keys()].filter(k => k.startsWith(id + '|')).length; for (let i = 0; i < 80; i++) { now += .09; drawMob(m); } const made = k(), d1 = CROWD.draws; for (let i = 0; i < 80; i++) { now += .09; drawMob(m); } const r = { id, made, more: CROWD.draws - d1 }; m.d = d0; now = n0; return r; });
    t.ok(flat.made >= 6 && flat.made <= 26 && flat.more <= 2, 'the flat monsters keep their movement as pictures too ' + JSON.stringify(flat));
    const boss = await g.ev(() => { window.__ldOff = false; const b = mobs.find(m => !m.dead && m.d.boss && BOSS3D[m.d.id]); if (!b) return { none: 1 }; b.x = P.x + 70; b.y = P.y - 60; LD.reused = 0; const T = ctx.getTransform; for (let i = 0; i < 9; i++) render(); const e = LD.boss.get(b); return { r: LD.reused, w: e && e.c.width, need: 210 * B3_K(b.d) * DPR }; });
    t.ok(boss.none || (boss.r >= 4 && boss.w >= boss.need), 'a boss keeps its picture for a few frames, at least as sharp as shown ' + JSON.stringify(boss));
    t.ok(g.page.errors.length === 0, 'no script errors ' + g.page.errors.join());
    // (v2.3.778) the kept picture of every boss fits its frame, standing, walking and striking
    const bf = await g.ev(() => { window.__pbForce = false; const out = [], keep = mobs; let n = 0; running = false;
      for (const id in BOSS3D) { if (!BOSS3D[id].own || !MOBS[id]) continue; n++; const m = spawnMob(id); mobs = [m]; m.idx = 0; m.x = P.x; m.y = P.y; let worst = 0;
        for (const hd of [0, 1.57, 3.14, 4.71]) for (const s of [0, 2, 4, 6]) { now += .3; m._b3h = hd; m._b3atk = s ? now - s / 7 * B3_ATK_DUR : null; LD.f += 9; drawBoss3d(m, proj(m.x, m.y)); const c = LD.boss.get(m).c, D = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let e = 0;
          for (let x = 0; x < c.width; x++) { if (D[x * 4 + 3] > 40) e++; if (D[((c.height - 1) * c.width + x) * 4 + 3] > 40) e++; } for (let y = 0; y < c.height; y++) { if (D[y * c.width * 4 + 3] > 40) e++; if (D[(y * c.width + c.width - 1) * 4 + 3] > 40) e++; } worst = Math.max(worst, e); }
        if (worst) out.push(id + ' ' + worst); } mobs = keep; running = true; return { n, out }; });
    t.ok(bf.n >= 40 && !bf.out.length, bf.n + ' bosses fit their kept picture ' + bf.out.join());
    // a player who only stands is redrawn less often, and at full pace again as soon as they walk
    const pc = await g.ev(() => ({ still: pcCalm({}), walk: pcCalm({ moving: true }), hit: pcCalm({ hurtT: now - .1 }), cast: pcCalm({ cs: {} }) }));
    t.ok(pc.still && !pc.walk && !pc.hit && !pc.cast, 'standing players rest, busy ones do not ' + JSON.stringify(pc));
  } finally { await g.close(); }
};
