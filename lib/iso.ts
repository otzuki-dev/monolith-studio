import type { MassingBox, Projection, ViewMode } from './data';

export type Vec = { x: number; y: number; z: number };
export type Pt = { x: number; y: number };

type FaceDef = { normal: Vec; corners: number[] };

const FACE_DEFS: FaceDef[] = [
  { normal: { x: 0, y: 0, z: 1 }, corners: [3, 2, 6, 7] },
  { normal: { x: 0, y: 0, z: -1 }, corners: [1, 0, 4, 5] },
  { normal: { x: 1, y: 0, z: 0 }, corners: [2, 1, 5, 6] },
  { normal: { x: -1, y: 0, z: 0 }, corners: [0, 3, 7, 4] },
  { normal: { x: 0, y: 1, z: 0 }, corners: [4, 5, 6, 7] },
  { normal: { x: 0, y: -1, z: 0 }, corners: [0, 1, 2, 3] },
];

const FACE_EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
];

type Material = { fill: string; stroke: string };

// Colours live only in app/themes.css; the renderer emits variable references.
const MATERIALS: Record<MassingBox['kind'], Material> = {
  concrete: { fill: 'var(--iso-concrete)', stroke: 'var(--iso-stroke-concrete)' },
  dark: { fill: 'var(--iso-dark)', stroke: 'var(--iso-stroke-dark)' },
  glass: { fill: 'var(--iso-glass)', stroke: 'var(--iso-stroke-glass)' },
};

export type IsoShape = {
  d: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
  dash?: string;
  filter?: string;
};

export type IsoLabel = {
  x: number;
  y: number;
  text: string;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
};

export type IsoScene = {
  width: number;
  height: number;
  viewBox: string;
  grid: IsoShape[];
  shadows: IsoShape[];
  faces: IsoShape[];
  edges: IsoShape[];
  hidden: IsoShape[];
  annotations: IsoShape[];
  labels: IsoLabel[];
};

