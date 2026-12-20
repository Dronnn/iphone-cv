// Refreshes js/github.js with the public contribution calendar.
// Run: node tools/update-github.mjs
import { writeFileSync } from 'node:fs';

const user = 'Dronnn';
const html = await (await fetch(`https://github.com/users/${user}/contributions`)).text();
const total = html.match(/([\d,]+)\s+contributions\s+in the last year/)?.[1];
const days = [...html.matchAll(/<td[^>]*data-date="([\d-]+)"[^>]*data-level="(\d)"/g)]
  .map((m) => [m[1], m[2]])
  .sort((a, b) => (a[0] < b[0] ? -1 : 1));
if (!total || days.length < 360) throw new Error('GitHub page format changed, js/github.js left as is');

const data = { user, total, from: days[0][0], levels: days.map((d) => d[1]).join('') };
writeFileSync(new URL('../js/github.js', import.meta.url), `window.GITHUB = ${JSON.stringify(data)};\n`);
console.log(`${total} contributions, ${days.length} days from ${data.from}`);
