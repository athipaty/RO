// Builds the live site into dist/ (v2.3.129; Vercel runs this on every deploy, see vercel.json).
// The game is 270+ small script files. A phone fetched each one and, on every later visit, asked again whether each had
// changed: slow on mobile data. Here they are minified and packed into ONE file with a content hash in its name
// (assets/game-<hash>.js), which phones keep for a year and never re-check; a new version has a new name.
// Each file still runs as its own <script>, exactly as before: the packed file adds them one by one (an error in one
// stops only that one, a later file's const is not seen early, and errors still name the file through sourceURL).
// The repository and the tests keep using the separate files; only the deployed copy is packed.
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const esbuild = require("esbuild");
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
  const parts = [];
  for (const f of files) {
    const src = fs.readFileSync(path.join(ROOT, f), "utf8"); srcBytes += src.length;
    const { code } = await esbuild.transform(src, { minify: true, legalComments: "none", charset: "utf8" }); // no format: top-level names stay
    parts.push(code + "\n//# sourceURL=" + f);
  }
  const loader = "(function(){var S=" + JSON.stringify(parts) +
    ";for(var i=0;i<S.length;i++){var e=document.createElement('script');e.text=S[i];document.head.appendChild(e);}})();";
  const jsName = "assets/game-" + hash(loader) + ".js";
  fs.writeFileSync(path.join(OUT, jsName), loader);
  // the first script tag becomes the packed file, the others go
  let first = true;
  html = html.replace(re, () => (first ? ((first = false), "") : ""));
  // (v2.3.183) a loading screen with a real progress bar. The packed file is fetched by a small script at the top of
  // the page that counts the bytes as they arrive, instead of a plain <script> tag at the bottom that showed a page
  // nobody could use yet (or nothing at all) until it had arrived. It runs once the page is parsed, exactly where the
  // old tag ran; the game's DOMContentLoaded and load handlers are then called as before. From a file (the tests), or
  // if fetch fails, it falls back to a <script src>.
  const bytes = Buffer.byteLength(loader, "utf8");
  const boot = `<div id="bootL" role="progressbar" aria-label="Loading Sigilheart" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">` +
    `<img src="img/icon-192.png" alt="" width="84" height="84"><b>Sigilheart</b><div id="bootB"><i id="bootI"></i></div><span id="bootT">Loading…</span></div>` +
    `<style>#bootL{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;` +
    `background:radial-gradient(120% 80% at 50% 100%,#3a2414,#0b0e13 70%);color:#f3e6c8;font:600 15px system-ui,sans-serif;transition:opacity .35s}` +
    `#bootL img{width:84px;height:84px;border-radius:20px;box-shadow:0 0 40px rgba(255,170,80,.35)}#bootL b{font:700 34px/1 Georgia,serif;color:#ffd27a;letter-spacing:.01em}` +
    `#bootL #bootB{display:block;width:min(280px,70vw);height:10px;min-height:0;max-height:10px;padding:0;margin:0;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,210,122,.25)}` +
    `#bootL #bootI{display:block;position:static;height:100%;width:3%;margin:0;padding:0;border-radius:99px;background:linear-gradient(90deg,#f0b54a,#ff7a45);transition:width .2s}` +
    `#bootL #bootT{opacity:.8;font-variant-numeric:tabular-nums}#bootL.gone{opacity:0;pointer-events:none}</style>` +
    `<script>(function(){var SRC=${JSON.stringify(jsName)},TOTAL=${bytes},th=false;` +
    `try{var q=new URLSearchParams(location.search).get('lang');th=q?q==='th':localStorage.getItem('embervale.lang')==='th';}catch(e){}` +
    `var L=document.getElementById('bootL'),I=document.getElementById('bootI'),T=document.getElementById('bootT'),W=th?'กำลังโหลด':'Loading',done=false;` +
    `function show(p){p=Math.max(3,Math.min(100,Math.round(p)));I.style.width=p+'%';T.textContent=W+'… '+p+'%';L.setAttribute('aria-valuenow',p);}` +
    `function parsed(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();}` +
    `function after(){if(done)return;done=true;show(100);try{sessionStorage.removeItem('sh.bootre');}catch(e){}` +
    `try{document.dispatchEvent(new Event('DOMContentLoaded',{bubbles:true}));}catch(e){}` +
    `if(document.readyState==='complete'){try{window.dispatchEvent(new Event('load'));}catch(e){}}` +
    `requestAnimationFrame(function(){requestAnimationFrame(function(){L.className='gone';setTimeout(function(){L.remove();},400);});});}` +
    `function run(code){parsed(function(){var s=document.createElement('script');s.text=code;document.body.appendChild(s);after();});}` +
    // (v2.3.739) for a few seconds while a new version goes live the site can answer "not found" for the game file, and the
    // browser would keep that answer for a year. So: ask again past the browser's memory, about 35 seconds long; and when
    // the page itself has moved on to a newer file, open the page again (at most 3 times)
    `function giveUp(){T.textContent=th?'โหลดไม่สำเร็จ แตะเพื่อลองใหม่':'Could not load. Tap to try again.';L.onclick=function(){location.reload();};}` +
    `function newer(){return fetch(location.pathname+'?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.text():'';}).then(function(h){var m=/assets\\/game-[0-9a-f]+\\.js/.exec(h);if(!m||m[0]===SRC)return false;` +
    `var k='sh.bootre',n=0;try{n=+sessionStorage.getItem(k)||0;if(n>=3)return false;sessionStorage.setItem(k,n+1);}catch(e){return false;}location.reload();return true;}).catch(function(){return false;});}` +
    `function again(n){if(n>12){giveUp();return;}T.textContent=th?'กำลังอัปเดตเกม รอสักครู่…':'The game is updating, one moment…';` +
    `setTimeout(function(){(n>1?newer():Promise.resolve(false)).then(function(go){if(!go)get(n===1?SRC:SRC+'?r='+n,'reload').then(run,function(){again(n+1);});});},n<3?n*1000:3000);}` +
    `function tag(){parsed(function(){var s=document.createElement('script');s.src=SRC;s.onload=after;s.onerror=giveUp;document.body.appendChild(s);});}` +
    `if(!/^https?:/.test(location.protocol)||!window.fetch||!window.TextDecoder){show(30);tag();return;}` +
    `function get(u,c){return fetch(u,{cache:c}).then(function(r){if(!r.ok||!r.body)throw 0;var rd=r.body.getReader(),dec=new TextDecoder(),got=0,out='';` +
    `function pump(){return rd.read().then(function(x){if(x.done){out+=dec.decode();return out;}got+=x.value.length;show(got/TOTAL*100);out+=dec.decode(x.value,{stream:true});return pump();});}return pump();});}` +
    `get(SRC,'default').then(run,function(){again(1);});show(3);})();</script>`;
  if (!html.includes("<body>\n")) throw new Error("<body> not found");
  html = html.replace("<body>\n", "<body>\n" + boot + "\n");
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
  html = html.replace("})();</script>\n", `})();</script>\n<link rel="stylesheet" href="${cssName}" onerror="var l=this,n=l.n=(l.n||0)+1;if(n<15)setTimeout(function(){l.href='${cssName}?r='+n},n<3?n*1000:3000)">\n${cssOrder}\n`);

  fs.writeFileSync(path.join(OUT, "index.html"), html);
  console.log(`built dist/ in ${Date.now() - t0} ms: ${files.length} scripts ${Math.round(srcBytes / 1024)} KB -> ${jsName} ${Math.round(loader.length / 1024)} KB; css ${Math.round(cssSrc.length / 1024)} -> ${Math.round(css.length / 1024)} KB`);
})().catch((e) => { console.error(e); process.exit(1); });
