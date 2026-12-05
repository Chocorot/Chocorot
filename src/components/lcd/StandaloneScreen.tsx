import type { ReactElement, ReactNode } from 'react';
import { LCDProvider, LCDScreen } from '@chocorot/lcdesign';
import { SITE_THEME, defaultDisplaySettings } from '@/lib/display-settings';

interface StandaloneScreenProps {
  lang: string;
  children: ReactNode;
}

/**
 * Full document for pages outside the locale layout (root 404, global error):
 * the site theme and default mode, no saved settings, centred content.
 */
export function StandaloneScreen({ lang, children }: StandaloneScreenProps): ReactElement {
  const theme = SITE_THEME;
  const { mode } = defaultDisplaySettings;
  return (
    <html lang={lang} data-lcd-theme={theme} data-lcd-mode={mode}>
      <body>
        <LCDProvider theme={theme} mode={mode}>
          <LCDScreen size="flow" label="Chocorot" className="site-screen" contentClassName="site-content">
            <main className="flex w-full grow flex-col items-center justify-center p-4">{children}</main>
          </LCDScreen>
        </LCDProvider>
      </body>
    </html>
  );
}
