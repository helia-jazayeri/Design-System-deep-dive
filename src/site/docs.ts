/**
 * The Markdown the site shows, read from the folders `pnpm sync` copies out of the app.
 * Nothing here is typed by hand: add a component doc to the app, sync, and it appears in the menu.
 */
import designSource from '../../DESIGN.md?raw';
import i18nSource from '../../docs/i18n.md?raw';
import patternsSource from '../../docs/app-patterns.md?raw';
import tokenChangesSource from '../../docs/redesign-token-changes.md?raw';

/** Docs written on Windows have CRLF line endings; everything below assumes plain newlines. */
const unix = (source: string): string => source.replace(/\r\n/g, '\n');

const componentFiles = import.meta.glob('../../docs/components/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

/** Component docs by component name (`Button`), plus `README` for the index. */
export const componentDocs: Record<string, string> = Object.fromEntries(
  Object.entries(componentFiles).map(([path, source]) => [path.replace(/^.*\/(.+)\.md$/, '$1'), unix(source)]),
);

/** Component names in menu order (README, the index, is not a component). */
export const componentNames: string[] = Object.keys(componentDocs)
  .filter((name) => name !== 'README')
  .sort((a, b) => a.localeCompare(b));

/** DESIGN.md starts with a YAML block of token values; the site shows the tokens themselves instead. */
function withoutFrontMatter(source: string): string {
  return source.startsWith('---') ? source.replace(/^---[\s\S]*?\n---\s*\n/, '') : source;
}

export interface Guide {
  slug: string;
  title: string;
  summary: string;
  source: string;
}

export const guides: Guide[] = [
  { slug: 'design', title: 'Design guidelines', summary: 'Colour, type, spacing, layout, page patterns, motion, responsive rules and dark theme.', source: withoutFrontMatter(unix(designSource)) },
  { slug: 'patterns', title: 'App patterns', summary: 'Sign-in, the store, failures and offline states, long text and awkward data.', source: unix(patternsSource) },
  { slug: 'i18n', title: 'Language and RTL', summary: 'English and Persian, message files, direction, digits and formatting.', source: unix(i18nSource) },
  { slug: 'token-changes', title: 'Token changes', summary: 'Tokens the design needs that Figma does not have yet, with values and where they are used.', source: unix(tokenChangesSource) },
];

/** Where a relative Markdown link points inside the site, or `null` when the target is not part of it. */
export function resolveDocLink(href: string): string | null {
  const [file] = href.split('#');
  const name = file.replace(/^.*\//, '');
  if (name === 'DESIGN.md') return '/guide/design';
  if (name === 'i18n.md') return '/guide/i18n';
  if (name === 'app-patterns.md') return '/guide/patterns';
  if (name === 'redesign-token-changes.md') return '/guide/token-changes';
  const component = name.replace(/\.md$/, '');
  if (name.endsWith('.md') && component in componentDocs) return `/docs/${component}`;
  return null;
}
