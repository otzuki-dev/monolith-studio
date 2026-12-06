const ASSET_BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export type MassingBox = {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  kind: 'concrete' | 'dark' | 'glass';
};

export type PaletteSwatch = {
  code: string;
  spec: string;
  name: string;
  application: string;
  description: string;
  meta: string;
  swatch: string;
};

export type DiagramSpec = {
  span: number;
  height: number;
  cantilever: number;
  vaultDepth: number;
  clearHeight: number;
  levels: string[];
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  typology: string;
  location: string;
  city: string;
  country: string;
  coords: string;
  year: number;
  phase: string;
  commission: string;
  area: string;
  areaNote: string;
  concrete: string;
  concreteNote: string;
  spans: string;
  spanNote: string;
  siteNote: string;
  archiveId: string;
  narrative: [string, string];
  metrics: { energy: string; seismic: string; climate: string };
  palette: PaletteSwatch[];
  image: string;
  imageAlt: string;
  tone: 'basalt' | 'cliff' | 'pavilion' | 'void';
  massing: MassingBox[];
  diagram: DiagramSpec;
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: 'the-black-basalt-archive',
    index: '04',
    title: 'The Black Basalt Archive',
    shortTitle: 'The Black Basalt Archive',
    subtitle: 'National Geological Repository & Public Exhibition Hall',
    typology: 'Cultural Monolith & Archive',
    location: 'Reykjavik Outskirts, Iceland',
    city: 'Reykjavik',
    country: 'IS',
    coords: '64°08\'N 21°56\'W',
    year: 2024,
    phase: 'Built',
    commission: 'Invited 1st Prize',
    area: '8,420',
    areaNote: '3 levels (1 subterranean)',
    concrete: '21,500',
    concreteNote: 'Thermal inertia sink',
    spans: '18.40',
    spanNote: 'Unsupported cantilever',
    siteNote: 'Hellisheidi lava field // IS',
    archiveId: 'BBA-7702',
    narrative: [
      'Carved directly into the active geothermal terrain of southwestern Iceland, The Black Basalt Archive anchors 21,500 cubic meters of monolithic cast-in-place concrete as a monumental thermal heat sink. The design responds to extreme sub-arctic climate vectors with massive raw thermal barriers, minimal envelope punctures, and deep recessed ribbon apertures.',
      'An assertive 18.40-meter cantilever hovers over the ancient moss-covered lava plain, providing sheltered public approach zones while shielding fragile sub-grade ice-core vaults from fluctuating atmospheric solar loads. Deep subterranean boreholes draw 65°C geothermal vapor directly into radiant basalt floors, allowing the archive to operate off-grid with net-negative operational carbon emissions.',
    ],
    metrics: {
      energy: '18.2 kWh/m²/annum [PASSIVE-A+]',
      seismic: 'Magnitude 7.5 resilient base',
      climate: '0.11 W/(m²K) ultra-insulated',
    },
    palette: [
      {
        code: 'MAT_01 // 65% WALLS',
        spec: '03300',
        name: 'Board-Formed Concrete (Type IV)',
        application: 'Primary structure',
        description:
          'Crushed volcanic aggregate matrix with horizontal rough-sawn Douglas fir board impressions.',
        meta: 'RHO: 2450 KG/M³',
        swatch: 'basalt',
      },
      {
        code: 'MAT_02 // FACADE PANELS',
        spec: '07410',
        name: 'Oxidized Anthracite Zinc',
        application: 'Facade cassettes',
        description:
          '1.5mm pre-weathered zinc cassettes with concealed sub-frame fasteners and vented cavity.',
        meta: '100% recyclable',
        swatch: 'zinc',
      },
      {
        code: 'MAT_03 // FENESTRATION',
        spec: '08800',
        name: 'Triple-Glazed Structural Glass',
        application: 'Ribbon apertures',
        description:
          'Argon cavity with magnetron low-emissivity coating, laminated outer pane for gale deflection.',
        meta: 'Ug = 0.5 W/(M²K)',
        swatch: 'glass',
      },
      {
        code: 'MAT_04 // PAVEMENT',
        spec: '09600',
        name: 'Honed Basalt Flagstones',
        application: 'Public podium',
        description:
          'Locally sourced 80mm calibrated stone slabs with high thermal mass, heated subterranean bed.',
        meta: 'Mohs hardness: 6',
        swatch: 'stone',
      },
    ],
    image: `${ASSET_BASE}/images/archive/basalt.png`,
    imageAlt:
      'Axonometric render of the black basalt archive: a cantilevered concrete volume over a dark glazed recess, standing on a lava plain under an overcast Icelandic sky.',
    tone: 'basalt',
    massing: [
      { x: -7, y: 0, z: -6, w: 14, h: 2.5, d: 12, kind: 'concrete' },
      { x: 7.1, y: 0, z: -1, w: 4, h: 3.4, d: 5, kind: 'concrete' },
      { x: -6, y: 2.5, z: -3, w: 16, h: 3.2, d: 7, kind: 'dark' },
      { x: -5.5, y: 3.15, z: 4.03, w: 15, h: 1.25, d: 0.14, kind: 'glass' },
      { x: -4, y: 0.3, z: 6.03, w: 8, h: 1.8, d: 0.12, kind: 'glass' },
      { x: -7, y: 5.71, z: -6.5, w: 9, h: 4.49, d: 11, kind: 'concrete' },
      { x: -3.1, y: 10.21, z: -4, w: 1.2, h: 1.6, d: 8, kind: 'glass' },
    ],
    diagram: {
      span: 18.4,
      height: 10.2,
      cantilever: 5.4,
      vaultDepth: 4.5,
      clearHeight: 8.4,
      levels: ['ROOF +10.20', 'GALLERY +04.20', 'PODIUM ±00.00', 'VAULT −04.50'],
    },
    tags: ['Cantilever', 'Geothermal', 'Ice-core vault', 'Basalt'],
  },
  {
    slug: 'kanto-cliff-residence',
    index: '01',
    title: 'Kanto Cliff Residence',
    shortTitle: 'Kanto Cliff Residence',
    subtitle: 'Private Residence & Ceramic Workshop on the Kanto Escarpment',
    typology: 'Residential / Workshop',
    location: 'Kanto Region, Japan',
    city: 'Kanto',
    country: 'JP',
    coords: '35°41\'N 139°41\'E',
    year: 2023,
    phase: 'Built',
    commission: 'Direct commission',
    area: '640',
    areaNote: '2 levels, no basement',
    concrete: '2,180',
    concreteNote: 'Cast against cedar boards',
    spans: '11.20',
    spanNote: 'Cliff-edge cantilever',
    siteNote: 'Kanto escarpment // JP',
    archiveId: 'KCR-2318',
    narrative: [
      'Set on a 34-degree coastal escarpment, Kanto Cliff Residence is a single 42-meter concrete bar pinned to the rock at three points. The living plate projects 11.20 meters beyond the last pier, suspending a 640 m² program over a working ceramic terrace and the tidal line below.',
      'The section is calibrated to the client\'s kiln schedule rather than to the view: a 2.6-meter glass band runs the full north face for even, diffuse light, while the south wall carries 480mm of board-formed concrete for thermal stability. Rainwater collected on the roof slab tempers the workshop floor and returns to the cliff garden through a gravity-fed channel.',
    ],
    metrics: {
      energy: '24.6 kWh/m²/annum [A+]',
      seismic: 'Base isolation, 0.62g design',
      climate: '0.16 W/(m²K) wall assembly',
    },
    palette: [
      {
        code: 'MAT_01 // STRUCTURE',
        spec: '03310',
        name: 'Cedar-Formed Concrete',
        application: 'Soffit and shear walls',
        description:
          'C40/50 mix cast against 150mm Japanese cedar boards; formwork reused three times.',
        meta: 'RHO: 2410 KG/M³',
        swatch: 'basalt',
      },
      {
        code: 'MAT_02 // ENVELOPE',
        spec: '08915',
        name: 'Bronze-Anodized Aluminium',
        application: 'Louver screen',
        description:
          'Vertical 40mm fins on a concealed carrier, anodized to a dark bronze for salt resistance.',
        meta: 'Salt-spray 1500h',
        swatch: 'bronze',
      },
      {
        code: 'MAT_03 // GLAZING',
        spec: '08810',
        name: 'Low-Iron Laminated Glass',
        application: 'North light band',
        description:
          'Two-ply 8mm low-iron laminated glass with a 16mm argon cavity and warm-edge spacer.',
        meta: 'Ug = 0.62 W/(M²K)',
        swatch: 'glass',
      },
      {
        code: 'MAT_04 // FLOOR',
        spec: '10240',
        name: 'Hinoki Cypress Boards',
        application: 'Interior plates',
        description:
          'Kiln-dried 120mm solid cypress on a floating batten grid, finished with hard wax oil.',
        meta: 'Janka 3.4 kN',
        swatch: 'timber',
      },
    ],
    image: `${ASSET_BASE}/images/archive/cliff.png`,
    imageAlt:
      'Sunset render of the Kanto cliff residence: a long cantilevered living plate above the slope, glass reflecting the last light.',
    tone: 'cliff',
    massing: [
      { x: -10, y: 2.4, z: -3, w: 17, h: 1.1, d: 7, kind: 'dark' },
      { x: -9.9, y: 3.5, z: -2.9, w: 11.8, h: 2.7, d: 6.8, kind: 'glass' },
      { x: 2, y: 0, z: -3.5, w: 5, h: 6.2, d: 9, kind: 'concrete' },
      { x: -2, y: 0, z: 1, w: 2.6, h: 3.5, d: 3.4, kind: 'dark' },
      { x: -8, y: 0, z: -4, w: 5, h: 2.2, d: 8, kind: 'concrete' },
      { x: -6.2, y: 6.21, z: -2.4, w: 12, h: 0.49, d: 6, kind: 'dark' },
    ],
    diagram: {
      span: 11.2,
      height: 7.2,
      cantilever: 4.8,
      vaultDepth: 0,
      clearHeight: 2.85,
      levels: ['ROOF +07.20', 'LIVING +03.50', 'TERRACE +02.40', 'CLIFF ±00.00'],
    },
    tags: ['Cliff', 'Cantilever', 'Ceramics', 'Cedar formwork'],
  },
  {
    slug: 'nordic-dialogue-pavilion',
    index: '02',
    title: 'Nordic Dialogue Pavilion',
    shortTitle: 'Nordic Dialogue Pavilion',
    subtitle: 'Civic Assembly Hall & Public Forum for the Bergen Waterfront',
    typology: 'Civic Assembly',
    location: 'Bergen Waterfront, Norway',
    city: 'Bergen',
    country: 'NO',
    coords: '60°23\'N 05°19\'E',
    year: 2023,
    phase: 'Built',
    commission: 'Open competition, 1st prize',
    area: '2,150',
    areaNote: 'Single volume, mezzanine',
    concrete: '6,400',
    concreteNote: 'Recycled aggregate mix',
    spans: '22.60',
    spanNote: 'Column-free assembly roof',
    siteNote: 'Dokken waterfront // NO',
    archiveId: 'NDP-2311',
    narrative: [
      'The pavilion is a single 22.60-meter clear span over the Dokken quay, held by two 900mm concrete cores and a post-tensioned roof plate. The hall seats 480 for assembly, opens to a covered public arcade on the harbor side, and can be emptied into a market floor within four hours.',
      'Instead of a conventional glass lobby, the perimeter is a deep concrete threshold with a continuous 600mm bench. The roof\'s 8-meter skylight slot tracks the noon sun across the debating floor, turning the civic calendar into a shadow instrument. All 6,400 m³ of concrete use 38% recycled aggregate dredged from the harbor basin.',
    ],
    metrics: {
      energy: '31.4 kWh/m²/annum [A]',
      seismic: 'Steel shear keys, 0.4g design',
      climate: '0.14 W/(m²K) roof assembly',
    },
    palette: [
      {
        code: 'MAT_01 // MASS',
        spec: '03300',
        name: 'Harbor-Aggregate Concrete',
        application: 'Cores and threshold',
        description:
          'C45/55 with 38% recycled dredged aggregate, left untreated with a rubbed finish.',
        meta: '38% recycled content',
        swatch: 'concrete',
      },
      {
        code: 'MAT_02 // ROOF',
        spec: '05310',
        name: 'Post-Tensioned Steel Plate',
        application: '22.6m roof span',
        description:
          'Welded plate girders at 2.4m centres, intumescent coated and exposed as the ceiling.',
        meta: 'Deflection L/480',
        swatch: 'zinc',
      },
      {
        code: 'MAT_03 // GLAZING',
        spec: '08900',
        name: 'Structural Silicone Glazing',
        application: 'Harbor arcade',
        description:
          '12mm heat-soaked toughened glass with a fritted gradient at the public bench line.',
        meta: '3.2 kN/m² wind',
        swatch: 'glass',
      },
      {
        code: 'MAT_04 // FLOOR',
        spec: '09650',
        name: 'Brushed Granite Pavers',
        application: 'Assembly floor',
        description:
          '60mm Norwegian granite setts laid on a heated screed, brushed for wet-foot grip.',
        meta: 'R11 slip rating',
        swatch: 'stone',
      },
    ],
    image: `${ASSET_BASE}/images/archive/pavilion.png`,
    imageAlt:
      'Render of the Nordic dialogue pavilion: a thin floating roof slab on slender columns above a glazed hall, under a bright Nordic sky.',
    tone: 'pavilion',
    massing: [
      { x: -11, y: 0, z: -6, w: 22, h: 1.2, d: 12, kind: 'concrete' },
      { x: -8, y: 1.2, z: -5, w: 16, h: 5, d: 10, kind: 'glass' },
      { x: -12, y: 6.21, z: -7, w: 26, h: 0.79, d: 14, kind: 'dark' },
      { x: -10, y: 1.2, z: -4.5, w: 1.8, h: 5, d: 3, kind: 'concrete' },
      { x: 8.2, y: 1.2, z: -4.5, w: 1.8, h: 5, d: 3, kind: 'concrete' },
      { x: -2, y: 7, z: -2, w: 8, h: 0.9, d: 4, kind: 'glass' },
    ],
    diagram: {
      span: 22.6,
      height: 7.0,
      cantilever: 2.0,
      vaultDepth: 0,
      clearHeight: 5.0,
      levels: ['ROOF +07.00', 'MEZZANINE +03.40', 'ASSEMBLY ±00.00'],
    },
    tags: ['Long span', 'Civic', 'Recycled aggregate', 'Waterfront'],
  },
  {
    slug: 'atelier-void',
    index: '03',
    title: 'Atelier Void',
    shortTitle: 'Atelier Void',
    subtitle: 'Sculpture Studio & Residency Around a 9-Meter Courtyard Void',
    typology: 'Sculpture Studio',
    location: 'Zurich West, Switzerland',
    city: 'Zurich',
    country: 'CH',
    coords: '47°23\'N 08°31\'E',
    year: 2022,
    phase: 'Built',
    commission: 'Invited competition',
    area: '980',
    areaNote: '3 levels around open void',
    concrete: '3,150',
    concreteNote: 'Fair-faced, no finishes',
    spans: '9.80',
    spanNote: 'Bridge over courtyard',
    siteNote: 'Zurich West industrial quarter // CH',
    archiveId: 'ATV-2242',
    narrative: [
      'Atelier Void is organized as four concrete plates around a 9.80-meter open courtyard, with a single bridge linking the residency to the casting hall. The void is the primary material: it admits north light to the plaster studio, carries crane loads between floors, and lets the public gallery read the entire sculpture process from a single stair.',
      'The structure is deliberately unfinished. Fair-faced C50/60 concrete is left as struck, with tie holes intact and no applied coatings. A 700mm roof lantern and the courtyard\'s thermal stack remove 4.2 air changes per hour without mechanical cooling, keeping the studio between 18 and 24°C through the casting season.',
    ],
    metrics: {
      energy: '27.8 kWh/m²/annum [A]',
      seismic: 'Swiss SIA 261, ductility 3',
      climate: '0.19 W/(m²K) wall assembly',
    },
    palette: [
      {
        code: 'MAT_01 // WALLS',
        spec: '03300',
        name: 'Fair-Faced C50/60 Concrete',
        application: 'All exposed surfaces',
        description:
          'Self-compacting mix in 2.4m steel forms; tie holes retained and sealed, no coating.',
        meta: 'Tie grid: 2.4 × 1.2m',
        swatch: 'concrete',
      },
      {
        code: 'MAT_02 // BRIDGE',
        spec: '05120',
        name: 'Blackened Steel Channel',
        application: 'Courtyard bridge',
        description:
          'Two 400mm hot-rolled channels with a 12mm checkered plate deck, hot-dip galvanized.',
        meta: 'Live load 5.0 kN/m²',
        swatch: 'zinc',
      },
      {
        code: 'MAT_03 // LANTERN',
        spec: '08630',
        name: 'Aircraft-Grade Polycarbonate',
        application: 'Roof lantern',
        description:
          'Twin-wall 16mm polycarbonate on aluminium glazing bars, 78% light transmission.',
        meta: 'U = 1.8 W/(M²K)',
        swatch: 'glass',
      },
      {
        code: 'MAT_04 // FLOOR',
        spec: '09900',
        name: 'Power-Floated Screed',
        application: 'Casting hall',
        description:
          '80mm cement screed with a burnished finish and a 3mm expansion grid at 2.4m.',
        meta: 'Flatness ±2mm / 3m',
        swatch: 'stone',
      },
    ],
    image: `${ASSET_BASE}/images/archive/void.png`,
    imageAlt:
      'Morning render of Atelier Void: board-formed concrete volumes around a sunken courtyard, with a glazed studio wall.',
    tone: 'void',
    massing: [
      { x: -7, y: 0, z: -5, w: 6, h: 6, d: 10, kind: 'concrete' },
      { x: 2, y: 0, z: -5, w: 5, h: 3.4, d: 4, kind: 'concrete' },
      { x: 2, y: 0, z: 0.5, w: 5, h: 7.6, d: 4.5, kind: 'dark' },
      { x: -1, y: 5.4, z: 0, w: 2.9, h: 0.7, d: 5, kind: 'dark' },
      { x: -1, y: 3.2, z: 1.2, w: 2.9, h: 2.19, d: 0.6, kind: 'glass' },
      { x: -7, y: 6.01, z: -5, w: 8.9, h: 1.09, d: 10, kind: 'glass' },
    ],
    diagram: {
      span: 9.8,
      height: 7.6,
      cantilever: 0.8,
      vaultDepth: 0,
      clearHeight: 5.2,
      levels: ['LANTERN +08.60', 'RESIDENCY +05.40', 'STUDIO +03.20', 'CASTING ±00.00'],
    },
    tags: ['Void', 'Fair-faced', 'Residency', 'Courtyard'],
  },
];

