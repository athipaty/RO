// v2.3.748 boss sigil powers show in the buff row, with stacks and what they add; the powers themselves are as before
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Sbuff', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(async () => {
      P.tut = 'done'; const o = {}, ms = mobs.filter(m => !m.d.boss); for (const m of ms) m.d = { ...m.d, aggro: false, atk: 0, spd: 0 };
      const wear = w => { bcSum = () => w; P.buffs = {}; BCS.t = {}; BCS.n = {}; S = computeStats(); P.hp = S.maxhp; };
      const row = () => { buffT = 0; buffSig = null; renderBuffs(); return Object.fromEntries([...document.querySelectorAll('#buffs .buff')].filter(e => /^bc/.test(e.dataset.buff)).map(e => [e.dataset.buff, [(e.querySelector('.bfn') || {}).textContent || '', e.querySelector('b').textContent, !!e.querySelector('img')]])); };
      let i = 0; const kill = () => { const m = ms[i++ % ms.length]; m.dead = false; m.dying = 0; m.hp = 1; m.myDmg = 5; killMob(m); };
      const hit = () => { P.hp = S.maxhp; hurtPlayer(3, 'x'); };
      const dmg = () => { const m = spawnMob(ms[0].d.id); m.d = { ...m.d, hp: 1e7 }; m.hp = 1e7; m.x = P.x + 30; m.y = P.y; hurtMob(m, 1000, false, 'phys'); return 1e7 - m.hp; };
      wear({ hollowking: 1 }); o.none = Object.keys(row()).length; kill(); kill(); kill(); o.soul = row(); o.card = btInfo('bcx_soul'); o.dmg = dmg();
      BCS.t.soul = now - 9; o.faded = Object.keys(row()).length;
      wear({ glenkeeper: 1 }); kill(); o.stride = row();
      wear({ bramblewarden: 1 }); const d0 = S.def; hit(); hit(); o.bark = row(); o.def = S.def - d0; o.barkCard = btInfo('bc_bark');
      wear({ warlord: 1 }); for (let k = 0; k < 7; k++) hit(); o.rage = row(); for (let k = 0; k < 3; k++) hit(); o.cry = row();
      wear({ lupealpha: 1 }); kill(); o.howl = row(); wear({ mistmother: 1 }); hit(); o.mist = row(); return o;
    });
    const j = JSON.stringify;
    t.ok(r.none === 0, 'nothing shows before a power has started');
    t.ok(j(r.soul.bcx_soul) === '["x3","8s",true]' && r.dmg === 1060, 'three souls: x3 in the row, and hits really do 6% more ' + j([r.soul, r.dmg]));
    t.ok(r.card && r.card.stats.some(s => /\+6%/.test(s)), 'its card says +6% ' + j(r.card && r.card.stats));
    t.ok(r.faded === 0, 'souls that faded are gone from the row');
    t.ok(r.stride.bcx_stride && r.stride.bcx_stride[2], 'Glen Stride shows ' + j(r.stride));
    t.ok(r.bark.bc_bark && r.bark.bc_bark[0] === 'x2' && r.def === 8 && r.barkCard.stats.length, 'Bark Guard shows its stacks, +4 DEF each ' + j([r.bark, r.def, r.barkCard.stats]));
    t.ok(r.rage.bcx_rage && r.rage.bcx_rage[1] === '7/10', 'War Cry shows how far it has got ' + j(r.rage));
    t.ok(r.cry.bc_warcry && !r.cry.bcx_rage && r.cry.bc_warcry[2], 'then the War Cry itself ' + j(r.cry));
    t.ok(r.howl.bc_howl && r.howl.bc_howl[2] && r.mist.bc_mist && r.mist.bc_mist[2], 'Pack Howl and Mist Veil have their sigil picture');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(x => ': ' + x).join(''));
  } finally { await g.close(); }
};
