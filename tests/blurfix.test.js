// v2.3.811: the world no longer stays blurry: a 90 Hz screen under the 60 cap is not a slow phone, the way back up works,
// and the blurriest step is only kept while it helps.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Blur', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(400);
    const r = await g.ev(() => { const raf = window.requestAnimationFrame, pn = performance.now; window.__pwrForce = 'phone'; SETS.battery = true; const out = {}; let T = pn.call(performance) + 1000; window.requestAnimationFrame = () => 0; performance.now = () => T; running = true;
      let sd = 3; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647;
      // sec seconds of frames; gap(i, level) = the time the next frame takes
      const play = (sec, gap) => { const end = T + sec * 1000; let i = 0, max = 0; while (T < end) { T += gap(i++, BS.level); PWR.runs++; PWR.idle = false; bsTick(T); max = Math.max(max, BS.level); } return { now: BS.level, max }; };
      // a real 60 Hz screen: a frame that takes ms on average lands on a beat of 16.7; now and then a quick one
      const beat = ms => { if (R() < .14) return 16.7; const k = ms * 1.09 / 16.7, f = Math.floor(k); return Math.max(1, R() < k - f ? f + 1 : f) * 16.7; };
      const reset = l => { BS.deltas = []; BS.recent = []; BS.refresh = 16.7; BS.goodSince = 0; BS.upWait = 3000; BS.lastUp = 0; if (typeof BS3 !== 'undefined') { BS3.at = 0; BS3.no = 0; } bsSet(l); BS.level = l; BS.lastChange = T; };
      const hz90 = i => (i % 2 ? 11.1 : 22.2) + (R() - .5) * 1.6;
      try { reset(0); out.hz90 = play(20, hz90); reset(3); out.back90 = play(40, hz90); reset(3); out.back60 = play(40, () => 16.7 + (R() - .5));
        reset(0); out.fps40 = play(20, () => beat(25)); reset(0); out.cpu = play(20, () => beat(45)); reset(0); out.fill = play(20, (i, l) => beat([70, 58, 46, 36][l])); reset(0); out.hz120 = play(20, () => 16.66 + (R() - .5));
      } finally { performance.now = pn; window.requestAnimationFrame = raf; window.__pwrForce = undefined; reset(0); requestAnimationFrame(bsTick); } return out; });
    t.ok(r.hz90.max === 0, 'a 90 Hz phone running a steady 60 keeps the full picture ' + JSON.stringify(r.hz90));
    t.ok(r.hz120.max === 0, 'so does a 120 Hz one');
    t.ok(r.back90.now === 0 && r.back60.now === 0, 'after a slow moment the full picture comes back, at 90 Hz too ' + JSON.stringify([r.back90, r.back60]));
    t.ok(r.fps40.max === 2, 'a phone at 40 a second gets a lighter picture, but never the blurriest ' + JSON.stringify(r.fps40));
    t.ok(r.cpu.now === 2, 'when the blurriest step does not help, it is left again ' + JSON.stringify(r.cpu));
    t.ok(r.fill.now === 3, 'when it does help a very slow phone, it stays ' + JSON.stringify(r.fill));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
