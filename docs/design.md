# Design: the LCD look

The whole site is drawn with [`@chocorot/lcdesign`](https://www.npmjs.com/package/@chocorot/lcdesign) (LCDesign): an
STN LCD panel with 1-bit Mac UI, two colours per theme, Monocraft type.
Its rules are in `node_modules/@chocorot/lcdesign/docs/design-rules.md` (shipped with the package); read them before any visual change.

## How it is wired
- **One screen.** `src/components/lcd/SiteDisplay.tsx` wraps every locale page in
  `LCDProvider` + `LCDScreen size="flow"` (dot grid, ghost pixels) and mounts the `Toaster`.
- **Pixel size.** CSS, not JS (`.site-screen` in `src/styles/globals.css`): 1 LCD pixel = 2 px
  on phones, 3 px from 900 px wide. The dot grid only shows at 3+ px (package rule), so phones
  have no grid.
- **Theme and mode.** Visitor's choice in the nav's Display menu (phones: Menu). Default Blue,
  system mode (`defaultDisplaySettings` in `src/lib/display-settings.ts`). Saved in
  `localStorage` under `chocorot:display`; `src/lib/use-display-settings.ts` is the store.
- **No wrong-colour flash.** Pages are server-rendered with the default theme. An inline
  script (`displayBootScript`, rendered by `DisplayBootScript` as the screen's first child)
  puts the saved theme on `<html>`, the screen and the provider while the HTML is parsed;
  both divs have `suppressHydrationWarning`. Keep the script's ids and defaults generated from
  the same constants (they are).
- **Outside the locale layout** (`src/app/not-found.tsx`, `global-error.tsx`, `auth-demo`):
  `StandaloneScreen` gives them their own `<html>` with the default theme. English only.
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
- Nav links: `NavLink asChild` around next-intl `Link`, with `useDebouncedPrefetch`
  (80 ms hover prefetch, `src/hooks/useDebouncedPrefetch.ts`).
- Real colour only where it is the content: the colour picker swatch and the Q-art drawing
  (true black on white, it has to scan). Both sit in an LCD frame (`.site-swatch`).

## Package
From npm: `"@chocorot/lcdesign": "^1.0.0"` (public, no token needed). It is source-only
(TS + CSS), so `next.config.ts` lists it in `transpilePackages`. To try unreleased LCDesign
changes locally, temporarily use `file:../LCDesign` and set `turbopack.root` to the parent
folder (Turbopack doesn't resolve files outside its root); never commit that.

## Known
- Dev only: switching language logs "Encountered a script tag while rendering React
  component". The locale layout remounts on the client and React creates the boot script
  without running it; the theme is already in memory then, so nothing is wrong.
- Locale pages build as dynamic (`ƒ`), not static: no page calls next-intl's
  `setRequestLocale`, so next-intl reads request headers. This predates the LCD change.
