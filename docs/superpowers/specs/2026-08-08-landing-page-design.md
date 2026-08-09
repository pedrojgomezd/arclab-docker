# Landing page — Arclab (dev/web/AI automation studio)

**Date:** 2026-08-08
**Status:** Approved for planning

## Purpose

Replace the default `create-next-app` starter page with a single-page marketing
landing site for a software studio that sells three services: app
development, web development, and AI-powered automation. The page must feel
simple, elegant, sell (persuasive copy + clear CTA), and include tasteful
animation — without adding runtime dependencies beyond what's already
installed (Next 16, React 19, Tailwind v4).

## Non-goals

- No real backend/contact-form submission logic (the contact/CTA is a link to
  a placeholder scheduling URL, not a working form handler).
- No CMS or i18n — content is Spanish-only, hardcoded in a data file.
- No new npm dependencies (no animation libraries, no icon packages — use
  inline SVG for icons).
- No additional routes — everything lives on `/`.

## Brand placeholder

- Name: **Arclab** (placeholder — copy is written so a find/replace of the
  string "Arclab" is sufficient to rebrand).
- Scheduling CTA target: placeholder URL `https://cal.com/arclab/intro`.

## Architecture

Following the App Router conventions in
`node_modules/next/dist/docs/01-app/01-getting-started/02-project-structure.md`:

```
app/
  page.tsx                 # composes all sections, server component
  layout.tsx                # updated metadata (title/description) for the brand
  globals.css                # theme tokens + keyframes + view-transition/reduced-motion CSS
  _components/
    nav.tsx                 # sticky header, client component (mobile menu state)
    hero.tsx                 # server component; animated blobs are pure CSS
    reveal.tsx               # client component: IntersectionObserver scroll-reveal wrapper
    logo-marquee.tsx          # server component, CSS-only marquee
    services.tsx              # server component
    process.tsx               # server component
    testimonials.tsx           # server component
    faq.tsx                    # client component (accordion needs open/close state)
    cta.tsx                     # server component, final CTA band
    footer.tsx                   # server component
  _lib/
    content.ts                  # all copy: services, process steps, testimonials, faq entries, nav links
```

Rationale: `_components` and `_lib` are private folders (underscore prefix),
so they opt out of routing per Next's convention, keeping them safely
colocated in `app/`. Splitting by section keeps each file small and focused,
and keeps `page.tsx` a readable table of contents. Copy lives in `content.ts`
so text edits don't require touching JSX/layout code.

Only `nav.tsx`, `reveal.tsx`, and `faq.tsx` need `"use client"` (they hold
interactive state or use browser-only APIs). Everything else stays a server
component — no unnecessary client JS.

## Animation approach

No animation library is added. Three techniques, all native:

1. **Scroll reveal** — `reveal.tsx` is a small client component that wraps
   children, uses `IntersectionObserver` to add a `.is-visible` class on
   first intersection (`threshold: 0.15`), and unobserves after firing (no
   re-triggering on scroll-back, keeps it cheap). Sections opt in by wrapping
   their content in `<Reveal>`. CSS handles the actual fade/translate via a
   `.reveal` class transitioning `opacity`/`transform`, gated behind
   `@media (prefers-reduced-motion: no-preference)` so users with reduced
   motion get instant appearance instead of an animated one.
2. **Hero background** — two/three blurred gradient blobs (`div`s with
   `background: radial-gradient(...)`, `filter: blur(...)`) animated with a
   slow CSS `@keyframes` (position/scale drift, ~18–24s loop), positioned
   `absolute` behind the hero content (`z-index` below text, `overflow-hidden`
   on the section).
3. **Micro-interactions** — CSS-only hover states: service cards lift
   (`translateY` + shadow/glow) on hover, nav CTA has a subtle scale on
   hover, logo strip scrolls via a CSS `@keyframes` marquee
   (`translateX` loop, duplicated content for seamless wrap), FAQ accordion
   animates `grid-template-rows` (0fr → 1fr) for a smooth height transition
   without JS measuring.

All animations respect `prefers-reduced-motion: reduce` (durations dropped to
~0 / transforms skipped), consistent with the pattern already documented in
`node_modules/next/dist/docs/01-app/02-guides/view-transitions.md`.

