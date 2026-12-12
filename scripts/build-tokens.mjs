// Builds src/tokens/tokens.css from the Figma variables export (tokens.css at the repo root).
// The only transformation: custom-property names that contain spaces are not valid CSS,
// so spaces become hyphens ("--Icon-Disable Brand" -> "--Icon-Disable-Brand").
// Values are copied untouched.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, 'tokens.css');
const target = resolve(root, 'src/tokens/tokens.css');

const input = readFileSync(source, 'utf8');
const renamed = [];

// Declarations:  --Name With Space: value;
let output = input.replace(/^(\s*)(--[^:;\n]+?):/gm, (match, indent, name) => {
  if (!name.includes(' ')) return match;
  const fixed = name.replace(/ +/g, '-');
  renamed.push(`${name} -> ${fixed}`);
  return `${indent}${fixed}:`;
});

// References:  var(--Name With Space)
output = output.replace(/var\((--[^)]+)\)/g, (_, name) => `var(${name.replace(/ +/g, '-')})`);

const header = `/* GENERATED FILE - DO NOT EDIT.
 * Source: tokens.css (Figma variables export, repo root).
 * Regenerate with: pnpm tokens
 */

`;

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, header + output);
console.log(`Wrote ${target}`);
for (const line of renamed) console.log(`  renamed ${line}`);
