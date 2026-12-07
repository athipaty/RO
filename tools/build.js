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
  html = html.replace(re, () => (first ? ((first = false), `<script src="${jsName}"></script>`) : ""));

  // 2. the stylesheet
  const cssSrc = fs.readFileSync(path.join(ROOT, "css/style.css"), "utf8");
  const { code: css } = await esbuild.transform(cssSrc, { loader: "css", minify: true, legalComments: "none", charset: "utf8" });
  const cssName = "assets/style-" + hash(css) + ".css";
  fs.writeFileSync(path.join(OUT, cssName), css.replace(/url\((["']?)\.\.\//g, "url($1../")); // assets/ sits beside css/: ../img still works
  if (!html.includes('href="css/style.css"')) throw new Error("css/style.css link not found");
  html = html.replace('href="css/style.css"', `href="${cssName}"`);

  fs.writeFileSync(path.join(OUT, "index.html"), html);
  console.log(`built dist/ in ${Date.now() - t0} ms: ${files.length} scripts ${Math.round(srcBytes / 1024)} KB -> ${jsName} ${Math.round(loader.length / 1024)} KB; css ${Math.round(cssSrc.length / 1024)} -> ${Math.round(css.length / 1024)} KB`);
})().catch((e) => { console.error(e); process.exit(1); });
