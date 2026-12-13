import type { ReactElement } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AppsView } from '@/components/views/AppsView';
import { generateLocalizedMetadata } from '@/lib/seo';
import { Breadcrumb } from '@/components/SEO/Breadcrumb';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return generateLocalizedMetadata({
    title: t('apps.title'),
    description: t('apps.description'),
    path: '/apps',
    locale,
  });
}

export default async function AppsPage({ params }: { params: Promise<{ locale: string }> }): Promise<ReactElement> {
  const { locale }: { locale: string } = await params;
  setRequestLocale(locale);
  const nt = await getTranslations({ locale, namespace: 'Navigation' });

  return (
    <>
      <Breadcrumb
        locale={locale}
        items={[
          { name: nt('home'), item: '/' },
          { name: nt('apps'), item: '/apps' }
        ]}
      />
      <AppsView />
    </>
  );
}