export const projectsBySlug = new Map(projects.map((project) => [project.slug, project]));

export const swatchColours: Record<string, string> = {
  basalt: 'var(--swatch-basalt)',
  zinc: 'var(--swatch-zinc)',
  glass: 'var(--swatch-glass)',
  stone: 'var(--swatch-stone)',
  timber: 'var(--swatch-timber)',
  bronze: 'var(--swatch-bronze)',
  concrete: 'var(--swatch-concrete)',
};

export function adjacentProject(slug: string, direction: 1 | -1): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  const next = (index + direction + projects.length) % projects.length;
  return projects[next];
}

export const navItems = [
  { href: '/', index: '01', roman: 'I', short: 'Viewport', label: 'Viewport / Hero' },
  { href: '/archive', index: '02', roman: 'II', short: 'Archive', label: 'Projects & Blueprints' },
  { href: '/spatial', index: '03', roman: 'III', short: 'Spatial', label: 'Spatial Transitions' },
  { href: '/practice', index: '04', roman: 'IV', short: 'Practice', label: 'Practice / Index' },
];

export type ViewMode = 'shaded' | 'wireframe' | 'xray' | 'solar';
export type Projection = 'persp' | 'axon' | 'top' | 'elev';

export const viewModes: { id: ViewMode; label: string }[] = [
  { id: 'shaded', label: 'Shaded / Render' },
  { id: 'wireframe', label: 'Wireframe / CAD' },
  { id: 'xray', label: 'X-Ray Section' },
  { id: 'solar', label: 'Solar / Shadow' },
];

