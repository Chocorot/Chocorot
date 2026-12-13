import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import type { AbstractIntlMessages } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { Heading } from '@chocorot/lcdesign';
import { APPS } from '@/lib/apps';
import { AppDetailView } from '@/components/views/AppDetailView';
import { AppTool } from '@/components/views/AppTool';
import { IntlProvider } from '@/components/Providers';
import { generateLocalizedMetadata } from '@/lib/seo';
import { Breadcrumb } from '@/components/SEO/Breadcrumb';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return APPS.flatMap((app) => 
    routing.locales.map((locale) => ({
      locale,
      slug: app.slug
    }))
  );
}

export const dynamicParams = false;

interface AppPageProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export async function generateMetadata({ params }: AppPageProps): Promise<Metadata> {
  const { locale, slug }: Awaited<AppPageProps['params']> = await params;
  const app = APPS.find((a) => a.slug === slug);
  
  if (!app) notFound();

  const t = await getTranslations({ locale, namespace: 'Metadata.appDetails' });

  return generateLocalizedMetadata({
    title: t(`${app.slug}.title`),
    description: t(`${app.slug}.description`),
    path: `/apps/${slug}`,
    locale,
  });
}

export default async function AppPage({ params }: AppPageProps): Promise<ReactElement> {
  const { locale, slug }: Awaited<AppPageProps['params']> = await params;
  
  const appMetadata = APPS.find((a) => a.slug === slug);
  if (!appMetadata) {
    notFound();
  }

  setRequestLocale(locale);
  const [messages, t] = await Promise.all([getMessages(), getTranslations()]);
  const appTitle: string = t(appMetadata.titleKey);
  const appMessages: AbstractIntlMessages = {
    Common: messages.Common,
    Apps: {
      [appMetadata.messagesKey]: (messages.Apps as AbstractIntlMessages)[appMetadata.messagesKey],
      [appMetadata.titleKey.slice('Apps.'.length)]: appTitle,
    },
  };

  return (
    <>
      <Breadcrumb
        locale={locale}
        items={[
          { name: t('Navigation.home'), item: '/' },
          { name: t('Navigation.apps'), item: '/apps' },
          { name: appTitle, item: `/apps/${slug}` }
        ]}
      />
      <Heading level={1} className="sr-only">{appTitle}</Heading>
      <AppDetailView>
        <IntlProvider locale={locale} messages={appMessages} timeZone="Asia/Kuala_Lumpur">
          <AppTool slug={appMetadata.slug} />
        </IntlProvider>
      </AppDetailView>
    </>
  );
}
