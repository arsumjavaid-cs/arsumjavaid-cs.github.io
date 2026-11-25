// Regenerates public/og-default.png (the social preview image used when a page has no cover).
// Run: node scripts/make-og.mjs
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const profile = JSON.parse(await readFile(new URL('../src/content/profile.json', import.meta.url), 'utf8'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const dots = Array.from({ length: 22 }, (_, r) =>
  Array.from({ length: 22 }, (_, c) => `<circle cx="${760 + c * 20}" cy="${90 + r * 20}" r="1.5" fill="#26324a"/>`).join(''),
).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<rect width="1200" height="630" fill="#0b1120"/>${dots}
<rect x="80" y="80" width="64" height="64" rx="12" fill="none" stroke="#1f2a3d" stroke-width="2"/>
<text x="112" y="122" text-anchor="middle" font-family="Consolas,monospace" font-size="24" font-weight="700" fill="#5fbfb3">AJ</text>
<text x="80" y="300" font-family="Segoe UI,Inter,Arial,sans-serif" font-size="76" font-weight="700" fill="#e2e8f0">${esc(profile.name)}</text>
<text x="80" y="370" font-family="Segoe UI,Inter,Arial,sans-serif" font-size="36" fill="#94a3b8">${esc(profile.headline)}</text>
<text x="80" y="470" font-family="Segoe UI,Inter,Arial,sans-serif" font-size="32" fill="#5fbfb3">${esc(profile.tagline)}</text>
<text x="80" y="550" font-family="Consolas,monospace" font-size="22" fill="#94a3b8">arsumjavaid-cs.github.io</text>
</svg>`;
import { fileURLToPath } from 'node:url';
await sharp(Buffer.from(svg)).png().toFile(fileURLToPath(new URL('../public/og-default.png', import.meta.url)));
console.log('wrote public/og-default.png');