export const projections: { id: Projection; label: string }[] = [
  { id: 'persp', label: 'Perspective 45°' },
  { id: 'axon', label: 'Axonometric' },
  { id: 'top', label: 'Top Plan' },
  { id: 'elev', label: 'Elevation' },
];

export const heroDossier = {
  volume: 'VOL_09',
  year: '2024',
  area: '8,420 M²',
  location: 'Oslo Fjord, Norway',
  massing: '14,800 M³',
  typology: 'Cultural Monolith & Archive',
  substrate: 'Poured Basalt / Cor-Ten',
  elevation: '+18.42° Relative',
  wind: 'NE 14.2 KTS',
  lat: '59°54\'40"N',
  lon: '10°45\'12"E',
  origin: '55°45\'N 37°37\'E',
} as const;

export type Anchor = {
  id: 'atrium' | 'vault';
  code: string;
  title: string;
  elevation: string;
  description: string;
  camera: string;
};

export const anchors: Anchor[] = [
  {
    id: 'atrium',
    code: 'ANCHOR // 01',
    title: 'Cantilever Atrium',
    elevation: 'ELEV +22.0M',
    description:
      'Post-tensioned concrete structural span projecting 38 meters over the fjord waterline.',
    camera: 'CAM_A // +34.0M N-E',
  },
  {
    id: 'vault',
    code: 'ANCHOR // 02',
    title: 'Submerged Archive',
    elevation: 'ELEV −04.5M',
    description:
      'Thermal mass basalt crypt safeguarding spatial blueprints in regulated maritime climate.',
    camera: 'CAM_B // −04.5M S-W',
  },
];

