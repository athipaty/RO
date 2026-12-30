// Builds the live site into dist/ (v2.3.129; Vercel runs this on every deploy, see vercel.json).
// The game is 270+ small script files. A phone fetched each one and, on every later visit, asked again whether each had
// changed: slow on mobile data. Here they are minified and packed into ONE file with a content hash in its name
// (assets/game-<hash>.js; since v2.3.791 a second one, assets/late-<hash>.js, for what the first screen does not need), which phones keep for a year and never re-check; a new version has a new name.
// Each file still runs as its own <script>, exactly as before: the packed file adds them one by one (an error in one
// stops only that one, a later file's const is not seen early, and errors still name the file through sourceURL).
// The repository and the tests keep using the separate files; only the deployed copy is packed.
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const zlib = require("zlib"), { promisify } = require("util");
const esbuild = require("esbuild"), { split } = require("./latesplit.js");
const ROOT = path.join(__dirname, ".."), OUT = path.join(ROOT, "dist");
const SKIP = new Set(["dist", "node_modules", "tests", "tools", "docs", ".git", ".bots", "package.json", "package-lock.json", "vercel.json", "README.md", "ROADMAP.md", ".gitignore"]);
const hash = (s) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 10);

function copyTree(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const name of fs.readdirSync(from)) {
    if (from === ROOT && SKIP.has(name)) continue;
    const a = path.join(from, name), b = path.join(to, name);
    if (fs.statSync(a).isDirectory()) copyTree(a, b); else fs.copyFileSync(a, b);
  }
}

