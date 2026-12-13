import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { PUBLIC_PATHS } from '@/lib/public-paths';
import { languageAlternates, localizedUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PATHS.flatMap((path) => {
    const languages: Record<string, string> = languageAlternates(path);
    return routing.locales.map((locale) => ({
      url: localizedUrl(path, locale),
      alternates: { languages },
    }));
  });
}
