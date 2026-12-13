import type { ReactElement } from 'react';
import { getTranslations } from 'next-intl/server';
import { Card, CardBody, Heading, PixelIcon, Separator, Text } from '@chocorot/lcdesign';
import { APPS } from '@/lib/apps';
import { IntentLink } from '@/components/atoms/IntentLink';
import { PageHeader } from '@/components/molecules/PageHeader';

export async function AppsView(): Promise<ReactElement> {
  const t = await getTranslations();

  return (
    <div className="site-stack">
      <PageHeader title={t('Apps.title')} subtitle={t('Apps.subtitle')} />

      <div className="site-grid">
        {APPS.map((app) => {
          const href: string = `/apps/${app.slug}`;
          return (
            <Card key={app.id} interactive asChild>
              <IntentLink href={href}>
                <CardBody>
                  <div className="flex items-start gap-4">
                    <PixelIcon name={app.icon} className="shrink-0" />
                    <div className="flex min-w-0 grow flex-col gap-2 wrap-anywhere">
                      <Heading level={2}>{t(app.titleKey)}</Heading>
                      <Text>{t(app.descriptionKey)}</Text>
                    </div>
                    <PixelIcon name="arrow-right" className="shrink-0" />
                  </div>
                </CardBody>
              </IntentLink>
            </Card>
          );
        })}
      </div>

      <div className="flex flex-col gap-3">
        <Separator variant="dotted" />
        <Text className="site-muted">{t('Apps.coming_soon')}</Text>
      </div>
    </div>
  );
}
