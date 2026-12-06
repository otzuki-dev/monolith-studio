'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { stages } from '@/lib/data';
import styles from './flythrough.module.css';

const ASSET_BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const VIDEO_SRC = `${ASSET_BASE}/media/spatial-flythrough.mp4`;
const POSTER_SRC = `${ASSET_BASE}/media/spatial-flythrough-poster.jpg`;
const STAGE_TIMES = [0, 11, 18, 24];

const beaconPositions = [
  [
    { left: '14%', top: '58%' },
    { right: '12%', top: '28%' },
  ],
  [
    { left: '18%', top: '62%' },
    { right: '16%', top: '30%' },
  ],
  [
    { left: '22%', top: '64%' },
    { right: '14%', top: '26%' },
  ],
  [
    { left: '16%', top: '56%' },
    { right: '12%', top: '24%' },
  ],
];

function StageOverlay({ kind }: { kind: string }) {
  return (
    <svg
      className={styles.overlaySvg}
      viewBox="0 0 1000 620"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="stageGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="var(--diagram-hair)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1000" height="620" fill="url(#stageGrid)" opacity="0.5" />

      {kind === 'approach' && (
        <g>
          <line x1="0" y1="470" x2="1000" y2="470" stroke="var(--diagram-soft)" />
          <line x1="0" y1="520" x2="1000" y2="520" stroke="var(--diagram-faint)" />
          <path d="M500 470 L250 620 M500 470 L750 620 M500 470 L420 620 M500 470 L580 620" stroke="var(--diagram-faint)" strokeDasharray="5 7" />
          <path d="M80 540 C300 430 620 480 880 330" fill="none" stroke="var(--diagram-accent)" strokeWidth="1.5" strokeDasharray="8 6" />
          <path d="M880 330 l-16 -2 l6 14 z" fill="var(--diagram-accent)" />
          <line x1="80" y1="88" x2="880" y2="88" stroke="var(--diagram-strong-line)" />
          <line x1="80" y1="80" x2="80" y2="96" stroke="var(--diagram-strong-line)" />
          <line x1="880" y1="80" x2="880" y2="96" stroke="var(--diagram-strong-line)" />
          <text x="480" y="80" textAnchor="middle" fontFamily="var(--mono)" fontSize="11" fill="var(--diagram-text)" letterSpacing="2">
            APPROACH TRAVERSE 184.2M
          </text>
          <text x="70" y="470" fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text-muted)" letterSpacing="1.4">
            NORTH THRESHOLD ±00.00
          </text>
          <text x="640" y="565" fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-accent-soft)" letterSpacing="1.4">
            ACCESS ROAD // GRADE 2.4%
          </text>
        </g>
      )}

      {kind === 'atrium' && (
        <g>
          <path d="M60 0 L360 620 M430 0 L700 620 M760 0 L920 620" stroke="var(--diagram-faint)" strokeWidth="1" />
          <path d="M240 90 L430 620" stroke="var(--diagram-soft)" strokeWidth="2" />
          <g stroke="var(--diagram-accent-soft)" strokeWidth="3" opacity="0.4">
            <line x1="470" y1="30" x2="540" y2="300" />
            <line x1="600" y1="20" x2="650" y2="290" />
            <line x1="720" y1="40" x2="750" y2="270" />
          </g>
          <line x1="120" y1="500" x2="880" y2="500" stroke="var(--diagram-faint)" />
          <text x="120" y="528" fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text-muted)" letterSpacing="1.4">
            GALLERY DATUM +04.20
          </text>
          <text x="620" y="70" fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-accent-soft)" letterSpacing="1.4">
            SLIT APERTURES 3 × 220MM
          </text>
          <text x="60" y="60" fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text)" letterSpacing="1.6">
            CAM_02 // DESCENT 12.4°
          </text>
        </g>
      )}

      {kind === 'vault' && (
        <g>
          {[0, 1, 2, 3, 4, 5].map((row) => (
            <g key={row}>
              <line x1="90" y1={170 + row * 52} x2="910" y2={170 + row * 52} stroke="var(--diagram-faint)" />
              <line x1="90" y1={170 + row * 52} x2="90" y2={222 + row * 52} stroke="var(--diagram-faint)" />
            </g>
          ))}
          <rect x="330" y="150" width="340" height="300" fill="none" stroke="var(--diagram-accent)" strokeWidth="1.5" strokeDasharray="7 5" />
          <text x="346" y="180" fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-accent-soft)" letterSpacing="1.2">
            ICE-CORE RACK // −22.0°C
          </text>
          <line x1="60" y1="520" x2="940" y2="520" stroke="var(--diagram-soft)" />
          <text x="60" y="548" fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text-muted)" letterSpacing="1.4">
            VAULT DATUM −04.50 // 45% RH
          </text>
          <text x="720" y="596" fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text-muted)" letterSpacing="1.2">
            HORIZONTAL SCALE 1:20
          </text>
        </g>
      )}

      {kind === 'roof' && (
        <g>
          <line x1="0" y1="300" x2="1000" y2="300" stroke="var(--diagram-soft)" />
          <line x1="0" y1="308" x2="1000" y2="308" stroke="var(--diagram-faint)" />
          <path d="M300 300 L300 210 L420 210 M300 210 L300 160" fill="none" stroke="var(--diagram-soft)" />
          <rect x="300" y="120" width="120" height="40" fill="var(--diagram-accent-wash)" stroke="var(--diagram-accent)" strokeWidth="1.5" />
          <text x="438" y="142" fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-accent-soft)" letterSpacing="1.2">
            LIGHT SHAFT +22.00
          </text>
          <path d="M300 160 L180 620 M420 160 L540 620" stroke="var(--diagram-accent-faint)" strokeWidth="40" />
          <text x="60" y="80" fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text)" letterSpacing="1.6">
            CAM_04 // WEST ELEVATION +8.6°
          </text>
          <text x="60" y="576" fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text-muted)" letterSpacing="1.4">
            PARAPET +22.90 // FJORD HORIZON
          </text>
        </g>
      )}
    </svg>
  );
}

