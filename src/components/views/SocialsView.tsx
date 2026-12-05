'use client';

import type { ReactElement } from 'react';
import { useTranslations } from 'next-intl';
import { Button, ButtonGroup, Card, CardBody, Heading, IconButton, PixelIcon, Text, toast } from '@chocorot/lcdesign';
import { socialLinks } from '@/lib/social-links';
import { PageHeader } from '@/components/molecules/PageHeader';

export function SocialsView(): ReactElement {
  const t = useTranslations('Socials');
  const common = useTranslations('Common');

  const copyHandle = async (handle: string): Promise<void> => {
    await navigator.clipboard.writeText(handle);
    toast(`${common('copied')} ${handle}`);
  };

  return (
    <div className="flex w-full max-w-320 flex-col gap-10">
      <PageHeader title={t('title')} subtitle={t('subtitle')} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {socialLinks.map((social) => (
          <Card key={social.platform} className="flex flex-col">
            <CardBody className="grow">
              <div className="flex h-full flex-col gap-3">
                <Heading level={2}>{t(`platforms.${social.platform}`)}</Heading>
                <Text className="site-muted">{social.handle}</Text>
                <Text>{t(`platforms.${social.platform}_desc`)}</Text>
                <ButtonGroup label={t(`platforms.${social.platform}`)} className="mt-auto">
                  <Button variant="primary" asChild>
                    <a href={social.href} target="_blank" rel="noopener noreferrer">
                      {t('visit')} <PixelIcon name="external" />
                    </a>
                  </Button>
                  <IconButton label={t('copy_handle')} onClick={() => void copyHandle(social.handle)}>
                    <PixelIcon name="copy" />
                  </IconButton>
                </ButtonGroup>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
