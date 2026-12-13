import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['en', 'zh', 'ja'],
  defaultLocale: 'en',
  localeDetection: false,
  localeCookie: false
});

export const {Link, redirect, usePathname, useRouter} =
  createNavigation(routing);
