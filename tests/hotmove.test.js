// Dragging a skill or item to another hotbar slot moves it: never the same one in two slots (v2.3.688). Real drag events, all rows.
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Mover', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), o = {}; P.tut = 'done'; P.kills = 5; giveItem('red', 9); giveItem('blue', 9);
      const ks = CLASSES[P.cls].skills.filter(k => barEntry({ s: k })).slice(0, 2); for (const k of ks) P.skills[k] = 1; o.ks = ks.length;
      const A = { s: ks[0] }, B = { i: 'red' }, C = { i: 'blue' }, N = null, pad = a => [...a, ...Array(8 - a.length).fill(N)];
      const set = (m, x, y) => { P.bar = pad(m); P.bars = [pad(x), pad(y)]; P.hbRows = 2; rebuildHotbar(); buildRows(true); };
      const nm = e => e ? (e.s ? 'S' : e.i === 'red' ? 'R' : 'B') : '.', look = () => [getBar(), ...getRows()].map(b => b.slice(0, 4).map(nm).join('')).join('|');
      const el = (r, i) => document.querySelector(r ? `#hotrows .slot[data-r="${r}"][data-i="${i}"]` : `#hotbar .slot[data-i="${i}"]`);
      const drag = (a, b) => { const dt = new DataTransfer(), f = (e, type) => e.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: dt })); f(a, 'dragstart'); f(b, 'dragover'); f(b, 'drop'); f(a, 'dragend'); };
      const go = (m, x, y, a, b) => { set(m, x, y); drag(el(...a), el(...b)); return look(); };
      o.same2 = go([A], [B], [], [1, 0], [1, 2]); o.swap2 = go([A], [B, C], [], [1, 0], [1, 1]); o.r23 = go([A], [B], [C], [1, 0], [2, 0]); o.r32 = go([A], [], [B], [2, 0], [1, 3]);
      o.main = go([A, B], [], [], [0, 1], [0, 3]); o.m2 = go([A, B], [C], [], [0, 1], [1, 0]); o.last = go([A, B], [], [], [0, 0], [1, 1]); await w(700); o.lastLater = look(); o.back = go([B], [A], [], [1, 0], [0, 2]);
      set([A, B], [B], [B]); drag(el(1, 0), el(1, 3)); o.copies = look(); set([A], [B, N, B], []); o.old = look();
      set([A, C], [B], []); openPanel('hotbar'); const bag = panel.querySelector('.hbp[data-bar="i:red"]'); o.bag = !!bag; if (bag) { drag(bag, el(0, 1)); o.put = look(); } closePanel();
      document.body.classList.add('touchui'); set([A, B], [], []); rowSet(1, 0, { i: 'red' }); o.phone = look(); document.body.classList.remove('touchui'); return o; });
    const s = ' ' + JSON.stringify(r);
    t.ok(r.same2 === 'S...|..R.|....' && r.swap2 === 'S...|BR..|....', 'inside an extra row it moves, or swaps with what is there' + s);
    t.ok(r.r23 === 'S...|B...|R...' && r.r32 === 'S...|...R|....', 'between rows 2 and 3 too');
    t.ok(r.main === 'S..R|....|....' && r.m2 === 'SB..|R...|....' && r.back === 'R.S.|....|....', 'and between the main bar and the others');
    t.ok(r.last === '.R..|.S..|....' && r.lastLater === r.last, 'the last skill moved off the main bar does not come back there');
    t.ok(r.copies === 'S...|...R|....' && r.old === 'S...|R...|....', 'copies left by the old bug go away');
    t.ok(r.bag && r.put === 'SR..|B...|....', 'dragging from the editor takes it from its old slot');
    t.ok(r.phone === 'SR..|R...|....', 'phones may keep a potion on more than one page');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
