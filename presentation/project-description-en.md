# MONOLITH — portfolio copy (EN)

A concept site for an architectural practice: an interactive HUD, four visual
themes and a live SVG massing model — no photos, no 3D engine, no UI library.

---

## Short version (project card)

**MONOLITH** is the site of a fictional architecture studio that builds heavy:
concrete, long spans, cantilevers. The interface behaves like a research dossier
— coordinates, telemetry, projection modes and solar shadows. Four themes
(Industrial, Swiss, Bunker, Megalith) rewrite the typography, grid and tone of the
whole site, all on one Next.js codebase.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · CSS Modules · SVG
**Role:** design, front-end, content — OTZUKI
**Year:** 2026

---

## Long version (case study)

### Brief

Most architecture portfolios are built around large photographs. This one
deliberately almost has none: the substance is drawings, sections, axonometrics
and numbers. The goal was an interface that reads like the studio's own working
station rather than a marketing landing page.

Second constraint: four distinct visual directions had to live on one codebase,
switch instantly, persist between visits and hold together from a 320 px phone to
a 1920 px display.

### Solution

**A viewport instead of a hero.** The massing model is inline SVG generated from
project data. View modes (shaded / wireframe / x-ray / solar), projections
(perspective / axonometric / plan / elevation) and solar time are interactive; the
two camera anchors transform the scene in place.

**An archive that behaves like a dossier.** A table of works with expandable
files: view tabs, scale bar, compass, coordinates, material specs. Each project
gets a static page with its own section and elevation drawings — also generated
SVG.

**Space as a sequence.** The Spatial section is a four-stage walk-through of the
building; stages switch, camera parameters (azimuth, pitch, distance) sit next to
the frame.

**The practice as a document.** Manifesto, disciplines, a four-stage process,
team, three offices and a validated brief form — same grid logic throughout.

**Four themes, one codebase.**

| Theme | Character | What changes |
|---|---|---|
| Industrial | dark HUD, orange accent | grid, telemetry, instrument panels |
| Swiss | alabaster monograph, blue accent | serif type, tables, whitespace |
| Bunker | red "Declassified" stamps | stamps, pixel grid, monospace |
| Megalith | sandstone, gold, symmetry | centred axis, ornaments, rules |

The theme is applied before first paint (a tiny `<head>` script reads
localStorage), so there is no flash of the wrong theme. The switcher is a proper
listbox with keyboard navigation.

### Engineering notes

- **No hero imagery.** Massing, sections and elevations are SVG generated from
  data (`lib/iso.ts`, `lib/data.ts`): resolution-independent, a few kilobytes,
  re-coloured by the theme.
- **CSS Modules + theme tokens.** No UI or animation libraries. A theme is a set
  of CSS variables on `<html data-theme>`, with per-theme overrides on top.
- **Static.** Every route is prerendered; the four dossiers use
  `generateStaticParams`.
- **Accessible.** Skip link, `aria-pressed` / `aria-expanded` / `aria-current`,
  live regions for theme and camera changes, visible focus rings, reduced-motion
  support.
- **Responsive from 320 px.** Dedicated layouts at 1280 / 1120 / 900 / 640 / 560 /
  480 / 400 px: navigation shows all four sections instead of clipping, archive
  tabs and fly-through stages become 2×2 grids, the theme control collapses to a
  swatch, form fields go to 16 px so iOS does not zoom.

### Fixed in this pass

- Clipped mobile navigation replaced with a full four-item row plus a compact
  theme control.
- Stray `//` separators in the status bar that overflowed a 320 px viewport.
- Orphaned fourth nav item in the Swiss / Bunker / Megalith headers (now 2×2).
- Cut-off archive tabs and Spatial stages (now 2×2, every label readable).
- 16 px form fields on phones, 40–44 px touch targets.
- Ambiguous camera-reset icon replaced with a circular-arrow glyph at 44 px.
- `safe-area-inset-bottom` for the iPhone status bar.
- Shorter 3D scene in landscape so the headline stays above the fold.
- Verified at 320 / 360 / 390 / 768 / 844×390 / 1440 px in all four themes: no
  horizontal overflow on any page.

---

## Tags

`Next.js` `React` `TypeScript` `CSS Modules` `SVG` `Web Design` `UI/UX`
`Art Direction` `Design System` `Responsive` `Brutalism` `Architecture`


---

Design & code — **OTZUKI** · 2026

