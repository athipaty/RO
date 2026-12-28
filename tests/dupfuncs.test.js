// v2.3.764: every script shares one scope, so a second function of the same name silently replaces the first
// (js/jobpose.js did that to the job pin's jpTick). Only the known, harmless pair is let through.
const fs = require('fs'), path = require('path');
module.exports = async t => {
  const root = path.join(__dirname, '..'), at = {};
  for (const m of fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="(js\/[^"]+)"/g))
    for (const f of fs.readFileSync(path.join(root, m[1]), 'utf8').matchAll(/^(?:async )?function\*? ([\w$]+)/gm)) (at[f[1]] = at[f[1]] || []).push(m[1]);
  const dup = Object.keys(at).filter(k => at[k].length > 1 && k !== 'shade').map(k => k + ' in ' + at[k].join(' + '));
  t.ok(Object.keys(at).length > 1000 && !dup.length, 'no two scripts define the same function' + (dup.length ? ': ' + dup.join('; ') : ''));
};
