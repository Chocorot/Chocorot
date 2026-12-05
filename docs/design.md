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
- **Footer below the fold.** `<main>` in `src/app/[locale]/layout.tsx` is `min-h-dvh`, so on
  short pages the footer only shows after scrolling.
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
  Links are `NavLink asChild` around next-intl `Link`, with `useDebouncedPrefetch` (80 ms hover
  prefetch, `src/hooks/useDebouncedPrefetch.ts`). When the bar is narrow (under 32em, i.e.
  phones) the package's `NavBar` folds the links into its own Menu button (`menuLabel` is
  translated); there is no site-made phone menu. At the same container width
  (`@container lcd-navbar`) the Mode and Language triggers drop their text and show only
  the sun-or-moon / globe icon (`.site-nav-label`), so the bar fits on one line.
- Portfolio (`src/features/portfolio/`): `LCDesignFeature` on top (pitch, a small teaser
  `LCDScreen`, links to the showcase lcdesign.chocorot.net, GitHub and npm), then the GitHub
  repositories grid. Copy is in `Portfolio.lcdesign.*`.
- Real colour only where it is the content: the colour picker swatch and the Q-art drawing
  (true black on white, it has to scan). Both sit in an LCD frame (`.site-swatch`).

## Package
From npm: `"@chocorot/lcdesign": "^1.0.1"` (public, no token needed). It is source-only
(TS + CSS), so `next.config.ts` lists it in `transpilePackages`. To try unreleased LCDesign
changes locally, temporarily use `file:../LCDesign` and set `turbopack.root` to the parent
folder (Turbopack doesn't resolve files outside its root); never commit that.
Switching back: also delete `.next/dev` (dev only; `next build` has its own cache). The
dev server's persistent cache keeps the old root, and `npm run dev` then fails on every CSS
file with `Can't resolve 'tailwindcss' in '<parent folder>'`, respawning workers in a loop
(each prints a DEP0205 warning).

## Known
- `DEP0205 module.register() is deprecated`, printed once when dev or build starts: Next
  16.2 on Node 26 using an old Node API. Harmless; goes away with a Next update.
- Locale pages build as dynamic (`ƒ`), not static: no page calls next-intl's
  `setRequestLocale`, so next-intl reads request headers. This predates the LCD change.