export const telemetryByMode: Record<
  ViewMode,
  { fps: number; calls: number; triangles: string; vram: string }
> = {
  shaded: { fps: 60, calls: 34, triangles: '142.8K', vram: '24.1' },
  wireframe: { fps: 60, calls: 18, triangles: '96.4K', vram: '18.6' },
  xray: { fps: 60, calls: 27, triangles: '118.2K', vram: '21.2' },
  solar: { fps: 60, calls: 41, triangles: '168.5K', vram: '29.8' },
};

export type Stage = {
  id: string;
  code: string;
  navLabel: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  position: [number, number, number];
  pitch: string;
  azimuth: number;
  altitude: number;
  scale: string;
  fov: string;
  traverse: string;
  caption: string;
  secondary: string;
  metric: { label: string; value: string; unit: string };
  environment: { lux: string; humidity: string; liveLoad: string; slab: string; tolerance: string };
  beacons: { code: string; label: string; value: string; text: string }[];
  diagram: 'approach' | 'atrium' | 'vault' | 'roof';
};

export const stages: Stage[] = [
  {
    id: 'approach',
    code: '01',
    navLabel: 'EXT_PODIUM',
    title: 'Approach — Lava Field Podium',
    subtitle: 'Exterior traverse from the access road to the north threshold',
    image: `${ASSET_BASE}/images/spatial/01-approach.jpg`,
    alt: 'The basalt archive seen from the access road, its cantilever cutting the overcast sky above the lava plain.',
    position: [212, -48, 96.4],
    pitch: '-4.2°',
    azimuth: 214,
    altitude: 42,
    scale: '1:500',
    fov: '50.00°',
    traverse: '184.2 M',
    caption:
      'The camera enters along the service road at 184 meters, holding a fixed 50mm equivalent as the podium edge cuts the horizon. The cantilever reads as a single dark mass until the last 40 meters.',
    secondary:
      'Ground plane: 0.00m AMSL. Wind from NE at 14.2 knots. Basalt flag paving continues into the public threshold with a 2% cross fall.',
    metric: { label: 'Approach grade', value: '2.4', unit: '% longitudinal' },
    environment: { lux: '1,240', humidity: '62%', liveLoad: '5.0', slab: 'C45/55', tolerance: '±0.04' },
    beacons: [
      {
        code: 'HOTSPOT_ALPHA',
        label: 'NORTH THRESHOLD',
        value: 'ELEV +00.40M',
        text: 'A 14-meter recessed opening between the podium and cantilever forms the public weather lobby.',
      },
      {
        code: 'HOTSPOT_BETA',
        label: 'GEOTHERMAL WELL 01',
        value: 'DEPTH −80.0M',
        text: 'Borehole cluster supplies 65°C vapor to the radiant podium slab through a titanium heat exchanger.',
      },
    ],
    diagram: 'approach',
  },
  {
    id: 'atrium',
    code: '02',
    navLabel: 'SUNKEN_ATRIUM',
    title: 'Sunken Monolithic Atrium',
    subtitle: 'Vertical descent between the shear walls to the public gallery',
    image: `${ASSET_BASE}/images/spatial/02-atrium.jpg`,
    alt: 'The recessed north threshold beneath the cantilever, its glazed ribbon slot set into the basalt podium.',
    position: [142.1, -18.4, 34.0],
    pitch: '-12.4°',
    azimuth: 142,
    altitude: 38,
    scale: '1:50',
    fov: '55.00°',
    traverse: '42.6 M',
    caption:
      'The atrium is 8.4 meters clear, lit only by three 220mm slits in the north wall. Dust in the air makes the light visible as three hard planes that rotate across the concrete every hour.',
    secondary:
      'Acoustic model: RT60 2.40s with 92% absorption engaged. Ambient illuminance 420 lux on the gallery datum, 45% RH at 21.2°C.',
    metric: { label: 'Clear height', value: '8.40', unit: 'M to soffit' },
    environment: { lux: '420', humidity: '45%', liveLoad: '4.5', slab: 'C50/60', tolerance: '±0.02' },
    beacons: [
      {
        code: 'HOTSPOT_ALPHA',
        label: 'ACOUSTIC BAFFLES',
        value: 'NRC 0.92',
        text: 'Perforated mineralized wood-wool diaphragms set within the ceiling concrete fins.',
      },
      {
        code: 'HOTSPOT_GAMMA',
        label: 'OCULUS SLITS',
        value: 'AZIMUTH 142°',
        text: 'Three 220 × 4,800mm apertures with fixed louvers tuned to the summer solstice.',
      },
    ],
    diagram: 'atrium',
  },
  {
    id: 'vault',
    code: '03',
    navLabel: 'SUB_ARCHIVE',
    title: 'Submerged Archive Vault',
    subtitle: 'Sub-grade descent into the ice-core repository',
    image: `${ASSET_BASE}/images/spatial/03-vault.jpg`,
    alt: 'The low undercroft beneath the cantilever, board-formed concrete falling into deep shadow.',
    position: [88.6, -54.2, 12.8],
    pitch: '-2.0°',
    azimuth: 96,
    altitude: 21,
    scale: '1:20',
    fov: '35.00°',
    traverse: '18.4 M',
    caption:
      'At −4.50 meters the material changes register: the vault is board-formed, unlit, and held at 45% relative humidity. The camera keeps a 35mm lens to preserve the full 7.2-meter shelf run.',
    secondary:
      'Thermal envelope: 600mm basalt concrete, 0.11 W/(m²K). Vault air is cycled at 0.4 ACH through a desiccant wheel; no UV ingress permitted.',
    metric: { label: 'Vault datum', value: '−4.50', unit: 'M below grade' },
    environment: { lux: '40', humidity: '45%', liveLoad: '7.5', slab: 'C50/60', tolerance: '±0.01' },
    beacons: [
      {
        code: 'HOTSPOT_BETA',
        label: 'ICE-CORE RACK',
        value: '−22.0°C',
        text: 'Forty-eight drawer racks hold 12,400 meters of core in a separately cooled stainless chamber.',
      },
      {
        code: 'HOTSPOT_DELTA',
        label: 'HUMIDITY LOCK',
        value: '45% RH',
        text: 'A two-stage airlock keeps the vault within ±2% RH across a 60-person public day.',
      },
    ],
    diagram: 'vault',
  },
  {
    id: 'roof',
    code: '04',
    navLabel: 'OCULUS_ROOF',
    title: 'Oculus Roof — Reading Terrace',
    subtitle: 'Final ascent to the cantilever roof and the fjord horizon',
    image: `${ASSET_BASE}/images/spatial/04-roof.jpg`,
    alt: 'Aerial view over the archive roof plate, the oculus slot opening toward the fjord horizon.',
    position: [196.0, 22.4, 44.2],
    pitch: '+8.6°',
    azimuth: 268,
    altitude: 33,
    scale: '1:200',
    fov: '85.00°',
    traverse: '96.0 M',
    caption:
      'The sequence ends on the roof at +22.0 meters, looking west across the fjord. A 900mm parapet hides the mechanical zone; the only vertical element is the glass light shaft marking the archive below.',
    secondary:
      'Roof assembly: 300mm structural concrete, 240mm mineral wool, 1.5mm zinc. U-value 0.13 W/(m²K). Snow load 4.5 kN/m².',
    metric: { label: 'Terrace level', value: '+22.00', unit: 'M AMSL' },
    environment: { lux: '8,200', humidity: '58%', liveLoad: '2.4', slab: 'C40/50', tolerance: '±0.06' },
    beacons: [
      {
        code: 'HOTSPOT_GAMMA',
        label: 'LIGHT SHAFT',
        value: 'ELEV +22.0M',
        text: 'A 1.2 × 8.0-meter glazed shaft carries daylight down to the archive reading room.',
      },
      {
        code: 'HOTSPOT_EPSILON',
        label: 'PARAPET EDGE',
        value: '900 MM',
        text: 'Cast-in-place parapet with a 40mm drip reveal and a continuous stainless safety rail.',
      },
    ],
    diagram: 'roof',
  },
];

