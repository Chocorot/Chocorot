'use client';

import type { ReactElement } from 'react';
import { useTranslations } from 'next-intl';
import { Card, CardBody, Heading, PixelIcon, Separator, Text } from '@chocorot/lcdesign';
import { Link } from '@/i18n/routing';
import { APPS } from '@/lib/apps';
import { useDebouncedPrefetch } from '@/hooks/useDebouncedPrefetch';
import { PageHeader } from '@/components/molecules/PageHeader';

export function AppsView(): ReactElement {
  const t = useTranslations();
  const { startPrefetch, cancelPrefetch } = useDebouncedPrefetch();

  return (
    <div className="flex w-full max-w-320 flex-col gap-10">
      <PageHeader title={t('Apps.title')} subtitle={t('Apps.subtitle')} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {APPS.map((app) => {
          const href = `/apps/${app.slug}`;
          return (
            <Card key={app.id} interactive asChild>
              <Link href={href} onMouseEnter={() => startPrefetch(href)} onMouseLeave={cancelPrefetch}>
                <CardBody>
                  <div className="flex items-start gap-4">
                    <PixelIcon name={app.icon} />
                    <div className="flex grow flex-col gap-2">
                      <Heading level={2}>{t(app.titleKey)}</Heading>
                      <Text>{t(app.descriptionKey)}</Text>
                    </div>
                    <PixelIcon name="arrow-right" />
                  </div>
                </CardBody>
              </Link>
            </Card>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-4">
        <Separator variant="dotted" />
        <Text className="site-muted">{t('Apps.coming_soon')}</Text>
      </div>
    </div>
  );
}
