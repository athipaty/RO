// Splits the game into what the first screen needs and the rest (v2.3.791, owner request: new players waited too long).
// The order of the files does not change and nothing moves between them. Only the INSIDE of big functions that the first
// screen never calls goes into a second file; a one-line stand-in stays behind that hands the call over:
//   function drawWolf(p,o){...a lot...}   ->   function drawWolf(){return __L[12].apply(this,arguments)}
//   (second file)                              __LD(12,function(p,o){...a lot...})
// Only functions that see nothing but the shared global scope are taken, so they mean the same in another file: one that
// mentions a name of the block or function round it stays where it is. A stand-in that is called before the
// second file has arrived fetches it there and then (js in tools/build.js), so nothing can be missing, only slower.
// A name of the whole game that still means its stand-in is pointed straight at the real function once that is in (the last
// two arguments of __LD), so calls made many times a frame do not go the long way round.
// tools/firstscreen.json lists the functions the first screen does call (made by tools/firstscreen.js); a function that
// is not in the list goes to the second file.
const acorn = require("acorn");
const MIN = 420; // smaller ones are not worth a stand-in
const isFn = (n) => n && (n.type === "FunctionExpression" || n.type === "ArrowFunctionExpression");
// `this` of an arrow at the top of a file, or super/new.target in a method: leave those alone
function tied(fn, arrow) {
  let bad = false;
  const walk = (n, own) => {
    if (bad || !n || typeof n.type !== "string") return;
    if (n.type === "Super" || n.type === "MetaProperty") { bad = true; return; }
    if (own && arrow && (n.type === "ThisExpression" || (n.type === "Identifier" && n.name === "arguments"))) { bad = true; return; }
    const deeper = own && !(n.type === "FunctionExpression" || n.type === "FunctionDeclaration");
    for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach((x) => walk(x, deeper)); else if (v && typeof v === "object") walk(v, deeper); }
  };
  fn.params.forEach((p) => walk(p, true)); walk(fn.body, true);
  return bad;
}
// every name a pattern declares
function names(p, to) {
  if (!p) return;
  if (p.type === "Identifier") to.add(p.name);
  else if (p.type === "ObjectPattern") p.properties.forEach((q) => names(q.value || q.argument, to));
  else if (p.type === "ArrayPattern") p.elements.forEach((e) => names(e, to));
  else if (p.type === "AssignmentPattern") names(p.left, to);
  else if (p.type === "RestElement") names(p.argument, to);
}
// every name a function mentions (property names after a dot do not count)
function uses(fn) {
  const s = new Set();
  const walk = (n) => {
    if (!n || typeof n.type !== "string") return;
    if (n.type === "Identifier") { s.add(n.name); return; }
    for (const k in n) {
      if (!n.computed && ((n.type === "MemberExpression" && k === "property") || (n.type === "Property" && k === "key"))) continue;
      const v = n[k]; if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === "object") walk(v);
    }
  };
  walk(fn); return s;
}
// what a list of statements declares, loops and var inside them too
function declared(list, to) {
  const walk = (n, top) => {
    if (!n || typeof n.type !== "string") return;
    if (n.type === "FunctionDeclaration" || n.type === "ClassDeclaration") { if (n.id) to.add(n.id.name); return; }
    if (isFn(n)) return;
    if (n.type === "VariableDeclaration") n.declarations.forEach((d) => names(d.id, to));
    for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach((x) => walk(x)); else if (v && typeof v === "object") walk(v); }
  };
  list.forEach((x) => walk(x)); return to;
}
// -> [{key, start, end, stub(id), impl}] for one file, in the order they stand
function find(src, file, news) {
  const ast = acorn.parse(src, { ecmaVersion: "latest" }), out = [], seen = new Map(); let decl = null; // decl: the const line at the top of the file we are in
  const add = (name, fn, start, end, stub, inner, bind) => {
    if (fn.generator || fn.end - fn.start < MIN || news.has(name.split(".").pop())) return;
    if (tied(fn, fn.type === "ArrowFunctionExpression")) return;
    if (inner.size || (fn.type === "FunctionExpression" && fn.id)) { // names of the block round it (or its own): it has to stay
      const u = uses({ type: "X", p: fn.params, b: fn.body }); for (const x of inner) if (u.has(x)) return;
      if (fn.type === "FunctionExpression" && fn.id && u.has(fn.id.name)) return;
    }
    const n = (seen.get(name) || 0) + 1; seen.set(name, n);
    const key = file + "|" + name + (n > 1 ? "#" + n : "");
    const a = fn.async ? "async " : "";
    const impl = fn.type === "ArrowFunctionExpression" ? src.slice(fn.start, fn.end) : a + "function" + src.slice(src.indexOf("(", fn.id ? fn.id.end : fn.start), fn.end);
    out.push({ key, start, end, stub, impl, bind: bind && !inner.has(bind.split(".")[0]) ? bind : null, decl });
  };
  const call = (id) => "(){return __L[" + id + "].apply(this,arguments)}";
  const nm = (n) => src.slice(n.start, n.end).replace(/\s+/g, "").slice(0, 60);
  const visit = (n, name, inner, bind) => {
    if (!n || typeof n.type !== "string") return;
    if (n.type === "FunctionDeclaration") return add(n.id.name, n, n.start, n.end, (id) => "function " + n.id.name + call(id), inner, inner.size ? null : n.id.name);
    if (isFn(n)) return add(name || "fn", n, n.start, n.end, (id) => "(function" + call(id) + ")", inner, bind);
    if (n.type === "ClassDeclaration" || n.type === "ClassExpression" || n.type === "TemplateLiteral" || n.type === "TaggedTemplateExpression") return;
    if (n.type === "CallExpression" && isFn(n.callee)) { // (()=>{...})(): runs now, so look inside
      n.arguments.forEach((x) => visit(x, name, inner));
      if (n.callee.async || n.callee.generator) return;
      const own = new Set(inner); n.callee.params.forEach((p) => names(p, own)); if (n.callee.id) own.add(n.callee.id.name); own.add("arguments");
      if (n.callee.body.type === "BlockStatement") { declared(n.callee.body.body, own); n.callee.body.body.forEach((x) => visit(x, name, own)); }
      return;
    }
    if (n.type === "BlockStatement") { const own = declared(n.body, new Set(inner)); n.body.forEach((x) => visit(x, name, own)); return; }
    if (n.type === "ForStatement" || n.type === "ForOfStatement" || n.type === "ForInStatement" || n.type === "SwitchStatement") inner = declared([n], new Set(inner));
    if (n.type === "CatchClause") { inner = new Set(inner); names(n.param, inner); }
    if (n.type === "VariableDeclarator") return visit(n.init, n.id.type === "Identifier" ? n.id.name : name, inner, decl && n.id.type === "Identifier" ? n.id.name : null);
    if (n.type === "AssignmentExpression") return visit(n.right, nm(n.left), inner, n.operator !== "=" ? null : n.left.type === "Identifier" ? n.left.name : n.left.type === "MemberExpression" && !n.left.computed && n.left.object.type === "Identifier" ? n.left.object.name + "." + n.left.property.name : null);
    if (n.type === "CallExpression") { visit(n.callee, name, inner); n.arguments.forEach((x) => visit(x, (name ? name + "." : "") + nm(n.callee), inner)); return; }
    if (n.type === "Property") {
      if (n.kind !== "init") return;
      const k = (name ? name + "." : "") + (n.computed ? "[]" : n.key.name || n.key.value);
      if (n.method) { if (!n.computed) add(k, n.value, n.start, n.end, (id) => src.slice(n.key.start, n.key.end) + call(id), inner); return; }
      return visit(n.value, k, inner);
    }
    for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach((x) => visit(x, name, inner)); else if (v && typeof v === "object") visit(v, name, inner); }
  };
  ast.body.forEach((n) => { decl = n.type === "VariableDeclaration" ? n : null; visit(n, "", new Set()); });
  return out.sort((a, b) => a.start - b.start);
}
// sources: [{file, src}] -> {first:[src], late:[{file, src}], keys:[key of id 0, 1, ...]}
function split(sources, keep) {
  const news = new Set(); for (const { src } of sources) for (const m of src.matchAll(/\bnew\s+([A-Za-z_$][\w$]*)/g)) news.add(m[1]);
  const first = [], late = [], keys = [];
  for (const { file, src } of sources) {
    let out = "", at = 0, l = "";
    let was = null;
    for (const f of find(src, file, news)) {
      if (keep.has(f.key)) continue;
      if (f.bind && f.decl && f.decl.kind === "const" && f.decl !== was) { was = f.decl; out += src.slice(at, was.start) + "let"; at = was.start + 5; } // a const could not be pointed at the real one
      const id = keys.push(f.key) - 1; out += src.slice(at, f.start) + f.stub(id); at = f.end; l += "__LD(" + id + "," + f.impl + (f.bind ? ",()=>" + f.bind + ",f=>{" + f.bind + "=f}" : "") + ");\n";
    }
    first.push(out + src.slice(at)); if (l) late.push({ file, src: (/^\s*(\/\*[\s\S]*?\*\/\s*)?["']use strict["']/.test(src) ? '"use strict";' : "") + l });
  }
  return { first, late, keys };
}
module.exports = { split };
