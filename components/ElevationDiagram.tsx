import type { Project } from '@/lib/data';
import { elevationRects, maxHeight } from '@/lib/iso';

export default function ElevationDiagram({ project }: { project: Project }) {
  const rects = elevationRects(project.massing);
  const minX = Math.min(...rects.map((r) => r.x));
  const maxX = Math.max(...rects.map((r) => r.x + r.w));
  const top = maxHeight(project.massing);
  const spanWidth = maxX - minX;

  const pad = 70;
  const ground = 396;
  const scale = Math.min((800 - pad * 2) / spanWidth, (ground - 80) / top);
  const x0 = 400 - (spanWidth * scale) / 2;
  const toX = (x: number) => x0 + (x - minX) * scale;
  const toY = (y: number) => ground - y * scale;

  return (
    <svg
      viewBox="0 0 800 480"
      className="schematicSvg"
      role="img"
      aria-label={`Front elevation of ${project.title}, ${project.diagram.height} meters to the highest plate, ${project.diagram.span} meter structural span.`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id={`elevGrid-${project.slug}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="var(--diagram-grid)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="800" height="480" fill={`url(#elevGrid-${project.slug})`} />
      <line x1="24" y1={ground} x2="776" y2={ground} stroke="var(--diagram-text-muted)" strokeWidth="1.5" />
      <text x="28" y={ground + 20} fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text-muted)" letterSpacing="1.6">
        DATUM ±00.00 // TRUE NORTH ELEVATION
      </text>

      {rects.map((rect, index) => (
        <g key={`${rect.x}-${rect.y}-${index}`}>
          <rect
            x={toX(rect.x)}
            y={toY(rect.y + rect.h)}
            width={Math.max(rect.w * scale, 1)}
            height={Math.max(rect.h * scale, 1)}
            fill={rect.kind === 'glass' ? 'var(--diagram-glass-fill)' : rect.kind === 'dark' ? 'var(--diagram-fill-2)' : 'var(--diagram-fill-3)'}
            stroke={rect.kind === 'glass' ? 'var(--diagram-glass-stroke)' : 'var(--diagram-line)'}
            strokeWidth="1"
          />
        </g>
      ))}

      {/* level datum lines from the section schedule */}
      {project.diagram.levels.map((level, index) => {
        const match = level.match(/([+−-]?\d+\.\d+)/);
        const value = match ? Number(match[1].replace('−', '-')) : 0;
        if (value < 0) return null;
        const y = toY(value);
        if (y < 56 || y > ground) return null;
        return (
          <g key={level}>
            <line x1="70" y1={y} x2="730" y2={y} stroke="var(--diagram-faint)" strokeDasharray="5 5" />
            <text x="72" y={y - 5} fontFamily="var(--mono)" fontSize="9" fill={index === 0 ? 'var(--diagram-accent-soft)' : 'var(--diagram-text-muted)'} letterSpacing="1">
              {level}
            </text>
          </g>
        );
      })}

      <g stroke="var(--diagram-text)" strokeWidth="1">
        <line x1={x0} y1="52" x2={x0 + spanWidth * scale} y2="52" />
        <line x1={x0} y1="44" x2={x0} y2="60" />
        <line x1={x0 + spanWidth * scale} y1="44" x2={x0 + spanWidth * scale} y2="60" />
      </g>
      <text x="400" y="42" textAnchor="middle" fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text)" letterSpacing="2">
        {`ENVELOPE ${spanWidth.toFixed(2)}M // PEAK +${top.toFixed(2)}M`}
      </text>

      <text x="28" y="26" fontFamily="var(--mono)" fontSize="10" fill="var(--diagram-text-muted)" letterSpacing="1.8">
        {`ELEVATION // ${project.archiveId} // SCALE 1:200`}
      </text>
    </svg>
  );
}
