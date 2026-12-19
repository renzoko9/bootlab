# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository state

Early-stage project. The landing page (Spanish) is an Astro site at the repo root; `docs/` holds the business document and brand assets. There is no test suite yet.

## Commands

- `npm run dev` / `npm run build` / `npm run preview` (Astro; `astro dev --background` is recommended, see `AGENTS.md`).
- `npm run check` runs `astro check` (types for `.astro` and `.ts`, strict tsconfig); keep it at 0 errors. There is no linter or formatter configured.
- Requires Node >= 22.23.4 (`engines` in `package.json`); `.nvmrc` pins 22.24.0. The machine's nvm default stays on 22.17.0 (the user's global CLIs live there) and Astro refuses to run on it, so prefix every node/npm/npx command in this repo with `source ~/.nvm/nvm.sh && nvm use >/dev/null && …`.

## Landing architecture (`src/`)

The landing was fully redesigned (Dec 2026) after the user rejected the previous "three lanes" look and several explored directions. The user-chosen craft reference is **depot.dev (dark version)**: isometric light rails, big right-aligned headline, small uppercase mono buttons, sober bordered sections. Keep that bar: professional and technological, never playful or "childish", no neon/cyberpunk, no purple-blue gradients. Brand stays binding: lime `#C8FF2F` on `#0A0A0A`, the clover logo, the name.

