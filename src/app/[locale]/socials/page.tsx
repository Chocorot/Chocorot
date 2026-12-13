import type { ReactElement } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { SocialsView } from '@/components/views/SocialsView';
import { generateLocalizedMetadata } from '@/lib/seo';
import { Breadcrumb } from '@/components/SEO/Breadcrumb';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return generateLocalizedMetadata({
    title: t('socials.title'),
    description: t('socials.description'),
    path: '/socials',
    locale,
  });
}

export default async function SocialsPage({ params }: { params: Promise<{ locale: string }> }): Promise<ReactElement> {
  const { locale }: { locale: string } = await params;
  setRequestLocale(locale);
  const nt = await getTranslations({ locale, namespace: 'Navigation' });

  return (
    <>
      <Breadcrumb
        locale={locale}
        items={[
          { name: nt('home'), item: '/' },
          { name: nt('socials'), item: '/socials' }
        ]}
      />
      <SocialsView />
    </>
  );
}
