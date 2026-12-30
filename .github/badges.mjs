// Draws the version badge of each project from its latest release: node .github/badges.mjs <folder>
// The workflow "Badges" runs it every hour and keeps the pictures on the branch "badges".
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PROJECTS = {
  'project-own': '#b8391f', 'own-devkit': '#b8391f', 'launch-x': '#c2410c', skyrig: '#b93800', venturi: '#c23a1c',
  savonius: '#00765a', kaeru: '#127536', riftline: '#0e7490', 'oled-saver': '#0969da', 'dns-picker': '#1658d2',
};
// Widths of Verdana at 11 pixels, so that the text always fits, whatever font the reader has.
const WIDE = { '.': 4, '-': 5, v: 6.5, l: 3, a: 6.6, t: 4.3, e: 6.6, s: 5.7 };
const width = (t) => Math.round([...t].reduce((n, c) => n + (WIDE[c] ?? 7), 0));

export function badge(version, colour) {
  const a = width('latest'), b = width(version), left = a + 12, all = left + b + 12;
  const text = (x, w, t) => `<text x="${x}" y="14" textLength="${w}">${t}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${all}" height="20" role="img" aria-label="latest: ${version}"><title>latest: ${version}</title>`
    + `<clipPath id="r"><rect width="${all}" height="20" rx="3"/></clipPath><g clip-path="url(#r)"><path fill="#444c56" d="M0 0h${left}v20H0z"/><path fill="${colour}" d="M${left} 0h${b + 12}v20H${left}z"/></g>`
    + `<g fill="#fff" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="11">${text(6, a, 'latest')}${text(left + 6, b, version)}</g></svg>\n`;
}

const out = process.argv[2];
if (out) {
  let lost = 0;
  const headers = { accept: 'application/vnd.github+json', ...(process.env.GH_TOKEN && { authorization: `Bearer ${process.env.GH_TOKEN}` }) };
  for (const [name, colour] of Object.entries(PROJECTS)) {
    const file = join(out, `${name}.svg`);
    try {
      const r = await fetch(`https://api.github.com/repos/zaimzamzuri/${name}/releases/latest`, { headers, signal: AbortSignal.timeout(20000) });
      if (!r.ok) throw new Error(`GitHub answered ${r.status}`);
      const { tag_name: tag } = await r.json();
      if (!/^v?\d+(\.\d+){1,3}(-[a-z0-9.]+)?$/.test(tag)) throw new Error(`strange version ${JSON.stringify(tag)}`);
      const svg = badge(tag.startsWith('v') ? tag : `v${tag}`, colour);
      const same = existsSync(file) && readFileSync(file, 'utf8') === svg;
      if (!same) writeFileSync(file, svg);
      console.log(name, tag, same ? 'as before' : 'drawn');
    } catch (e) {
      // The old picture stays: an old version is better than a broken picture.
      lost++; console.log(`::warning::${name}: ${e.message}`);
    }
  }
  if (lost === Object.keys(PROJECTS).length) process.exit(1);
}
