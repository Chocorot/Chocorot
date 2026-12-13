import type { ReactElement } from 'react';
import { useTranslations } from 'next-intl';
import { Button, Code, Heading, LCDScreen, PixelIcon, Progress, Tag, Text, Window } from '@chocorot/lcdesign';

const SHOWCASE_URL: string = 'https://lcdesign.chocorot.net/';
const GITHUB_URL: string = 'https://github.com/Chocorot/LCDesign';
const NPM_URL: string = 'https://www.npmjs.com/package/@chocorot/lcdesign';
const INSTALL_COMMAND: string = 'npm i @chocorot/lcdesign';

type HighlightKey = 'themes' | 'components' | 'modes' | 'react';

const highlights: readonly HighlightKey[] = ['themes', 'components', 'modes', 'react'];

function TeaserScreen(): ReactElement {
  const t = useTranslations('Portfolio.lcdesign');
  return (
    <div className="w-full max-w-144 justify-self-center">
      <LCDScreen size="flow" label={t('screen_label')}>
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center">
          <Heading level={2}>LCDesign</Heading>
          <Text>{t('screen_status')}</Text>
          <Progress value={80} label={t('screen_status')} className="w-full" />
          <Button variant="primary" asChild className="site-touch">
            <a href={SHOWCASE_URL} target="_blank" rel="noopener noreferrer">
              <PixelIcon name="play" /> {t('screen_cta')}
            </a>
          </Button>
        </div>
      </LCDScreen>
    </div>
  );
}

export function LCDesignFeature(): ReactElement {
  const t = useTranslations('Portfolio.lcdesign');

  return (
    <section className="flex flex-col gap-4" aria-labelledby="lcdesign-feature">
      <Heading level={2} id="lcdesign-feature">
        {t('section_title')}
      </Heading>
      <Window title="LCDesign">
        <div className="site-grid site-feature items-start">
          <div className="flex min-w-0 flex-col gap-4">
            <Heading level={3}>{t('tagline')}</Heading>
            <Text>{t('pitch')}</Text>
            <div className="flex flex-wrap gap-2">
              {highlights.map((key) => (
                <Tag key={key}>{t(`highlights.${key}`)}</Tag>
              ))}
            </div>
            <Text className="wrap-anywhere">
              <Code>{INSTALL_COMMAND}</Code>
            </Text>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" asChild className="site-touch">
                <a href={SHOWCASE_URL} target="_blank" rel="noopener noreferrer">
                  {t('cta')} <PixelIcon name="external" />
                </a>
              </Button>
              <Button asChild className="site-touch">
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
              </Button>
              <Button variant="ghost" asChild className="site-touch">
                <a href={NPM_URL} target="_blank" rel="noopener noreferrer">npm</a>
              </Button>
            </div>
          </div>
          <TeaserScreen />
        </div>
      </Window>
    </section>
  );
}
