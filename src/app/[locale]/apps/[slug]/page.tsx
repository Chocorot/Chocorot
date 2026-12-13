import { notFound } from 'next/navigation';
import type { ReactElement } from 'react';
import type { AbstractIntlMessages } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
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

export async function generateMetadata({ params }: AppPageProps) {
  const { locale, slug } = await params;
  const app = APPS.find((a) => a.slug === slug);
  
  if (!app) return {};

  const t = await getTranslations({ locale });
  const title = t(app.titleKey);
  const description = t(app.descriptionKey);

  return generateLocalizedMetadata({
    title: `${title} | Apps`,
    description: description,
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
  const appMessages: AbstractIntlMessages = {
    Common: messages.Common,
    Apps: {
      [appMetadata.messagesKey]: (messages.Apps as AbstractIntlMessages)[appMetadata.messagesKey],
      [appMetadata.titleKey.slice('Apps.'.length)]: t(appMetadata.titleKey),
    },
  };

  return (
    <>
      <Breadcrumb
        locale={locale}
        items={[
          { name: t('Navigation.home'), item: '/' },
          { name: t('Navigation.apps'), item: '/apps' },
          { name: t(appMetadata.titleKey), item: `/apps/${slug}` }
        ]}
      />
      <AppDetailView>
        <IntlProvider locale={locale} messages={appMessages} timeZone="Asia/Kuala_Lumpur">
          <AppTool slug={appMetadata.slug} />
        </IntlProvider>
      </AppDetailView>
    </>
  );
}