export default function Flythrough() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [velocity, setVelocity] = useState(0.85);
  const [beacon, setBeacon] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stage = stages[index];
  const progress = ((index + 1) / stages.length) * 100;

  useEffect(() => {
    setBeacon(null);
  }, [index]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = velocity / 0.85;
  }, [velocity]);

  useEffect(() => {
    videoRef.current?.play().catch(() => {});
  }, []);

  const seekTo = (next: number) => {
    const resolved = (next + stages.length) % stages.length;
    setIndex(resolved);
    const video = videoRef.current;
    if (video) video.currentTime = STAGE_TIMES[resolved] ?? 0;
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      if (video.ended || video.currentTime >= (video.duration || 0) - 0.25) video.currentTime = 0;
      void video.play();
    } else {
      video.pause();
    }
  };

  const activeBeacon = stage.beacons.find((item) => item.code === beacon) ?? null;

  return (
    <main>
      <div className={styles.pageBar}>
        <div className={styles.pageBarLeft}>
          <span className="plus">+</span>
          <span className="lbl">WAYFINDING_SEQ</span>
          <h1 className={styles.pageTitle}>Spatial Transitions / Flythrough</h1>
        </div>
        <div className={styles.pageBarRight}>
          <span className={styles.live}>
            <i /> INTERACTIVE SPATIAL RIG: {playing ? 'RUNNING' : 'ONLINE'}
          </span>
          <span className={styles.modeBadge}>MODE: SIX_DOF_REALTIME</span>
        </div>
      </div>

      <div className={styles.stageBar} aria-label="Flythrough stages">
        <span className="lbl accent">STAGE //</span>
        {stages.map((item, itemIndex) => (
          <div key={item.id} className={styles.stageStep}>
            <button
              type="button"
              className={`${styles.stageBtn} ${index === itemIndex ? styles.stageBtnActive : ''}`}
              aria-pressed={index === itemIndex}
              aria-label={`Stage ${item.code}: ${item.title}`}
              onClick={() => seekTo(itemIndex)}
            >
              <span className={styles.stageDot} />
              <span>
                {item.code} {item.navLabel}
              </span>
              {index === itemIndex ? <em>ACTIVE</em> : null}
            </button>
            {itemIndex < stages.length - 1 ? (
              <span className={styles.stageArrow} aria-hidden="true">
                →
              </span>
            ) : null}
          </div>
        ))}
      </div>

      <div className={styles.workspace}>
        <section className={styles.viewer} aria-label={`${stage.title} viewport`}>
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            poster={POSTER_SRC}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`Flythrough viewport: ${stage.title}`}
            className={`${styles.image} ${styles.imageVideo}`}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(event) => {
              const t = event.currentTarget.currentTime;
              let next = 0;
              for (let i = 0; i < STAGE_TIMES.length; i += 1) {
                if (t >= STAGE_TIMES[i]) next = i;
              }
              setIndex((current) => (current === next ? current : next));
            }}
          />
          <div className={styles.duotone} aria-hidden="true" />
          <div className={styles.scrim} aria-hidden="true" />
          <StageOverlay kind={stage.diagram} />

          <div className={styles.viewerTop}>
            <div className={styles.viewerTitle}>
              <span className={styles.dot} />
              <div>
                <span className="lbl accent">VIEWPORT // CAM_{stage.code}</span>
                <h2 className={styles.camTitle}>{stage.title}</h2>
              </div>
            </div>
            <div className={styles.viewerChips}>
              <span>SCALE {stage.scale}</span>
              <span>PITCH {stage.pitch}</span>
              <span className={styles.posChip}>
                POS [X: {stage.position[0].toFixed(1)} Y: {stage.position[1].toFixed(1)} Z: {stage.position[2].toFixed(1)}]
              </span>
            </div>
          </div>

          <div className={styles.beacons}>
            {stage.beacons.map((item, itemIndex) => {
              const position = beaconPositions[index]?.[itemIndex] ?? {};
              const active = beacon === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  className={`${styles.beacon} ${active ? styles.beaconActive : ''}`}
                  style={position as CSSProperties}
                  aria-pressed={active}
                  aria-label={`${item.label}: ${item.value}`}
                  onClick={() => setBeacon(active ? null : item.code)}
                >
                  <span className={styles.beaconTarget} aria-hidden="true">
                    <i />
                  </span>
                  <span className={styles.beaconCard}>
                    <span className={styles.beaconTop}>
                      <span className="lbl accent">{item.code}</span>
                      <span className="monoSm muted">{item.value}</span>
                    </span>
                    <b>{item.label}</b>
                  </span>
                </button>
              );
            })}
          </div>

          <div className={styles.reticle} aria-hidden="true">
            <svg viewBox="0 0 64 64" width="58" height="58" fill="none" stroke="var(--diagram-strong-line)" strokeWidth="1.2">
              <line x1="32" y1="12" x2="32" y2="24" />
              <line x1="32" y1="40" x2="32" y2="52" />
              <line x1="12" y1="32" x2="24" y2="32" />
              <line x1="40" y1="32" x2="52" y2="32" />
              <circle cx="32" cy="32" r="2.5" fill="var(--diagram-accent)" stroke="none" />
            </svg>
            <span>RAYCAST_LOCK: 14.8M</span>
          </div>

          <div className={styles.caption}>
            <span className="lbl accent">
              STAGE {stage.code} / 0{stages.length} // {stage.subtitle}
            </span>
            <p>{stage.caption}</p>
            <p className={styles.captionSecondary}>{stage.secondary}</p>
            <div className={styles.captionMetric}>
              <span className="lbl">{stage.metric.label}</span>
              <b>{stage.metric.value}</b>
              <span className="monoSm muted">{stage.metric.unit}</span>
            </div>
          </div>

          <div className={styles.player} role="group" aria-label="Flythrough playback">
            <button type="button" onClick={() => seekTo(index - 1)}>
              <span aria-hidden="true">←</span> PREV_SPACE
            </button>
            <button
              type="button"
              className={styles.playBtn}
              onClick={togglePlay}
              aria-pressed={playing}
            >
              <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
                {playing ? <path d="M3 2h4v12H3zM9 2h4v12H9z" /> : <path d="M4 2l10 6-10 6z" />}
              </svg>
              {playing ? 'PAUSE FLYTHROUGH' : 'PLAY AUTOMATIC FLYTHROUGH'}
            </button>
            <button type="button" onClick={() => seekTo(index + 1)}>
              NEXT_SPACE <span aria-hidden="true">→</span>
            </button>
          </div>
        </section>

        <aside className={styles.panel} aria-label="Flythrough parameters">
          <div className={styles.panelHead}>
            <span className="lbl accent">PANEL // 03B</span>
            <span className="monoSm muted">SYNC: 100%</span>
          </div>
          <h2 className={styles.panelTitle}>Flythrough Parameters</h2>
          <p className={styles.panelText}>
            Algorithmic camera spline and spatial physics configuration for the current monolithic
            sector. Waypoints advance automatically, or scrub the sequence manually.
          </p>

          <div className={styles.paramCard}>
            <div className={styles.paramHead}>
              <span className="lbl">CAMERA TRAJECTORY</span>
              <span className={styles.dot} />
            </div>
            <p className={styles.paramValue}>SPLINE_INTERPOLATION_04</p>
            <div className={styles.spline}>
              <svg viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0,19 C22,2 44,21 66,9 C80,2 92,12 100,6" fill="none" stroke="var(--diagram-accent)" strokeWidth="1.6" />
                {[0, 33.3, 66.6, 100].map((x, dotIndex) => (
                  <circle
                    key={x}
                    cx={x}
                    cy={[19, 13, 9, 6][dotIndex]}
                    r={dotIndex === index ? 2.6 : 1.7}
                    fill={dotIndex === index ? 'var(--diagram-accent-soft)' : 'var(--diagram-line-2)'}
                  />
                ))}
              </svg>
            </div>
            <div className={styles.paramMeta}>
              <span>BEZIER: HERMITE</span>
              <span>WAYPOINTS: 14</span>
            </div>
          </div>

          <dl className={styles.cameraData}>
            <div>
              <dt>POSITION X</dt>
              <dd>{stage.position[0].toFixed(1)}</dd>
            </div>
            <div>
              <dt>POSITION Y</dt>
              <dd>{stage.position[1].toFixed(1)}</dd>
            </div>
            <div>
              <dt>POSITION Z</dt>
              <dd>{stage.position[2].toFixed(1)}</dd>
            </div>
            <div>
              <dt>PITCH</dt>
              <dd>{stage.pitch}</dd>
            </div>
            <div>
              <dt>AZIMUTH / ALT</dt>
              <dd>
                {stage.azimuth}° / {stage.altitude}°
              </dd>
            </div>
            <div>
              <dt>OPTICAL APERTURE</dt>
              <dd>{stage.fov} FOV</dd>
            </div>
            <div>
              <dt>TRAVERSE</dt>
              <dd>{stage.traverse}</dd>
            </div>
            <div>
              <dt>SCALE</dt>
              <dd>{stage.scale}</dd>
            </div>
          </dl>

          <div className={styles.velocity}>
            <div className={styles.paramHead}>
              <label htmlFor="velocity" className="lbl">
                TRANSITION VELOCITY
              </label>
              <span className="monoSm accent">{velocity.toFixed(2)} M/S</span>
            </div>
            <input
              id="velocity"
              type="range"
              min="0.4"
              max="2"
              step="0.05"
              value={velocity}
              onChange={(event) => setVelocity(Number(event.target.value))}
              className={styles.range}
              aria-valuetext={`${velocity.toFixed(2)} metres per second`}
            />
            <div className={styles.paramMeta}>
              <span>MIN 0.40</span>
              <span>RATE {(velocity / 0.85).toFixed(2)}×</span>
              <span>MAX 2.00</span>
            </div>
          </div>

          <div className={styles.notes} aria-live="polite">
            <span className="lbl accent">// FIELD NOTE</span>
            {activeBeacon ? (
              <>
                <p className={styles.noteTitle}>
                  {activeBeacon.label} <span>{activeBeacon.value}</span>
                </p>
                <p className={styles.noteText}>{activeBeacon.text}</p>
                <button type="button" className={styles.noteClose} onClick={() => setBeacon(null)}>
                  CLEAR NOTE
                </button>
              </>
            ) : (
              <p className={styles.noteEmpty}>
                Select a viewport beacon to read its field note. Two survey points are active per
                stage.
              </p>
            )}
          </div>

          <div className={styles.occupancy}>
            <span className="lbl">SECTOR OCCUPANCY</span>
            <div>
              <span className="monoSm">CAPACITY 280 PAX</span>
              <b>LOW CONGESTION</b>
            </div>
          </div>
        </aside>
      </div>

      <section className={styles.specBar} aria-label="Stage technical metrics">
        <div>
          <span className="lbl">DATUM ELEVATION</span>
          <p>
            {stage.metric.value} <em>{stage.metric.unit.toUpperCase()}</em>
          </p>
        </div>
        <div>
          <span className="lbl">AMBIENT ILLUMINANCE</span>
          <p className={styles.accentValue}>
            {stage.environment.lux} <em>LUX [LX]</em>
          </p>
        </div>
        <div>
          <span className="lbl">RELATIVE HUMIDITY</span>
          <p>
            {stage.environment.humidity} <em>RH @ 21.2°C</em>
          </p>
        </div>
        <div>
          <span className="lbl">STRUCTURAL LIVE LOAD</span>
          <p>
            {stage.environment.liveLoad} <em>kN / M²</em>
          </p>
        </div>
        <div>
          <span className="lbl">SLAB COMPACTION</span>
          <p>
            {stage.environment.slab} <em>ULTRA-DENSE</em>
          </p>
        </div>
        <div>
          <span className="lbl">OCTAVE TOLERANCE</span>
          <p className={styles.accentValue}>
            {stage.environment.tolerance} <em>CALIBRATED</em>
          </p>
        </div>
      </section>

      <section className={styles.timeline} aria-label="Flythrough timeline">
        <div className={styles.timelineHead}>
          <span className="lbl accent">// FLYTHROUGH TIMELINE</span>
          <span className="monoSm muted">
            STAGE {stage.code} / 04 // {Math.round(progress)}% SPLINE
          </span>
        </div>
        <div className={styles.timelineTrack}>
          <input
            type="range"
            min="0"
            max={stages.length - 1}
            step="1"
            value={index}
            onChange={(event) => setIndex(Number(event.target.value))}
            aria-label="Flythrough stage"
            aria-valuetext={`Stage ${stage.code}, ${stage.title}`}
            style={{ '--fill': `${(index / (stages.length - 1)) * 100}%` } as CSSProperties}
            className={styles.timelineRange}
          />
          <div className={styles.timelineTicks} aria-hidden="true">
            {stages.map((item, itemIndex) => (
              <span key={item.id} className={itemIndex <= index ? styles.tickActive : undefined}>
                <i />
                <b>{item.code}</b>
                {item.navLabel}
              </span>
            ))}
          </div>
        </div>
      </section>

      <p className="visuallyHidden" aria-live="polite">
        Stage {stage.code}: {stage.title}. {stage.subtitle}.
      </p>
    </main>
  );
}
