import { Fragment, type ReactNode } from 'react';
import { resolveDocLink } from './docs';
import styles from './Markdown.module.css';

/**
 * A small Markdown renderer for the docs the app already writes: headings, paragraphs, lists, tables, code,
 * quotes, bold, italics, inline code and links. No dependency; it covers exactly what those files use.
 */

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/`/g, '')
    .replace(/[^a-z0-9؀-ۿ]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const INLINE = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\[[^\]]+\]\([^)]+\))|(\*[^*\s][^*]*\*)/;

function inline(text: string, keyPrefix = ''): ReactNode[] {
  const nodes: ReactNode[] = [];
  let rest = text;
  let index = 0;
  while (rest) {
    const match = INLINE.exec(rest);
    if (!match) {
      nodes.push(rest);
      break;
    }
    if (match.index > 0) nodes.push(rest.slice(0, match.index));
    const token = match[0];
    const key = `${keyPrefix}${index++}`;
    if (token.startsWith('`')) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith('**')) {
      nodes.push(<strong key={key}>{inline(token.slice(2, -2), `${key}-`)}</strong>);
    } else if (token.startsWith('[')) {
      const [, label, href] = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token)!;
      nodes.push(<Link key={key} href={href}>{inline(label, `${key}-`)}</Link>);
    } else {
      nodes.push(<em key={key}>{inline(token.slice(1, -1), `${key}-`)}</em>);
    }
    rest = rest.slice(match.index + token.length);
  }
  return nodes;
}

function Link({ href, children }: { href: string; children: ReactNode }) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }
  if (href.startsWith('#')) {
    const id = href.slice(1);
    return (
      <a
        href={href}
        onClick={(event) => {
          event.preventDefault();
          document.getElementById(id)?.scrollIntoView({ block: 'start' });
        }}
      >
        {children}
      </a>
    );
  }
  const target = resolveDocLink(href);
  // A link into the app's source code: there is nothing to open here, so keep the words and drop the link.
  if (!target) return <span className={styles.plainLink}>{children}</span>;
  return <a href={`#${target}`}>{children}</a>;
}

function splitRow(line: string): string[] {
  const cells: string[] = [];
  let current = '';
  let isCode = false;
  const body = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  for (let i = 0; i < body.length; i++) {
    const char = body[i];
    if (char === '`') isCode = !isCode;
    if (char === '\\' && body[i + 1] === '|') {
      current += '|';
      i++;
    } else if (char === '|' && !isCode) {
      cells.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  cells.push(current.trim());
  return cells;
}

const isTableSeparator = (line: string) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(line);
const listMatch = (line: string) => /^(\s*)([-*]|\d+\.)\s+(.*)$/.exec(line);
const isBlockStart = (line: string) => /^(#{1,6}\s|```|>\s?|---+\s*$)/.test(line) || listMatch(line) !== null || line.trimStart().startsWith('|');

interface ListItem {
  level: number;
  ordered: boolean;
  text: string;
}

function renderList(items: ListItem[], from: number, level: number, keyPrefix: string): [ReactNode, number] {
  const ordered = items[from].ordered;
  const children: ReactNode[] = [];
  let i = from;
  while (i < items.length && items[i].level >= level) {
    if (items[i].level > level) {
      const [nested, next] = renderList(items, i, items[i].level, `${keyPrefix}-${i}`);
      children.push(<Fragment key={`n${i}`}>{nested}</Fragment>);
      i = next;
      continue;
    }
    const item = items[i];
    i++;
    const nestedNodes: ReactNode[] = [];
    while (i < items.length && items[i].level > level) {
      const [nested, next] = renderList(items, i, items[i].level, `${keyPrefix}-${i}`);
      nestedNodes.push(<Fragment key={i}>{nested}</Fragment>);
      i = next;
    }
    children.push(
      <li key={`${keyPrefix}-${i}`}>
        {inline(item.text)}
        {nestedNodes}
      </li>,
    );
  }
  const List = ordered ? 'ol' : 'ul';
  return [<List key={keyPrefix}>{children}</List>, i];
}

export function Markdown({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const key = `b${i}`;

    if (!line.trim() || /^\s*<!--.*-->\s*$/.test(line)) {
      i++;
      continue;
    }

    const fence = /^```(\w*)/.exec(line);
    if (fence) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) code.push(lines[i++]);
      i++;
      blocks.push(
        <pre key={key} className={styles.pre} dir="ltr" tabIndex={0}>
          <code>{code.join('\n')}</code>
        </pre>,
      );
      continue;
    }

    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      const level = Math.min(heading[1].length, 4);
      const text = heading[2].trim();
      const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4';
      blocks.push(
        <Tag key={key} id={slugify(text)}>
          {inline(text)}
        </Tag>,
      );
      i++;
      continue;
    }

    if (/^---+\s*$/.test(line)) {
      blocks.push(<hr key={key} />);
      i++;
      continue;
    }

    if (line.trimStart().startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const head = splitRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trimStart().startsWith('|')) rows.push(splitRow(lines[i++]));
      blocks.push(
        <div key={key} className={styles.tableWrap} tabIndex={0}>
          <table>
            <thead>
              <tr>
                {head.map((cell, c) => (
                  <th key={c}>{inline(cell)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c}>{inline(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    if (line.startsWith('>')) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].startsWith('>')) quote.push(lines[i++].replace(/^>\s?/, ''));
      blocks.push(<blockquote key={key}>{inline(quote.join(' '))}</blockquote>);
      continue;
    }

    if (listMatch(line)) {
      const items: ListItem[] = [];
      while (i < lines.length) {
        const match = listMatch(lines[i]);
        if (match) {
          items.push({ level: Math.floor(match[1].length / 2), ordered: /\d/.test(match[2]), text: match[3] });
          i++;
        } else if (/^\s{2,}\S/.test(lines[i]) && items.length > 0 && !isBlockStart(lines[i].trim())) {
          items[items.length - 1].text += ` ${lines[i].trim()}`;
          i++;
        } else {
          break;
        }
      }
      const base = Math.min(...items.map((item) => item.level));
      const normalised = items.map((item) => ({ ...item, level: item.level - base }));
      blocks.push(renderList(normalised, 0, 0, key)[0]);
      continue;
    }

    const paragraph: string[] = [];
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) paragraph.push(lines[i++].trim());
    if (paragraph.length === 0) {
      // A line that looks like a block start but is not one (a stray "|"): show it as text instead of looping.
      paragraph.push(lines[i++].trim());
    }
    blocks.push(<p key={key}>{inline(paragraph.join(' '))}</p>);
  }

  return <div className={styles.markdown}>{blocks}</div>;
}

/** The headings (h2 and h3) of a document, for the "On this page" list. */
export function headingsOf(source: string): { level: 2 | 3; text: string; id: string }[] {
  const result: { level: 2 | 3; text: string; id: string }[] = [];
  let isFenced = false;
  for (const line of source.split('\n')) {
    if (line.startsWith('```')) isFenced = !isFenced;
    if (isFenced) continue;
    const match = /^(##|###)\s+(.*)$/.exec(line);
    if (match) {
      const text = match[2].trim().replace(/`/g, '');
      result.push({ level: match[1].length as 2 | 3, text, id: slugify(text) });
    }
  }
  return result;
}
