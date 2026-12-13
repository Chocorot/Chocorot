import React from 'react';
import type { PublicPath } from '@/lib/public-paths';
import { localizedUrl } from '@/lib/seo';
import { JsonLd } from './JsonLd';

interface BreadcrumbItem {
  name: string;
  item: PublicPath;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  locale: string;
}

/**
 * Breadcrumb component that injects JSON-LD for search engine rich results.
 * Each item uses its page's public path before the locale prefix.
 */
export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, locale }) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": localizedUrl(item.item, locale),
    })),
  };

  return <JsonLd data={jsonLd} />;
};
