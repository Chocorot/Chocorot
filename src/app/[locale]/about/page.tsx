import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Button, Heading, PixelIcon, Text, Window } from '@chocorot/lcdesign';
import { generateLocalizedMetadata, localizedUrl, SITE_NAME, SITE_ORIGIN } from '@/lib/seo';
import { socialLinks } from '@/lib/social-links';
import { IntentLink } from '@/components/atoms/IntentLink';
import { Breadcrumb } from '@/components/SEO/Breadcrumb';
import { JsonLd } from '@/components/SEO/JsonLd';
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

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }): Promise<ReactElement> {
  const { locale }: { locale: string } = await params;
  setRequestLocale(locale);
  const [t, nt] = await Promise.all([getTranslations('About'), getTranslations('Navigation')]);

  return (
    <div className="site-stack">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url: localizedUrl('/about', locale),
          inLanguage: locale,
          mainEntity: {
            '@type': 'Person',
            '@id': `${SITE_ORIGIN}/#person`,
            name: SITE_NAME,
            description: t('bio'),
            sameAs: socialLinks.filter((link) => link.platform !== 'discord').map((link) => link.href),
          },
        }}
      />
      <Breadcrumb
        locale={locale}
        items={[
          { name: nt('home'), item: '/' },
          { name: nt('about'), item: '/about' }
        ]}
      />
      <PageHeader title={t('title')} subtitle={t('bio')} />

      <div className="site-grid">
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
      <div>
        <Button asChild className="site-touch">
          <IntentLink href="/websites">
            {nt('websites')} <PixelIcon name="arrow-right" />
          </IntentLink>
        </Button>
      </div>
    </div>
  );
}
