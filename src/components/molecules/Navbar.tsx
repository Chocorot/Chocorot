'use client';

import type { ReactElement } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  NavBar,
  NavBrand,
  NavLink,
  PixelIcon,
  lcdThemes,
} from '@chocorot/lcdesign';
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
  { href: '/about', key: 'about' },
  { href: '/apps', key: 'apps' },
  { href: '/portfolio', key: 'portfolio' },
  { href: '/socials', key: 'socials' },
];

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

function ThemeItems(): ReactElement {
  const t = useTranslations('Navigation.themes');
  const { theme } = useDisplaySettings();
  return (
    <>
      {lcdThemes.map((option) => (
        <ChoiceItem key={option.id} isCurrent={option.id === theme} onSelect={() => updateDisplaySettings({ theme: option.id })}>
          {t(option.id)}
        </ChoiceItem>
      ))}
    </>
  );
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

function DisplayMenu(): ReactElement {
  const t = useTranslations('Navigation');
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="lcd-menubar__trigger">
        {t('display')} <PixelIcon name="caret-down" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>{t('theme')}</DropdownMenuLabel>
        <ThemeItems />
        <DropdownMenuSeparator />
        <DropdownMenuLabel>{t('mode')}</DropdownMenuLabel>
        <ModeItems />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function LanguageMenu(): ReactElement {
  const t = useTranslations('Navigation');
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="lcd-menubar__trigger" aria-label={t('language')}>
        <PixelIcon name="globe" /> {languageNames[useLocale() as keyof typeof languageNames]}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <LanguageItems />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Phones: pages, language and display settings in one menu. */
function PhoneMenu(): ReactElement {
  const t = useTranslations('Navigation');
  const router = useRouter();
  const pathname = usePathname();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="lcd-menubar__trigger">
        {t('menu')} <PixelIcon name="menu" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="site-phone-menu">
        {sitePages.map((page) => (
          <ChoiceItem key={page.href} isCurrent={isCurrentPage(pathname, page.href)} onSelect={() => router.push(page.href)}>
            {t(page.key)}
          </ChoiceItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuLabel>{t('language')}</DropdownMenuLabel>
        <LanguageItems />
        <DropdownMenuSeparator />
        <DropdownMenuLabel>{t('theme')}</DropdownMenuLabel>
        <ThemeItems />
        <DropdownMenuSeparator />
        <DropdownMenuLabel>{t('mode')}</DropdownMenuLabel>
        <ModeItems />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** One bar on every page: brand | pages | display + language. Phones: brand | Menu. */
export function Navbar(): ReactElement {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const { startPrefetch, cancelPrefetch } = useDebouncedPrefetch();

  return (
    <NavBar
      className="site-nav"
      brand={
        <NavBrand asChild>
          <Link href="/">CHOCOROT</Link>
        </NavBrand>
      }
      end={
        <>
          <span className="site-desktop-only">
            <DisplayMenu />
            <LanguageMenu />
          </span>
          <span className="site-phone-only">
            <PhoneMenu />
          </span>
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
