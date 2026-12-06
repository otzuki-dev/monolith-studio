import { renderIso } from '@/lib/iso';
import type { MassingBox, Projection, ViewMode } from '@/lib/data';

type Props = {
  massing: MassingBox[];
  projection: Projection;
  mode: ViewMode;
  azimuth: number;
  altitude: number;
  span?: number;
  heightLabel?: number;
  className?: string;
  label?: string;
  padding?: number;
};

const projectionNames: Record<Projection, string> = {
  persp: 'perspective',
  axon: 'axonometric',
  top: 'top plan',
  elev: 'elevation',
};

export default function IsoScene({
  massing,
  projection,
  mode,
  azimuth,
  altitude,
  span,
  heightLabel,
  className,
  label,
  padding,
}: Props) {
  const scene = renderIso(massing, {
    projection,
    mode,
    azimuth,
    altitude,
    span,
    heightLabel,
    padding,
    dimension: projection === 'axon' || projection === 'elev' || projection === 'top',
  });

  const description =
    label ??
    `CSS and SVG architectural viewport: ${mode} view, ${projectionNames[projection]} projection, solar azimuth ${azimuth} degrees.`;

  return (
    <svg
      className={className}
      viewBox={scene.viewBox}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={description}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g className="isoGrid">
        {scene.grid.map((shape, i) => (
          <path key={`g${i}`} d={shape.d} fill="none" stroke={shape.stroke} strokeWidth={shape.strokeWidth} />
        ))}
      </g>
      <g>
        {scene.shadows.map((shape, i) => (
          <path key={`s${i}`} d={shape.d} fill={shape.fill} stroke="none" />
        ))}
      </g>
      <g>
        {scene.faces.map((shape, i) => (
          <path
            key={`f${i}`}
            d={shape.d}
            fill={shape.fill}
            opacity={shape.opacity}
            stroke={shape.stroke}
            strokeWidth={shape.strokeWidth}
            strokeLinejoin="miter"
            style={shape.filter ? { filter: shape.filter } : undefined}
          />
        ))}
      </g>
      <g>
        {scene.hidden.map((shape, i) => (
          <path
            key={`h${i}`}
            d={shape.d}
            fill="none"
            stroke={shape.stroke}
            strokeWidth={shape.strokeWidth}
            strokeDasharray={shape.dash}
          />
        ))}
        {scene.edges.map((shape, i) => (
          <path
            key={`e${i}`}
            d={shape.d}
            fill="none"
            stroke={shape.stroke}
            strokeWidth={shape.strokeWidth}
            strokeDasharray={shape.dash}
          />
        ))}
      </g>
      <g>
        {scene.annotations.map((shape, i) => (
          <path
            key={`a${i}`}
            d={shape.d}
            fill={shape.fill ?? 'none'}
            stroke={shape.stroke}
            strokeWidth={shape.strokeWidth}
            strokeDasharray={shape.dash}
          />
        ))}
      </g>
      <g fontFamily="var(--mono)" fontSize="10" letterSpacing="1.2">
        {scene.labels.map((text, i) => (
          <text key={`l${i}`} x={text.x} y={text.y} fill={text.fill} textAnchor={text.anchor}>
            {text.text}
          </text>
        ))}
      </g>
    </svg>
  );
}