- **Multi-page site** (navigation modeled on cofoundy.dev, chosen by the user): every page uses `layouts/Site.astro` (wraps `Layout.astro` with `Header`, `Footer` and a floating WhatsApp button). Pages: `/` (`index.astro`: HomeHero, Proof `afterHero`, HomeServices (bento with animated dot scenes per service, no prices by request), HomeProcess ("Cómo trabajamos": dotted rail with a travelling light and one scene per step, from `method`/`steps`), HomeTeam ("Quiénes somos": the team as protagonist, large 3:4 portraits with name, role, one line and optional LinkedIn from `home.team.members`; a dotted silhouette stands in until photos arrive), HomeWhy ("Por qué BootLab": the four `about.reasons` as cards with dot scenes; the user asked for it as its own section, after the team), HomeContact; the previous home is kept unrouted in `pages/_index-anterior.astro`), `/servicios/[slug]` (one page per service category, generated from the catalog: PageHero, plans, conditions, other services, Method, Contact), `/precios` (all plans by category with a sticky anchor tab bar plus scroll-spy, packages, conditions), `/productos` (one row per product with a browser-framed screenshot), `/nosotros` (`#porque` reasons + Problem, `#metodo` Method), and `/contacto` (digital card, own layout). Every page ends with `Contact` (`#contacto`), so the header CTA `#contacto` works everywhere.
- **Header** (`components/Header.astro`): "Servicios" dropdown with the 6 categories in two groups (Construir / Automatizar y crecer) as icon + title + short line, "Nosotros" dropdown (`about.links`), direct links Productos and Precios, and a single lime "Hablemos" button with the WhatsApp logo that opens WhatsApp with the diagnosis message (the user asked for one button, not a separate WhatsApp one). Dropdowns open by CSS (`:hover`, `:focus-within`) so they work without JS; the script only syncs `aria-expanded`, click, Escape and outside click. Below 1024px a `<details>` menu replaces the nav; its panel uses `top: 100%` because the header's `backdrop-filter` makes it the containing block for fixed children.
- **Service catalog and prices** (`data/catalog.ts`) is the single source for services, plans, packages and conditions; editing a price there updates the menu, service pages, `/precios` and home cards. Six categories agreed with the user: Webs y tiendas online, Sistemas a medida, Apps móviles, Diseño y marca (group Construir), Automatización e IA, Soporte y crecimiento (group Automatizar y crecer). `featured` plans show "Más elegida". Prices come from the partner's catalog slides and are expected to change; the user will adjust them gradually. Never publish: internal sales discounts (seller/CEO), items marked "[confirmar]" (hosting first year, variable AI cost), the "CRM YaVendió" product (removed by the user). Open pricing issues: Paquete Tienda Lista costs S/ 5,490 but its parts add up to S/ 5,270 (more expensive as a package), and Paquete Pyme Digital lost its CRM component without a revised price; neither shows a "por separado" figure until the user decides.
- Never use the class name `in` for components: `scripts/motion.ts` adds `.in` to every revealed `[data-reveal]` element, so a rule like `.in svg` leaks into whole sections.
- Shared building blocks: `PageHero` (breadcrumb, icon, title, CTAs, rail band), `PlanGrid`, `Conditions`, `ServicesGrid` (grouped or compact), `Icon` (authored 24px stroke icons keyed by `IconName`).
- Product screenshots live in `public/screens/*.webp` (captured with Playwright from each product site in Spanish, cookie banners dismissed with "only essential"); the Banned Snacks logo used on the site is `public/logos/bannedsnacks.webp`, trimmed from the partner's `bannednuts.png` source (kept in the repo).
- **Home hero (Dec 2026, user-chosen)**: modeled on the 21st.dev template "Swarm AI" in brand greens. `components/HomeHero.astro` + `scripts/mantle.ts` (three.js, imported on `requestIdleCallback`): a field of bead-shaded points (~52k desktop, ~20k below 760px) is a sea always in motion (long traveling swells + short waves + drifting simplex noise). The user asked for sea physics, not a mountain rising from the ground: mounds (`SWELLS`) travel in from the sides and collide; in one continuous handoff they become a low rounded mound (`uPeak.y` 0.68, not tall by request), a ripple spreads from the collision, the summit opens softly and the clover logo, built from the same particles (stem and ring first, petals, then the pixel leaf last), rises out of it; then the tide recedes to a breathing hill (`tideRest`) with the clover's ring resting on the water. Formation must stay progressive and natural, with no pauses between stages (one continuous motion), and the swells round off into the mound's exact shape so the handoff is invisible. Responsive: any screen ≤760px wide or portrait (height > 1.05 × width, e.g. phones and vertical tablets) uses the compact composition with the mound forming in the center, as in the reference; landscape screens keep the mound on the right of the headline. Pointer glow is computed in screen space and fades over the copy area. Timeline constants (`TIMELINE`, `INTRO_END`, `FINAL_T`) sit at the top of the script; after the intro it renders at ~30 fps; it pauses off-screen and in hidden tabs; `prefers-reduced-motion` and `?mantle-t=<seconds>` render a single frame (the query param freezes any instant, useful for review screenshots). Clover data reaches the script as JSON in `data-clover`. The hero's bottom band (`#2b7300`) continues into `Proof` via its `afterHero` prop. The old isometric-rails hero (`components/Hero.astro`, `scripts/hero3d.ts`) is only used by `_index-anterior.astro`.
- Home copy lives in `home` (`data/content.ts`). WhatsApp diagnosis buttons use `diagnosisHref` (message in `site.diagnosis`); the current `site.whatsapp.href` is a wa.me alias that may ignore `?text=`, pending the real number in `wa.me/51…` format. Team members in `home.team.members` are 5 placeholders pending real photos, names and roles (5 columns on desktop, 3 on tablet, a swipeable row on mobile). The diagnosis is free and the published response time is "menos de 15 minutos": keep every page consistent with that.
- `components/RailBand.astro` draws the decorative horizontal rail bands (SVG, two lime packets) used between sections; it continues the hero's language.
- `styles/global.css` holds tokens (`--lime`, `--bg`, `--raised`, `--card`, `--text`, `--body`, `--muted`, `--line`, `--line-strong`, fonts), `.wrap` (max 1280px with `--gutter`), `.h2`, `.lead`, `.btn` / `.btn-lime` / `.btn-ghost` (sentence-case Host Grotesk 600). `/contacto` reuses these variable and button names: keep them. Breakpoints live in each component (mainly 899px, plus 1099/599px in grids).
- `layouts/Layout.astro` owns the `<head>`: SEO/Open Graph meta (cover `public/og.png`, 1200×630), Google Fonts (Geist for every title via `--font-display`, weight 600 with tight tracking, chosen by the user over Instrument Sans and Archivo Expanded; Bricolage Grotesque 800 only for the lowercase "bootlab" wordmark in Header/Footer via `--font-logo`; Host Grotesk for body, buttons and labels). The user rejected the uppercase monospace (JetBrains Mono) buttons: `--font-mono` and `.mono` now resolve to Host Grotesk and `.btn` is sentence case; do not bring a monospace back, and an inline script that adds the `js` class to `<html>`, which the reveal CSS keys off (`.js [data-reveal]`, driven by `scripts/motion.ts`). The canonical domain is hardcoded there (`https://bootlab.net`) separately from `site.url` in `content.ts`, and `astro.config.mjs` sets no `site`: if the domain changes, update both.
- All copy lives in `data/content.ts` (typed); edit text there, not in components. Page title/description come from `meta`. The contact email lives in `site.email`; the contact form has no backend and opens the user's mail client via `mailto:` (see the script in `Contact.astro`). Footer links Términos and Privacidad are placeholders.
- `pages/contacto.astro` is the link-in-bio style digital card (`/contacto`, linked from the footer as "Tarjeta"): QR generated at build time with `qrcode` (encodes the landing, `site.url`), vCard download built from `site`/`card` data, share via Web Share API with clipboard fallback, links to web/socials/email and the products. Social links live in `site.socials` and also render in the footer.
- `lib/circuits.ts` still provides `PETAL_POINTS` and `cloverPixels()` (pixels read from `docs/logo-dark.svg` at build time via `?raw`, so editing the logo geometry there updates the 3D clover). Its lane/trace helpers (`LANE_X`, `heroTraces`, `convergePaths`) belonged to the old design and are now unused.
- Product logos are in `public/logos/`.

