import type { ReactElement } from 'react';
import { getTranslations } from 'next-intl/server';
import { Button, ButtonGroup, Card, CardBody, Heading, PixelIcon, Text } from '@chocorot/lcdesign';
import { socialLinks } from '@/lib/social-links';
import { PageHeader } from '@/components/molecules/PageHeader';
import { CopyHandleButton } from '@/components/atoms/CopyHandleButton';

export async function SocialsView(): Promise<ReactElement> {
  const [t, common] = await Promise.all([getTranslations('Socials'), getTranslations('Common')]);

  return (
    <div className="site-stack">
      <PageHeader title={t('title')} subtitle={t('subtitle')} />

      <div className="site-grid">
        {socialLinks.map((social) => (
          <Card key={social.platform}>
            <CardBody className="h-full">
              <div className="flex h-full flex-col gap-3">
                <Heading level={2}>{t(`platforms.${social.platform}`)}</Heading>
                <Text className="site-muted wrap-anywhere">{social.handle}</Text>
                <Text>{t(`platforms.${social.platform}_desc`)}</Text>
                <ButtonGroup label={t(`platforms.${social.platform}`)} className="mt-auto">
                  <Button variant="primary" asChild className="site-touch">
                    <a href={social.href} target="_blank" rel="noopener noreferrer">
                      {t('visit')} <PixelIcon name="external" />
                    </a>
                  </Button>
                  <CopyHandleButton label={t('copy_handle')} handle={social.handle} copiedMessage={common('copied')} />
                </ButtonGroup>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
