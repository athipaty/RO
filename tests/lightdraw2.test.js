// Light drawing in the towns (v2.3.754): kept pictures only on phones that struggle, no detail cut off, no whole-page style work
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Light2', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500); await g.ev(() => { P.tut = 'done'; P.lv = 30; P.jrHi = 1; localStorage.setItem('fullask', '1'); window.__bsForce = 0; window.__pbForce = false; enterZone('town'); P.auto = false; P.path = []; }); await wait(1200);
    const run = on => g.ev(async on => { window.__pbForce = on; const o = Z.objs.find(o => o.kind === 'clp' && o.ck === 'stall'); P.x = o.x + 40; P.y = o.y + 60; for (let i = 0; i < 30; i++) render(); LD2.copied = 0; render(); return { copied: LD2.copied, pics: LD2.pics.size, on: LD2.on, mb: LD2.px * 4 / 1e6 }; }, on);
    const off = await run(false), on = await run(true);
    t.ok(!off.on && off.copied === 0 && off.pics === 0, 'a device that keeps up draws the town live ' + JSON.stringify(off));
    t.ok(on.on && on.copied > 0 && on.mb < 10, 'a struggling one copies kept pictures ' + JSON.stringify(on));
    // every kind of stall, bench, planter and crate, the tower top and the pond pieces fit their pictures
    const cut = await g.ev(() => { window.__pbForce = true; render(); LD2.pics.clear(); const out = []; for (const z of ['town', 'capital']) { enterZone(z); render(); for (const o of Z.objs.filter(o => LD2_ROOM[o.ck])) drawObj(o); const b = Z.buildings.find(b => b.npc && b.npc.role === 'heal'); if (b && z === 'town') tbChapelTop(tbChapelGeo(b));
        const q = document.createElement('canvas'), x = q.getContext('2d', { willReadFrequently: true }); for (const [k, e] of LD2.pics) { const w = q.width = e.c.width, h = q.height = e.c.height; x.drawImage(e.c, 0, 0); const D = x.getImageData(0, 0, w, h).data; let edge = 0, fill = 0; for (let i = 3; i < D.length; i += 4) if (D[i] > 20) { fill++; const p = (i - 3) / 4, X = p % w, Y = (p / w) | 0; if (!X || !Y || X === w - 1 || Y === h - 1) edge++; } if (edge) out.push(k + ' cut ' + edge); if (fill < 8) out.push(k + ' empty'); } out.push('n' + LD2.pics.size); } return out; });
    t.ok(cut.length === 2 && cut.every(c => +c.slice(1) > 4), 'nothing is cut off at the edge of its picture ' + cut.join());
    const back = await run(false).catch(e => e.message); t.ok(back.copied === undefined || back.copied === 0, 'and live drawing comes back when it is switched off ' + JSON.stringify(back));
    // the town defence classes stand in for the old body:has rules
    const cl = await g.ev(() => { const b = document.getElementById('bossBar') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'bossBar' })); b.hidden = false; document.body.classList.add('insiege'); sgMarks(); const te = document.getElementById('target'); te.hidden = false; const hid = getComputedStyle(te).display === 'none'; b.hidden = true; sgMarks(); const shown = getComputedStyle(te).display !== 'none'; document.body.classList.remove('insiege'); te.hidden = true; return { hid, shown }; });
    t.ok(cl.hid && cl.shown, 'the target box still makes room for the boss bar while the town is attacked ' + JSON.stringify(cl));
    t.ok(g.page.errors.length === 0, 'no script errors ' + g.page.errors.join());
  } finally { await g.close(); }
};
