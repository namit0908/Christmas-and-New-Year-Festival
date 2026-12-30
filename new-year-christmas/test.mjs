// Checks the name rule that guards both the form and the ?from= link, and that the page script parses.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const m = html.match(/const NAME_RE = (\/.*\/u);/);
assert.ok(m, 'NAME_RE not found in index.html');
const NAME_RE = new Function(`return ${m[1]}`)();

for (const ok of ['Asha', 'Mary Ann', "O'Brien", 'Jean-Luc', 'José', 'अर्जुन', 'A'.repeat(30)])
  assert.ok(NAME_RE.test(ok), `should accept: ${ok}`);
for (const bad of ['', 'R2D2', 'Asha1', '<b>x</b>', 'a&b', 'x'.repeat(31), '😀', 'a/b', 'a\nb'])
  assert.equal(NAME_RE.test(bad), false, `should reject: ${bad}`);

const script = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
new Function(script.replace(/^import .*$/gm, '')); // parse only (never run): throws on a syntax error
console.log('ok: name rule and script syntax');
