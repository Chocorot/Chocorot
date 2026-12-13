import { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { PUBLIC_PATHS } from '@/lib/public-paths';

const BASE_URL = 'https://www.chocorot.net';

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = routing.locales;
  
  const sitemapEntries: MetadataRoute.Sitemap = [];

  PUBLIC_PATHS.forEach((publicPath) => {
    const path: string = publicPath === '/' ? '' : publicPath;
    locales.forEach((locale) => {
      const url = `${BASE_URL}/${locale}${path}`;
      
      const languages = locales.reduce((acc, l) => {
        acc[l] = `${BASE_URL}/${l}${path}`;
        return acc;
      }, {} as Record<string, string>);
      
      // Add x-default
      languages['x-default'] = `${BASE_URL}/${routing.defaultLocale}${path}`;

      sitemapEntries.push({
        url: url,
        lastModified: new Date(),
        changeFrequency: path === '' ? 'daily' : 'weekly',
        priority: path === '' ? 1 : path.startsWith('/apps') ? 0.7 : 0.8,
        alternates: {
          languages: languages,
        },
      });
    });
  });

  return sitemapEntries;
}
