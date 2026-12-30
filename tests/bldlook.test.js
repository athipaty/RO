// v2.3.806 the buildings of Hearthvale and Aurelmark: pictures made to measure (nothing cut off), one sheet per material
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Mason', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(600);
    const r = await g.ev(async () => {
      const out = {}, W = ms => new Promise(r => setTimeout(r, ms)); P.auto = false;
      const sheet = n => { const c = document.createElement('canvas'); c.width = c.height = n; return c; };
      const bounds = e => { const d = e.c.getContext('2d').getImageData(0, 0, e.c.width, e.c.height).data, w = e.c.width, k = e.w / w; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1; for (let y = 0; y < e.c.height; y++) for (let x = 0; x < w; x++) if ((x || y) && d[(y * w + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } return [e.x + x0 * k, e.y + y0 * k, e.x + x1 * k, e.y + y1 * k]; };
      const make = (b, full) => { window.__bldFull = full; bldCacheClear(); const m = ctx; ctx = sheet(8).getContext('2d'); try { drawBuilding(b); } finally { ctx = m; window.__bldFull = false; } return [...BLD_CACHE.map.values()][0]; };
      for (const z of ['town', 'capital']) { enterZone(z); await W(300); const on = cbOnScreen; cbOnScreen = () => true; const miss = [], cut = []; let small = 0, big = 0, n = 0;
        for (const b of Z.buildings) { const nm = (b.kind || b.npc && b.npc.role) + ' ' + b.x + ',' + b.y; if (!bldBox(b)) { miss.push(nm); continue; } n++;
          const f = make(b, true), F = bounds(f); big += f.c.width * f.c.height; const e = make(b, false); small += e.c.width * e.c.height;
          if (F[0] < e.x - .7 || F[1] < e.y - .7 || F[2] > e.x + e.w + .7 || F[3] > e.y + e.h + .7) cut.push(nm); }
        cbOnScreen = on; out[z] = { miss, cut, n, share: small / big }; }
      const k = Object.keys(TB_SHEET).sort().join(); const first = tbSheet('stone'); out.sheets = k; out.kept = tbSheet('stone') === first; bldCacheClear(); out.kept2 = tbSheet('stone') === first; smallPicsClear(); out.anew = tbSheet('stone') !== first;
      // no see-through seam where a sheet repeats: both edges of a brick sheet carry the same joint
      const s = tbSheet('brick').c, d = s.getContext('2d').getImageData(0, 0, s.width, 1).data; out.joint = d[3] > 60 && d[(s.width - 4) * 4 + 3] > 60;
      enterZone('town'); await W(400); let sh = 0, gr = 0; const a = blGroundShade; blGroundShade = function () { sh++; return a.apply(this, arguments); }; await W(300); blGroundShade = a; out.shade = sh; out.baked = !!Z._iso._sh; out.lw = poly.w || 0; return out;
    });
    for (const z of ['town', 'capital']) { t.ok(!r[z].miss.length, r[z].miss.join('; ') + ' ' + z + ': every building has its measure (else run node tools/bldboxes.js)'); t.ok(!r[z].cut.length, r[z].cut.join('; ') + ' ' + z + ': no building is cut off'); t.ok(r[z].share < .5, z + ': pictures take less than half the room ' + r[z].share.toFixed(2)); }
    t.ok(!!r.sheets && new Set(r.sheets.split(',')).size === r.sheets.split(',').length, 'one sheet per material: ' + r.sheets);
    t.ok(r.kept && r.kept2 && r.anew, 'sheets are kept between regions and made again after a wipe ' + JSON.stringify([r.kept, r.kept2, r.anew])); t.ok(r.joint, 'the sheet repeats without a gap');
    t.ok(r.baked && r.shade === 0, 'the shade at the foot of buildings costs nothing per frame ' + r.shade); t.ok(r.lw === 0, 'outlines elsewhere keep their width'); t.ok(!g.errs || g.errs.length === 0, 'no page errors');
  } finally { await g.close(); }
};
