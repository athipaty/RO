// v2.3.810: playing with others: they are shown where they are now (both pings), a stop never slides back fast,
// and each step of their walk is drawn once and shown again.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Others', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(400);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); enterZone('meadow'); await w(300); running = false; await w(80);
      const real = Date.now, out = {}; let T = real();
      const walk = (ping, off) => { window.__noAhead = off; NET.ping = NET.pingLine = ping; const lat = ping, q = []; let x = 900, sent = -1e9, was = true; NET.others.clear(); const far = []; let back = 0, last = null;
        for (let f = 0; f < 60 * 8; f++) { T += 1000 / 60; Date.now = () => T; const on = f < 60 * 6; if (on) x += 145 / 60;
          if (T - sent >= 125 || on !== was) { was = on; sent = T; q.push([T + lat, { v: 1, n: 'Walker', c: 'warden', z: zoneId, x: Math.round(x), y: 900, vx: on ? 145 : 0, vy: 0, mv: on ? 1 : 0, sp: 145, pg: ping, f: 1, ts: T, lv: 9, hp: 90 }]); }
          while (q.length && q[0][0] <= T) ingest({ peer: 'w', presence: q.shift()[1] }); const o = NET.others.get('w'); if (!o) continue; netTick(1 / 60);
          if (on && f > 240) far.push(x - o.rx); if (!on && last !== null && o.rx < last) back = Math.max(back, (last - o.rx) * 60); last = o.rx; out.end = Math.abs(o.rx - x); }
        return { far: far.reduce((a, b) => a + b, 0) / far.length, back }; };
      out.old = walk(120, true); out.new = walk(120, false); out.endNew = out.end; out.bad = walk(900, false); out.none = walk(0, false); Date.now = real; window.__noAhead = false; NET.ping = 0; NET.others.clear();
      // a tapped walk: right at the spot when they arrive, also when the last walking update has no road any more; and a hero held up by a tree stays put
      { NET.ping = NET.pingLine = 120; T = real(); Date.now = () => T; const say = (x, o) => ingest({ peer: 't', presence: Object.assign({ v: 1, n: 'Tapper', c: 'warden', z: zoneId, x: Math.round(x), y: 900, mv: 1, vx: 145, vy: 0, sp: 145, pg: 120, f: 1, ts: T - 120, lv: 9, hp: 90 }, o) }), run = n => { let m = 0; for (let f = 0; f < n; f++) { T += 1000 / 60; netTick(1 / 60); m = Math.max(m, NET.others.get('t').rx); } return m; };
        let x = 900; for (let k = 0; k < 16; k++) { say(x, { wp: [[1200, 900]] }); run(8); x = Math.min(1200, x + 145 * 8 / 60); } const mid = NET.others.get('t').rx; say(1196, {}); out.past = run(8) - 1200; say(1200, { mv: 0, vx: 0 }); run(20); out.spot = Math.abs(NET.others.get('t').rx - 1200); out.mid = x - 145 * 8 / 60 + 0 - mid;
        for (let k = 0; k < 14; k++) { say(1200, { vx: 0, wp: [[1500, 900]] }); run(8); } out.stuck = NET.others.get('t').rx - 1200; Date.now = real; NET.ping = NET.pingLine = 0; NET.others.clear(); }
      // crowd: ten walkers, twice round their steps: the second time nothing is drawn anew
      const J = ['warden', 'ranger', 'cleric', 'arcanist', 'ravager'], feed = extra => { for (let i = 0; i < 10; i++) ingest({ peer: 'c' + i, presence: Object.assign({ v: 1, n: 'Pal' + i, c: J[i % 5], z: zoneId, x: P.x + 60 + (i % 5) * 50, y: P.y - 60 + Math.floor(i / 5) * 60, f: 1, ts: real(), lv: 40, mv: 1, sp: 145, hp: 90, w: 'sword' }, extra) }); for (const o of NET.others.values()) { o.rx = o.x; o.ry = o.y; } };
      const go = n => { for (let k = 0; k < n; k++) { now += 1 / 60; for (const o of NET.others.values()) o.walkT += 1 / 60; render(); } };
      feed(); go(20); go(160); const m1 = SBK.made; SBK.shown = 0; go(60); out.made2 = SBK.made - m1; out.shown = SBK.shown; out.sets = SBK.sets.size; out.mb = SBK.bytes / 1e6;
      const m2 = SBK.made; feed({ w: 'dagger', h: 'sprout' }); go(12); out.changed = SBK.made - m2;
      // a step from the book looks like the same step drawn for real
      const o = NET.others.get('c0'), e = SBK.sets.get('c0'); let p = null; for (const [k, v] of e.p) p = p || v; out.pic = !!p && p.c.getContext('2d').getImageData(0, 0, p.c.width, p.c.height).data.some((v, i) => i % 4 === 3 && v > 200);
      for (const x of NET.others.values()) x.swingT = now; SBK.shown = 0; go(3); out.swing = SBK.shown; 
      const b0 = SBK.bytes; let sum = 0; for (const s of SBK.sets.values()) for (const v of s.p.values()) sum += v.b; out.count = b0 === sum;
      NET.others.clear(); now += 6; go(1); now += 3; go(1); out.freed = SBK.bytes; running = true; return out; });
    t.ok(r.new.far < r.old.far * .5 && r.new.far > -4, `a walking friend is drawn ${r.new.far.toFixed(1)} from where they are (was ${r.old.far.toFixed(1)})`);
    t.ok(r.new.back < 40 && r.endNew < 6, `after a stop they settle slowly (${r.new.back.toFixed(0)} a second) and end in the right place (${r.endNew.toFixed(1)} off)`);
    t.ok(r.past < 1 && r.spot < 1, `someone who taps a spot stops right there (${r.past.toFixed(1)} past it, ${r.spot.toFixed(1)} off)`);
    t.ok(Math.abs(r.stuck) < 6, `someone held up by a tree is not walked through it (${r.stuck.toFixed(1)})`);
    t.ok(r.bad.far > 40, `on a very bad connection the guess stays limited (${r.bad.far.toFixed(0)} behind)`);
    t.ok(Number.isFinite(r.none.far), 'without a ping nothing is guessed');
    t.ok(r.shown > 500 && r.made2 <= 20 && r.sets === 10, `the steps of a crowd come from the book (${r.shown} shown, ${r.made2} drawn anew, ${r.mb.toFixed(1)} MB)`);
    t.ok(r.changed > 0 && r.pic, 'a change of gear draws the steps again');
    t.ok(r.swing === 0, 'an attack is drawn live');
    t.ok(r.count && r.freed === 0, 'the memory count is right, and all of it is given back when they leave');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
