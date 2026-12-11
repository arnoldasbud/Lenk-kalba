'use strict';
// Įkelia programą (data-pl.js + data-ar.js + <script> iš index.html) į smėlio dėžę su suklastotais naršyklės objektais.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

const appCode = () => [...read('index.html').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n');

const el = () => new Proxy(function () {}, {
  get: (t, k) => (k === 'hidden' ? false : k === 'querySelectorAll' ? () => [] : el()),
  set: () => true,
  apply: () => el(),
});

function load(course) {
  const store = {};
  const sandbox = {
    sessionStorage: { getItem: k => (k === 'kalba-kursas' ? course : null), setItem() {} },
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: {
      getElementById: () => el(), addEventListener() {}, documentElement: { dataset: {}, removeAttribute() {} },
      createElement: () => el(), head: { appendChild() {} }, body: { contains: () => true }, title: '',
    },
    window: {}, location: { protocol: 'file:', reload() {} }, navigator: {}, scrollTo() {}, console, setTimeout, clearTimeout,
  };
  const code = read('data-pl.js') + '\n' + read('data-ar.js') + '\n' + appCode().replace('"use strict";', '') + `
;return {LESSONS,GSTEPS,GRAMMAR,STAGES,SPK,TEXTS,buildText,arOf,goalsOf,flat,norm,allWords,checkSent,checkAns,grade,rvFinish,addCard,diffHtml,ltAlts,numPl,zlPl,numAr,numSay,hardWords,buildNum,
  get S(){return S}, get RV(){return RV}, set RV(v){RV=v}};`;
  return new Function(...Object.keys(sandbox), code)(...Object.values(sandbox));
}

module.exports = { load };
