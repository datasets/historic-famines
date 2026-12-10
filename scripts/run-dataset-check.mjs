// Package-scoped ship-and-cite exception, authorized in Factory c026 / factory-95x.
// The unmodified upstream checker still reports its licence error; this wrapper
// downgrades only the exact finding for this exact source-terms metadata.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
if (args.some(a => !['--new', '--prepublish', '--live'].includes(a))) throw new Error('Only --new, --prepublish and --live supported');
const checked = spawnSync(process.execPath, ['scripts/dataset-check.mjs', '.', '--new', '--json', ...args.filter(a => a !== '--new')], { cwd: root, encoding: 'utf8' });
if (checked.error || !checked.stdout) throw checked.error ?? new Error(checked.stderr || 'Checker returned no result');
const result = JSON.parse(checked.stdout);
const pkg = JSON.parse(readFileSync(resolve(root, 'datapackage.json'), 'utf8'));
const exactTerms = [{name:'No licence stated',title:'World Peace Foundation copyright; no explicit data reuse licence stated',path:'https://worldpeacefoundation.org/project/history-future-of-famine/'}];
const exactFinding = 'licence "No licence stated" is not on the open allowlist (CC0-1.0, PDDL-1.0, CC-BY-4.0, CC-BY-3.0, ODC-BY-1.0, ODbL-1.0, CC-BY-SA-4.0, OGL-UK-3.0, US-PD, other-pd); an unclear licence goes to a human';
if (JSON.stringify(pkg.licenses) === JSON.stringify(exactTerms)) {
  const i = result.errors.indexOf(exactFinding);
  if (i !== -1) {
    result.errors.splice(i, 1);
    result.warnings.push('SOURCE TERMS EXCEPTION (Factory c026 / factory-95x): ' + exactFinding + '. No open licence is claimed; publish under recorded ship-and-cite policy.');
  }
}
for (const e of result.errors) console.error('ERROR: ' + e);
for (const w of result.warnings) console.warn('WARNING: ' + w);
console.log(`${result.errors.length} errors; ${result.warnings.length} warnings. All other Commons checks remain enforced.`);
process.exit(result.errors.length ? 1 : 0);
