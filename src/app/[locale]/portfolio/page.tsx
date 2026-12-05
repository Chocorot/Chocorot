import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import { Suspense } from 'react';
import { useTranslations } from 'next-intl';
import { Spinner, Text } from '@chocorot/lcdesign';
import { Portfolio } from '@/features/portfolio/Portfolio';
import { getTranslations } from 'next-intl/server';
import { generateLocalizedMetadata } from '@/lib/seo';
import { Breadcrumb } from '@/components/SEO/Breadcrumb';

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

export default function PortfolioPage(): ReactElement {
  const t = useTranslations('Portfolio');
  const nt = useTranslations('Navigation');

  return (
    <div className="flex w-full flex-col items-center">
      <Breadcrumb 
        items={[
          { name: nt('home'), item: '/' },
          { name: nt('portfolio'), item: '/portfolio' }
        ]} 
      />
      <Suspense fallback={
        <div className="flex flex-col items-center gap-4 py-20">
          <Spinner label={t('loading_repos')} />
          <Text className="site-muted">{t('loading_repos')}</Text>
        </div>
      }>
        <Portfolio />
      </Suspense>
    </div>
  );
}
