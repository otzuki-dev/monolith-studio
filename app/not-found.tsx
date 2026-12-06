import Link from 'next/link';
import type { Metadata } from 'next';
import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: '404 / Section Not Found',
};

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.panel}>
        <span className="lbl accent">+ ERROR // SECTION_NOT_FOUND</span>
        <h1 className={styles.title}>This mass was never cast.</h1>
        <p className={styles.text}>
          The requested dossier, coordinate or field note is not held in the archive. Check the
          spatial index for the four built works, or return to the viewport.
        </p>
        <dl className={styles.meta}>
          <div>
            <dt>RESPONSE</dt>
            <dd>404 // NO RECORD</dd>
          </div>
          <div>
            <dt>DATUM</dt>
            <dd>WGS84 // STABLE</dd>
          </div>
          <div>
            <dt>ARCHIVE</dt>
            <dd>04 DOSSIERS</dd>
          </div>
        </dl>
        <div className={styles.actions}>
          <Link href="/" className="btn btnAccent">
            Return to viewport <span aria-hidden="true">→</span>
          </Link>
          <Link href="/archive" className="btn">
            Open spatial index
          </Link>
        </div>
      </div>
    </main>
  );
}
