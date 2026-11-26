# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository state

Early-stage project: there is no application code, build system, or test suite yet. The only content is documentation and brand assets in `docs/`. Update this file once code and tooling are added.

## Business context (`docs/documento_conceptual_bootlab.md`)

Spanish-language concept and business-model document; read it before making product, naming, or copy decisions. Write user-facing copy in Spanish unless told otherwise. Key points:

- BOOTLAB is a software engineering studio built around its own ERP/CRM core ("núcleo"). Three pillars: (1) custom development, including small fixed-price web projects (landings, informational sites); (2) its own ERP/CRM, sold as shared-cloud SaaS subscription or as a dedicated adapted deployment, both on the same core and data model so clients can migrate between them; (3) automation and AI, cross-cutting.
- Request routing: informational site is Pilar 1 (offer a CRM connection); a site that sells or operates (store, bookings, quoter, client portal) builds on the Pilar 2 ERP/CRM; a client's own web app/platform is Pilar 1; repetitive manual work is Pilar 3.
- The doc distinguishes what exists from vision and lists open questions (target customer, state of the core, pricing, IP ownership, competitors). Do not present unbuilt modules as existing.
- Brand rationale: four-leaf clover where three leaves are solid and the fourth dissolves into pixels; the stem is a circuit trace ending at a connection point.

## Design inspirations (`docs/inspirations/`)

Reference screenshots (refero.design) for visual direction. Treat as mood references, not specs.

## Brand assets (`docs/`)

- `logo.png` — original raster source (860×420): dark-mode version on the left half (x 0–419), light-mode version on the right half (x 430–849), separated by a gray divider.
- `logo-dark.svg` / `logo-light.svg` — hand-reconstructed geometric vectors (transparent background, viewBox `0 0 250 305`). Not auto-traced: edit the geometry directly rather than re-tracing the PNG.

### Colors

| Mode  | Mark      | Background (in source PNG) |
|-------|-----------|----------------------------|
| Dark  | `#C8FF2F` | `#0A0A0A`                  |
| Light | `#0A0A0A` | `#F3F4EE`                  |

The SVGs omit the background; the dark variant must sit on a dark surface.

### Logo geometry (shared by both SVGs)

Everything lives in one group `translate(124 155) rotate(-33)`, i.e. a local frame centered on the clover and rotated -33°. In that frame:

- **Petals**: a single symmetric 9-sided polygon (tip at `0,-17.39`, pointing toward the center) reused via `<use>` with `rotate(-90)` and `rotate(180)`. The fourth slot (+x) holds the pixel cluster. Change the polygon once and all three petals follow.
- **Pixel cluster**: axis-aligned squares on a grid of pitch ≈9.449, cell `(i, j)` centered at `(i·g, j·g)`. Square size depends only on the column: 7.68 for i ≤ 8, then 7.44, 6.51, 5.58, 4.77, 3.84 for i = 9–13. Three off-grid trailing squares carry opacity 0.83 / 0.57 / 0.37.
- **Stem**: stroke width 6.3, starting on the 135° diagonal that points at the clover center, bending to vertical at `x = -80.2`, ending just inside the ring.
- **Ring**: circle at `(-80.2, 110.6)`, r 7.1, stroke width 4.7.

The `<use>` element IDs are suffixed per variant (`bootlab-petal-dark` / `bootlab-petal-light`) so both SVGs can be inlined on the same page without ID collisions; keep them unique if adding variants.
