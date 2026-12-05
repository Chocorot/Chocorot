import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Heading, Text, Window } from '@chocorot/lcdesign';
import { generateLocalizedMetadata } from '@/lib/seo';
import { Breadcrumb } from '@/components/SEO/Breadcrumb';
import { PageHeader } from '@/components/molecules/PageHeader';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return generateLocalizedMetadata({
    title: t('about.title'),
    description: t('about.description'),
    path: '/about',
    locale,
  });
}

type HobbyKey = 'piano' | 'games' | 'ai';

interface Hobby {
  labelKey: 'music' | 'gaming' | 'tech';
  valueKey: HobbyKey;
}

const hobbies: readonly Hobby[] = [
  { labelKey: 'music', valueKey: 'piano' },
  { labelKey: 'gaming', valueKey: 'games' },
  { labelKey: 'tech', valueKey: 'ai' },
];

export default function AboutPage(): ReactElement {
  const t = useTranslations('About');
  const nt = useTranslations('Navigation');

  return (
    <div className="flex w-full max-w-320 flex-col gap-10">
      <Breadcrumb
        items={[
          { name: nt('home'), item: '/' },
          { name: nt('about'), item: '/about' }
        ]}
      />
      <PageHeader title={t('title')} subtitle={t('bio')} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Window title={t('software.title')}>
          <Text>{t('software.skills')}</Text>
        </Window>

        <Window title={t('hardware.title')}>
          <Text>{t('hardware.skills')}</Text>
        </Window>

        <Window title={t('hobbies.title')} className="md:col-span-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {hobbies.map((hobby) => (
              <div key={hobby.valueKey} className="flex flex-col gap-1">
                <Heading level={3}>{t(`hobbies.labels.${hobby.labelKey}`)}</Heading>
                <Text>{t(`hobbies.${hobby.valueKey}`)}</Text>
              </div>
            ))}
          </div>
        </Window>
      </div>
    </div>
  );
}