export type IsoOptions = {
  projection: Projection;
  mode: ViewMode;
  azimuth: number;
  altitude: number;
  width?: number;
  height?: number;
  padding?: number;
  span?: number;
  heightLabel?: number;
  dimension?: boolean;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function cameraFor(projection: Projection) {
  const yawDeg = projection === 'top' || projection === 'elev' ? 0 : 45;
  const pitchDeg =
    projection === 'top' ? 90 : projection === 'elev' ? 0 : projection === 'axon' ? 35.264 : 28;
  return {
    yaw: (yawDeg * Math.PI) / 180,
    pitch: (pitchDeg * Math.PI) / 180,
    perspective: projection === 'persp',
  };
}

function round(n: number) {
  return Math.round(n * 100) / 100;
}

function boxCorners(box: MassingBox): Vec[] {
  const { x, y, z, w, h, d } = box;
  return [
    { x, y, z },
    { x: x + w, y, z },
    { x: x + w, y, z: z + d },
    { x, y, z: z + d },
    { x, y: y + h, z },
    { x: x + w, y: y + h, z },
    { x: x + w, y: y + h, z: z + d },
    { x, y: y + h, z: z + d },
  ];
}

function hull(points: Pt[]): Pt[] {
  if (points.length < 3) return points;
  const sorted = [...points].sort((a, b) => (a.x === b.x ? a.y - b.y : a.x - b.x));
  const cross = (o: Pt, a: Pt, b: Pt) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lower: Pt[] = [];
  for (const p of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }
  const upper: Pt[] = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const p = sorted[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

export function renderIso(massing: MassingBox[], options: IsoOptions): IsoScene {
  const width = options.width ?? 800;
  const height = options.height ?? 560;
  const padding = options.padding ?? 64;
  const { yaw, pitch, perspective } = cameraFor(options.projection);
  const d = {
    x: Math.sin(yaw) * Math.cos(pitch),
    y: Math.sin(pitch),
    z: Math.cos(yaw) * Math.cos(pitch),
  };
  const right = { x: Math.cos(yaw), z: -Math.sin(yaw) };
  const up = {
    x: -Math.sin(yaw) * Math.sin(pitch),
    y: Math.cos(pitch),
    z: -Math.cos(yaw) * Math.sin(pitch),
  };
  const cameraDistance = 96;

  const raw = massing.flatMap(boxCorners);
  if (raw.length === 0) {
    return {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      grid: [],
      shadows: [],
      faces: [],
      edges: [],
      hidden: [],
      annotations: [],
      labels: [],
    };
  }

  const projectRaw = (p: Vec): Pt & { near: number } => {
    const near = p.x * d.x + p.y * d.y + p.z * d.z;
    const px = p.x * right.x + p.z * right.z;
    const py = p.x * up.x + p.y * up.y + p.z * up.z;
    const scale = perspective ? cameraDistance / (cameraDistance - near) : 1;
    return { x: px * scale, y: -py * scale, near: p.y * d.y + p.x * d.x + p.z * d.z };
  };

  const projected = raw.map(projectRaw);
  const xs = projected.map((p) => p.x);
  const ys = projected.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const fit = Math.min((width - padding * 2) / (maxX - minX || 1), (height - padding * 2) / (maxY - minY || 1));
  const centreX = (minX + maxX) / 2;
  const centreY = (minY + maxY) / 2;

  const project = (p: Vec): Pt => {
    const q = projectRaw(p);
    return {
      x: round(width / 2 + (q.x - centreX) * fit),
      y: round(height / 2 + (q.y - centreY) * fit),
    };
  };

  const toPath = (points: Pt[], close = true) =>
    points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join(' ') + (close ? ' Z' : '');

  // Solar vector (towards the sun) and ground-plane shadow direction.
  const az = (options.azimuth * Math.PI) / 180;
  const alt = (clamp(options.altitude, 1, 88) * Math.PI) / 180;
  const sun = {
    x: Math.sin(az) * Math.cos(alt),
    y: Math.sin(alt),
    z: -Math.cos(az) * Math.cos(alt),
  };

  const mode = options.mode;
  const isWire = mode === 'wireframe';
  const isXray = mode === 'xray';
  const isSolar = mode === 'solar';

  const faces: { shape: IsoShape; order: number }[] = [];
  const edges: IsoShape[] = [];
  const hidden: IsoShape[] = [];

  for (const box of massing) {
    const corners = boxCorners(box);
    const material = MATERIALS[box.kind];
    const edgeVisible = new Map<string, { a: Vec; b: Vec; visible: boolean }>();

    for (const face of FACE_DEFS) {
      const facingCamera =
        face.normal.x * d.x + face.normal.y * d.y + face.normal.z * d.z > 0.001;
      const faceCorners = face.corners.map((index) => corners[index]);
      const edgeKeys: string[] = [];
      for (const [a, b] of FACE_EDGES) {
        const indexA = face.corners[a];
        const indexB = face.corners[b];
        const key = indexA < indexB ? `${indexA}-${indexB}` : `${indexB}-${indexA}`;
        edgeKeys.push(key);
        const existing = edgeVisible.get(key);
        if (existing) {
          existing.visible = existing.visible || facingCamera;
        } else {
          edgeVisible.set(key, { a: corners[indexA], b: corners[indexB], visible: facingCamera });
        }
      }

      if (!facingCamera) continue;

      const points = faceCorners.map(project);
      const near =
        faceCorners.reduce((sum, p) => sum + (p.x * d.x + p.y * d.y + p.z * d.z), 0) /
        faceCorners.length;      const lambert = Math.max(
        0,
        face.normal.x * sun.x + face.normal.y * sun.y + face.normal.z * sun.z,
      );

      let fill: string;
      let filter: string | undefined;
      if (isWire) {
        fill = 'var(--iso-wire-bg)';
      } else if (isXray) {
        fill = 'var(--iso-xray-fill)';
      } else {
        const lum = isSolar
          ? clamp(0.12 + 0.9 * lambert, 0.1, 1)
          : clamp(0.24 + 0.64 * lambert, 0.18, 1);
        fill = material.fill;
        filter = `brightness(${lum.toFixed(3)})`;
      }

      faces.push({
        order: near,
        shape: {
          d: toPath(points),
          fill,
          filter,
          stroke: isWire || isXray ? 'var(--iso-xray-edge)' : material.stroke,
          strokeWidth: isWire ? 0 : 0.75,
        },
      });
    }

    for (const { a, b, visible } of edgeVisible.values()) {
      const pa = project(a);
      const pb = project(b);
      const shape: IsoShape = {
        d: `M${pa.x} ${pa.y} L${pb.x} ${pb.y}`,
        stroke: visible
          ? isWire
            ? 'var(--iso-wire-stroke)'
            : isXray
              ? 'var(--iso-xray-stroke)'
              : 'var(--iso-edge)'
          : isWire
            ? 'var(--iso-wire-hidden)'
            : 'var(--iso-edge-hidden)',
        strokeWidth: visible && isWire ? 1.2 : 1,
        dash: visible ? undefined : '3 4',
      };
      if (visible) edges.push(shape);
      else if (isWire || isXray) hidden.push(shape);
    }
  }

  faces.sort((a, b) => a.order - b.order);

  // Ground grid, only for views that see the ground plane.
  const grid: IsoShape[] = [];
  const seesGround = options.projection === 'persp' || options.projection === 'axon' || options.projection === 'top';
  if (seesGround) {
    const xsAll = massing.map((b) => b.x).concat(massing.map((b) => b.x + b.w));
    const zsAll = massing.map((b) => b.z).concat(massing.map((b) => b.z + b.d));
    const gx0 = Math.floor(Math.min(...xsAll) / 4) * 4 - 8;
    const gx1 = Math.ceil(Math.max(...xsAll) / 4) * 4 + 8;
    const gz0 = Math.floor(Math.min(...zsAll) / 4) * 4 - 8;
    const gz1 = Math.ceil(Math.max(...zsAll) / 4) * 4 + 8;
    for (let x = gx0; x <= gx1; x += 4) {
      const a = project({ x, y: 0, z: gz0 });
      const b = project({ x, y: 0, z: gz1 });
      grid.push({
        d: `M${a.x} ${a.y} L${b.x} ${b.y}`,
        stroke: x === 0 ? 'var(--iso-grid-axis)' : 'var(--iso-grid)',
        strokeWidth: 1,
      });
    }
    for (let z = gz0; z <= gz1; z += 4) {
      const a = project({ x: gx0, y: 0, z });
      const b = project({ x: gx1, y: 0, z });
      grid.push({
        d: `M${a.x} ${a.y} L${b.x} ${b.y}`,
        stroke: z === 0 ? 'var(--iso-grid-axis)' : 'var(--iso-grid)',
        strokeWidth: 1,
      });
    }
  }

  // Shadows are the convex hull of the footprint and the top silhouette cast on the ground.
  const shadows: IsoShape[] = [];
  if ((mode === 'solar' || mode === 'shaded') && sun.y > 0.06) {
    for (const box of massing) {
      const base: Pt[] = [
        { x: box.x, y: box.z },
        { x: box.x + box.w, y: box.z },
        { x: box.x + box.w, y: box.z + box.d },
        { x: box.x, y: box.z + box.d },
      ];
      const offset = box.h / sun.y;
      const cast = base.map((p) => ({ x: p.x - sun.x * offset, y: p.y - sun.z * offset }));
      const silhouette = hull(base.concat(cast)).map((p) => project({ x: p.x, y: 0, z: p.y }));
      shadows.push({
        d: toPath(silhouette),
        fill: isSolar ? 'var(--iso-shadow-solar)' : 'var(--iso-shadow)',
        stroke: 'none',
      });
    }
  }

  const annotations: IsoShape[] = [];
  const labels: IsoLabel[] = [];

  if (isXray) {
    // Section cut plane at +04.20 across the full massing envelope.
    const xsAll = massing.map((b) => b.x).concat(massing.map((b) => b.x + b.w));
    const zsAll = massing.map((b) => b.z).concat(massing.map((b) => b.z + b.d));
    const cutY = 4.2;
    const cut = [
      { x: Math.min(...xsAll), y: cutY, z: Math.min(...zsAll) },
      { x: Math.max(...xsAll), y: cutY, z: Math.min(...zsAll) },
      { x: Math.max(...xsAll), y: cutY, z: Math.max(...zsAll) },
      { x: Math.min(...xsAll), y: cutY, z: Math.max(...zsAll) },
    ].map(project);
    annotations.push({
      d: toPath(cut),
      fill: 'var(--iso-section-fill)',
      stroke: 'var(--iso-section-stroke)',
      strokeWidth: 1,
      dash: '6 4',
    });
    const anchor = project({ x: Math.max(...xsAll), y: cutY, z: Math.max(...zsAll) });
    labels.push({
      x: anchor.x + 10,
      y: anchor.y - 8,
      text: `SECTION A-A' +0${cutY.toFixed(2)}`,
      fill: 'var(--iso-accent-soft)',
      anchor: 'start',
    });
  }

  if (options.dimension && options.span) {
    const xsAll = massing.map((b) => b.x).concat(massing.map((b) => b.x + b.w));
    const zsAll = massing.map((b) => b.z).concat(massing.map((b) => b.z + b.d));
    const z = Math.max(...zsAll) + 2.4;
    const a = project({ x: Math.min(...xsAll), y: 0, z });
    const b = project({ x: Math.max(...xsAll), y: 0, z });

    const drawDim = (p: Pt, q: Pt, text: string) => {
      const dx = q.x - p.x;
      const dy = q.y - p.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      annotations.push({
        d: `M${p.x} ${p.y} L${q.x} ${q.y}`,
        stroke: 'var(--iso-measure)',
        strokeWidth: 1,
      });
      for (const point of [p, q]) {
        annotations.push({
          d: `M${round(point.x - nx * 5)} ${round(point.y - ny * 5)} L${round(point.x + nx * 5)} ${round(point.y + ny * 5)}`,
          stroke: 'var(--iso-measure-strong)',
          strokeWidth: 1,
        });
      }
      labels.push({
        x: round((p.x + q.x) / 2),
        y: round((p.y + q.y) / 2 - 9),
        text,
        fill: 'var(--iso-label)',
        anchor: 'middle',
      });
    };

    drawDim(a, b, `SPAN ${options.span.toFixed(2)}M`);

    if (options.heightLabel) {
      const x = Math.max(...xsAll) + 2.6;
      const p = project({ x, y: 0, z });
      const q = project({ x, y: options.heightLabel, z });
      drawDim(p, q, `H ${options.heightLabel.toFixed(2)}M`);
    }
  }

  return {
    width,
    height,
    viewBox: `0 0 ${width} ${height}`,
    grid,
    shadows,
    faces: faces.map((f) => f.shape),
    edges,
    hidden,
    annotations,
    labels,
  };
}

/** Front elevation rectangles derived from the massing, used for the dossier elevation drawing. */
export function elevationRects(massing: MassingBox[]) {
  return massing.map((box) => ({ x: box.x, y: box.y, w: box.w, h: box.h, kind: box.kind }));
}

export function maxHeight(massing: MassingBox[]) {
  return Math.max(...massing.map((box) => box.y + box.h));
}