(async () => {
  const t0 = Date.now();
  fs.rmSync(OUT, { recursive: true, force: true });
  copyTree(ROOT, OUT);
  fs.mkdirSync(path.join(OUT, "assets"), { recursive: true });
  let html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

  // 1. the scripts, in page order
  const re = /<script src="(js\/[^"?#]+\.js)"><\/script>/g;
  const files = [...html.matchAll(re)].map((m) => m[1]);
  if (files.length < 200) throw new Error("only " + files.length + " scripts found in index.html");
  let srcBytes = 0;
  const sources = files.map((file) => { const src = fs.readFileSync(path.join(ROOT, file), "utf8"); srcBytes += src.length; return { file, src }; });
  // (v2.3.791) two files: what the first screen needs, and the rest (tools/latesplit.js). ALL_LATE=1: tools/firstscreen.js
  const keep = new Set(process.env.ALL_LATE ? [] : JSON.parse(fs.readFileSync(path.join(__dirname, "firstscreen.json"), "utf8")));
  const cut = split(sources, keep);
  const pack = async (src, file) => (await esbuild.transform(src, { minify: true, legalComments: "none", charset: "utf8" })).code + "\n//# sourceURL=" + file; // no format: top-level names stay
  const parts = await Promise.all(files.map((f, i) => pack(cut.first[i], f))), lateParts = await Promise.all(cut.late.map((x) => pack(x.src, x.file + "?late")));
  const late = "__LP(" + JSON.stringify(lateParts) + ");", loader = "__LP(" + JSON.stringify(parts) + ");";
  const jsName = "assets/game-" + hash(loader + late) + ".js", lateName = "assets/late-" + hash(late) + ".js";
  fs.writeFileSync(path.join(OUT, jsName), loader); fs.writeFileSync(path.join(OUT, lateName), late);
  if (process.env.ALL_LATE) fs.writeFileSync(path.join(OUT, "late-keys.json"), JSON.stringify(cut.keys));
  // the live site also gets both packed as tightly as Brotli can (the site's own packing on the way out is a quick one);
  // vercel.json names the packing for *.br. It takes some 10 seconds, so not on every local build
  const tight = !!(process.env.VERCEL || process.env.BR);
  if (tight) await Promise.all([[jsName, loader], [lateName, late]].map(async ([n, t]) => { const b = Buffer.from(t); fs.writeFileSync(path.join(OUT, n + ".br"), await promisify(zlib.brotliCompress)(b, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11, [zlib.constants.BROTLI_PARAM_LGWIN]: 24, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: b.length } })); }));
  // the first script tag becomes the packed file, the others go
  let first = true;
  html = html.replace(re, () => (first ? ((first = false), "") : ""));
  // (v2.3.183) a loading screen with a real progress bar. The packed file is fetched by a small script at the top of
  // the page that counts the bytes as they arrive, instead of a plain <script> tag at the bottom that showed a page
  // nobody could use yet (or nothing at all) until it had arrived. It runs once the page is parsed, exactly where the
  // old tag ran; the game's DOMContentLoaded and load handlers are then called as before. From a file (the tests), or
  // if fetch fails, it falls back to a <script src>.
  const fill = { SRC: jsName, LATE: lateName, TOTAL: Buffer.byteLength(loader), LTOTAL: Buffer.byteLength(late), N: cut.keys.length, BR: tight };
  const { code: bootJs } = await esbuild.transform(fs.readFileSync(path.join(__dirname, "boot.js"), "utf8").replace(/\$([A-Z]+)\$/g, (m, k) => JSON.stringify(fill[k])), { minify: true, legalComments: "none", charset: "utf8" });
  // someone who has never played here sees the first page itself, at once, and can press Play while the game comes in
  const cover = fs.readFileSync(path.join(__dirname, "cover.html"), "utf8").trim();
  const boot = `<div id="bootL" role="progressbar" aria-label="Loading Sigilheart" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">` +
    `<img src="data:image/webp;base64,${fs.readFileSync(path.join(ROOT, "img/boot.webp")).toString("base64")}" alt="" width="84" height="84"><b>Sigilheart</b><div id="bootB"><i id="bootI"></i></div><span id="bootT">Loading…</span>${cover}</div>` +
    `<style>#bootL{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;` +
    `background:radial-gradient(120% 80% at 50% 100%,#3a2414,#0b0e13 70%);color:#f3e6c8;font:600 15px system-ui,sans-serif;transition:opacity .35s}` +
    `#bootL img{width:84px;height:84px;border-radius:20px;box-shadow:0 0 40px rgba(255,170,80,.35)}#bootL b{font:700 34px/1 Georgia,serif;color:#ffd27a;letter-spacing:.01em}` +
    `#bootL #bootB{display:block;width:min(280px,70vw);height:10px;min-height:0;max-height:10px;padding:0;margin:0;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,210,122,.25)}` +
    `#bootL #bootI{display:block;position:static;height:100%;width:3%;margin:0;padding:0;border-radius:99px;background:linear-gradient(90deg,#f0b54a,#ff7a45);transition:width .2s}` +
    `#bootL #bootT{opacity:.8;font-variant-numeric:tabular-nums}#bootL.gone{opacity:0;pointer-events:none}#bootL.cv.gone #cvB button{pointer-events:auto}</style>` +
    `<script>${bootJs.trim()}</script>`;
  if (!html.includes("<body>\n")) throw new Error("<body> not found");
  html = html.replace("<body>\n", () => "<body>\n" + boot + "\n<!--boot-->");
  // the stylesheets no longer hold up the first paint: the loading screen shows straight away. The fonts load on the side;
  // the game's own stylesheet moves just below the loading screen
  const fontRe = /<link rel="stylesheet" href="(https:\/\/fonts\.googleapis\.com[^"]+)">/;
  if (!fontRe.test(html)) throw new Error("font link not found");
  html = html.replace(fontRe, (m, href) => `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${href}" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="${href}"></noscript>`);

  // 2. the stylesheet
  const cssSrc = fs.readFileSync(path.join(ROOT, "css/style.css"), "utf8");
  const { code: css } = await esbuild.transform(cssSrc, { loader: "css", minify: true, legalComments: "none", charset: "utf8" });
  const cssName = "assets/style-" + hash(css) + ".css";
  fs.writeFileSync(path.join(OUT, cssName), css.replace(/url\((["']?)\.\.\//g, "url($1../")); // assets/ sits beside css/: ../img still works
  if (!html.includes('href="css/style.css"')) throw new Error("css/style.css link not found");
  const cssTag = `<link rel="stylesheet" href="css/style.css">`;
  if (!html.includes(cssTag)) throw new Error("css/style.css link tag not found");
  html = html.replace(cssTag, ""); // (it moves below the loading screen)
  // (v2.3.690) the game's files add their own <style> to the head, which is now ABOVE the stylesheet: old rules in style.css
  // then beat newer ones on the live game only (big scattered monster pictures on the place cards). Their styles go right
  // below the stylesheet instead, in the order they are added: the same order as when the files are played unbuilt.
  const cssOrder = `<script id="cssOrder">{const m=document.getElementById("cssOrder"),h=document.head,add=h.appendChild;h.appendChild=n=>n&&n.nodeName==="STYLE"?m.parentNode.insertBefore(n,m):add.call(h,n);}</script>`;
  html = html.replace("<!--boot-->", `<link rel="stylesheet" href="${cssName}" onerror="var l=this,n=l.n=(l.n||0)+1;if(n<15)setTimeout(function(){l.href='${cssName}?r='+n},n<3?n*1000:3000)">\n${cssOrder}\n`);

  fs.writeFileSync(path.join(OUT, "index.html"), html);
  console.log(`built dist/ in ${Date.now() - t0} ms: ${files.length} scripts ${Math.round(srcBytes / 1024)} KB -> ${jsName} ${Math.round(loader.length / 1024)} KB + later ${Math.round(late.length / 1024)} KB; css ${Math.round(cssSrc.length / 1024)} -> ${Math.round(css.length / 1024)} KB`);
})().catch((e) => { console.error(e); process.exit(1); });
