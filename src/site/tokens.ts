import { useEffect, useState } from 'react';
import tokensCss from '../tokens/tokens.css?raw';

export interface Token {
  name: string;
  /** The value as written in tokens.css (`#1e40af`, `var(--Brand-800)`, `16px`). */
  value: string;
}

/** Every custom property in the generated tokens file, in file order. */
export const allTokens: Token[] = [...tokensCss.matchAll(/^\s*(--[^:\s]+):\s*([^;]+);/gm)].map((m) => ({ name: m[1], value: m[2].trim() }));

/** Tokens whose names start with one of the prefixes; numbered scales (`--Brand-50`, `--Brand-100`) are put in step order. */
export const tokensByPrefix = (...prefixes: string[]): Token[] =>
  allTokens
    .map((token, index) => ({ token, index }))
    .filter(({ token }) => prefixes.some((prefix) => token.name.startsWith(prefix)))
    .sort((a, b) => {
      // Group by scale in file order, then by number inside a scale.
      const scaleA = a.token.name.replace(/\d+$/, '');
      const scaleB = b.token.name.replace(/\d+$/, '');
      if (scaleA !== scaleB) return firstIndexOf(scaleA) - firstIndexOf(scaleB);
      return numberOf(a.token) - numberOf(b.token) || a.index - b.index;
    })
    .map(({ token }) => token);

const firstIndexOf = (scale: string) => allTokens.findIndex((token) => token.name.replace(/\d+$/, '') === scale);
const numberOf = (token: Token) => Number(/(\d+)$/.exec(token.name)?.[1] ?? 0);

/** The primitive colour families (`--Color-blue-500` and so on): family name to its steps. */
export function colorFamilies(): { family: string; steps: Token[] }[] {
  const families = new Map<string, Token[]>();
  for (const token of allTokens) {
    const match = /^--Color-([a-z]+)-(\d+)$/.exec(token.name);
    if (!match) continue;
    families.set(match[1], [...(families.get(match[1]) ?? []), token]);
  }
  return [...families].map(([family, steps]) => ({ family, steps: steps.sort((a, b) => stepOf(a) - stepOf(b)) }));
}

const stepOf = (token: Token) => Number(token.name.replace(/^.*-/, ''));

function toHex(channel: number): string {
  return Math.round(channel).toString(16).padStart(2, '0').toUpperCase();
}

/** `rgb(...)`, `rgba(...)` and `color(srgb ...)` as the browser reports them, written as `#RRGGBB` or `#RRGGBB / 40%`. */
export function readableColor(computed: string): string {
  const rgb = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(computed);
  const srgb = /^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\)$/.exec(computed);
  const match = rgb ?? srgb;
  if (!match) return computed;
  const scale = srgb ? 255 : 1;
  const hex = `#${toHex(Number(match[1]) * scale)}${toHex(Number(match[2]) * scale)}${toHex(Number(match[3]) * scale)}`;
  if (!match[4]) return hex;
  const alpha = match[4].endsWith('%') ? Number.parseFloat(match[4]) / 100 : Number(match[4]);
  return alpha >= 1 ? hex : `${hex} · ${Math.round(alpha * 100)}%`;
}

/**
 * What each colour token is worth in the theme on screen now. It asks the browser, so dark-theme overrides and
 * `var()` chains are already resolved. The effect re-runs when `theme` changes.
 */
export function useResolvedColors(names: readonly string[], theme: string): Record<string, string> {
  const [resolved, setResolved] = useState<Record<string, string>>({});
  useEffect(() => {
    const probe = document.createElement('span');
    probe.style.display = 'none';
    document.body.appendChild(probe);
    const next: Record<string, string> = {};
    for (const name of names) {
      probe.style.color = '';
      probe.style.color = `var(${name})`;
      next[name] = readableColor(getComputedStyle(probe).color);
    }
    probe.remove();
    setResolved(next);
  }, [names, theme]);
  return resolved;
}
