'use client';

import { useEffect } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { LCDProvider, LCDScreen, Toaster } from '@chocorot/lcdesign';
import { SITE_THEME } from '@/lib/display-settings';
import { useDisplaySettings } from '@/lib/use-display-settings';

interface SiteDisplayProps {
  /** Pre-paint script; must be the screen's first child (see display-settings.ts). */
  bootScript: ReactNode;
  children: ReactNode;
}

/** The whole site is one Navy LCD screen; the mode comes from the visitor's settings. */
export function SiteDisplay({ bootScript, children }: SiteDisplayProps): ReactElement {
  const { mode } = useDisplaySettings();

  useEffect(() => {
    // Same attributes the boot script sets; <html> paints the area around the screen.
    document.documentElement.setAttribute('data-lcd-theme', SITE_THEME);
    document.documentElement.setAttribute('data-lcd-mode', mode);
  }, [mode]);

  return (
    <LCDProvider theme={SITE_THEME} mode={mode} className="site-root" suppressHydrationWarning>
      <LCDScreen
        size="flow"
        label="Chocorot"
        className="site-screen"
        contentClassName="site-content"
        suppressHydrationWarning
      >
        {bootScript}
        {children}
        <Toaster />
      </LCDScreen>
    </LCDProvider>
  );
}
