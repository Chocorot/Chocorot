import type { ReactElement, ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { Button, PixelIcon, Separator, Text } from '@chocorot/lcdesign';
import { IntentLink } from '@/components/atoms/IntentLink';

interface AppDetailViewProps {
  children: ReactNode;
}

export async function AppDetailView({ children }: AppDetailViewProps): Promise<ReactElement> {
  const t = await getTranslations('AppDetail');

  return (
    <div className="site-stack">
      <div>
        <Button variant="ghost" asChild className="site-touch">
          <IntentLink href="/apps">
            <PixelIcon name="arrow-left" /> {t('back')}
          </IntentLink>
        </Button>
      </div>
      {children}
      <div className="flex flex-col gap-3">
        <Separator variant="dotted" />
        <Text className="site-muted">{t('note')}</Text>
      </div>
    </div>
  );
}
