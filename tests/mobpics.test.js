// (v2.3.713, player picture) a phone short of picture memory hands back empty drawings: the card shows a paw print and the
// monster follows as soon as it can be drawn; an empty picture is never kept
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Pics', newRoom(), { server: 'http://127.0.0.1:9', mobile: true });
  try {
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), out = {}, ids = ['hellimp', 'ashrevenant', 'voltaris'];
      const pr = CanvasRenderingContext2D.prototype, real = pr.getImageData;
      const ink = async u => { const im = new Image(); im.src = u; await im.decode(); const c = document.createElement('canvas'); c.width = c.height = 60; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 60, 60); const d = real.call(x, 0, 0, 60, 60).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 60) n++; return n / 3600; };
      const box = document.createElement('div'); document.body.appendChild(box);
      pr.getImageData = function (a, b, c, d) { return new ImageData(c, d); };
      for (const id of ids) { box.insertAdjacentHTML('beforeend', `<img src="${qcMob(id)}"><img src="${mobPicURL(id)}">`); }
      await w(700); out.wait = []; for (const i of box.children) out.wait.push(await ink(i.src));
      pr.getImageData = real; const t0 = performance.now(); while (performance.now() - t0 < 9000 && [...box.children].some(i => /#mobw:/.test(i.src))) await w(200);
      out.ms = Math.round(performance.now() - t0); out.after = []; for (const i of box.children) out.after.push([await ink(i.src), /^blob:|^data:image\/png/.test(i.src)]);
      out.again = await ink(qcMob('hellimp')); 
      // (v2.3.763) the kept drawing is wiped, the phone cannot encode it, or cannot open the finished picture
      sigilMobCanvas('scarab').getContext('2d').clearRect(0, 0, 144, 144); out.wiped = await ink(mobStickerURL('scarab'));
      const enc = HTMLCanvasElement.prototype.toDataURL; HTMLCanvasElement.prototype.toDataURL = () => 'data:,'; box.innerHTML = `<img src="${mobStickerURL('cactoid')}">`; out.paw = /#mobw:/.test(box.firstChild.src); HTMLCanvasElement.prototype.toDataURL = enc;
      const dead = URL.createObjectURL(new Blob([''], { type: 'image/png' })); SIGURL.hopper = dead; box.insertAdjacentHTML('beforeend', `<img src="${dead}">`);
      const t1 = performance.now(); await w(300); while (performance.now() - t1 < 6000 && [...box.children].some(i => /#mobw:/.test(i.src) || i.src === dead)) await w(200); out.back = []; for (const i of box.children) out.back.push(await ink(i.src));
      box.remove(); return out; });
    t.ok(r.wait.every(n => n > .02), 'while it cannot be drawn there is a paw print, not an empty box ' + r.wait);
    t.ok(r.after.every(([n, ok]) => n > .12 && ok), `the monsters appear by themselves when there is room again (${r.ms} ms) ` + JSON.stringify(r.after));
    t.ok(r.again > .12, 'and the real picture is the one kept');
    t.ok(r.wiped > .12, 'a wiped drawing is made again ' + r.wiped); t.ok(r.paw && r.back.length === 2 && r.back.every(n => n > .12), 'one that could not be encoded or opened comes back by itself ' + r.back);
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
