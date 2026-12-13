import { APPS } from './apps';

export type PublicPath = `/${string}`;

export const PUBLIC_PATHS: readonly PublicPath[] = [
  '/',
  '/about',
  '/portfolio',
  '/apps',
  '/websites',
  '/socials',
  ...APPS.map((app): PublicPath => `/apps/${app.slug}`),
];
