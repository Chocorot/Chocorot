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
      <div className="site-frame flex flex-col items-start gap-4 py-6 md:flex-row md:items-center md:justify-between md:py-8">
        <div className="flex flex-col gap-1">
          <Text>
            <strong>CHOCOROT</strong>
          </Text>
          <Text className="site-muted">{t('text')}</Text>
          <Text className="site-muted">
            © {new Date().getFullYear()} {t('all_rights')}
          </Text>
        </div>
        <div className="flex flex-wrap gap-2">
          {socialLinks.map((social) => (
            <Button key={social.platform} variant="ghost" asChild className="site-touch">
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
