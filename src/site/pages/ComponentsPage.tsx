import { useLayoutEffect, useRef, useState } from 'react';
import { useI18n } from '../../i18n';
import { ComponentSheet } from '../ComponentSheet';
import { useSiteT } from '../messages';
import { slugify } from '../Markdown';
import styles from './Pages.module.css';

/**
 * The app's component sheet, as it is. The jump bar is built from the sheet's own section headings,
 * so a section added in the app shows up here after the next sync with no change to the site.
 */
export function ComponentsPage() {
  const ref = useRef<HTMLDivElement>(null);
  const { dir, lang } = useI18n();
  const t = useSiteT();
  const [sections, setSections] = useState<{ id: string; text: string }[]>([]);

  useLayoutEffect(() => {
    const headings = [...(ref.current?.querySelectorAll('h2') ?? [])];
    setSections(
      headings.map((heading) => {
        const text = heading.textContent ?? '';
        heading.id = `sheet-${slugify(text)}`;
        heading.style.scrollMarginBlockStart = 'var(--Spacing-32)';
        return { id: heading.id, text };
      }),
    );
  }, []);

  return (
    <div ref={ref}>
      <nav className={styles.sheetBar} aria-label={t('components.jump')}>
        {sections.map((section) => (
          <button key={section.id} type="button" className={styles.sheetChip} onClick={() => document.getElementById(section.id)?.scrollIntoView({ block: 'start' })}>
            {section.text}
          </button>
        ))}
      </nav>
      <div dir={dir} lang={lang} className={styles.sheet}>
        <ComponentSheet />
      </div>
    </div>
  );
}
