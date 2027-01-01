// v2.3.827 the pet guide tells each kind's helping move, and its numbers are what the move really does (pet Lv 1 and Lv 10)
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Movey', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const g = await A.ev(() => { P.pet = null; openPanel('pet'); const c = [...document.querySelectorAll('.tmgc')], el = document.getElementById('panel');
      return { n: c.length, pets: Object.keys(PETS).length, bad: c.filter(x => !x.querySelector('.tmgm b') || !/every \S+ s$/.test(x.querySelector('.tmgm small').textContent)).length, odd: /undefined|NaN/.test(el.textContent), over: c.filter(x => x.scrollWidth > x.clientWidth + 1).length, txt: c.map(x => x.querySelector('.tmgm').textContent) }; });
    t.ok(g.n === g.pets && g.n === 15 && !g.bad && !g.odd && !g.over, 'every kind shows its move ' + JSON.stringify(g));
    const r = await A.ev(async () => { closePanel(); const out = {}, w8 = ms => new Promise(r => setTimeout(r, ms)), hm = hurtMob, sm = slowMob; let hit = 0, slow = 0;
      hurtMob = (m, d, c) => { if (c === false && d < S.atk * .5) hit = d; }; slowMob = (m, s) => { slow = s; };
      const m = mobs.find(x => !x.dead); mobs = [m]; P.lv = 60; P.st.str = P.st.vit = P.st.int = 90;
      for (const k of ['thornling', 'cavebat', 'frostwisp', 'mushcap', 'mossbug', 'sproutling', 'greylupe', 'scarab']) for (const lv of [1, 10]) {
        P.pet = { k, name: '', happy: 90, out: true, lv }; P.buffs = {}; S = computeStats(); hit = slow = 0; PL.cd = 9; await w8(120);
        P.target = m; m.x = P.x + 30; m.y = P.y; m.hp = m.d.hp; m.dead = false; P.lastAtk = now; P.invuln = now + 9;
        P.hp = Math.round(S.maxhp * (k === 'scarab' ? .4 : .5)); P.sp = Math.round(S.maxsp * .3); const h0 = P.hp, s0 = P.sp, atk = S.atk; PL.cd = 0;
        let i = 0, h1 = 0, s1 = 0; while (PL.cd < 1.5 && i++ < 80) await w8(15); h1 = P.hp; s1 = P.sp; await w8(230);
        const b = P.buffs.__pethowl || P.buffs.__petshell;
        out[k + lv] = { cd: PL.cd, hit: hit / atk * 100, slow, hp: (h1 - h0) / S.maxhp * 100, sp: (s1 - s0) / S.maxsp * 100, b: b ? [Object.values(b.b)[0], b.until - now] : null }; }
      hurtMob = hm; slowMob = sm; return out; });
    const near = (a, b, e) => Math.abs(a - b) <= e, s = JSON.stringify(r);
    t.ok(near(r.thornling1.hit, 14, 3) && near(r.thornling10.hit, 24, 3) && near(r.cavebat1.hit, 9, 3) && near(r.cavebat10.hit, 15, 3) && near(r.frostwisp10.hit, 10, 3), 'the strikes are as strong as told ' + s);
    t.ok(near(r.frostwisp1.slow, 2.1, .06) && near(r.frostwisp10.slow, 3, .06) && near(r.mushcap1.slow, 2.7, .06) && near(r.mushcap10.slow, 4, .06), 'the slows last as long as told');
    t.ok(near(r.mossbug1.hp, 4, 1.5) && near(r.mossbug10.hp, 7, 1.5) && near(r.sproutling1.sp, 5, 2) && near(r.sproutling10.sp, 9, 2), 'healing and SP are as told ' + s);
    t.ok(r.greylupe1.b[0] === 4 && r.greylupe10.b[0] === 7 && near(r.greylupe10.b[1], 10, .6) && r.scarab1.b[0] === 6 && r.scarab10.b[0] === 10 && near(r.scarab1.b[1], 6, .6), 'ATK and DEF are as told');
    t.ok(near(r.thornling1.cd, 9, .6) && near(r.thornling10.cd, 6, .6) && near(r.greylupe10.cd, 18, .6), 'as often as told');
    t.ok(A.page.errors.length === 0, 'no script errors' + A.page.errors.map(e => ': ' + e).join(''));
  } finally { await A.close(); }
};
