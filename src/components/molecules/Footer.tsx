import type { ReactElement } from 'react';
import { useTranslations } from 'next-intl';
import { Button, Separator, Text } from '@chocorot/lcdesign';
import { socialLinks } from '@/lib/social-links';

export function Footer(): ReactElement {
  const t = useTranslations('Footer');
  const platformNames = useTranslations('Socials.platforms');

  return (
    <footer className="mt-auto w-full">
      <Separator variant="dither" />
      <div className="mx-auto flex w-full max-w-320 flex-col items-center gap-6 px-4 py-8 md:flex-row md:justify-between">
        <div className="flex flex-col items-center gap-1 md:items-start">
          <Text>
            <strong>CHOCOROT</strong>
          </Text>
          <Text className="site-muted">{t('text')}</Text>
          <Text className="site-muted">
            © {new Date().getFullYear()} {t('all_rights')}
          </Text>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {socialLinks.map((social) => (
            <Button key={social.platform} variant="ghost" asChild>
              <a href={social.href} target="_blank" rel="noopener noreferrer">
                {platformNames(social.platform)}
              </a>
            </Button>
          ))}
        </div>
      </div>
    </footer>
  );
}
