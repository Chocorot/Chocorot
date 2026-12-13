import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import { Portfolio } from '@/features/portfolio/Portfolio';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { generateLocalizedMetadata } from '@/lib/seo';
import { Breadcrumb } from '@/components/SEO/Breadcrumb';

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return generateLocalizedMetadata({
    title: t('portfolio.title'),
    description: t('portfolio.description'),
    path: '/portfolio',
    locale,
  });
}

export default async function PortfolioPage({ params }: { params: Promise<{ locale: string }> }): Promise<ReactElement> {
  const { locale }: { locale: string } = await params;
  setRequestLocale(locale);
  const nt = await getTranslations('Navigation');

  return (
    <>
      <Breadcrumb
        locale={locale}
        items={[
          { name: nt('home'), item: '/' },
          { name: nt('portfolio'), item: '/portfolio' }
        ]}
      />
      <Portfolio />
    </>
  );
}
