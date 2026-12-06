'use client';

import Link from 'next/link';
import { useState } from 'react';
import { projects } from '@/lib/data';
import { useTheme } from './ThemeProvider';
import styles from './archive-alt.module.css';

export default function ArchiveIndex() {
  const { theme } = useTheme();
  const [open, setOpen] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpen((current) => (current === index ? null : index));
  };

  return (
    <main className={styles.page} data-theme-name={theme}>
      <header className={styles.head}>
        <p className={styles.kicker}>02 / Archive — Index of Works</p>
        <h1 className={styles.title}>Projects &amp; Blueprints</h1>
        <p className={styles.intro}>
          Four built works, held as drawings before they were held as buildings. Each file records
          the massing, the material sample and the one structural question the project had to
          answer.
        </p>
        <div className={styles.headMeta}>
          <span>04 Dossiers</span>
          <span>MMXXII — MMXXIV</span>
          <span>Oslo / Kyoto / Zurich</span>
        </div>
      </header>

      <ol className={styles.list}>
        {projects.map((project, index) => {
          const expanded = open === index;
          return (
            <li key={project.slug} className={`${styles.item} ${expanded ? styles.itemOpen : ''}`}>
              <h2 className={styles.rowHeading}>
                <button
                  type="button"
                  className={styles.row}
                  aria-expanded={expanded}
                  aria-controls={`archive-dossier-${project.slug}`}
                  onClick={() => toggle(index)}
                >
                  <span className={styles.num}>{project.index}</span>
                  <span className={styles.rowTitle}>{project.title}</span>
                  <span className={styles.rowPlace}>
                    {project.city}, {project.country}
                  </span>
                  <span className={styles.rowYear}>{project.year}</span>
                  <span className={styles.rowArea}>{project.area} m²</span>
                  <span className={styles.rowMark} aria-hidden="true">
                    {expanded ? '−' : '+'}
                  </span>
                </button>
              </h2>

              <div className={styles.preview} aria-hidden="true">
                <img src={project.image} alt="" />
                <span>
                  Plate {project.index} — {project.city}
                </span>
              </div>

              <Link href={`/archive/${project.slug}`} className={styles.card}>
                <span className={styles.cardStamp}>Declassified</span>
                <span className={styles.cardTop}>
                  <span className={styles.cardNum}>File {project.index}</span>
                  <span className={styles.cardDate}>
                    {project.phase} / {project.year}
                  </span>
                </span>
                <h2 className={styles.cardTitle}>{project.title}</h2>
                <span className={styles.cardPlace}>
                  {project.location} · {project.coords}
                </span>
                <span className={styles.cardRedact} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className={styles.cardFoot}>
                  <span>{project.typology}</span>
                  <span>
                    Open file <span aria-hidden="true">→</span>
                  </span>
                </span>
              </Link>

              <Link href={`/archive/${project.slug}`} className={styles.plate}>
                <span className={styles.plateImage}>
                  <img src={project.image} alt={project.imageAlt} />
                </span>
                <div className={styles.plateCaption}>
                  <span className={styles.plateNum}>{project.index}</span>
                  <h2 className={styles.plateTitle}>{project.title}</h2>
                  <span className={styles.plateMeta}>
                    {project.city} · {project.area} m² · {project.year}
                  </span>
                </div>
              </Link>

              <div
                id={`archive-dossier-${project.slug}`}
                className={styles.dossier}
                hidden={!expanded}
              >
                <figure className={styles.dossierPlate}>
                  <figcaption>
                    Plate {project.index} — {project.city.toUpperCase()}, {project.year}
                    <span>{project.typology}</span>
                  </figcaption>
                  <img src={project.image} alt={project.imageAlt} />
                </figure>
                <div className={styles.dossierText}>
                  <p className={styles.dossierSub}>{project.subtitle}</p>
                  <p>{project.narrative[0]}</p>
                  <p>{project.narrative[1]}</p>
                  <dl className={styles.dossierSpecs}>
                    <div>
                      <dt>Area</dt>
                      <dd>{project.area} m²</dd>
                    </div>
                    <div>
                      <dt>Concrete</dt>
                      <dd>{project.concrete} m³</dd>
                    </div>
                    <div>
                      <dt>Span</dt>
                      <dd>{project.spans} m</dd>
                    </div>
                    <div>
                      <dt>Commission</dt>
                      <dd>{project.commission}</dd>
                    </div>
                  </dl>
                  <Link href={`/archive/${project.slug}`} className={styles.dossierLink}>
                    Open full dossier <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <p className="visuallyHidden" aria-live="polite">
        {open === null ? 'All archive rows collapsed.' : `${projects[open].title} dossier expanded.`}
      </p>
    </main>
  );
}
