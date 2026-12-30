// Checks the festival hub page links to all 4 greetings.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
for (const path of ['./new-year-christmas/', './new-year-ind/', './new-year-aus/', './new-year-ny/']) {
  assert.ok(html.includes(`href="${path}"`), `missing hub link: ${path}`);
}
for (const label of ['Christmas', 'India', 'Australia', 'USA']) {
  assert.ok(html.includes(label), `missing label: ${label}`);
}
console.log('ok: festival hub links all 4 greetings');
