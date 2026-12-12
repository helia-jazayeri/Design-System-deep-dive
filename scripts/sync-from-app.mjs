/**
 * Copies the design system from the Paylo app repo into this site, so the site always shows what the
 * product really uses. Run it whenever the app's components, tokens, i18n or docs change:
 *
 *   pnpm sync "D:/Deep Dive"        (or set PAYLO_APP to the app folder)
 *
 * Only the pieces the components need are copied: nothing from pages, the store or the router.
 * Everything below `src/` that is listed here is overwritten, so edit the app, not the copies.
 * The site itself lives in `src/site` and is never touched.
 */
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const app = resolve(process.argv[2] ?? process.env.PAYLO_APP ?? 'D:/Deep Dive');

if (!existsSync(join(app, 'src/components'))) {
  console.error(`Not the Paylo app folder: ${app}\nUsage: pnpm sync <path to the app repo>`);
  process.exit(1);
}

/** [from (in the app), to (in this site)] */
const copies = [
  ['src/components', 'src/components'],
  ['src/i18n', 'src/i18n'],
  ['src/theme', 'src/theme'],
  ['src/tokens', 'src/tokens'],
  ['src/utils', 'src/utils'],
  ['src/styles', 'src/styles'],
  ['src/data/currency.ts', 'src/data/currency.ts'],
  ['src/data/format.ts', 'src/data/format.ts'],
  ['src/App.tsx', 'src/site/ComponentSheet.tsx'],
  ['src/App.module.css', 'src/site/ComponentSheet.module.css'],
  ['docs/components', 'docs/components'],
  ['docs/i18n.md', 'docs/i18n.md'],
  ['docs/app-patterns.md', 'docs/app-patterns.md'],
  ['docs/redesign-token-changes.md', 'docs/redesign-token-changes.md'],
  ['DESIGN.md', 'DESIGN.md'],
  ['tokens.css', 'tokens.css'],
  ['scripts/build-tokens.mjs', 'scripts/build-tokens.mjs'],
];

for (const [from, to] of copies) {
  const target = join(here, to);
  rmSync(target, { recursive: true, force: true });
  mkdirSync(dirname(target), { recursive: true });
  cpSync(join(app, from), target, { recursive: true });
}

// The component sheet is the app's showcase file. Point its imports at this site's folders.
const sheet = join(here, 'src/site/ComponentSheet.tsx');
let text = readFileSync(sheet, 'utf8');
text = text
  .replaceAll("from './components'", "from '../components'")
  .replaceAll("from './components/Icon/icons'", "from '../components/Icon/icons'")
  .replaceAll("from './i18n'", "from '../i18n'")
  .replaceAll("from './App.module.css'", "from './ComponentSheet.module.css'");
text = text.replace('export function App()', 'export function ComponentSheet()');
writeFileSync(sheet, text);

// Remember which app commit the site was built from; the Overview page shows it.
function git(...args) {
  try {
    return execFileSync('git', ['-C', app, ...args], { encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
}
const meta = {
  commit: git('rev-parse', '--short', 'HEAD'),
  subject: git('log', '-1', '--format=%s'),
  date: git('log', '-1', '--format=%cs'),
  hasLocalChanges: git('status', '--porcelain', '--untracked-files=no', '--', 'src', 'docs', 'DESIGN.md', 'tokens.css') !== '',
  syncedAt: new Date().toISOString().slice(0, 10),
};
mkdirSync(join(here, 'src/site'), { recursive: true });
writeFileSync(join(here, 'src/site/meta.json'), JSON.stringify(meta, null, 2) + '\n');

console.log(`Synced from ${app} (${meta.commit || 'no git'})`);
