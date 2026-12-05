'use client';

import type { ReactElement } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  NavBar,
  NavBrand,
  NavLink,
  PixelIcon,
} from '@chocorot/lcdesign';
import type { LCDMode, PixelIconName } from '@chocorot/lcdesign';
import { Link, usePathname, useRouter } from '@/i18n/routing';
import { routing } from '@/i18n/routing';
import { displayModes } from '@/lib/display-settings';
import { updateDisplaySettings, useDisplaySettings } from '@/lib/use-display-settings';
import { useDebouncedPrefetch } from '@/hooks/useDebouncedPrefetch';
import { ChoiceItem } from '@/components/lcd/ChoiceItem';

type PageKey = 'home' | 'about' | 'apps' | 'portfolio' | 'socials';

interface SitePage {
  href: string;
  key: PageKey;
}

const sitePages: readonly SitePage[] = [
  { href: '/', key: 'home' },
  { href: '/portfolio', key: 'portfolio' },
  { href: '/about', key: 'about' },
  { href: '/apps', key: 'apps' },
  { href: '/socials', key: 'socials' },
];

/** Icon on the Mode trigger for the current choice (system follows the OS, shown as a sun). */
const modeIcons: Record<LCDMode, PixelIconName> = {
  light: 'sun',
  dark: 'moon',
  system: 'sun',
};

/** Language names are written in their own language, so they are not translated. */
const languageNames: Record<(typeof routing.locales)[number], string> = {
  en: 'English',
  zh: '中文',
  ja: '日本語',
};

function isCurrentPage(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

function ModeItems(): ReactElement {
  const t = useTranslations('Navigation.modes');
  const { mode } = useDisplaySettings();
  return (
    <>
      {displayModes.map((option) => (
        <ChoiceItem key={option} isCurrent={option === mode} onSelect={() => updateDisplaySettings({ mode: option })}>
          {t(option)}
        </ChoiceItem>
      ))}
    </>
  );
}

function LanguageItems(): ReactElement {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  return (
    <>
      {routing.locales.map((code) => (
        <ChoiceItem key={code} isCurrent={code === locale} onSelect={() => router.replace(pathname, { locale: code })}>
          {languageNames[code]}
        </ChoiceItem>
      ))}
    </>
  );
}

function ModeMenu(): ReactElement {
  const t = useTranslations('Navigation');
  const { mode } = useDisplaySettings();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="lcd-menubar__trigger" aria-label={t('mode')}>
        <PixelIcon name={modeIcons[mode]} />
        <span className="site-nav-label"> {t('mode')}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <ModeItems />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function LanguageMenu(): ReactElement {
  const t = useTranslations('Navigation');
  const locale = useLocale() as keyof typeof languageNames;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="lcd-menubar__trigger" aria-label={t('language')}>
        <PixelIcon name="globe" />
        <span className="site-nav-label"> {languageNames[locale]}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <LanguageItems />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * One bar on every page: brand | pages | mode + language. When the bar is
 * narrow (phones) the package folds the page links into its own Menu button;
 * the mode and language menus stay in the bar.
 */
export function Navbar(): ReactElement {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const { startPrefetch, cancelPrefetch } = useDebouncedPrefetch();

  return (
    <NavBar
      menuLabel={t('menu')}
      brand={
        <NavBrand asChild>
          <Link href="/">CHOCOROT</Link>
        </NavBrand>
      }
      end={
        <>
          <ModeMenu />
          <LanguageMenu />
        </>
      }
    >
      {sitePages.map((page) => (
        <NavLink key={page.href} asChild isCurrent={isCurrentPage(pathname, page.href)}>
          <Link href={page.href} onMouseEnter={() => startPrefetch(page.href)} onMouseLeave={cancelPrefetch}>
            {t(page.key)}
          </Link>
        </NavLink>
      ))}
    </NavBar>
  );
}
