import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const srcDir = resolve(__dirname, '..');
const tokensCss = readFileSync(join(srcDir, 'tokens/tokens.css'), 'utf8');

function listFiles(dir: string, extension: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? listFiles(path, extension) : path.endsWith(extension) ? [path] : [];
  });
}

const definedTokens = new Set([...tokensCss.matchAll(/^\s*(--[^:\s]+):/gm)].map((match) => match[1]));
const styleFiles = [...listFiles(join(srcDir, 'components'), '.module.css'), ...listFiles(join(srcDir, 'site'), '.module.css')];

describe('design tokens', () => {
  it('only contains valid custom property names', () => {
    expect(tokensCss).not.toMatch(/^\s*--[^:;\n]* [^:;\n]*:/m);
  });

  it('defines the core semantic tokens', () => {
    for (const name of ['--Surface-Brand', '--Text-Primary', '--Border-Primary', '--Button-Radius', '--Gap-LG']) {
      expect(definedTokens.has(name), name).toBe(true);
    }
  });
});

describe('component and site styles', () => {
  it.each(styleFiles.map((file) => [file.slice(srcDir.length + 1), file]))('%s uses only defined tokens and no hardcoded colors', (_name, file) => {
    const css = readFileSync(file, 'utf8');
    const localTokens = new Set([...css.matchAll(/^\s*(--[^:\s]+):/gm)].map((match) => match[1]));
    const used = [...css.matchAll(/var\((--[^,)\s]+)/g)].map((match) => match[1]);
    const unknown = used.filter((name) => !definedTokens.has(name) && !localTokens.has(name));
    expect(unknown).toEqual([]);

    const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
    expect(withoutComments).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(withoutComments).not.toMatch(/\brgba?\(|\bhsla?\(/);
  });
});
