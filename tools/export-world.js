// Exports what the game server needs to run monsters: every region's walkable map, spawn
// tiles and monster list, plus monster stats and drop tables. It runs the game's own
// js/data.js + js/world.js (with drawing switched off), so the server gets exactly the
// same maps the players see.
//
//   node tools/export-world.js            -> writes tools/embervale-world.json
//
// Copy that file to center-kitchen-backend/routes/embervale/world.json whenever regions,
// monsters or drops change.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

const sandbox = { console, Math, Date, JSON, Uint8Array, Set, Map, Object, Array, Number, String, location: { search: '' }, addEventListener() {}, document: { createElement: () => ({ style: {} }), head: { appendChild() {} } } };
vm.createContext(sandbox);
// one combined script so the files share top-level declarations just like in the browser
const code = read('js/data.js') + '\n' + read('js/regions2.js') + '\n' + read('js/regions3.js') + '\n' + read('js/regions5.js') + '\n' + read('js/isles.js') + '\n' + read('js/regions4.js') + '\n' + read('js/regions6.js') + '\n' + read('js/balance.js') + '\n' + read('js/bosstough.js') + '\n' + read('js/keeptower.js') + '\n' + read('js/bossgear.js') + '\n' + read('js/boxes.js') + '\n' + read('js/shoes.js') + '\n' + read('js/bigmaps.js') + '\n' + read('js/world.js') + `
renderZone = () => {};   // drawing needs a browser; the maps themselves do not
const out = { version: VERSION, tile: TILE, pr: PR, block: BLOCK, zones: {}, mobs: {} };
for (const id of Object.keys(ZONES)) {
  const D = ZONES[id]; if (!D.mobs) continue;
  const z = getZone(id);
  out.zones[id] = { w: z.w, h: z.h, t: Buffer.from(z.t).toString('base64'), spawnTiles: z.spawnTiles, mobs: D.mobs, safe: !!D.safe || id === 'spire' || id === 'siege' };
  if (D.tower) { TOWER_WAR.on = true; delete zoneCache[id]; const w = getZone(id); TOWER_WAR.on = false; delete zoneCache[id]; // (v2.3.678) the same floor during a guild war, and its flag
    out.zones[id].tw = Buffer.from(w.t).toString('base64'); out.zones[id].flag = w.flag; }
}
for (const id in MOBS) { const m = MOBS[id];
  out.mobs[id] = { lv: m.lv, hp: m.hp, atk: m.atk, def: m.def, flee: m.flee, hit: m.hit, spd: m.spd, size: m.size, range: m.range || 0,
    aggro: !!m.aggro, boss: !!m.boss, calls: !!m.calls, world: m.world || null, mvp: m.mvp || [], name: m.name, undead: !!m.undead, respawn: m.respawn || 0, enrage: m.enrage || 0, drops: m.drops, sigChance: m.sigChance || SIG_CHANCE, skill: m.skill || null, pack: !!m.pack, night: !!m.night }; }
globalThis.__out = out;`;
sandbox.Buffer = Buffer;
vm.runInContext(code.replace(/^"use strict";/gm, ''), sandbox, { filename: 'export-world' });
const out = sandbox.__out;
// (v2.3.374) js/heights.js plants an old oak (a tree tile) on some hilltops when a region is first entered: the
// server's map needs the same tile, or its monsters walk through the tree. Only LV_DESIGNS is read from that file
// (the rest of it wraps browser code).
{ const src = read('js/heights.js'), a = src.indexOf('{', src.indexOf('const LV_DESIGNS='));
  let d = 0, b = a; for (; b < src.length; b++) { if (src[b] === '{') d++; else if (src[b] === '}' && --d === 0) break; }
  const designs = vm.runInContext('(' + src.slice(a, b + 1) + ')', sandbox);
  for (const id in out.zones) { const des = designs[id], z = out.zones[id]; if (!des) continue;
    const t = Buffer.from(z.t, 'base64'); let n = 0;
    for (const h of des.hills || []) if (h.oak) { t[h.oak[1] * z.w + h.oak[0]] = 2; n++; }
    if (n) z.t = t.toString('base64'); } }
const file = path.join(__dirname, 'embervale-world.json');
fs.writeFileSync(file, JSON.stringify(out));
console.log(`wrote ${path.relative(root, file)}: ${Object.keys(out.zones).length} regions, ${Object.keys(out.mobs).length} monsters, ${(fs.statSync(file).size / 1024).toFixed(1)} KB (game v${out.version})`);
