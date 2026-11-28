// Draws social.svg from stats.json: the live follower card on sarahdaniels.com (shown via the
// site's Custom CSS, since her Squarespace plan can't run scripts). Run after update.mjs.
import { readFile, writeFile } from 'node:fs/promises';
const s = JSON.parse(await readFile('stats.json', 'utf8'));
const fmt = (x) => x >= 1e6 ? (x / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : x >= 1e3 ? Math.round(x / 1e3) + 'K' : String(x);
const P = [['tiktok', 'TikTok', '@sarahnautics'], ['instagram', 'Instagram', '@sarahdaniels'], ['facebook', 'Facebook', 'Sarahnautics'],
  ['twitch', 'Twitch', 'sarahdaniels'], ['youtube', 'YouTube', '@Sarahnautics'], ['threads', 'Threads', '@sarahdaniels']];
const W = 600, cw = 185, ch = 112, gap = 21;
let cells = '';
P.forEach(([k, name, handle], i) => {
  const x = 1 + (i % 3) * (cw + gap), y = 70 + Math.floor(i / 3) * (ch + gap);
  const n = s.platforms?.[k]?.followers;
  cells += `<g transform="translate(${x},${y})"><rect width="${cw}" height="${ch}" rx="18" fill="#ffffff" stroke="#eadfd8"/>`
    + `<text x="20" y="32" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="1.6" fill="#8a7d80">${name.toUpperCase()}</text>`
    + `<text x="20" y="72" font-family="Georgia,serif" font-size="34" fill="#2b2225">${n ? fmt(n) : '—'}</text>`
    + `<text x="20" y="96" font-family="Helvetica,Arial,sans-serif" font-size="13" fill="#b8405e">${handle}</text></g>`;
});
const h = (Date.now() - new Date(s.updatedAt).getTime()) / 36e5;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="340" viewBox="0 0 ${W} 340">`
  + `<text x="0" y="34" font-family="Georgia,serif" font-size="30" fill="#2b2225">${fmt(s.total)} followers</text>`
  + `<text x="${W}" y="34" text-anchor="end" font-family="Helvetica,Arial,sans-serif" font-size="13" fill="#8a7d80">Updated ${new Date(s.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/New_York' })}</text>`
  + cells + `</svg>\n`;
await writeFile('social.svg', svg);
console.log('social.svg', fmt(s.total));
