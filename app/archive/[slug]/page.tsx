import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import SectionDiagram from '@/components/SectionDiagram';
import ElevationDiagram from '@/components/ElevationDiagram';
import { adjacentProject, projects, projectsBySlug, swatchColours } from '@/lib/data';
import styles from './detail.module.css';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsBySlug.get(slug);
  if (!project) return { title: 'Dossier not found' };
  return {
    title: `${project.title} — Dossier`,
    description: `${project.subtitle}. ${project.area} m² in ${project.location}, completed ${project.year}.`,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = projectsBySlug.get(slug);
  if (!project) notFound();

  const previous = adjacentProject(project.slug, -1);
  const next = adjacentProject(project.slug, 1);
  const position = projects.findIndex((item) => item.slug === project.slug) + 1;
  const azimuth = [342, 128, 318, 96][position - 1] ?? 342;

  return (
    <main className={styles.page}>
      <div className={styles.breadcrumb}>
        <div className={styles.crumbs}>
          <Link href="/">01 Viewport</Link>
          <span aria-hidden="true">/</span>
          <Link href="/archive">02 Projects &amp; Blueprints</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.title}</span>
        </div>
        <div className={styles.crumbMeta}>
          <span className="monoSm muted">DOSSIER {position.toString().padStart(2, '0')} / 04</span>
          <span className="monoSm accent">ARCH_ID: {project.archiveId}</span>
        </div>
      </div>

      <header className={styles.masthead}>
        <div className={styles.mastheadMain}>
          <div className={styles.tagRow}>
            <span className={styles.tagAccent}>MONO // ARCHIVE {project.index}</span>
            <span className="monoSm muted">
              PHASE: {project.phase.toUpperCase()} ({project.year})
            </span>
            <span className={styles.commissionTag}>
              <span className={styles.dot} />
              {project.commission.toUpperCase()}
            </span>
          </div>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.subtitle}>{project.subtitle}</p>
          <ul className={styles.tags} aria-label="Project characteristics">
            {project.tags.map((tag) => (
              <li key={tag} className="monoSm">
                {tag}
              </li>
            ))}
          </ul>
        </div>
        <dl className={styles.mastheadMeta}>
          <div>
            <dt>LOCATION</dt>
            <dd>{project.location}</dd>
          </div>
          <div>
            <dt>COORDINATES</dt>
            <dd>{project.coords}</dd>
          </div>
          <div>
            <dt>PROGRAMME</dt>
            <dd>{project.typology}</dd>
          </div>
          <div>
            <dt>STATUS</dt>
            <dd>
              {project.phase} // {project.year}
            </dd>
          </div>
        </dl>
      </header>

      <section className={styles.viewport} aria-label={`${project.title} exterior view`}>
        <img
          src={project.image}
          alt={project.imageAlt}
          className={`${styles.heroImage} ${styles[`tone_${project.tone}`]}`}
        />
        <div className={styles.duotone} aria-hidden="true" />
        <div className={styles.scrim} aria-hidden="true" />
        <div className={styles.viewportHud} aria-hidden="true">
          <div className={styles.hudTop}>
            <div>
              <p className={styles.hudCoord}>
                <span className="plus">+</span> VIEWPORT_ALPHA // {project.coords}
              </p>
              <p className={styles.hudChip}>CAMERA: PERSPECTIVE 45° // {project.city.toUpperCase()}</p>
            </div>
            <div className={styles.compass}>
              <svg viewBox="0 0 32 32" fill="none" width="30" height="30" stroke="var(--diagram-line)" strokeWidth="1">
                <circle cx="16" cy="16" r="13" />
                <line x1="16" y1="3" x2="16" y2="29" />
                <line x1="3" y1="16" x2="29" y2="16" />
                <g style={{ transform: `rotate(${azimuth}deg)`, transformOrigin: '16px 16px' }}>
                  <polygon points="16,5 19,16 16,14 13,16" fill="var(--diagram-accent)" stroke="none" />
                </g>
              </svg>
              <span>
                AZIMUTH {azimuth}°
                <em>TRUE NORTH</em>
              </span>
            </div>
          </div>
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
                <span>DATUM WGS84</span>
              </div>
            </div>
            <span className={styles.viewportNote}>
              {project.year} // {project.city.toUpperCase()} // {project.spans}M SPAN
            </span>
          </div>
        </div>
      </section>

      <div className={styles.bodyGrid}>
        <div className={styles.mainCol}>
          <section className={styles.metrics} aria-label="Key architectural metrics">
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
              <span className="lbl">SITE</span>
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
          </section>

          <section className={styles.narrative}>
            <div className={styles.sectionHead}>
              <span className="lbl accent">// CONCEPTUAL NARRATIVE</span>
              <span className="monoSm muted">ARCH_ID: {project.archiveId}</span>
            </div>
            <p>{project.narrative[0]}</p>
            <p className={styles.narrativeSecond}>{project.narrative[1]}</p>
          </section>

          <section className={styles.figures} aria-label="Dossier drawings">
            <figure className={styles.figure}>
              <div className={styles.figureFrame}>
                <SectionDiagram project={project} />
                <span className={styles.figureIndex} aria-hidden="true">
                  FIG. 01
                </span>
              </div>
              <figcaption>
                <span>SECTION A-A&apos;</span>
                <span className="monoSm muted">
                  SPAN {project.diagram.span.toFixed(2)}M // CLEAR {project.diagram.clearHeight.toFixed(2)}M
                </span>
              </figcaption>
            </figure>
            <figure className={styles.figure}>
              <div className={styles.figureFrame}>
                <ElevationDiagram project={project} />
                <span className={styles.figureIndex} aria-hidden="true">
                  FIG. 02
                </span>
              </div>
              <figcaption>
                <span>FRONT ELEVATION</span>
                <span className="monoSm muted">
                  ROOF PLATE +{project.diagram.height.toFixed(2)}M // 1:200
                </span>
              </figcaption>
            </figure>
          </section>

          <section className={styles.palette} aria-labelledby="palette-heading">
            <div className={styles.sectionHead}>
              <h2 id="palette-heading" className={styles.h2}>
                <span className={styles.dot} />
                Specified Tactile Palette
              </h2>
              <span className="monoSm muted">4 PRIMARY ASSEMBLIES</span>
            </div>
            <div className={styles.paletteGrid}>
              {project.palette.map((item) => (
                <article key={item.code} className={styles.paletteCard}>
                  <div className={styles.paletteTop}>
                    <span className="lbl accent">{item.code}</span>
                    <span className="monoSm muted">SPEC {item.spec}</span>
                  </div>
                  <span
                    className={styles.swatchBar}
                    style={{ backgroundColor: swatchColours[item.swatch] ?? 'var(--swatch-concrete)' }}
                    aria-hidden="true"
                  />
                  <h3 className={styles.paletteName}>{item.name}</h3>
                  <p className={styles.paletteDesc}>{item.description}</p>
                  <div className={styles.paletteMeta}>
                    <span>{item.application}</span>
                    <b>{item.meta}</b>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className={styles.sideCol}>
          <section className={styles.specPanel} aria-labelledby="spec-heading">
            <div className={styles.sectionHead}>
              <h2 id="spec-heading" className={styles.h2}>
                Technical Specification
              </h2>
              <span className="monoSm muted">v2.4</span>
            </div>
            <dl className={styles.specTable}>
              <div>
                <dt>Floor area</dt>
                <dd>{project.area} m²</dd>
              </div>
              <div>
                <dt>Concrete volume</dt>
                <dd>{project.concrete} m³</dd>
              </div>
              <div>
                <dt>Structural span</dt>
                <dd>{project.spans} m</dd>
              </div>
              <div>
                <dt>Levels</dt>
                <dd>{project.areaNote}</dd>
              </div>
              <div>
                <dt>Energy coefficient</dt>
                <dd>{project.metrics.energy}</dd>
              </div>
              <div>
                <dt>Seismic design</dt>
                <dd>{project.metrics.seismic}</dd>
              </div>
              <div>
                <dt>Envelope U-value</dt>
                <dd>{project.metrics.climate}</dd>
              </div>
              <div>
                <dt>Site datum</dt>
                <dd>{project.siteNote}</dd>
              </div>
              <div>
                <dt>Commission</dt>
                <dd>{project.commission}</dd>
              </div>
            </dl>
          </section>

          <section className={styles.levelsPanel} aria-labelledby="levels-heading">
            <h2 id="levels-heading" className={styles.h2}>
              Level Schedule
            </h2>
            <ol className={styles.levels}>
              {project.diagram.levels.map((level, index) => (
                <li key={level}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <b>{level}</b>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.ctaPanel}>
            <span className="lbl accent">// DRAWING SET ACCESS</span>
            <p>
              Full DWG plans, sections and the 1:20 envelope package are released to consultants on
              request. Specify the dossier reference {project.archiveId}.
            </p>
            <Link href="/practice#inquiry" className={`btn ${styles.ctaButton}`}>
              Request drawing set <span aria-hidden="true">→</span>
            </Link>
          </section>

          <nav className={styles.adjacent} aria-label="Adjacent works">
            <span className="lbl accent">// ADJACENT WORKS</span>
            <Link href={`/archive/${previous.slug}`} className={styles.adjacentLink}>
              <span>
                <span className="monoSm muted">← PREVIOUS {previous.index}</span>
                <b>{previous.shortTitle}</b>
              </span>
            </Link>
            <Link href={`/archive/${next.slug}`} className={styles.adjacentLink}>
              <span>
                <span className="monoSm muted">NEXT {next.index} →</span>
                <b>{next.shortTitle}</b>
              </span>
            </Link>
            <Link href="/archive" className={styles.allWorks}>
              ALL WORKS / SPATIAL INDEX <span aria-hidden="true">→</span>
            </Link>
          </nav>
        </aside>
      </div>
    </main>
  );
}
