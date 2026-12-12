import { useMemo } from 'react';
import { Markdown, headingsOf } from '../Markdown';
import { componentDocs, guides } from '../docs';
import { Page } from './Page';
import styles from './Pages.module.css';

/** A document and, beside it on wide screens, its headings. The page header already shows the document's title. */
function DocBody({ source }: { source: string }) {
  const body = useMemo(() => source.replace(/^# .*\n+/, ''), [source]);
  const headings = useMemo(() => headingsOf(body), [body]);
  return (
    <div className={styles.docLayout}>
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
  );
}

export function ComponentDoc({ name }: { name: string }) {
  const source = componentDocs[name];
  if (!source) return <NotFound what={name} />;
  const isIndex = name === 'README';
  return (
    <Page title={isIndex ? 'Component docs' : name} description={isIndex ? 'Which Figma section each component comes from, and where its doc is.' : 'Props, states, accessibility and right-to-left notes.'}>
      <DocBody source={source} />
    </Page>
  );
}

export function Guide({ slug }: { slug: string }) {
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) return <NotFound what={slug} />;
  return (
    <Page title={guide.title} description={guide.summary}>
      <DocBody source={guide.source} />
    </Page>
  );
}

export function NotFound({ what }: { what: string }) {
  return (
    <Page title="Page not found" description={`There is nothing called “${what}” on this site.`}>
      <p className={styles.note}>
        <a href="#/">Back to the overview</a>
      </p>
    </Page>
  );
}
