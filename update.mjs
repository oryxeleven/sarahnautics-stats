// Reads Sarah's public CreatorsJet media kit and writes stats.json for sarahnautics.com.
// Runs daily from .github/workflows/update.yml. No dependencies (Node 20+).
import { readFile, writeFile } from 'node:fs/promises';

const KIT = 'https://www.creatorsjet.com/Sarahnautics';
const PLATFORMS = ['tiktok', 'instagram', 'facebook', 'twitch', 'youtube', 'threads'];

const res = process.env.LOCAL ? { ok: true, text: async () => (await import('node:fs')).readFileSync(process.env.LOCAL, 'utf8') } : await fetch(KIT, { headers: { 'user-agent': 'sarahnautics-stats (+https://sarahnautics.com)' } });
if (!res.ok) throw new Error(`Kit returned ${res.status}`);
const html = (await res.text()).replace(/\\"/g, '"');

const platforms = {};
for (const m of html.matchAll(/"followers":(\d+)/g)) {
  const before = html.slice(Math.max(0, m.index - 700), m.index);
  const name = [...before.matchAll(/"(?:platform|type|network)":"([a-z]+)"/gi)].pop()?.[1]?.toLowerCase();
  if (!PLATFORMS.includes(name) || platforms[name]) continue;
  const after = html.slice(m.index, m.index + 3000);
  platforms[name] = {
    followers: Number(m[1]),
    updatedAt: after.match(/"updatedAt":"([^"]+)"/)?.[1] ?? null,
  };
}

// Sanity checks: refuse to publish a broken read, so the site keeps the last good numbers.
const found = Object.keys(platforms);
if (found.length < 4) throw new Error(`Only found ${found.join(', ') || 'nothing'}; the kit's layout may have changed`);

let previous = null;
try { previous = JSON.parse(await readFile('stats.json', 'utf8')); } catch {}
for (const [name, p] of Object.entries(platforms)) {
  const old = previous?.platforms?.[name]?.followers;
  if (old && p.followers < old * 0.5) throw new Error(`${name} dropped from ${old} to ${p.followers}; not publishing`);
}
for (const name of PLATFORMS) if (!platforms[name] && previous?.platforms?.[name]) platforms[name] = previous.platforms[name];

const total = Object.values(platforms).reduce((s, p) => s + p.followers, 0);
const updatedAt = Object.values(platforms).map(p => p.updatedAt).filter(Boolean).sort().pop() ?? null;
const out = { total, updatedAt, source: KIT, platforms };
await writeFile('stats.json', JSON.stringify(out, null, 2) + '\n');
console.log(`Total ${total} across ${found.join(', ')}`);
