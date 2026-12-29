// v2.3.776: the Novice and all 30 jobs drawn anew (js/heroart.js, 2 to 5): every hair style, pose, build and dye draws, leaves the canvas as it was, and slow devices get plain colours
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Painter', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    for (const [cls, wp] of [['novice', 'club'], ['warden', 'sword'], ['arcanist', 'wand'], ['ranger', 'bow'], ['cleric', 'mace'], ['shade', 'dagger'], ['forgehand', 'handaxe'],
      ['bulwark', 'sword'], ['ravager', 'handaxe'], ['aegislord', 'sword'], ['warbringer', 'handaxe'],
      ['stormcaller', 'wand'], ['hexweaver', 'wand'], ['tempestsage', 'wand'], ['voidcaller', 'wand'],
      ['sharpshooter', 'bow'], ['falconer', 'bow'], ['deadeye', 'bow'], ['skywarden', 'bow'],
      ['templar', 'mace'], ['oracle', 'mace'], ['dawnknight', 'mace'], ['starseer', 'mace'],
      ['nightblade', 'dagger'], ['venomancer', 'dagger'], ['soulreaper', 'dagger'], ['plaguelord', 'dagger'],
      ['runesmith', 'handaxe'], ['coinbreaker', 'handaxe'], ['forgemaster', 'handaxe'], ['goldlord', 'handaxe']]) {
    const r = await g.ev(([cls, wp]) => {
      window.__pbForce = false; mobs.length = 0; const o = { bad: [], left: [], same: [], old: [], size: [] }, main = ctx, n0 = now, cv = document.createElement('canvas'); cv.width = cv.height = 240; const c = cv.getContext('2d', { willReadFrequently: true });
      const L = lookOf(P.name, P.look), shot = q => { now = 50.3; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 240, 240); c.setTransform(3, 0, 0, 3, 120, 190); ctx = c; let e = null; try { drawPlayer({ name: P.name, look: L, cls, eq: {}, x: 0, y: 0, face: 1, back: false, moving: false, held: true, ...q }, wp); } catch (x) { e = x.message; } const T = c.getTransform(), ok = ctx === c && T.a === 3 && T.e === 120 && c.globalAlpha === 1; ctx = main; now = n0;
        const d = c.getImageData(0, 0, 240, 240).data; let h = 0, px = 0, top = 240, bot = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { h = (h * 31 + (d[i] >> 4) * 256 + (d[i + 1] >> 4) * 16 + (d[i + 2] >> 4)) | 0; px++; const y = i / 960 | 0; top = Math.min(top, y); bot = Math.max(bot, y); } return { e, ok, h, px, tall: bot - top }; };
      const poses = [{}, { face: -1 }, { back: true }, { moving: true, walkT: .2 }, { sitting: true, held: false }, { sitting: true, held: false, back: true }, { _rider: true, sitting: true }, { _rider: true, sitting: true, back: true }, { casting: { t: 1 } }, { swingT: 50.2, swingDur: .3 }, { hat: 'strawhat' }];
      for (const back of [false, true]) { const seen = new Map(); for (let st = 0; st < 12; st++) { const s = shot({ look: { ...L, style: st }, back }); if (seen.has(s.h)) o.same.push(st + '=' + seen.get(s.h)); seen.set(s.h, st); } }
      for (let i = 0; i < poses.length; i++) for (let b = 0; b < 5; b++) { const q = { ...poses[i], look: { ...L, style: (i * 5 + b) % 12, body: b } }, s = shot(q); window.HERO_OLDART = true; const old = shot(q); window.HERO_OLDART = false; if (s.e || s.px < old.px * .8) o.bad.push(i + ':' + b + ' ' + s.e + ' ' + s.px); if (!s.ok) o.left.push(i + ':' + b); }
      for (const q of poses.slice(0, 7)) { const a = shot(q); window.HERO_OLDART = true; const b = shot(q); window.HERO_OLDART = false; if (a.h === b.h) o.old.push(JSON.stringify(q)); if (a.tall > b.tall * 1.12 || a.tall < b.tall * .88) o.size.push(JSON.stringify(q) + a.tall + '/' + b.tall); }
      const plain = shot({}).h, dyes = new Set(WARD_DYES.map(d => shot({ __wd: { dye: d[0], cape: '', hat: '', aura: '' } }).h)); o.dyes = dyes.size - (dyes.has(plain) ? 1 : 0); o.want = WARD_DYES.length;
      // turning round goes through the middle without an error
      for (const f of [-.6, -.04, .04, .5]) { HW_TURN = f; ctx = c; try { drawHuman(0, 0, '#888', '#555', 1, 0, { cls, outfit: cls, look: L }); } catch (e) { o.bad.push('turn' + f + e.message); } ctx = main; } HW_TURN = null;
      // slow devices and crowds: plain colours, no gradients
      const n = H3V.n; window.__pbForce = true; const s = shot({}); o.flat = H3V.n - n; o.flatOk = !s.e && s.px > 3000; window.__pbForce = false; shot({}); o.lit = H3V.n - n; o.off = HA.flat;
      return o; }, [cls, wp]);
    t.ok(!r.bad.length, cls + ': every pose draws on every build ' + r.bad.slice(0, 3)); t.ok(!r.left.length, cls + ': the canvas is left as it was ' + r.left.slice(0, 5));
    t.ok(!r.same.length, cls + ': 12 hair styles, all different, front and back ' + r.same); t.ok(!r.old.length, cls + ': the new drawing shows in every pose ' + r.old); t.ok(!r.size.length, cls + ': the hero is about as tall as before ' + r.size);
    t.ok(cls === 'novice' || r.dyes === r.want, `${cls}: every dye colours the outfit (${r.dyes} of ${r.want})`); t.ok(r.flat === 0 && r.flatOk && r.lit > 20 && !r.off, `${cls}: plain colours on slow devices (${r.flat}, lit ${r.lit})`);
    }
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.slice(0, 2).join());
  } finally { await g.close(); }
};
