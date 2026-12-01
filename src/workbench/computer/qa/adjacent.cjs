const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const dir = process.env.JOURNEY_QA_OUTPUT || '/tmp/journey-offline';
const pages = JSON.parse(fs.readFileSync(path.join(dir, 'pages.json'), 'utf8'));
const sha = value => crypto.createHash('sha256').update(value).digest('hex');
const normalize = page => page.svg.replace(/ aria-label="[^"]*"/g, '');
const rows = [];
for (let i = 1; i < pages.length; i++) {
  const previous = pages[i - 1], current = pages[i];
  if (previous.scene !== current.scene) continue;
  const a = normalize(previous), b = normalize(current);
  const drawing = svg => svg.replace(/<text\b[\s\S]*?<\/text>/g, '');
  rows.push({ scene: current.scene, steps: [previous.index + 1, current.index + 1],
    hashes: [sha(a), sha(b)], identicalSvg: a === b,
    identicalDrawingIgnoringText: drawing(a) === drawing(b) });
}
const identical = rows.filter(row => row.identicalSvg);
const textOnly = rows.filter(row => row.identicalDrawingIgnoringText);
fs.writeFileSync(path.join(dir, 'adjacent-hashes.json'), JSON.stringify(rows, null, 2));
console.log(JSON.stringify({ pages: pages.length, adjacentPairs: rows.length,
  identicalSvg: identical, identicalDrawingIgnoringText: textOnly }, null, 2));
process.exitCode = identical.length || textOnly.length ? 1 : 0;
