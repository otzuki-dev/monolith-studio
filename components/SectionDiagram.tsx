import type { Project } from '@/lib/data';

export default function SectionDiagram({ project }: { project: Project }) {
  const { span, height, cantilever, vaultDepth, clearHeight } = project.diagram;
  const ground = 392;
  const scale = Math.min(620 / (span + 4), 300 / (height + 1));
  const width = span * scale;
  const x0 = 400 - width / 2;
  const podiumH = 24;
  const mainH = Math.min(clearHeight * scale, 150);
  const mainY = ground - podiumH - mainH;
  const upperH = Math.max(58, Math.min(92, height * 6));
  const upperY = mainY - upperH - 14;
  const cantPx = Math.min(cantilever * scale, width * 0.42);
  const vaultW = Math.min(width * 0.42, 250);

  return (
    <svg
      viewBox="0 0 800 520"
      className="schematicSvg"
      role="img"
      aria-label={`Section A-A of ${project.title}: span ${span} meters, clear height ${clearHeight} meters, ${
        vaultDepth > 0 ? `vault ${vaultDepth} meters below grade` : 'no subterranean vault'
      }.`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id={`sectionGrid-${project.slug}`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="var(--diagram-grid)" strokeWidth="1" />
        </pattern>
        <pattern id={`hatch-${project.slug}`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="var(--diagram-hatch)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="800" height="520" fill={`url(#sectionGrid-${project.slug})`} />

      {/* bedrock */}
      <rect x="0" y={ground + 4} width="800" height="124" fill="var(--diagram-ground)" />
      <rect x="0" y={ground + 4} width="800" height="124" fill={`url(#hatch-${project.slug})`} opacity="0.45" />
      <line x1="0" y1={ground} x2="800" y2={ground} stroke="var(--diagram-line-2)" strokeWidth="1.5" />
      <text x="26" y={ground + 22} fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text-muted)" letterSpacing="1.6">
        DATUM ±00.00
      </text>

      {/* subterranean vault / footing */}
      {vaultDepth > 0 ? (
        <g>
          <rect
            x={x0 + 30}
            y={ground + 12}
            width={vaultW}
            height={72}
            fill="var(--diagram-ground-2)"
            stroke="var(--diagram-text)"
            strokeWidth="1.5"
          />
          <text x={x0 + 42} y={ground + 36} fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text)" letterSpacing="1.4">
            DEEP ARCHIVE VAULT [−{vaultDepth.toFixed(2)}M]
          </text>
          <text x={x0 + 42} y={ground + 52} fontFamily="var(--mono)" fontSize="9" fill="var(--diagram-text-muted)">
            REGULATED 45% RH / NO UV INGRESS
          </text>
          <line
            x1={x0 + 42}
            y1={ground + 62}
            x2={x0 + 42 + vaultW - 40}
            y2={ground + 62}
            stroke="var(--diagram-accent)"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
        </g>
      ) : (
        <g>
          <rect x={x0 + 40} y={ground + 14} width="120" height="34" fill="var(--diagram-ground-2)" stroke="var(--diagram-line-2)" />
          <text x={x0 + 52} y={ground + 36} fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text-muted)">
            ISOLATED FOOTING
          </text>
        </g>
      )}

      {/* podium / base */}
      <rect x={x0} y={ground - podiumH} width={width} height={podiumH} fill="var(--diagram-fill-2)" stroke="var(--diagram-line-strong)" strokeWidth="1.2" />

      {/* main hall volume */}
      <rect x={x0 + 22} y={mainY} width={width - 70} height={mainH} fill="var(--diagram-fill)" stroke="var(--diagram-accent)" strokeWidth="2" />
      <rect
        x={x0 + width * 0.42}
        y={mainY + 24}
        width={width * 0.4}
        height={Math.max(26, mainH - 62)}
        fill="var(--diagram-fill-2)"
        stroke="var(--diagram-line)"
        strokeWidth="1"
      />
      <text x={x0 + width * 0.44} y={mainY + 44} fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-accent-soft)" letterSpacing="1">
        RIBBON LIGHT WELL
      </text>
      <text x={x0 + width * 0.44} y={mainY + 60} fontFamily="var(--mono)" fontSize="9" fill="var(--diagram-text-muted)">
        NORTH EXPOSURE
      </text>

      {/* upper cantilevered plate */}
      <rect x={x0 - cantPx * 0.35} y={upperY} width={cantPx + width * 0.62} height={upperH} fill="var(--diagram-fill-3)" stroke="var(--diagram-accent)" strokeWidth="2" />
      <text x={x0 - cantPx * 0.35 + 16} y={upperY + 26} fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text)" letterSpacing="1">
        {project.typology.toUpperCase()}
      </text>
      <text x={x0 - cantPx * 0.35 + 16} y={upperY + 42} fontFamily="var(--mono)" fontSize="9" fill="var(--diagram-accent-soft)" letterSpacing="1">
        {cantilever > 0 ? 'POST-TENSIONED CANTILEVER' : 'SUSPENDED ROOF PLATE'}
      </text>

      {/* columns / cores */}
      <line x1={x0 + 66} y1={ground - podiumH} x2={x0 + 66} y2={upperY + upperH} stroke="var(--diagram-text-muted)" strokeWidth="2" strokeDasharray="6 4" />
      <line x1={x0 + width - 120} y1={ground - podiumH} x2={x0 + width - 120} y2={upperY + upperH} stroke="var(--diagram-text-muted)" strokeWidth="2" strokeDasharray="6 4" />

      {/* dimension: span */}
      <g stroke="var(--diagram-text)" strokeWidth="1">
        <line x1={x0} y1="58" x2={x0 + width} y2="58" />
        <line x1={x0} y1="50" x2={x0} y2="66" />
        <line x1={x0 + width} y1="50" x2={x0 + width} y2="66" />
      </g>
      <text x={x0 + width / 2} y="48" textAnchor="middle" fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text)" letterSpacing="2">
        {`SPAN ${span.toFixed(2)}M`}
      </text>

      {/* dimension: cantilever */}
      {cantilever > 0 ? (
        <g>
          <line x1={x0 - cantPx * 0.35} y1={upperY - 14} x2={x0 + 22} y2={upperY - 14} stroke="var(--diagram-accent-soft)" strokeWidth="1" />
          <line x1={x0 - cantPx * 0.35} y1={upperY - 20} x2={x0 - cantPx * 0.35} y2={upperY - 8} stroke="var(--diagram-accent-soft)" strokeWidth="1" />
          <line x1={x0 + 22} y1={upperY - 20} x2={x0 + 22} y2={upperY - 8} stroke="var(--diagram-accent-soft)" strokeWidth="1" />
          <text x={x0 + 22 + 6} y={upperY - 18} fontFamily="var(--mono)" fontSize="9" fill="var(--diagram-accent-soft)">
            {`CANTILEVER ${cantilever.toFixed(2)}M`}
          </text>
        </g>
      ) : null}

      {/* dimension: height */}
      <g stroke="var(--diagram-text)" strokeWidth="1">
        <line x1="742" y1={upperY} x2="742" y2={ground} />
        <line x1="734" y1={upperY} x2="750" y2={upperY} />
        <line x1="734" y1={ground} x2="750" y2={ground} />
      </g>
      <text x="730" y={upperY + (ground - upperY) / 2} textAnchor="end" fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text)" letterSpacing="1.6">
        {`H ${height.toFixed(2)}M`}
      </text>

      <text x="26" y="30" fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text-muted)" letterSpacing="1.8">
        {`SECTION A-A' // ${project.archiveId} // 1:200`}
      </text>
    </svg>
  );
}
