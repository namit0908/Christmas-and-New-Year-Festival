// Validates name/company/phone/email rules, script syntax, and Sydney Harbour elements.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const m = html.match(/const NAME_RE = (\/.*\/u);/);
assert.ok(m, 'NAME_RE not found');
const NAME_RE = new Function(`return ${m[1]}`)();

for (const ok of ['Lachlan', 'Matilda Rose', "O'Connor", 'Jean-Luc', 'José', 'अर्जुन', 'A'.repeat(30)])
  assert.ok(NAME_RE.test(ok), `should accept: ${ok}`);
for (const bad of ['', 'R2D2', 'Asha1', '<b>x</b>', 'a&b', 'x'.repeat(31), '😀', 'a/b', 'a\nb'])
  assert.equal(NAME_RE.test(bad), false, `should reject: ${bad}`);

const script = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
new Function(script.replace(/^import .*$/gm, '')); // parse only

const coM = html.match(/const COMPANY_RE = (\/.*\/u);/);
const telM = html.match(/const PHONE_RE = (\/.*\/);/);
const emM = html.match(/const EMAIL_RE = (\/.*\/);/);
assert.ok(coM && telM && emM, 'COMPANY_RE, PHONE_RE, or EMAIL_RE missing');
const COMPANY_RE = new Function(`return ${coM[1]}`)();
const PHONE_RE = new Function(`return ${telM[1]}`)();
const EMAIL_RE = new Function(`return ${emM[1]}`)();
assert.ok(COMPANY_RE.test('Harbour Co. Pty Ltd'));
assert.equal(COMPANY_RE.test('<b>bad</b>'), false);
assert.ok(PHONE_RE.test('+61 412 345 678'));
assert.ok(PHONE_RE.test('+1 555 123 4567'));
assert.equal(PHONE_RE.test('abc123'), false);
assert.ok(EMAIL_RE.test('gday@example.com.au'));
assert.equal(EMAIL_RE.test('bad-email'), false);

for (const needle of ['Sydney Harbour', '2027', 'Auld Lang Syne', 'launchAtScreen', 'cursorSparks', 'value="+61" selected']) {
  assert.ok(html.includes(needle), `expected "${needle}" in australia-new-year/index.html`);
}
console.log('ok: Australia New Year Sydney Harbour checks passed');