export const practice = {
  statement:
    'Monolith is a spatial and architectural practice working between Oslo, Kyoto and Zurich. We build heavy things carefully: massing studies, structural prototypes, and buildings that hold their ground for a century. Our work begins with the section and ends with the material sample in hand.',
  statementSecondary:
    'Founded in 2009, the studio operates as a single instrument — architects, structural engineers and material researchers in one room, drawing at 1:20 before anything is rendered. We take on six projects a year and keep every drawing set in-house.',
  disciplines: [
    {
      code: 'D_01',
      name: 'Architecture',
      text: 'Public, cultural and residential buildings from feasibility to site supervision.',
    },
    {
      code: 'D_02',
      name: 'Structural Massing',
      text: 'Long spans, cantilevers and thermal mass developed with in-house engineers.',
    },
    {
      code: 'D_03',
      name: 'Adaptive Reuse',
      text: 'Industrial shells, concrete frames and post-war civic stock brought back into use.',
    },
    {
      code: 'D_04',
      name: 'Material Research',
      text: 'Low-carbon concrete, recycled aggregate and board-formed finishes, tested in-house.',
    },
    {
      code: 'D_05',
      name: 'Spatial Systems',
      text: 'Wayfinding, joinery, lighting and acoustic assemblies drawn as one package.',
    },
  ],
  process: [
    {
      step: '01',
      name: 'Survey',
      text: 'Topographic survey, climate vectors and existing structure recorded before a line is drawn.',
      output: 'Site dossier · 6–10 weeks',
    },
    {
      step: '02',
      name: 'Massing',
      text: 'Physical and sectional massing models at 1:500, tested against wind, sun and load.',
      output: 'Massing envelope · 4–6 weeks',
    },
    {
      step: '03',
      name: 'Substrate',
      text: 'Material samples, structural prototypes and a full 1:20 envelope section approved on site.',
      output: 'Specification pack · 10–14 weeks',
    },
    {
      step: '04',
      name: 'Delivery',
      text: 'Construction documents, site supervision and a post-occupancy measured survey at year one.',
      output: 'Site handover · 18–36 months',
    },
  ],
  awards: [
    { year: '2024', title: 'RIBA International Prize', result: 'Shortlist', project: 'The Black Basalt Archive' },
    { year: '2024', title: 'Mies van der Rohe Award', result: 'Nominee', project: 'Nordic Dialogue Pavilion' },
    { year: '2023', title: 'Dezeen Awards — Civic Building', result: 'Winner', project: 'Nordic Dialogue Pavilion' },
    { year: '2022', title: 'Swiss Architecture Award', result: 'Finalist', project: 'Atelier Void' },
    { year: '2021', title: 'AR Emerging Architecture', result: 'Winner', project: 'Kanto Cliff Residence' },
  ],
  press: [
    { outlet: 'Domus', year: '2024', title: 'The weight of the north', href: '#' },
    { outlet: 'Detail', year: '2024', title: 'Basalt, board-formed', href: '#' },
    { outlet: 'The Architectural Review', year: '2023', title: 'Civic ground', href: '#' },
    { outlet: 'Wallpaper*', year: '2022', title: 'Atelier Void: a studio without a centre', href: '#' },
  ],
  team: [
    { initials: 'IH', name: 'Ingrid Halvorsen', role: 'Founding Partner — Architecture', years: '2009' },
    { initials: 'MF', name: 'Mateo Ferreira', role: 'Partner — Structure & Massing', years: '2011' },
    { initials: 'AT', name: 'Aiko Tanaka', role: 'Associate — Material Research', years: '2014' },
    { initials: 'LS', name: 'Lars Sundqvist', role: 'Associate — Delivery & Site', years: '2016' },
    { initials: 'NB', name: 'Nadia Bouzid', role: 'Architect — Civic & Reuse', years: '2018' },
    { initials: 'RK', name: 'Ravi Kandel', role: 'Computational Designer', years: '2020' },
  ],
  offices: [
    {
      code: 'HQ_01',
      city: 'Oslo',
      address: 'Sverres gate 14, 0551 Oslo, Norway',
      coords: '59°54\'40"N 10°45\'12"E',
      phone: '+47 22 06 18 40',
      hours: 'MON–FRI 08:30–17:30 CET',
    },
    {
      code: 'ST_02',
      city: 'Kyoto',
      address: '3-11 Sanjō Ōmiya, Nakagyō, Kyoto 604-8134',
      coords: '35°00\'32"N 135°45\'14"E',
      phone: '+81 75 744 2190',
      hours: 'MON–FRI 09:00–18:00 JST',
    },
    {
      code: 'ST_03',
      city: 'Zurich',
      address: 'Hardstrasse 219, 8005 Zürich, Switzerland',
      coords: '47°23\'18"N 08°31\'04"E',
      phone: '+41 44 271 06 22',
      hours: 'MON–FRI 08:30–17:00 CET',
    },
  ],
  contact: {
    email: 'brief@monolith.studio',
    phone: '+47 22 06 18 40',
    press: 'press@monolith.studio',
  },
  facts: [
    { label: 'Founded', value: '2009' },
    { label: 'Staff', value: '24' },
    { label: 'Built works', value: '31' },
    { label: 'Live projects', value: '06' },
    { label: 'Studio floor', value: '840 M²' },
    { label: 'B Corp score', value: '112.4' },
  ],
} as const;



