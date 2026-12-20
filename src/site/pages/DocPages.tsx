import { useMemo } from 'react';
import { Icon } from '../../components';
import { Markdown, headingsOf } from '../Markdown';
import { componentDocs, guides } from '../docs';
import { guideKey, useSiteT } from '../messages';
import { Page } from './Page';
import styles from './Pages.module.css';

/**
 * A document and, beside it on wide screens, its headings. The page header already shows the document's title.
 * The Markdown is copied from the app in English, so the document itself stays English and left to right;
 * in Persian a line above it says so.
 */
function DocBody({ source }: { source: string }) {
  const t = useSiteT();
  const body = useMemo(() => source.replace(/^# .*\n+/, ''), [source]);
  const headings = useMemo(() => headingsOf(body), [body]);
  return (
    <>
      <p className={styles.notice}>
        <Icon name="info" size={18} />
        {t('doc.englishOnly')}
      </p>
      <div className={styles.docLayout} dir="ltr" lang="en">
        <div className={styles.docBody}>
          <Markdown source={body} />
        </div>
        {headings.length > 0 ? (
          <nav className={styles.toc} aria-label="On this page">
            <p className={styles.tocTitle}>On this page</p>
            {headings.map((heading) => (
              <button key={heading.id} type="button" className={styles.tocLink} data-level={heading.level} onClick={() => document.getElementById(heading.id)?.scrollIntoView({ block: 'start' })}>
                {heading.text}
              </button>
            ))}
          </nav>
        ) : null}
      </div>
    </>
  );
}

export function ComponentDoc({ name }: { name: string }) {
  const t = useSiteT();
  const source = componentDocs[name];
  if (!source) return <NotFound what={name} />;
  const isIndex = name === 'README';
  return (
    <Page title={isIndex ? t('doc.indexTitle') : name} description={isIndex ? t('doc.indexText') : t('doc.componentText')}>
      <DocBody source={source} />
    </Page>
  );
}

export function Guide({ slug }: { slug: string }) {
  const t = useSiteT();
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) return <NotFound what={slug} />;
  return (
    <Page title={t(guideKey(slug, 'title'))} description={t(guideKey(slug, 'summary'))}>
      <DocBody source={guide.source} />
    </Page>
  );
}

export function NotFound({ what }: { what: string }) {
  const t = useSiteT();
  return (
    <Page title={t('doc.notFoundTitle')} description={t('doc.notFoundText', { what })}>
      <p className={styles.note}>
        <a href="#/">{t('doc.back')}</a>
      </p>
    </Page>
  );
}
