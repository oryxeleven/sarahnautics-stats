// Reads Sarah's public Google My Maps flight map and writes airports.json for sarahnautics.com:
// each airport's number, name, plane, position on the site's US map (Albers USA, 975x610) and video link.
import { readFile, writeFile } from 'node:fs/promises';
import { geoAlbersUsa } from 'd3-geo';

const KML = 'https://www.google.com/maps/d/kml?mid=1hnxYHLkPDg9NZHoH2x5FLflShs6-mcU&forcekml=1';
const proj = geoAlbersUsa().scale(1300).translate([487.5, 305]);

const text = process.env.LOCAL_KML ? await readFile(process.env.LOCAL_KML, 'utf8') : await (await fetch(KML)).text();
const strip = (s) => s.replace(/<!\[CDATA\[|\]\]>/g, '').trim();
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

const airports = [];
let skipped = 0;
for (const folder of text.matchAll(/<Folder>([\s\S]*?)<\/Folder>/g)) {
  const fname = strip(folder[1].match(/<name>([\s\S]*?)<\/name>/)?.[1] || '');
  const n89 = !/N123PC/i.test(fname); // N123PC folder, everything else is N89SN
  for (const pm of folder[1].matchAll(/<Placemark>([\s\S]*?)<\/Placemark>/g)) {
    const raw = decode(strip(pm[1].match(/<name>([\s\S]*?)<\/name>/)?.[1] || ''));
    const desc = decode(strip(pm[1].match(/<description>([\s\S]*?)<\/description>/)?.[1] || ''));
    const coords = pm[1].match(/<coordinates>\s*([-\d.]+),([-\d.]+)/);
    if (!raw || !coords) { skipped++; continue; }
    const p = proj([+coords[1], +coords[2]]);
    if (!p) { skipped++; continue; }
    const m = raw.match(/^(\d+)\s*:\s*(.*)$/);
    const url = (desc.match(/https?:\/\/[^\s"<>]+/) || [''])[0];
    airports.push([m ? +m[1] : 0, (m ? m[2] : raw).replace(/, a department of.*$/i, '').trim(), n89 ? 1 : 0, +p[0].toFixed(1), +p[1].toFixed(1), url]);
  }
}

if (airports.length < 200) throw new Error(`Only ${airports.length} airports read; not publishing`);
let previous = null;
try { previous = JSON.parse(await readFile('airports.json', 'utf8')); } catch {}
if (previous && airports.length < previous.airports.length * 0.8) throw new Error('Airport count dropped sharply; not publishing');

await writeFile('airports.json', JSON.stringify({ source: 'https://www.google.com/maps/d/viewer?mid=1hnxYHLkPDg9NZHoH2x5FLflShs6-mcU', count: airports.length, airports }) + '\n');
console.log(`${airports.length} airports (${skipped} skipped)`);
