import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Markdown } from '../site/Markdown';
import { SiteApp } from '../site/SiteApp';
import { componentDocs, componentNames, guides, resolveDocLink } from '../site/docs';
import { I18nProvider } from '../i18n';
import { ThemeProvider } from '../theme';

function renderSite(path = '/') {
  window.location.hash = `#${path}`;
  return render(
    <ThemeProvider>
      <I18nProvider>
        <SiteApp />
      </I18nProvider>
    </ThemeProvider>,
  );
}

describe('the site', () => {
  it('opens on the overview with counts taken from the code', () => {
    renderSite('/');
    expect(screen.getByRole('heading', { level: 1, name: 'Design system' })).toBeInTheDocument();
    const components = screen.getByText('Components', { selector: 'dt' }).nextElementSibling;
    expect(components).toHaveTextContent(String(componentNames.length));
  });

  it.each([
    ['/colors', 'Colour'],
    ['/typography', 'Typography'],
    ['/spacing', 'Spacing, radius and elevation'],
    ['/icons', 'Icons'],
    ['/brand', 'Brand'],
    ['/docs/Button', 'Button'],
    ['/docs/README', 'Component docs'],
    ...guides.map((guide) => [`/guide/${guide.slug}`, guide.title]),
  ])('%s shows its page', (path, title) => {
    renderSite(path);
    expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
  });

  it('shows every component on the live sheet and a jump bar', () => {
    renderSite('/components');
    const jump = screen.getByRole('navigation', { name: 'Jump to a component' });
    expect(within(jump).getByRole('button', { name: 'Table' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Date and time picker' })).toBeInTheDocument();
  });

  it('says so for a page that does not exist', () => {
    renderSite('/nope');
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
  });

  it('switches to Persian and flips the page direction', async () => {
    renderSite('/');
    await userEvent.click(screen.getByRole('button', { name: 'فارسی' }));
    expect(document.documentElement.dir).toBe('rtl');
    await userEvent.click(screen.getByRole('button', { name: 'English' }));
    expect(document.documentElement.dir).toBe('ltr');
  });

  it('translates the site itself, not only the component sheet', async () => {
    renderSite('/');
    await userEvent.click(screen.getByRole('button', { name: 'فارسی' }));
    expect(screen.getByRole('heading', { level: 1, name: 'سیستم طراحی' })).toBeInTheDocument();
    // In jsdom the menu is a closed drawer; open it to read the links.
    await userEvent.click(screen.getByRole('button', { name: 'منو' }));
    expect(screen.getByRole('link', { name: 'نمای کلی' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'راهنمای طراحی' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 1, name: 'Design system' })).not.toBeInTheDocument();
    expect(document.title).toContain('نمای کلی');
    // The menu moves to the other side: the layout itself now runs right to left.
    expect(screen.getByRole('link', { name: 'نمای کلی' }).closest('[dir]')).toHaveAttribute('dir', 'rtl');
    await userEvent.click(screen.getByRole('button', { name: 'English' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Design system' })).toBeInTheDocument();
  });

  it('has a Persian version of every site page title', async () => {
    renderSite('/colors');
    await userEvent.click(screen.getByRole('button', { name: 'فارسی' }));
    for (const [path, title] of [
      ['/colors', 'رنگ'],
      ['/typography', 'تایپوگرافی'],
      ['/spacing', 'فاصله، گوشه‌ها و عمق'],
      ['/icons', 'آیکون‌ها'],
      ['/brand', 'برند'],
      ['/guide/design', 'راهنمای طراحی'],
      ['/docs/README', 'مستندات کامپوننت‌ها'],
    ]) {
      act(() => {
        window.location.hash = `#${path}`;
      });
      expect(await screen.findByRole('heading', { level: 1, name: title }), path).toBeInTheDocument();
    }
  });

  it('switches the theme', async () => {
    renderSite('/colors');
    await userEvent.click(screen.getByRole('button', { name: 'Dark' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    await act(async () => undefined);
  });

  it('filters the icons and copies a usage snippet', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    renderSite('/icons');
    await userEvent.type(screen.getByRole('searchbox', { name: 'Search icons' }), 'copy');
    await userEvent.click(screen.getByRole('button', { name: 'copy. Copy usage' }));
    expect(writeText).toHaveBeenCalledWith('<Icon name="copy" />');
  });
});

describe('docs', () => {
  it('has a doc for every component in the library', () => {
    for (const name of ['Button', 'Table', 'Dialog', 'Filter', 'DateTimePicker', 'Logo']) expect(componentDocs[name], name).toBeTruthy();
  });

  it('links between docs stay inside the site', () => {
    expect(resolveDocLink('Button.md')).toBe('/docs/Button');
    expect(resolveDocLink('docs/components/README.md')).toBe('/docs/README');
    expect(resolveDocLink('../../DESIGN.md#color')).toBe('/guide/design');
    expect(resolveDocLink('src/components/Button')).toBeNull();
  });

  it('renders headings, lists, tables with escaped pipes, code and links', () => {
    render(
      <Markdown
        source={[
          '## Props',
          '',
          '| Prop | Type |',
          '| --- | --- |',
          '| `variant` | `"a" \\| "b"` |',
          '',
          '- one **bold**',
          '  - nested',
          '- two',
          '',
          '```tsx',
          '<Button />',
          '```',
          '',
          'See [Button](Button.md) and [the code](src/x.ts).',
        ].join('\n')}
      />,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Props' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: '"a" | "b"' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByText('<Button />')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Button' })).toHaveAttribute('href', '#/docs/Button');
    expect(screen.queryByRole('link', { name: 'the code' })).not.toBeInTheDocument();
  });
});
