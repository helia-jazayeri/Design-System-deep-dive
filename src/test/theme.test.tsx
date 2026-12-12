import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { THEME_KEY, ThemeProvider, useTheme } from '../theme';

const srcDir = resolve(__dirname, '..');
const darkCss = readFileSync(join(srcDir, 'styles/theme-dark.css'), 'utf8');
const tokensCss = readFileSync(join(srcDir, 'tokens/tokens.css'), 'utf8');

/** A controllable `prefers-color-scheme: dark` media query. */
function mockSystemTheme(initiallyDark: boolean) {
  let matches = initiallyDark;
  const listeners = new Set<() => void>();
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    get matches() {
      return query.includes('dark') && matches;
    },
    media: query,
    addEventListener: (_type: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_type: string, listener: () => void) => listeners.delete(listener),
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => false,
    onchange: null,
  })) as unknown as typeof window.matchMedia;
  return {
    set(dark: boolean) {
      matches = dark;
      listeners.forEach((listener) => listener());
    },
  };
}

function Probe() {
  const { preference, theme, setPreference } = useTheme();
  return (
    <div>
      <p data-testid="state">{`${preference}:${theme}`}</p>
      <button type="button" onClick={() => setPreference('light')}>
        Light
      </button>
      <button type="button" onClick={() => setPreference('dark')}>
        Dark
      </button>
      <button type="button" onClick={() => setPreference('system')}>
        System
      </button>
    </div>
  );
}

const html = document.documentElement;

beforeEach(() => {
  window.localStorage.clear();
  delete html.dataset.theme;
  html.style.colorScheme = '';
});

describe('ThemeProvider', () => {
  it('sets data-theme and color-scheme for an explicit light and dark choice', async () => {
    mockSystemTheme(false);
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    expect(html.dataset.theme).toBe('light');
    expect(html.style.colorScheme).toBe('light');

    await user.click(screen.getByRole('button', { name: 'Dark' }));
    expect(html.dataset.theme).toBe('dark');
    expect(html.style.colorScheme).toBe('dark');
    expect(screen.getByTestId('state')).toHaveTextContent('dark:dark');

    await user.click(screen.getByRole('button', { name: 'Light' }));
    expect(html.dataset.theme).toBe('light');
    expect(html.style.colorScheme).toBe('light');
  });

  it('follows the device while the preference is "system", live', async () => {
    const system = mockSystemTheme(true);
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('state')).toHaveTextContent('system:dark');
    expect(html.dataset.theme).toBe('dark');

    act(() => system.set(false));
    expect(html.dataset.theme).toBe('light');
    expect(html.style.colorScheme).toBe('light');

    await user.click(screen.getByRole('button', { name: 'Dark' }));
    act(() => system.set(false));
    expect(html.dataset.theme).toBe('dark');

    await user.click(screen.getByRole('button', { name: 'System' }));
    expect(screen.getByTestId('state')).toHaveTextContent('system:light');
  });

  it('saves the choice in localStorage and restores it', async () => {
    mockSystemTheme(false);
    const user = userEvent.setup();
    const first = render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    expect(THEME_KEY).toBe('paylo.theme');
    await user.click(screen.getByRole('button', { name: 'Dark' }));
    expect(window.localStorage.getItem('paylo.theme')).toBe('dark');
    first.unmount();

    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('state')).toHaveTextContent('dark:dark');
    expect(html.dataset.theme).toBe('dark');
  });

  it('ignores a saved value it does not know', () => {
    mockSystemTheme(false);
    window.localStorage.setItem('paylo.theme', 'sepia');
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('state')).toHaveTextContent('system:light');
  });
});

describe('theme-dark.css', () => {
  const definedTokens = new Set([...tokensCss.matchAll(/^\s*(--[^:\s]+):/gm)].map((match) => match[1]));
  const withoutComments = darkCss.replace(/\/\*[\s\S]*?\*\//g, '');
  const darkBlock = withoutComments.match(/:root\[data-theme='dark'\]\s*\{([\s\S]*?)\n\}/)?.[1] ?? '';
  const overridden = new Map([...darkBlock.matchAll(/^\s*(--[^:\s]+):\s*([^;]+);/gm)].map((match) => [match[1], match[2].trim()]));

  it('lives under :root[data-theme="dark"] and sets color-scheme', () => {
    expect(darkBlock).toMatch(/color-scheme:\s*dark/);
    expect(darkBlock).toMatch(/background-color:\s*var\(--Background-Secondary\)/);
  });

  it('overrides the key semantic tokens', () => {
    for (const name of ['--Surface-Primary', '--Surface-Secondary', '--Surface-Teritary', '--Text-Primary', '--Border-Secondary', '--Border-Primary', '--Background-Secondary', '--Text-Brand', '--Border-Brand']) {
      expect(overridden.has(name), name).toBe(true);
    }
  });

  it('does not invent token names', () => {
    expect([...overridden.keys()].filter((name) => !definedTokens.has(name))).toEqual([]);
    const declared = [...withoutComments.matchAll(/^\s*(--[^:\s]+):/gm)].map((match) => match[1]);
    expect(declared.filter((name) => !definedTokens.has(name))).toEqual([]);
  });

  it('gives dark surfaces dark values and text light values', () => {
    const luminance = (hex: string) => {
      const n = parseInt(hex.replace('#', ''), 16);
      return [n >> 16, (n >> 8) & 255, n & 255].reduce((sum, v, i) => {
        const c = v / 255;
        const lin = c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        return sum + lin * [0.2126, 0.7152, 0.0722][i];
      }, 0);
    };
    const resolveHex = (name: string): string => {
      const value = overridden.get(name) ?? tokensCss.match(new RegExp(`${name}:\\s*([^;]+);`))?.[1].trim() ?? '';
      const ref = value.match(/^var\((--[^)]+)\)$/);
      return ref ? resolveHex(ref[1]) : value;
    };
    for (const surface of ['--Surface-Primary', '--Surface-Secondary', '--Surface-Teritary', '--Background-Secondary']) {
      expect(luminance(resolveHex(surface)), surface).toBeLessThan(0.05);
    }
    for (const text of ['--Text-Primary', '--Text-Secondary', '--Netural-500', '--Text-Brand']) {
      expect(luminance(resolveHex(text)), text).toBeGreaterThan(0.3);
    }
  });
});
