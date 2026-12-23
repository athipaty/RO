// The BUILT game (what players get) uses the same style order as the source files, and place cards show every monster in one row (v2.3.690)
const { spawnSync } = require('child_process'), path = require('path'), url = require('url'), root = path.join(__dirname, '..');
const built = spawnSync(process.execPath, ['tools/build.js'], { cwd: root, encoding: 'utf8' });
process.env.GAME_URL = url.pathToFileURL(path.join(root, 'dist', 'index.html')).href;
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  t.ok(built.status === 0, 'the game builds ' + (built.stderr || '').slice(0, 200));
  const g = await player('Cards', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await g.page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true }); await wait(2000);
    for (let i = 0; i < 20 && !(await g.ev(() => { if (running && P) return true; const b = [...document.querySelectorAll('button')].find(b => /เล่นต่อ|Continue/.test(b.textContent) && b.offsetParent); if (b) b.click(); return false; }).catch(() => false)); i++) await wait(500);
    const o = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), o = {}; P.tut = 'done'; P.lv = 91; P.gold = 1e6; P.visited = Object.keys(ZONES);
      const link = [...document.querySelectorAll('link[rel=stylesheet]')].find(l => /assets\/style-/.test(l.href)); o.order = [...document.querySelectorAll('style')].filter(s => !s.closest('svg') && s.textContent.includes('.tcmobs')).every(s => link.compareDocumentPosition(s) & 4);
      for (const k of ['warp', 'waystone']) { closePanel(); openPanel(k); WSMAP.sel = 'starfall'; refreshPanel(); await w(600); const im = [...panel.querySelectorAll('.tcmob')], r = im.map(e => e.getBoundingClientRect());
        o[k] = { n: im.length, row: new Set(r.map(q => Math.round(q.top))).size, w: Math.round(Math.max(...r.map(q => q.width))), ink: im.map(e => { const c = document.createElement('canvas'); c.width = c.height = 40; const x = c.getContext('2d'); x.drawImage(e, 0, 0, 40, 40); const d = x.getImageData(0, 0, 40, 40).data; let s = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 100) s++; return s; }) }; }
      // a phone out of picture memory: an empty drawing is not kept, and the next try works
      const id = 'moorlantern', di = CanvasRenderingContext2D.prototype.drawImage; delete SIGMOB[id]; CanvasRenderingContext2D.prototype.drawImage = function () {}; const a = sigilMobCanvas(id); CanvasRenderingContext2D.prototype.drawImage = di; o.empty = a === null && !SIGMOB[id]; o.again = !!sigilMobCanvas(id); return o; });
    t.ok(o.order, 'styles from the js files come after style.css in the built game');
    for (const k of ['warp', 'waystone']) t.ok(o[k].n === 5 && o[k].row === 1 && o[k].w <= 84 && o[k].ink.every(n => n > 80), k + ': five monsters in one row, none empty ' + JSON.stringify(o[k]));
    t.ok(o.empty && o.again, 'an empty drawing is never kept; the next try draws it ' + o.empty + o.again);
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.join());
  } finally { await g.close(); }
};
