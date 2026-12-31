// Heroes in eight directions (js/dir8.js, v2.3.820): every job, straight up and down and both sides too; looks only
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Eight', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(() => { const o = { bad: [], same: [], hair: [], n: 0 }, n0 = now, main = ctx, D0 = Z.D; Z.D = { ...D0, safe: false };
      const cv = document.createElement('canvas'); cv.width = cv.height = 240; const c = cv.getContext('2d', { willReadFrequently: true }), dw = drawWeaponShape; let drawn = 0; drawWeaponShape = function () { drawn++; return dw.apply(this, arguments); };
      const wOf = k => Object.keys(ITEMS).find(i => ITEMS[i].wt === (CLASSES[k].weapons[1] || CLASSES[k].weapons[0]));
      const shot = (cls, d, q, st = 7) => { const a = d * Math.PI / 4, sx = Math.cos(a), sy = Math.sin(a) / 1.4, nm = 'o' + d, R = d8Rec(nm, 1, false); R.d = R.to = d; R.t = -9; R.hx = sx; R.hy = sy; now = 50.3; ctx = c; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 240, 240); c.setTransform(2, 0, 0, 2, 120, 170); drawn = 0;
        const p = { cls, name: nm, look: { ...lookOf('A', P.look), style: st }, x: 0, y: 0, face: sx < -.01 ? -1 : 1, back: sy < -.01, moving: false, lgX: sx, lgY: sy, hat: null, fc: null, mo: null, ...q }, f = p.face, b = p.back; o.n++;
        try { drawPlayer(p, wOf(cls)); } catch (e) { o.bad.push(cls + d + e.message); } if (p.face !== f || p.back !== b || D8V) o.bad.push(cls + d + ' left turned'); if (c.getTransform().a !== 2 || c.globalAlpha !== 1) o.bad.push(cls + d + ' canvas'); if (drawn < 1 && !q.bowT) o.bad.push(cls + d + ' no weapon');
        const D = c.getImageData(0, 0, 240, 240).data; let h = 0, px = 0; for (let i = 0; i < D.length; i += 4) if (D[i + 3] > 200) { h = (h * 31 + i + (D[i] >> 4) * 256 + (D[i + 1] >> 4) * 16 + (D[i + 2] >> 4)) | 0; px++; } if (px < 2000) o.bad.push(cls + d + ' small ' + px); return h; };
      try { const jobs = Object.keys(CLASSES).filter(k => !JOB_RETIRE[k]); o.jobs = jobs.length;
        for (const cls of jobs) for (const q of [{}, { moving: true, walkT: .13 }, CLASSES[cls].weapons.includes('bow') ? { bowT: 50.15 } : { swingT: 50, swingDur: .6, lungeT: 50, nvK: 0, _hfx: 50 }]) { const s = new Set(); for (let d = 0; d < 8; d++) s.add(shot(cls, d, q)); if (s.size < 8) o.same.push(cls + s.size); }
        // sitting, and every job on every mount (v2.3.821)
        o.rest = []; o.mounts = Object.keys(MOUNTS).length; for (const cls of jobs) for (const q of [{ sitting: true }, ...Object.keys(MOUNTS).map(k => ({ riding: k }))]) { const s = new Set(); for (let d = 0; d < 8; d++) { M3.ang.clear(); s.add(shot(cls, d, q)); if (q.riding) { const w = d * Math.PI / 4, e = Math.cos(M3.yaw - w); if (e < .99) o.rest.push(cls + q.riding + d + ' looks ' + M3.yaw.toFixed(2)); } } if (s.size < 8) o.rest.push(cls + (q.riding || 'sit') + s.size); }
        for (const d of [0, 4, 2, 6]) { const s = new Set(); for (let i = 0; i < 12; i++) s.add(shot('warden', d, {}, i)); if (s.size < 12) o.hair.push(d + ':' + s.size); }
        for (const m of Object.keys(ACT_M)) for (const d of [0, 2, 6]) shot('cleric', d, { act: { ...actMake('smite', 'cleric'), m, t0: 50.3 - ACT_M[m].dur * .5, dur: ACT_M[m].dur } });
        // everything worn on the head: hat2 falls back quietly when a picture fails, so ask the pictures themselves
        const gear = Object.keys(ITEMS).filter(i => ['head', 'face', 'mouth'].includes(ITEMS[i].type)); o.gear = gear.length; o.gsame = [];
        for (const id of gear) { const T = ITEMS[id].type, q = T === 'head' ? { hat: id } : T === 'face' ? { fc: id } : { mo: id }, s = new Set(); for (let d = 0; d < 8; d++) { s.add(shot('cleric', d, q));
          if (T === 'head') { H8_Y = h8Ease(Math.PI / 2 - d * Math.PI / 4); const bk = Math.cos(H8_Y) < -.5; ctx = c; c.save(); try { HAT2[id] ? HAT2[id](0, 0, d > 2 && d < 6 ? -1 : 1, bk) : drawHat(id, 0, 0, 1); } catch (e) { o.bad.push(id + d + e.message); } c.restore(); H8_Y = null; } }
          if (s.size < 8) o.gsame.push(id + s.size); }
        const only = (id, y) => { H8_Y = y; ctx = c; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 240, 240); c.setTransform(4, 0, 0, 4, 120, 140); drawHat(id, 0, 0, 1); H8_Y = null; const D = c.getImageData(120, 136, 1, 1).data; return D[3]; }; // the middle of the face
        o.hood = ['rc_woods_h', 'rc_crypt_h', 'rc_marsh_h', 'rc_barrens_h', 'rc_moor_h', 'rc_mist_h', 'rc_barrow_h', 'silkhood'].filter(id => !(only(id, Math.PI) > 180 && (id === 'rc_barrens_h' || only(id, 0) < 60)));
        window.DIR8_OFF = true; o.off = shot('warden', 0, {}) === shot('warden', 1, {}); window.DIR8_OFF = false;
      } finally { drawWeaponShape = dw; ctx = main; now = n0; Z.D = D0; }
      // where a hero looks
      const q = d8Rec('t', 1, false), go = (x, y) => { q.x = 0; q.y = 0; for (let i = 0; i < 20; i++) d8Track(q, q.x + x, q.y + y, true); return q.d; };
      o.dirs = [go(2, -2), go(4, 0), go(2, 2), go(0, 4), go(-2, 2), go(-4, 0), go(-2, -2), go(0, -4)]; // on the map: right, down-right, down ... on the screen
      d8Track(q, q.x, q.y, false); o.keep = d8Of('t', 1, true).d; o.strike = d8Of('t', 1, true, now, 0, 1).d; o.forced = (now += 1, d8Of('t', -1, true).d);
      const z = d8Rec('u', 1, false); z.d = z.to = 0; z.t = -9; z.d = 2; const y0 = d8Yaw(z); now += .08; const y1 = d8Yaw(z); now += .2; const y2 = d8Yaw(z); o.turn = y0 === 0 && y1 > .3 && y1 < 1.3 && Math.abs(y2 - Math.PI / 2) < .01;
      faceTo(P, 100, 100); o.me = D8.m.get('me').d; return o; });
    t.ok(!r.bad.length, `every job draws from every side (${r.jobs} jobs, ${r.n} pictures) ` + r.bad.slice(0, 4));
    t.ok(!r.same.length, 'eight different pictures standing, walking and striking ' + r.same.slice(0, 5));
    t.ok(!r.rest.length, `eight different pictures sitting and on each mount (${r.mounts}), the mount going the same way ` + r.rest.slice(0, 5));
    t.ok(!r.hair.length, 'twelve different heads of hair from the new sides ' + r.hair);
    t.ok(!r.gsame.length, `hats, glasses, masks and scarves turn too (${r.gear}) ` + r.gsame.slice(0, 5)); t.ok(!r.hood.length, 'hoods are open in front and closed behind ' + r.hood);
    t.ok(r.off, 'the switch gives the four sides back');
    t.ok(r.dirs.join() === '0,1,2,3,4,5,6,7', 'the direction follows the way walked ' + r.dirs);
    t.ok(r.keep === 7 && r.strike === 2 && r.forced === 5, 'kept on stopping, turned to a blow, and never against the old facing ' + [r.keep, r.strike, r.forced]);
    t.ok(r.turn, 'a turn goes round, it does not snap'); t.ok(r.me === 2, 'your hero looks where told ' + r.me);
  } finally { await g.close(); }
};
