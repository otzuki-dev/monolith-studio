'use client';

import { useState } from 'react';
import { stages } from '@/lib/data';
import { useTheme } from './ThemeProvider';
import styles from './spatial-alt.module.css';

const clocks = ['T+ 00:00:00', 'T+ 03:12:40', 'T+ 06:48:10', 'T+ 11:20:55'];
const numerals = ['I', 'II', 'III', 'IV'];

export default function SpatialThemes() {
  const { theme } = useTheme();
  const [active, setActive] = useState(0);
  const stage = stages[active];

  const go = (next: number) => {
    setActive((next + stages.length) % stages.length);
  };

  return (
    <main className={styles.page} data-theme-name={theme}>
      <header className={styles.head}>
        <p className={styles.kicker}>03 / Spatial Transitions</p>
        <h1 className={styles.title}>A Sequence Through the Archive</h1>
        <p className={styles.intro}>
          Four movements from the access road to the roof terrace, recorded as a single traverse
          through The Black Basalt Archive. The camera holds its line; the building changes register
          around it.
        </p>
        <div className={styles.headMeta}>
          <span>04 Movements</span>
          <span>184.2 m Traverse</span>
          <span>Reykjavik / IS</span>
        </div>
      </header>

      <div className={styles.log}>
        {stages.map((item, index) => {
          const current = index === active;
          return (
            <article
              key={item.id}
              className={`${styles.entry} ${current ? styles.entryActive : ''}`}
            >
              <h2 className={styles.entryHeading}>
                <button
                  type="button"
                  className={styles.entryHead}
                  aria-pressed={current}
                  aria-controls={`spatial-entry-${item.id}`}
                  onClick={() => setActive(index)}
                >
                  <span className={styles.entryNum}>{index + 1}</span>
                  <span className={styles.entryRoman} aria-hidden="true">
                    {numerals[index]}
                  </span>
                  <span className={styles.entryTitle}>{item.title}</span>
                  <span className={styles.entryTime}>
                    {clocks[index]} — {item.navLabel}
                  </span>
                </button>
              </h2>

              <div id={`spatial-entry-${item.id}`} className={styles.entryBody}>
                <figure className={styles.plate}>
                  <span className={styles.plateFrame}>
                    <img src={item.image} alt={item.alt} />
                    <span className={styles.plateStamp} aria-hidden="true">
                      Recon {item.code}
                    </span>
                  </span>
                  <figcaption>
                    <span>
                      Plate {item.code} — {item.title}
                    </span>
                    <span>
                      {item.scale} / {item.pitch} / {item.fov}
                    </span>
                  </figcaption>
                </figure>

                <div className={styles.notes}>
                  <p className={styles.notesSub}>{item.subtitle}</p>
                  <p>{item.caption}</p>
                  <p className={styles.notesSecondary}>{item.secondary}</p>
                  <dl className={styles.notesSpecs}>
                    <div>
                      <dt>Datum</dt>
                      <dd>
                        {item.metric.value} {item.metric.unit}
                      </dd>
                    </div>
                    <div>
                      <dt>Traverse</dt>
                      <dd>{item.traverse}</dd>
                    </div>
                    <div>
                      <dt>Azimuth / Altitude</dt>
                      <dd>
                        {item.azimuth}° / {item.altitude}°
                      </dd>
                    </div>
                    <div>
                      <dt>Camera position</dt>
                      <dd>
                        X {item.position[0].toFixed(1)} / Y {item.position[1].toFixed(1)} / Z{' '}
                        {item.position[2].toFixed(1)}
                      </dd>
                    </div>
                  </dl>
                  <aside className={styles.beacons} aria-label="Field notes">
                    {item.beacons.map((beacon) => (
                      <div key={beacon.code}>
                        <span>
                          {beacon.label} // {beacon.value}
                        </span>
                        <p>{beacon.text}</p>
                      </div>
                    ))}
                  </aside>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className={styles.stepNav}>
        <button type="button" onClick={() => go(active - 1)}>
          <span aria-hidden="true">←</span> Previous movement
        </button>
        <div className={styles.dots} role="group" aria-label="Sequence position">
          {stages.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.dot} ${index === active ? styles.dotActive : ''}`}
              aria-pressed={index === active}
              aria-label={`Movement ${index + 1}: ${item.title}`}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
        <button type="button" onClick={() => go(active + 1)}>
          Next movement <span aria-hidden="true">→</span>
        </button>
      </div>

      <p className="visuallyHidden" aria-live="polite">
        Movement {stage.code}: {stage.title}. {stage.subtitle}.
      </p>
    </main>
  );
}
