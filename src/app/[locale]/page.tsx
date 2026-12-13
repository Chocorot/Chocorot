import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Button, Heading, PixelIcon, Text, Window } from '@chocorot/lcdesign';
import { IntentLink } from '@/components/atoms/IntentLink';
import { generateLocalizedMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return generateLocalizedMetadata({
    title: t('home.title'),
    description: t('home.description'),
    path: '',
    locale,
  });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }): Promise<ReactElement> {
  const { locale }: { locale: string } = await params;
  setRequestLocale(locale);
  const [t, nt] = await Promise.all([
    getTranslations('Index'),
    getTranslations('Navigation'),
  ]);

  return (
    <Window title={nt('home')}>
      <div className="flex flex-col gap-6 px-2 py-4 md:flex-row md:items-center md:justify-between md:gap-10 md:p-8">
        <div className="flex min-w-0 max-w-176 flex-col gap-3">
          <Heading level={1}>{t('title')}</Heading>
          <Text className="site-muted">{t('subtitle')}</Text>
          <Text>{t('hero.subtitle')}</Text>
        </div>
        <div className="flex flex-wrap items-start gap-4 md:shrink-0 lg:flex-nowrap">
          <Button variant="primary" isDefault asChild className="site-touch">
            <IntentLink href="/portfolio" warmOnTouch>
              {nt('portfolio')} <PixelIcon name="arrow-right" />
            </IntentLink>
          </Button>
          <Button asChild className="site-touch">
            <IntentLink href="/about">{nt('about')}</IntentLink>
          </Button>
        </div>
      </div>
    </Window>
  );
}
