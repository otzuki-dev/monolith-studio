'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import IsoScene from './IsoScene';
import { anchors, heroDossier, projections, projects, telemetryByMode, viewModes } from '@/lib/data';
import type { Anchor, Projection, ViewMode } from '@/lib/data';
import styles from './viewport.module.css';

const baseProject = projects[0];

function hourLabel(hour: number) {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function solarFor(hour: number) {
  return {
    azimuth: Math.round(60 + (hour - 6) * 19.25),
    altitude: Math.round(Math.sin(((hour - 6) / 14) * Math.PI) * 43),
  };
}

const initialSpark = [54, 57, 55, 58, 56, 59, 57, 60, 58, 59, 57, 60, 59, 58, 60, 59, 57, 58, 60, 59, 60, 58, 59, 60];

export default function ViewportHero() {
  const [mode, setMode] = useState<ViewMode>('shaded');
  const [projection, setProjection] = useState<Projection>('persp');
  const [hour, setHour] = useState(14);
  const [anchor, setAnchor] = useState<Anchor['id'] | null>(null);
  const [fps, setFps] = useState(60);
  const [history, setHistory] = useState<number[]>(initialSpark);
  const stageRef = useRef<HTMLElement | null>(null);

  const { azimuth, altitude } = solarFor(hour);
  const telemetry = telemetryByMode[mode];
  const activeAnchor = anchors.find((item) => item.id === anchor) ?? null;

  useEffect(() => {
    let cancelled = false;
    let timer: number | undefined;
    let raf = 0;

    const sample = () => {
      const start = performance.now();
      raf = requestAnimationFrame(() => {
        if (cancelled) return;
        const delta = performance.now() - start;
        const measured = Math.max(30, Math.min(60, Math.round(1000 / Math.max(delta, 4))));
        setFps(measured);
        setHistory((values) => [...values.slice(1), measured]);
        timer = window.setTimeout(sample, 1000);
      });
    };

    sample();
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = stage.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        stage.style.setProperty('--tilt-x', `${(-x * 10).toFixed(2)}px`);
        stage.style.setProperty('--tilt-y', `${(-y * 7).toFixed(2)}px`);
      });
    };
    const onLeave = () => {
      stage.style.setProperty('--tilt-x', '0px');
      stage.style.setProperty('--tilt-y', '0px');
    };

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);
    return () => {
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  const reset = () => {
    setAnchor(null);
    setProjection('persp');
    setMode('shaded');
    setHour(14);
  };

  const focusTransform =
    anchor === 'atrium'
      ? 'translate(4%, 4%) scale(1.3)'
      : anchor === 'vault'
        ? 'translate(-4%, -5%) scale(1.24)'
        : 'translate(0, 0) scale(1)';

  const sparkPath = history
    .map((value, index) => {
      const x = (index / (history.length - 1)) * 100;
      const y = 20 - ((value - 30) / 30) * 18;
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)},${Math.min(19, Math.max(1, y)).toFixed(1)}`;
    })
    .join(' ');

  return (
    <section className={styles.stage} ref={stageRef} aria-label="Interactive massing viewport">
      <div className={styles.sceneWrap} aria-hidden="false">
        <div className={styles.sceneZoom} style={{ transform: focusTransform }}>
          <IsoScene
            massing={baseProject.massing}
            projection={projection}
            mode={mode}
            azimuth={azimuth}
            altitude={altitude}
            span={baseProject.diagram.span}
            heightLabel={baseProject.diagram.height}
            padding={128}
            className={styles.sceneSvg}
            label={`MONOLITH massing model, ${mode} view, ${
              projections.find((p) => p.id === projection)?.label
            } projection, solar azimuth ${azimuth} degrees at ${hourLabel(hour)}.`}
          />
        </div>
        {activeAnchor ? (
          <div
            className={`${styles.anchorMarker} ${
              activeAnchor.id === 'atrium' ? styles.anchorMarkerAtrium : styles.anchorMarkerVault
            }`}
          >
            <span className={styles.markerCross} aria-hidden="true" />
            <span className={styles.markerLabel}>
              <span className={styles.markerCode}>{activeAnchor.code}</span>
              {activeAnchor.title} // CAM LOCK
            </span>
          </div>
        ) : null}
        <span className={styles.stampOverlay} aria-hidden="true">
          Declassified
        </span>
        <span className={styles.reconNote} aria-hidden="true">
          Cantilever 18.40 m — verify on site
        </span>
        <div className={styles.plateCaption}>
          <span>Fig. 01 — Cantilever atrium, axonometric</span>
          <span className={styles.plateCaptionMeta}>Monolith massing study / 1:200 / 2024</span>
        </div>
        <div className={styles.plateTicks} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>

      <div className={styles.overlay}>
        <div className={styles.topRow}>
          <div className={styles.dossier}>
            <div className={styles.dossierHead}>
              <span className={styles.dot} />
              <span className="lbl accent">SITE DOSSIER // {heroDossier.volume}</span>
            </div>
            <p className={styles.dossierLocation}>LOCATION // {heroDossier.location}</p>
            <dl className={styles.dossierRows}>
              <div>
                <dt>MASSING ENVELOPE:</dt>
                <dd>{heroDossier.massing}</dd>
              </div>
              <div>
                <dt>TYPOLOGY:</dt>
                <dd>{heroDossier.typology}</dd>
              </div>
              <div>
                <dt>STRUCTURAL SUBSTRATE:</dt>
                <dd>{heroDossier.substrate}</dd>
              </div>
            </dl>
          </div>

          <div className={styles.badges}>
            <div className={styles.badge}>
              <span className="lbl">ELEVATION ANGLE</span>
              <span className="mono">{heroDossier.elevation}</span>
            </div>
            <div className={styles.badge}>
              <span className="lbl">WIND VECTOR</span>
              <span className="mono accent">{heroDossier.wind}</span>
            </div>
            <button type="button" className={styles.resetBtn} onClick={reset} aria-label="Reset camera, projection and solar time">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>
          </div>
        </div>

        <div className={styles.heroCenter}>
          <span className={styles.programBadge}>
            <span className="plus">+</span> SPATIAL RESEARCH PROGRAM 2024
          </span>
          <h1 className={styles.wordmark}>Monolith</h1>
          <p className={styles.tagline}>
            <span className={styles.conceptBadge}>Concept · Fictional demo data</span>
            Interactive Spatial Research &amp; Brutalist Forms
          </p>
          <p className={styles.standfirst}>
            Heavy things, held carefully. A spatial and architectural practice working between
            Oslo, Kyoto and Zurich — massing studies, structural prototypes and buildings that
            hold their ground for a century.
          </p>
          <nav className={styles.heroLinks} aria-label="Sections">
            <Link href="/archive">
              Enter the archive <span aria-hidden="true">→</span>
            </Link>
            <Link href="/spatial">
              Spatial rites <span aria-hidden="true">→</span>
            </Link>
          </nav>
          <div className={styles.redact} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <dl className={styles.spreadMeta}>
            <div>
              <dt>Location</dt>
              <dd>{heroDossier.location}</dd>
            </div>
            <div>
              <dt>Typology</dt>
              <dd>{heroDossier.typology}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{heroDossier.year}</dd>
            </div>
            <div>
              <dt>Area</dt>
              <dd>{heroDossier.area}</dd>
            </div>
          </dl>
          <div className={styles.markers} aria-hidden="true">
            <span>LAT_{heroDossier.lat}</span>
            <span className={styles.markerCrosshair}>
              <span />
              <span />
              <i />
            </span>
            <span>LON_{heroDossier.lon}</span>
          </div>
        </div>

        <div className={styles.controls}>
          <div className={styles.controlRow}>
            <div className={styles.segment} role="group" aria-label="Viewport shading mode">
              {viewModes.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.segBtn} ${mode === item.id ? styles.segActive : ''}`}
                  aria-pressed={mode === item.id}
                  onClick={() => setMode(item.id)}
                >
                  {item.id === 'solar' ? `[SOLAR / SHADOW ${hourLabel(hour)}]` : `[${item.label}]`}
                </button>
              ))}
            </div>
            <div className={styles.segment} role="group" aria-label="Camera projection">
              {projections.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.segBtn} ${projection === item.id ? styles.projActive : ''}`}
                  aria-pressed={projection === item.id}
                  onClick={() => setProjection(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.solarRow}>
            <div className={styles.solarReadout}>
              <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                <circle cx="10" cy="10" r="3.4" />
                <path d="M10 1v2.6M10 16.4V19M1 10h2.6M16.4 10H19M3.6 3.6l1.8 1.8M14.6 14.6l1.8 1.8M16.4 3.6l-1.8 1.8M5.4 14.6l-1.8 1.8" />
              </svg>
              <span className="lbl">
                SOLAR AZIMUTH: <b>{azimuth}°</b> // ALTITUDE: <b>{altitude}°</b>
              </span>
            </div>
            <div className={styles.sliderWrap}>
              <span className={styles.sliderEnd}>06:00</span>
              <input
                className={styles.range}
                type="range"
                min={6}
                max={20}
                step={0.25}
                value={hour}
                onChange={(event) => setHour(Number(event.target.value))}
                aria-label="Solar time"
                aria-valuetext={`${hourLabel(hour)} solar time, azimuth ${azimuth} degrees, altitude ${altitude} degrees`}
              />
              <span className={styles.sliderEnd}>20:00</span>
            </div>
            <span className={styles.rayBadge}>
              <i /> RAYTRACED AMBIENT OCCLUSION
            </span>
          </div>
        </div>

        <div className={styles.bottomRow}>
          <div className={styles.telemetry} aria-label="Hardware telemetry">
            <div className={styles.teleHead}>
              <span className="lbl accent">HARDWARE TELEMETRY</span>
              <span className="monoSm muted">FRAME_T: {(1000 / Math.max(fps, 1)).toFixed(1)}MS</span>
            </div>
            <div className={styles.teleGrid}>
              <div>
                <span className="lbl">FPS ENGINE</span>
                <p className={styles.teleValue}>
                  {fps} <em>{fps >= 50 ? 'STABLE' : 'THROTTLED'}</em>
                </p>
              </div>
              <div>
                <span className="lbl">GPU CALLS</span>
                <p className={styles.teleValue}>
                  {telemetry.calls} <small>DP</small>
                </p>
              </div>
              <div>
                <span className="lbl">TRIANGLES</span>
                <p className={styles.teleValue}>{telemetry.triangles}</p>
              </div>
              <div>
                <span className="lbl">VRAM USAGE</span>
                <p className={styles.teleValue}>
                  {telemetry.vram} <small>MB</small>
                </p>
              </div>
            </div>
            <svg className={styles.spark} viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
              <path d={sparkPath} fill="none" stroke="var(--accent)" strokeWidth="1.2" />
            </svg>
          </div>

          <div className={styles.anchorList}>
            {anchors.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.anchorCard} ${anchor === item.id ? styles.anchorActive : ''}`}
                aria-pressed={anchor === item.id}
                onClick={() => {
                  setAnchor(anchor === item.id ? null : item.id);
                  setProjection('persp');
                }}
              >
                <span className={styles.anchorTop}>
                  <span className="lbl accent">{item.code}</span>
                  <span className="monoSm muted">{item.elevation}</span>
                </span>
                <span className={styles.anchorTitle}>{item.title}</span>
                <span className={styles.anchorDesc}>{item.description}</span>
                <span className={styles.anchorAction}>
                  {anchor === item.id ? 'CAMERA LOCKED // RELEASE' : 'INITIALIZE CAM TRANSITION'}
                  <span aria-hidden="true">→</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="visuallyHidden" aria-live="polite">
        {activeAnchor
          ? `Camera transitioned to ${activeAnchor.title}, elevation ${activeAnchor.elevation}.`
          : 'Camera released to default perspective.'}
      </p>
    </section>
  );
}
