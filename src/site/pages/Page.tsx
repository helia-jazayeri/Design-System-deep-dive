import type { ReactNode } from 'react';
import { Header } from '../../components';
import styles from './Pages.module.css';

/** The frame every site page shares: one `main`, a title and one line saying what the page is for. */
export function Page({ title, description, children }: { title: string; description?: ReactNode; children: ReactNode }) {
  return (
    <main className={styles.page}>
      <Header title={title} description={description} />
      {children}
    </main>
  );
}

export function PageSection({ title, note, children }: { title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section className={styles.section} aria-label={title}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {note ? <p className={styles.note}>{note}</p> : null}
      {children}
    </section>
  );
}