## Visual design

- **Theme:** dark. Background `zinc-950`/near-black, text `zinc-50`/`zinc-300`
  for body copy.
- **Accent colors:** primary accent an electric indigo/violet (`#6d5efc`
  range) for links, highlights, primary buttons; secondary accent a lime/
  emerald (`#a3ff5e`-ish) used sparingly (badges, small highlights, gradient
  stop) for contrast so it doesn't read as "just another purple SaaS site."
- **Typography:** existing Geist Sans/Mono (already wired in `layout.tsx`).
  Large, bold headlines (`text-5xl`–`text-7xl` on desktop), generous
  whitespace, tight max-widths on paragraph text for readability.
- **Buttons:** primary = filled accent, pill-shaped; secondary = outlined/
  ghost.
- Implemented via Tailwind v4 utility classes plus a handful of `@theme` CSS
  variables in `globals.css` for the accent colors and animation durations,
  matching the pattern already used in the existing `globals.css`
  (`@theme inline { --color-background: ... }`).

## Sections (in order) and content

1. **Nav** (`nav.tsx`, client): sticky, translucent/blurred background on
   scroll, logo/wordmark "Arclab", anchor links (Servicios, Proceso,
   Testimonios, FAQ), primary button "Agendar llamada" → scheduling URL.
   Mobile: hamburger toggles a simple dropdown/panel (local `useState`).
2. **Hero** (`hero.tsx`): eyebrow label (e.g. "Apps · Web · Automatización IA"),
   headline ("Convertimos ideas en producto" or similar sales-forward line),
   supporting subheadline, two CTAs (primary "Agendar una llamada" → cal
   link, secondary "Ver servicios" → `#servicios` anchor), animated gradient
   blobs behind the content.
3. **Logo marquee** (`logo-marquee.tsx`): "Empresas que confían en nosotros"
   label + an infinitely-scrolling row of 6–8 placeholder wordmark logos
   (plain text/SVG wordmarks, not real logos, styled as monochrome).
4. **Servicios** (`services.tsx`, id="servicios"): section heading + 3 cards
   (Apps, Web, Automatización con IA), each with an inline SVG icon, a title,
   a 1–2 sentence description, and 3 bullet capabilities. Cards wrapped in
   `<Reveal>` with staggered delay.
5. **Proceso** (`process.tsx`, id="proceso"): section heading + 4-step
   numbered timeline (Descubrimiento → Diseño → Desarrollo → Lanzamiento y
   soporte), each with a short description.
6. **Testimonios** (`testimonials.tsx`, id="testimonios"): section heading +
   3 quote cards with placeholder name/role/company.
7. **FAQ** (`faq.tsx`, id="faq", client): section heading + accordion of 5–6
   Q&A pairs (precio, tiempos de entrega, stack tecnológico, soporte
   post-lanzamiento, cómo empezamos). Single-open-at-a-time accordion using
   local state.
8. **CTA final** (`cta.tsx`): full-width highlighted band, short closing
   sales line, primary "Agendar una llamada" button.
9. **Footer** (`footer.tsx`): wordmark, short tagline, anchor link list,
   placeholder social links, copyright line with current year
   (`new Date().getFullYear()`).

## Metadata

Update `app/layout.tsx` metadata (`title`, `description`) to reflect the
Arclab brand and a sales-oriented description, since it currently still says
"Create Next App".

## Testing / verification

No automated tests exist in this project and none are being added (it's a
static marketing page with no business logic to unit test). Verification is:

- `npm run lint` passes.
- `npm run build` succeeds (confirms no type errors, valid RSC boundaries for
  the client components).
- Manual check via `next dev`: page renders, scroll-reveal triggers, FAQ
  accordion opens/closes, mobile nav toggles, reduced-motion media query
  verified by toggling the OS/browser setting or DevTools emulation.

## Open assumptions

- Real logos, testimonials, and pricing are not available — this spec uses
  clearly-placeholder content (generic company names, generic
  names/roles/quotes) written so it's obvious what to swap later, not
  fabricated as if real.
- No pricing section was requested, so pricing is not included in the page.
