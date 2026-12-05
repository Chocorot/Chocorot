import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Button, Heading, PixelIcon, Text } from '@chocorot/lcdesign';
import { Link } from '@/i18n/routing';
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

export default function HomePage(): ReactElement {
  const t = useTranslations('Index');
  const nt = useTranslations('Navigation');

  return (
    <section className="flex w-full max-w-240 grow flex-col items-center justify-center gap-8 py-16 text-center">
      <div className="flex flex-col items-center gap-4">
        <Heading level={1}>{t('title')}</Heading>
        <Text className="site-muted">{t('subtitle')}</Text>
        <Text>{t('hero.subtitle')}</Text>
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        <Button variant="primary" isDefault asChild>
          <Link href="/portfolio">
            {nt('portfolio')} <PixelIcon name="arrow-right" />
          </Link>
        </Button>
        <Button asChild>
          <Link href="/about">{nt('about')}</Link>
        </Button>
      </div>
    </section>
  );
}
