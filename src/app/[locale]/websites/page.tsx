import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Button, PixelIcon, Text, Window } from '@chocorot/lcdesign';
import { generateLocalizedMetadata } from '@/lib/seo';
import { Breadcrumb } from '@/components/SEO/Breadcrumb';
import { PageHeader } from '@/components/molecules/PageHeader';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return generateLocalizedMetadata({
    title: t('websites.title'),
    description: t('websites.description'),
    path: '/websites',
    locale,
  });
}

interface Website {
  key: 'naic' | 'echo';
  domain: string;
}

const websites: readonly Website[] = [
  { key: 'naic', domain: 'naic.chocorot.net' },
  { key: 'echo', domain: 'bot.chocorot.net' },
];

export default function WebsitesPage(): ReactElement {
  const t = useTranslations('Websites');
  const nt = useTranslations('Navigation');

  return (
    <div className="flex w-full max-w-320 flex-col gap-10">
      <Breadcrumb
        items={[
          { name: nt('home'), item: '/' },
          { name: nt('websites'), item: '/websites' }
        ]}
      />
      <PageHeader title={t('title')} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {websites.map((website) => (
          <Window key={website.key} title={t(`${website.key}.name`)}>
            <div className="flex h-full flex-col gap-4">
              <Text className="site-muted">{website.domain}</Text>
              <Text>{t(`${website.key}.description`)}</Text>
              <div className="mt-auto">
                <Button variant="primary" asChild>
                  <a href={`http://${website.domain}`} target="_blank" rel="noopener noreferrer">
                    {t('visit')} <PixelIcon name="external" />
                  </a>
                </Button>
              </div>
            </div>
          </Window>
        ))}
      </div>
    </div>
  );
}
