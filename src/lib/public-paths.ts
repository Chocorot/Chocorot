import { APPS } from './apps';

export const PUBLIC_PATHS: readonly string[] = [
  '/',
  '/about',
  '/portfolio',
  '/apps',
  '/websites',
  '/socials',
  ...APPS.map((app) => `/apps/${app.slug}`),
];
