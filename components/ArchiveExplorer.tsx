'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import IsoScene from './IsoScene';
import SectionDiagram from './SectionDiagram';
import { projects, swatchColours } from '@/lib/data';
import styles from './archive.module.css';

const viewTabs = [
  { id: 'exterior', label: 'Exterior 01' },
  { id: 'axono', label: 'Axonometric Blueprint' },
  { id: 'section', label: "Section A-A'" },
  { id: 'material', label: 'Tactile Specimen' },
] as const;

type ViewId = (typeof viewTabs)[number]['id'];

const azimuths = [342, 128, 318, 96];
const ASSET_BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function ArchiveExplorer() {
  const [selected, setSelected] = useState(0);
  const [view, setView] = useState<ViewId>('exterior');
  const [materialIndex, setMaterialIndex] = useState(0);

  const project = projects[selected];
  const specimen = project.palette[materialIndex] ?? project.palette[0];
  const azimuth = azimuths[selected] ?? 342;

  const selectProject = (index: number) => {
    setSelected(index);
    setMaterialIndex(0);
  };

  const cycle = (direction: 1 | -1) => {
    setSelected((current) => (current + direction + projects.length) % projects.length);
    setMaterialIndex(0);
  };

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const nextIndex = (index + (event.key === 'ArrowRight' ? 1 : -1) + viewTabs.length) % viewTabs.length;
    setView(viewTabs[nextIndex].id);
    document.getElementById(`archive-tab-${viewTabs[nextIndex].id}`)?.focus();
  };

  return (
    <>
      <div className={styles.pageBar}>
        <div className={styles.pageBarLeft}>
          <span className="plus">+</span>
          <span className="lbl">ARCHIVE INDEX</span>
          <span className={styles.pageBarTitle}>Projects &amp; Blueprints</span>
        </div>
        <div className={styles.pageBarRight}>
          <span className="monoSm muted">SERIES MMXXII — MMXXIV</span>
          <span className={styles.pageBarCount}>{projects.length.toString().padStart(2, '0')} DOSSIERS</span>
        </div>
      </div>

      <div className={styles.shell}>
        <section className={styles.viewportPane} aria-label={`${project.title} viewport`}>
          <div className={styles.tabDock} role="tablist" aria-label="Viewport layers">
            {viewTabs.map((tab, index) => (
              <button
                key={tab.id}
                id={`archive-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={view === tab.id}
                aria-controls={`archive-panel-${tab.id}`}
                tabIndex={view === tab.id ? 0 : -1}
                className={`${styles.tab} ${view === tab.id ? styles.tabActive : ''}`}
                onClick={() => setView(tab.id)}
                onKeyDown={(event) => onTabKey(event, index)}
              >
                <span className={styles.tabDot} aria-hidden="true" />
                {tab.label}
              </button>
            ))}
            <div className={styles.tabReadout}>
              <span>
                <span className="lbl">FOV:</span> 38.4°
              </span>
              <span>
                <span className="lbl">CLEAR:</span>
                <b>+{project.diagram.clearHeight.toFixed(2)}M</b>
              </span>
            </div>
          </div>

          <div className={styles.stage}>
            <div
              className={styles.layer}
              role="tabpanel"
              id="archive-panel-exterior"
              aria-labelledby="archive-tab-exterior"
              hidden={view !== 'exterior'}
            >
              <img
                key={`${project.slug}-ext`}
                src={project.image}
                alt={project.imageAlt}
                className={`${styles.render} ${styles[`tone_${project.tone}`]}`}
              />
              <div className={styles.duotone} aria-hidden="true" />
              <div className={styles.renderScrim} aria-hidden="true" />
              <div className={styles.renderCaption}>
                <span className="lbl accent">EXTERIOR 01 // {project.city.toUpperCase()}</span>
                <span className="lbl">
                  {project.phase.toUpperCase()} {project.year} // {project.coords}
                </span>
              </div>
            </div>

            <div
              className={styles.layer}
              role="tabpanel"
              id="archive-panel-axono"
              aria-labelledby="archive-tab-axono"
              hidden={view !== 'axono'}
            >
              <IsoScene
                massing={project.massing}
                projection="axon"
                mode="wireframe"
                azimuth={azimuth}
                altitude={42}
                span={project.diagram.span}
                heightLabel={project.diagram.height}
                className={styles.schematic}
                label={`Axonometric wireframe of ${project.title}, span ${project.diagram.span} meters.`}
              />
            </div>

            <div
              className={styles.layer}
              role="tabpanel"
              id="archive-panel-section"
              aria-labelledby="archive-tab-section"
              hidden={view !== 'section'}
            >
              <SectionDiagram project={project} />
            </div>

            <div
              className={styles.layer}
              role="tabpanel"
              id="archive-panel-material"
              aria-labelledby="archive-tab-material"
              hidden={view !== 'material'}
            >
              <img
                src={`${ASSET_BASE}/images/02_projects_blueprints_dossier-2.jpg`}
                alt={`Board-formed concrete specimen representing ${specimen.name}.`}
                className={`${styles.render} ${styles.materialRender}`}
              />
              <div
                className={styles.wash}
                style={{ backgroundColor: swatchColours[specimen.swatch] ?? 'var(--swatch-concrete)' }}
                aria-hidden="true"
              />
              <div className={styles.specimen}>
                <span className="lbl accent">SPECIMEN SAMPLE // {specimen.spec}</span>
                <p className={styles.specimenTitle}>{specimen.name}</p>
                <p className={styles.specimenText}>{specimen.description}</p>
                <span className="monoSm muted">{specimen.meta}</span>
              </div>
            </div>

            <div className={styles.stageHud} aria-hidden="true">
              <div className={styles.hudTop}>
                <div>
                  <p className={styles.hudCoord}>
                    <span className="plus">+</span> VIEWPORT_ALPHA // {project.coords}
                  </p>
                  <p className={styles.hudChip}>
                    CAMERA:{' '}
                    {view === 'axono'
                      ? 'ISOMETRIC ORTHO 30°'
                      : view === 'section'
                        ? "LONGITUDINAL CUT A-A'"
                        : view === 'material'
                          ? 'MACRO 100MM // 1:1'
                          : `PERSPECTIVE 45° // ${project.city.toUpperCase()}`}
                  </p>
                </div>
                <div className={styles.compass}>
                  <svg viewBox="0 0 32 32" fill="none" width="30" height="30" stroke="var(--diagram-line)" strokeWidth="1">
                    <circle cx="16" cy="16" r="13" />
                    <line x1="16" y1="3" x2="16" y2="29" />
                    <line x1="3" y1="16" x2="29" y2="16" />
                    <g style={{ transform: `rotate(${azimuth}deg)`, transformOrigin: '16px 16px' }}>
                      <polygon points="16,5 19,16 16,14 13,16" fill="var(--diagram-accent)" stroke="none" />
                      <polygon points="16,27 19,16 16,18 13,16" fill="var(--diagram-text-muted)" stroke="none" />
                    </g>
                  </svg>
                  <span>
                    AZIMUTH {azimuth}°
                    <em>TRUE NORTH</em>
                  </span>
                </div>
              </div>

              {view !== 'material' && (
                <div className={styles.hudBottom}>
                  <div className={styles.scaleBar}>
                    <div className={styles.scaleLabels}>
                      <span>0.0M</span>
                      <span>5.0M</span>
                      <span>10.0M</span>
                      <b>20.0M</b>
                    </div>
                    <div className={styles.scaleBlocks}>
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                    <div className={styles.scaleMeta}>
                      <span>RATIO 1:100 METRIC</span>
                      <span>SNAP_GRID: 500MM</span>
                    </div>
                  </div>
                  <div className={styles.spanPill}>
                    <span className={styles.dot} />
                    <span className="monoSm">
                      SPAN: {project.spans}M // CLEAR: {project.diagram.clearHeight.toFixed(2)}M
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className={styles.viewportFoot}>
            <span>
              <span className="lbl">GEOMETRY_STATE:</span> {project.tags[0].toUpperCase()} {project.tags[1]?.toUpperCase()}
            </span>
            <span>
              <span className="lbl">RENDERER:</span>
              <span className={styles.renderer}>VECTOR RASTER [CSS/SVG 2.0]</span>
            </span>
          </div>
        </section>

        <aside className={styles.dossier} aria-label={`${project.title} dossier`}>
          <div className={styles.dossierHead}>
            <div className={styles.dossierMetaRow}>
              <div className={styles.dossierMeta}>
                <span className={styles.tagAccent}>MONO // ARCHIVE {project.index}</span>
                <span className="monoSm muted">PHASE: {project.phase.toUpperCase()} ({project.year})</span>
              </div>
              <div className={styles.commission}>
                <span className={styles.dot} />
                <span className="lbl">COMMISSION: {project.commission.toUpperCase()}</span>
              </div>
            </div>
            <h1 className={styles.dossierTitle}>{project.title}</h1>
            <p className={styles.dossierSub}>{project.subtitle}</p>
          </div>

          <div className={styles.metrics}>
            <div>
              <span className="lbl">TOTAL FLOOR AREA</span>
              <p>
                {project.area} <em>M² GFA</em>
              </p>
              <span className={styles.metricNote}>{project.areaNote}</span>
            </div>
            <div>
              <span className="lbl">CONCRETE MASS</span>
              <p>
                {project.concrete} <em>M³ CAST</em>
              </p>
              <span className={styles.metricNote}>{project.concreteNote}</span>
            </div>
            <div>
              <span className="lbl">GEOGRAPHIC SITE</span>
              <p className={styles.siteValue}>{project.city}</p>
              <span className={styles.metricNote}>{project.siteNote}</span>
            </div>
            <div>
              <span className="lbl">STRUCTURAL MAXIMUM</span>
              <p className={styles.spanValue}>
                {project.spans} <em>M SPAN</em>
              </p>
              <span className={styles.metricNote}>{project.spanNote}</span>
            </div>
          </div>

          <div className={styles.narrative}>
            <div className={styles.sectionHead}>
              <span className="lbl accent">// CONCEPTUAL NARRATIVE</span>
              <span className="monoSm muted">ARCH_ID: {project.archiveId}</span>
            </div>
            <p>{project.narrative[0]}</p>
            <p className={styles.narrativeSecond}>{project.narrative[1]}</p>
            <div className={styles.techList}>
              <div>
                <span>ENERGY COEFFICIENT</span>
                <b>{project.metrics.energy}</b>
              </div>
              <div>
                <span>SEISMIC DAMPENING</span>
                <b>{project.metrics.seismic}</b>
              </div>
              <div>
                <span>CLIMATE ENVELOPE U-VALUE</span>
                <b>{project.metrics.climate}</b>
              </div>
            </div>
          </div>

          <div className={styles.palette}>
            <div className={styles.sectionHead}>
              <span className={styles.paletteTitle}>
                <span className={styles.dot} />
                SPECIFIED TACTILE PALETTE
              </span>
              <span className="lbl">4 PRIMARY ASSEMBLIES</span>
            </div>
            <div className={styles.swatchGrid}>
              {project.palette.map((item, index) => (
                <button
                  key={item.code}
                  type="button"
                  className={`${styles.swatchCard} ${materialIndex === index ? styles.swatchActive : ''}`}
                  aria-pressed={materialIndex === index}
                  onClick={() => {
                    setMaterialIndex(index);
                    setView('material');
                  }}
                >
                  <span className={styles.swatchTop}>
                    <span className="lbl accent">{item.code}</span>
                    <span className="monoSm muted">SPEC {item.spec}</span>
                  </span>
                  <span className={styles.swatchName}>
                    <i style={{ backgroundColor: swatchColours[item.swatch] ?? 'var(--swatch-concrete)' }} aria-hidden="true" />
                    {item.name}
                  </span>
                  <span className={styles.swatchDesc}>{item.description}</span>
                  <span className={styles.swatchMeta}>
                    {item.meta}
                    <span aria-hidden="true">INSPECT →</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.dossierActions}>
            <Link href={`/archive/${project.slug}`} className={`btn ${styles.primaryLink}`}>
              Open full dossier
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/practice#inquiry" className="btn">
              Request drawing set
            </Link>
          </div>
        </aside>
      </div>

      <aside className={styles.indexStrip} aria-label="Adjacent works">
        <div className={styles.indexHead}>
          <div className={styles.indexTitle}>
            <span className="plus">+</span>
            <span className="lbl">SPATIAL INDEX // ADJACENT WORKS</span>
          </div>
          <div className={styles.indexControls}>
            <span className="monoSm muted">SERIES MMXXII — MMXXIV</span>
            <div className={styles.arrows}>
              <button type="button" onClick={() => cycle(-1)} aria-label="Previous project">
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M10 3 5 8l5 5" />
                </svg>
              </button>
              <button type="button" onClick={() => cycle(1)} aria-label="Next project">
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="m6 3 5 5-5 5" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className={styles.indexGrid}>
          {projects.map((item, index) => {
            const active = index === selected;
            return (
              <article key={item.slug} className={`${styles.indexCard} ${active ? styles.indexCardActive : ''}`}>
                <button
                  type="button"
                  className={styles.cardSelect}
                  aria-pressed={active}
                  onClick={() => selectProject(index)}
                >
                  <span className={styles.cardTop}>
                    <span className={`monoSm ${active ? 'accent' : 'muted'}`}>
                      PROJECT {item.index} {active ? '// ACTIVE' : ''}
                    </span>
                    <span className="monoSm muted">
                      {item.city.toUpperCase()} // {item.country}
                    </span>
                  </span>
                  <span className={styles.cardTitle}>{item.title}</span>
                  <span className={styles.cardMeta}>
                    {item.typology.toUpperCase()} // {item.area} M²
                  </span>
                </button>
                <Link href={`/archive/${item.slug}`} className={styles.cardLink}>
                  <span>{active ? 'CURRENT FILE' : 'INSPECT DOSSIER'}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            );
          })}
        </div>
      </aside>

      <p className="visuallyHidden" aria-live="polite">
        {project.title} loaded in viewport. {project.typology}, {project.area} square metres, completed {project.year}.
      </p>
    </>
  );
}
