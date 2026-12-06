# MONOLITH — Spatial & Architectural Practice

A concept website for a fictional architecture practice, built as a working dossier
rather than a portfolio poster: an interactive SVG viewport, four project dossiers,
a spatial fly-through and a practice index — with four complete themes on one
token layer.

**Next.js 16 · React 19 · TypeScript · CSS Modules · inline SVG · no UI or 3D libraries**

[**Live preview →**](https://otzuki-dev.github.io/monolith-studio/) &nbsp;·&nbsp;
[16:9 film](presentation/video/monolith-preview-16x9.mp4) &nbsp;·&nbsp;
[9:16 reel](presentation/video/monolith-reel-9x16.mp4)

[![MONOLITH — interactive viewport](presentation/screenshots/desktop-01-home-industrial.png)](https://otzuki-dev.github.io/monolith-studio/)

## What it is

The site belongs to a practice that builds heavy — concrete, long spans,
cantilevers. Every screen behaves like the studio's own instrument: coordinates,
telemetry, projection modes and solar shadows instead of a marketing hero.

- **Viewport** — four display modes (shaded, wireframe, X-ray, solar), four
  projections, a solar-time slider with live azimuth and altitude, and two camera
  anchors that transform the massing model in place.
- **Archive** — four built works as expandable dossiers with view tabs (exterior,
  axonometric, section, tactile specimen), scale bars, compass bearings and
  material metrics; each project has a static page with generated section and
  elevation drawings.
- **Spatial** — a rendered four-stage camera fly-through with live playback, camera parameters and survey beacons.
- **Practice** — manifesto, five disciplines, a four-stage process, team, three
  offices and a validated brief form.

All drawings are inline SVG generated from one data module — no raster images in
the hero, no 3D engine.

## Four themes, one codebase

| | Theme | Character |
|---|---|---|
| A | **Industrial** | dark HUD, orange accent, telemetry |
| B | **Swiss** | alabaster monograph, serif, tables |
| C | **Bunker** | declassified field dossier, stamps, monospace |
| D | **Megalith** | sandstone archaism, symmetry, ornaments |

| Industrial | Swiss |
|---|---|
| ![Industrial](presentation/screenshots/desktop-01-home-industrial.png) | ![Swiss](presentation/screenshots/desktop-02-home-swiss.png) |
| **Bunker** | **Megalith** |
| ![Bunker](presentation/screenshots/desktop-03-home-bunker.png) | ![Megalith](presentation/screenshots/desktop-04-home-megalith.png) |

The choice persists in `localStorage` and is applied before first paint — no flash
of the wrong theme. The switcher is a keyboard-operable listbox.

## Archive & spatial

| Archive dossier | Fly-through |
|---|---|
| ![Archive](presentation/screenshots/desktop-05-archive-industrial.png) | ![Spatial](presentation/screenshots/desktop-07-spatial-industrial.png) |

## Mobile

Navigation, archive tabs and fly-through stages are rebuilt for touch: all four
sections stay visible, the theme control collapses to a swatch, form fields are
16 px (no iOS zoom), targets are 44 px and the status bar respects the safe area.

| Home | Archive | Theme menu |
|---|---|---|
| ![Mobile home](presentation/screenshots/mobile-01-home.png) | ![Mobile archive](presentation/screenshots/mobile-02-archive.png) | ![Theme menu](presentation/screenshots/mobile-06-theme-menu.png) |

## Video

| 16:9 — 74 s | 9:16 — 31 s |
|---|---|
| [![Preview film](presentation/video/cover-16x9.jpg)](presentation/video/monolith-preview-16x9.mp4) | [![Reel](presentation/video/cover-9x16.jpg)](presentation/video/monolith-reel-9x16.mp4) |

Both films are rendered frame by frame from HTML compositions in
`presentation/video-src/` — device mockups, precise element highlights measured
from the DOM, and frame-accurate page scroll. Silent, H.264, 30 fps.

## Run locally

```bash
bun install
bun run dev      # http://localhost:3101
bun run build    # static export-compatible build
```

The live preview is a static export of the same app (`STATIC_EXPORT=1`, base
path `/monolith-studio`) published from the `gh-pages` branch. Locally the
project stays a normal Next.js server build — `next start` works as usual.

## Structure

```
app/            routes: /, /archive, /archive/[slug], /spatial, /practice, 404
components/     viewport, archive explorer, fly-through, HUD, theme provider
lib/            data module + SVG isometric engine
presentation/   screenshots, video, frame-accurate video sources, case study
```

## Notes

- The practice, projects, people and metrics are **fictional** — this is a
  self-initiated concept, not client work.
- Accessibility: skip link, `aria-pressed` / `aria-expanded` / `aria-current`,
  live regions, visible focus rings, reduced-motion support.
- Audited for horizontal overflow at 320–1920 px; all four themes checked at
  360, 390 and 1920 px.

Design & code — **OTZUKI**, 2026.
