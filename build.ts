// Offline rebuild of a manual, page-located transcription of the WPF synthesis PDF.
// Source: https://worldpeacefoundation.org/project/history-future-of-famine/
// Retrieved: 2026-12-10. Terms: copyright WPF; no explicit data reuse licence stated.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const manifest = JSON.parse(readFileSync('archive/manifest.json', 'utf8'));
for (const f of manifest.files) assert.equal(createHash('sha256').update(readFileSync(f.path)).digest('hex'), f.sha256, `snapshot changed: ${f.path}`);
const lines = readFileSync('archive/transcription.tsv', 'utf8').trimEnd().split('\n');
assert.equal(lines.shift(), 'source_page\tdate_source\tlocation\texcess_deaths_source');
const uncertainDates = new Set(['1870-12', '1876-19', '1894-16', '1998-89']);
const rows = lines.map((line, i) => {
  const [page, date, location, deaths, ...extra] = line.split('\t');
  assert.equal(extra.length, 0); assert(location && deaths && /^[1-6]$/.test(page));
  const d = date.replace('*', '').split('-');
  const yearStart = Number(d[0]);
  const end = d.length === 1 ? yearStart : d[1].length === 4 ? Number(d[1]) : Math.floor(yearStart / 100) * 100 + Number(d[1]);
  const uncertain = uncertainDates.has(date);
  const amount = deaths.replace(/[()*+]/g, '');
  const validNumber = /^\d{1,3}(,\d{3})*$/.test(amount);
  const value = validNumber ? Number(amount.replaceAll(',', '')) : '';
  const notes = [];
  if (uncertain) notes.push('Source date appears erroneous or ambiguous; end year withheld; start year transcribed without correction');
  if (!validNumber) notes.push('Malformed source number; numeric estimate withheld (source prints 1,000,00)');
  if (location === 'Tanganyika (Mau Mau)') notes.push('Source location label appears historically inconsistent; preserved without correction');
  if (date === '1931-33') notes.push('Date applies to three USSR rows in a merged PDF cell');
  if (date === '1941-44' && ['Soviet PoWs', 'Siege of Leningrad', 'Ukraine, western Russia & Belarus'].includes(location)) notes.push('Date applies to three Hungerplan rows in a merged PDF cell');
  return [`wpf-${String(i + 1).padStart(3, '0')}`, date, yearStart, uncertain ? '' : end, location, deaths, value, deaths.includes('+'), deaths.includes('*'), deaths.startsWith('('), Number(page), `https://worldpeacefoundation.org/wp-content/uploads/2025/01/Historic-Famines-synthesis-table-191224.pdf#page=${page}`, notes.join('; ')];
});
assert.equal(rows.length, 88);
assert.equal(new Set(rows.map(r => r[0])).size, 88);
assert.equal(rows.filter(r => r[6] === '').length, 1);
assert.equal(rows.filter(r => r[3] === '').length, 4);
assert.equal(rows.filter(r => r[9]).length, 7);
assert.equal(rows.find(r => r[4] === 'China (nationwide)')?.[6], 36000000);
const fields = ['event_id', 'date_source', 'year_start', 'year_end', 'location', 'excess_deaths_source', 'excess_deaths_estimate', 'estimate_is_lower_bound', 'source_starred', 'below_catalogue_threshold', 'source_page', 'source_url', 'quality_note'];
const cell = (v) => /[",\n\r]/.test(String(v)) ? '"' + String(v).replaceAll('"', '""') + '"' : String(v);
writeFileSync('data/events.csv', [fields, ...rows].map(r => r.map(cell).join(',')).join('\n') + '\n');
console.log(`Built ${rows.length} event rows; 7 below-threshold cases, 1 malformed mortality cell and 4 uncertain end dates retained explicitly.`);
