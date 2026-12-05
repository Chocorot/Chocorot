'use client';

import type { ReactElement, ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Button, PixelIcon, Separator, Text } from '@chocorot/lcdesign';
import { Link } from '@/i18n/routing';
import { MorseBeeper } from '@/features/apps/morse-beeper/MorseBeeper';
import { PiDisplay } from '@/features/apps/pi-display/PiDisplay';
import { Clicker } from '@/features/apps/clicker/Clicker';
import { ColorPicker } from '@/features/apps/color-picker/ColorPicker';
import { QArtScanner } from '@/features/apps/q-art-scanner/QArtScanner';

interface AppDetailViewProps {
  slug: string;
}

function renderApp(slug: string): ReactNode {
  switch (slug) {
    case 'morse-beeper':
      return <MorseBeeper />;
    case 'pi-display':
      return <PiDisplay />;
    case 'clicker':
      return <Clicker />;
    case 'color-picker':
      return <ColorPicker />;
    case 'q-art-scanner':
      return <QArtScanner />;
    default:
      return null;
  }
}

export function AppDetailView({ slug }: AppDetailViewProps): ReactElement {
  const t = useTranslations('AppDetail');
  const appContent = renderApp(slug);
  // The page already 404s unknown slugs; this is the client-side fallback.
  if (!appContent) notFound();

  return (
    <div className="flex w-full max-w-280 flex-col gap-8">
      <div>
        <Button variant="ghost" asChild>
          <Link href="/apps">
            <PixelIcon name="arrow-left" /> {t('back')}
          </Link>
        </Button>
      </div>

      {appContent}

      <div className="flex flex-col items-center gap-4 py-8">
        <Separator variant="dotted" />
        <Text className="site-muted text-center">{t('note')}</Text>
      </div>
    </div>
  );
}
