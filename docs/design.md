# Design: the LCD look

The whole site is drawn with [`@chocorot/lcdesign`](https://www.npmjs.com/package/@chocorot/lcdesign) (LCDesign): an
STN LCD panel with 1-bit Mac UI, two colours (the Navy theme), Monocraft type.
Its rules are in `node_modules/@chocorot/lcdesign/docs/design-rules.md` (shipped with the package); read them before any visual change.

## How it is wired
- **One screen.** `src/components/lcd/SiteDisplay.tsx` wraps every locale page in
  `LCDProvider` + `LCDScreen size="flow"` (dot grid, ghost pixels) and mounts the `Toaster`.
- **Pixel size.** CSS, not JS (`.site-screen` in `src/styles/globals.css`): 1 LCD pixel = 2 px
  on phones, 3 px from 900 px wide. The dot grid only shows at 3+ px (package rule), so phones
  have no grid.
- **Theme and mode.** The theme is always Navy (`SITE_THEME` in
  `src/lib/display-settings.ts`); there is no theme picker. Visitors only choose the mode
  (light / dark / system, default system) in the nav's Mode menu. Only the mode is saved, in
  `localStorage` under `chocorot:display`; an old saved theme is ignored.
  `src/lib/use-display-settings.ts` is the store.
- **No wrong-colour flash.** Pages are server-rendered in the default mode. An inline
  script (`displayBootScript`, rendered by `DisplayBootScript` as the screen's first child)
  puts Navy and the saved mode on `<html>`, the screen and the provider while the HTML is
  parsed; both divs have `suppressHydrationWarning`. Keep the script's values generated from
  the same constants (they are).
- **Boot script only in server HTML.** `DisplayBootScript` renders the `<script>` on the
  server and during hydration, and nothing on a later client mount
  (`useSyncExternalStore` with a server snapshot of `true`). Switching language remounts the
  locale layout on the client; a client-created `<script>` never runs and React warns
  ("Encountered a script tag"). The mode is already in memory then, so no script is needed.
- **Shared layout.** The navigation, main content, and footer share a centered content width.
  The shell fills the viewport as a flex column so the footer sits at the bottom of short
  pages and follows the content on longer pages. Home uses a single compact `Window`.
  Directory pages share left-aligned headings and one-column card grids on phones. Two
  columns start at 768 CSS px. At 1200 CSS px, the frame widens and the grids gain more
  space between cards. The repository grid adds a third column at the same width.
- **Outside the locale layout** (`src/app/not-found.tsx`, `global-error.tsx`, `auth-demo`):
  `StandaloneScreen` gives them their own `<html>`, Navy in the default mode. English only.
- **Font.** Comes from the package's CSS (subset Monocraft). The locale layout preloads
  `Monocraft-core.woff2` with `preload()` from `react-dom`. No `next/font`, no `public/fonts`.
  CJK text falls back to the system font (Monocraft has no CJK glyphs).

## Writing UI
- Use package components: `Heading` (levels 1-3 are the only sizes), `Text`, `Window`, `Card`,
  `Button` (`asChild` around next-intl `Link` or `<a>`), `PixelIcon`, `Alert`, `Dialog`, `toast()`.
  No lucide / react-icons, no framer-motion, no Tailwind colours or font sizes.
- **Tailwind is for layout only** (flex, grid, gap, breakpoints, widths). Its spacing scale is
  the LCD pixel (`@theme inline { --spacing: var(--lcd-px) }`), so `p-4` = 4 LCD pixels and
  `max-w-320` = 320 LCD pixels. lcd.css is unlayered and beats Tailwind utilities: don't put
  Tailwind classes on a package component for a property it styles (wrap it instead).
- Muted text: `className="site-muted"` (the theme's 65% ink).
- Nav (`src/components/molecules/Navbar.tsx`): brand | page links (Home, Portfolio, About,
  Apps, Socials) | Mode + Language menus. The Mode trigger shows the current mode's icon
  (sun, moon for dark; system shows the sun).
  The site switches to the package's built-in Menu at 42em of navbar width. Above that
  threshold on desktop, the brand and settings sit on either side of the page links,
  which have their own gaps and larger click areas. The settings group has a dotted
  divider. On 3 px displays, settings labels appear at 50em so narrower windows can show
  the five page links with icon-only settings. Coarse pointers get larger touch targets.
- Portfolio (`src/features/portfolio/`): `LCDesignFeature` on top (pitch, a small teaser
  `LCDScreen`, links to the showcase lcdesign.chocorot.net, GitHub and npm), then the GitHub
  repositories grid. Links precede the teaser in reading order. The teaser uses a
  nested flow screen so its height comes from server-rendered content. Copy is in
  `Portfolio.lcdesign.*`.
- Real colour only where it is the content: the colour picker swatch and the Q-art drawing
  (true black on white, it has to scan). Both sit in an LCD frame (`.site-swatch`).
  The QR version uses the package's native `Select` so every version fits on small screens.

## Package
From npm: `"@chocorot/lcdesign": "^1.0.3"` (public, no token needed). It is source-only
(TS + CSS), so `next.config.ts` lists it in `transpilePackages`. To try unreleased LCDesign
changes locally, temporarily use `file:../LCDesign` and set `turbopack.root` to the parent
folder (Turbopack doesn't resolve files outside its root); never commit that.
Switching back: also delete `.next/dev` (dev only; `next build` has its own cache). The
dev server's persistent cache keeps the old root, and `npm run dev` then fails on every CSS
file with `Can't resolve 'tailwindcss' in '<parent folder>'`, respawning workers in a loop
(each prints a DEP0205 warning).

## Rendering, cache, and navigation

- The 33 public pages are prerendered. The locale comes from validated route params
  and `setRequestLocale`; Portfolio refreshes on the server hourly. Its GitHub request
  times out after five seconds and the page still shows the featured project if GitHub
  is unavailable.
- `src/lib/public-paths.ts` drives the sitemap, English redirects, and Firebase cache
  allowlist. The English, Chinese, and Japanese URLs remain canonical. Unprefixed public
  URLs permanently redirect to English. Unmatched paths under a supported locale
  internally rewrite to its prerendered 404 so Next's static parameter guard can serve
  the localized error. Other unknown paths use the standalone 404.
- The public pages send `public, max-age=0, s-maxage=300` so eligible responses can
  be cached by Firebase App Hosting for five minutes. Next owns the hashed asset
  headers and the `Vary` headers for HTML and router responses. Keep the router's
  `_rsc` query parameter when checking or configuring cache keys.
- `IntentLink` prefetches after 80 ms of hover or keyboard focus. On touch, Home can
  prefetch its Portfolio action two seconds after load during an idle callback. Prefetch
  respects Save-Data and skips 3G and slower when the browser exposes network information.
- Site-wide client translations cover navigation and errors. Individual tools get their
  own messages and JS chunks. Firebase Auth is scoped to `/auth-demo`.
- A Lighthouse trace showed that the pi card's Greek glyph pulled the full Monocraft
  font into the English Apps page. Its description spells out pi so the index can
  use the existing core font subset.

## Performance checks

Run `npm run build` and `npm run start` to benchmark the production server. Run the following
three times for each of `/en`, `/en/portfolio`, `/en/apps`, and `/en/apps/q-art-scanner`, with
the same Chrome version and settings on each build:

```sh
npx --yes lighthouse@13.8.0 http://localhost:3000/en --only-categories=performance --chrome-flags="--headless" --output=json --output-path=./report.json
```

Keep reports outside the repo or rename the output for each run. Compare median score, LCP,
CLS, server response time, and script transfer. In a production browser session, check the
network waterfall for route payloads before and after hover, focus, or touch on Home. After a
Firebase rollout, issue repeated GETs for the same localized URL and check `Cache-Control`,
`Vary`, and `Age` (when available), plus the corresponding HTML and router response types.
Use Search Console field data for INP when the site has enough real-user traffic.

See [Search and link previews](seo.md) for the metadata and sitemap checks.

## Known
- `DEP0205 module.register() is deprecated`, printed once when dev or build starts: Next
  16.2 on Node 26 using an old Node API. Harmless; goes away with a Next update.
