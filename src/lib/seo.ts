import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';
import type { PublicPath } from '@/lib/public-paths';

export const SITE_ORIGIN: string = 'https://www.chocorot.net';
export const SITE_NAME: string = 'Chocorot';

const OPEN_GRAPH_LOCALES: Readonly<Record<string, string>> = {
  en: 'en_US',
  zh: 'zh_CN',
  ja: 'ja_JP',
};

interface MetadataOptions {
  title: string;
  description: string;
  path: PublicPath;
  locale: string;
}

export function localizedUrl(path: PublicPath, locale: string): string {
  return `${SITE_ORIGIN}/${locale}${path === '/' ? '' : path}`;
}

export function languageAlternates(path: PublicPath): Record<string, string> {
  return {
    ...Object.fromEntries(routing.locales.map((locale) => [locale, localizedUrl(path, locale)])),
    'x-default': localizedUrl(path, routing.defaultLocale),
  };
}

export function generateLocalizedMetadata({ title, description, path, locale }: MetadataOptions): Metadata {
  const canonical: string = localizedUrl(path, locale);
  const imageUrl: string = `${SITE_ORIGIN}/og-image.jpg`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages: languageAlternates(path) },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      images: [{ url: imageUrl, width: 1200, height: 630, type: 'image/jpeg', alt: SITE_NAME }],
      locale: OPEN_GRAPH_LOCALES[locale],
      alternateLocale: routing.locales.filter((language) => language !== locale).map((language) => OPEN_GRAPH_LOCALES[language]),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: imageUrl, alt: SITE_NAME }],
      creator: '@Chocorot',
    },
  };
}
