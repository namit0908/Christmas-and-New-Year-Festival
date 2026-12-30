// Checks the name rule that guards both the form and the ?from= link, and that the page script parses.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const m = html.match(/const NAME_RE = (\/.*\/u);/);
assert.ok(m, 'NAME_RE not found in new-year/index.html');
const NAME_RE = new Function(`return ${m[1]}`)();

for (const ok of ['Asha', 'Mary Ann', "O'Brien", 'Jean-Luc', 'José', 'अर्जुन', 'A'.repeat(30)])
  assert.ok(NAME_RE.test(ok), `should accept: ${ok}`);
for (const bad of ['', 'R2D2', 'Asha1', '<b>x</b>', 'a&b', 'x'.repeat(31), '😀', 'a/b', 'a\nb'])
  assert.equal(NAME_RE.test(bad), false, `should reject: ${bad}`);

const script = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
new Function(script.replace(/^import .*$/gm, '')); // parse only (never run): throws on a syntax error

// Check optional company, phone & email validators
const coM = html.match(/const COMPANY_RE = (\/.*\/u);/);
const telM = html.match(/const PHONE_RE = (\/.*\/);/);
const emM = html.match(/const EMAIL_RE = (\/.*\/);/);
assert.ok(coM && telM && emM, 'COMPANY_RE, PHONE_RE, or EMAIL_RE missing');
const COMPANY_RE = new Function(`return ${coM[1]}`)();
const PHONE_RE = new Function(`return ${telM[1]}`)();
const EMAIL_RE = new Function(`return ${emM[1]}`)();
assert.ok(COMPANY_RE.test('Acme & Co. (USA)'));
assert.equal(COMPANY_RE.test('<b>bad</b>'), false);
assert.ok(PHONE_RE.test('+1 555 123 4567'));
assert.ok(PHONE_RE.test('+91 98765 43210'));
assert.equal(PHONE_RE.test('abc123'), false);
assert.ok(EMAIL_RE.test('hello@example.com'));
assert.equal(EMAIL_RE.test('not-an-email'), false);

// Verify core Times Square Ball Drop elements are present
for (const needle of ['2027', 'Times Square', 'Auld Lang Syne', 'from', 'launchAtScreen', 'cursorSparks']) {
  assert.ok(html.includes(needle), `expected "${needle}" in new-year/index.html`);
}
console.log('ok: name/company/phone rules, script syntax, and New Year ball drop checks');