## Design tooling (`.claude/`, guide in `docs/herramientas.md`)

The goal is a professional, technological landing at the depot.dev craft level while keeping the brand (clover, lime on near-black). Project-level tools for that, described in Spanish in `docs/herramientas.md` (read it before design or motion work):

- **Impeccable** (`/impeccable <command> <target>`): critique, audit, polish, bolder, overdrive, live, etc. Its hooks in `.claude/settings.json` run a design-slop detector after every Edit/Write and at the end of each turn; treat its findings like `astro check` errors. It reads `PRODUCT.md` (done) and `DESIGN.md` at the root; `DESIGN.md` is not created yet (`/impeccable document` once the redesign is approved). Live mode config is in `.impeccable/live/config.json` (Astro layout). Run `impeccable detect http://localhost:4321/` after visual changes; the redesign passed with 0 anti-patterns.
- **Taste Skill** (`design-taste-frontend`, `taste-copywriting`): art direction for redesigns and plain-language copy. Its anti-cliché rules defer to the existing brand.
- **Emil Kowalski skills** (`animate`, `choreograph`, `review-animations`, `animation-performance`, `fix-layout-shift`, …): motion and design-engineering craft. Motion must keep degrading to visible content without JS and under `prefers-reduced-motion`.
- **Playwright**: `npx playwright-cli …` (skill `playwright-cli`) to open the dev server, snapshot, resize and screenshot; verify visual changes at 1440 / 1024 / 768 / 390px. `@playwright/test` is installed with its bundled Chromium, but there is no config or suite yet.

## Product truth (`PRODUCT.md`)

`PRODUCT.md` (written with `/impeccable init`) is the confirmed, current product record and **overrides the business doc** where they differ. Key points: BOOTLAB presents itself as a **"Consultora de software e IA para tu negocio"** (laboratorio de soluciones a medida); "tu negocio" covers Peruvian pymes, medium companies and startups alike, so copy does not segment by company size; it improves on what the client already has or builds tools around it; the own products (Navora, CuentaPe, Lageria, Banned Snacks) are proof of capability, and the only evidence on hand (no client cases, testimonials or metrics: never invent them). The ERP/CRM core is not part of the public positioning, and the current copy claim "Nuestra plataforma ya resuelve lo que todo sistema necesita" is inaccurate and pending a rewrite.

## Business context (`docs/documento_conceptual_bootlab.md`)

Spanish-language concept and business-model document; read it before making product, naming, or copy decisions. Write user-facing copy in Spanish unless told otherwise. Key points:

- BOOTLAB is a software engineering studio built around its own ERP/CRM core ("núcleo"). Three pillars: (1) custom development, including small fixed-price web projects (landings, informational sites); (2) its own ERP/CRM, sold as shared-cloud SaaS subscription or as a dedicated adapted deployment, both on the same core and data model so clients can migrate between them; (3) automation and AI, cross-cutting.
- Request routing: informational site is Pilar 1 (offer a CRM connection); a site that sells or operates (store, bookings, quoter, client portal) builds on the Pilar 2 ERP/CRM; a client's own web app/platform is Pilar 1; repetitive manual work is Pilar 3.
- The doc distinguishes what exists from vision and lists open questions (target customer, state of the core, pricing, IP ownership, competitors). Do not present unbuilt modules as existing.
- Brand rationale: four-leaf clover where three leaves are solid and the fourth dissolves into pixels; the stem is a circuit trace ending at a connection point.

## Design inspirations (`docs/inspirations/`)

Reference screenshots (refero.design) for visual direction. Treat as mood references, not specs.

## Brand name

The name is always written **"BootLab"** in copy, titles and metadata (the user's explicit rule): never "BOOTLAB" or "Bootlab", and avoid CSS `text-transform: uppercase` on any text that contains it (labels that do get a `.name` exception). The only other form is the lowercase "bootlab" wordmark of the logo (Bricolage 800 in Header/Footer). Older docs (`PRODUCT.md`, the business doc) still say BOOTLAB; that is historical, not a style to copy.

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
