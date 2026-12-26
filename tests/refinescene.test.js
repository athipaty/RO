// (v2.3.677) the redrawn refine: your own full screen and the mini one over other heroes share one scene
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => { const g = await player('Smithy', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try { await wait(300); const r = await g.ev(async () => { const out = {}, w = ms => new Promise(r => setTimeout(r, ms)), calls = [], rs = rscScene; rscScene = function (c, s, t, u, o) { calls.push([!!o.small, s.id, u != null]); return rs.apply(this, arguments); };
      const hash = c => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 60) n++; return n; };
      // every kind of gear draws at every moment, success and failure
      const gear = Object.keys(ITEMS).filter(k => isGear(k)), c = document.createElement('canvas'); c.width = 400; c.height = 420; const x = c.getContext('2d'); out.bad = []; const pick = gear.filter((_, i) => i % Math.ceil(gear.length / 24) === 0);
      for (const id of pick) for (const ok of [true, false]) { const s = rsTiming({ t0: 0, ok, id, next: 7 }); for (const [T, u] of [[.1, null], [.36, null], [1.4, null], [2.2, null], [9, .05], [9, .6], [9, 1.4]]) { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 400, 420); x.translate(200, 260); try { rs(x, s, T, u, { small: !ok }); if (hash(c) < (ok ? 4000 : 300)) out.bad.push(id + ' empty ' + T); } catch (e) { out.bad.push(id + ' ' + e.message); } } }
      out.n = pick.length; const a = rscArt('sword'); out.flat = a.bot - a.top < 60; out.kept = RSC.art.size <= 16;
      P.gold = 1e7; P.eq.weapon = { id: 'sword', uid: 7301, s: [], r: 0 }; giveItem(refineMat('sword'), 3); const m = Math.random; Math.random = () => 0; try { doRefine('eq:weapon'); } finally { Math.random = m; }
      await w(500); out.own = calls.some(k => !k[0] && k[1] === 'sword'); out.panel = !!document.getElementById('gearFx');
      const o = { z: zoneId, x: P.x + 40, y: P.y, rx: P.x + 40, ry: P.y, peer: 'q1' }; RSHOW.others.set(o, { t0: now - .5, ok: true, id: 'club', next: 5, done: false, struck: 0 }); calls.length = 0; ctx.save(); rsDraw(); ctx.restore(); out.other = calls.some(k => k[0] && k[1] === 'club'); RSHOW.others.clear(); rscScene = rs; return out; });
    // the real sound, rendered: your own strike, then another hero's from beside them and from further away
    const v = await g.ev(async () => { const peak = async fn => { const c = new OfflineAudioContext(1, 44100, 44100), old = { ...AU }; AU.ctx = c; AU.sfx = true; AU.fx = c.createGain(); AU.fx.connect(c.destination); AU.dly = c.createGain(); AU.dly.connect(c.destination); const b = c.createBuffer(1, 44100, 44100); b.getChannelData(0).forEach((_, i, a) => { a[i] = Math.random() * 2 - 1; }); AU.noise = b;
        delete lastSfx.rsStrike3; const f = AU.fx; try { fn(); } finally { if (AU.fx !== f) throw new Error('not put back'); Object.assign(AU, old); for (const k of ['ctx', 'fx', 'dly', 'noise']) if (!(k in old)) delete AU[k]; delete lastSfx.rsStrike3; }
        const d = (await c.startRendering()).getChannelData(0); let e = 0; for (const x of d) e += x * x; return Math.sqrt(e / d.length); };
      const at = q => peak(() => scFar(P.x + q, P.y, () => sfx('rsStrike3'))); return [await peak(() => sfx('rsStrike3')), await at(40), await at(300), await at(520), await at(700)]; });
    const pc = v.map(x => Math.round(x / v[0] * 100)); t.ok(pc[1] > 25 && pc[1] < 60 && pc[2] < pc[1] && pc[3] < pc[2] && pc[4] === 0, `another hero's strike is quieter, and fades with distance: own ${pc[0]}%, 40 px ${pc[1]}%, 300 px ${pc[2]}%, 520 px ${pc[3]}%, 700 px ${pc[4]}%`);
    t.ok(!r.bad.length, `${r.n} kinds of gear draw at every moment: ${r.bad.slice(0, 4).join(' | ')}`); t.ok(r.flat, 'a sword lies flat on the anvil'); t.ok(r.kept, 'only a few pictures are kept');
    t.ok(r.own && r.panel, 'your own refine plays the scene full screen'); t.ok(r.other, 'and others see a mini one over the hero'); t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join());
  } finally { await g.close(); } };
