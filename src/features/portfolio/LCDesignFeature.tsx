import type { ReactElement } from 'react';
import { useTranslations } from 'next-intl';
import { Button, Code, Heading, LCDScreen, PixelIcon, Progress, Tag, Text, Window } from '@chocorot/lcdesign';

const SHOWCASE_URL = 'https://lcdesign.chocorot.net/';
const GITHUB_URL = 'https://github.com/Chocorot/LCDesign';
const NPM_URL = 'https://www.npmjs.com/package/@chocorot/lcdesign';
const INSTALL_COMMAND = 'npm i @chocorot/lcdesign';

type HighlightKey = 'themes' | 'components' | 'modes' | 'react';

const highlights: readonly HighlightKey[] = ['themes', 'components', 'modes', 'react'];

/** Handheld-style teaser screen whose START button opens the showcase. */
function TeaserScreen(): ReactElement {
  const t = useTranslations('Portfolio.lcdesign');
  return (
    <div className="mx-auto w-full max-w-160">
      <LCDScreen width={160} height={144} scale="fit-width" label={t('screen_label')}>
        <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
          <Heading level={2}>LCDesign</Heading>
          <Text>{t('screen_status')}</Text>
          <Progress value={80} label={t('screen_status')} className="w-full" />
          <Button isDefault variant="primary" asChild>
            <a href={SHOWCASE_URL} target="_blank" rel="noopener noreferrer">
              <PixelIcon name="play" /> {t('screen_cta')}
            </a>
          </Button>
        </div>
      </LCDScreen>
    </div>
  );
}

/** Featured project at the top of the Portfolio page: the LCD UI kit this site is built with. */
export function LCDesignFeature(): ReactElement {
  const t = useTranslations('Portfolio.lcdesign');

  return (
    <section className="flex flex-col gap-4" aria-labelledby="lcdesign-feature">
      <Heading level={2} id="lcdesign-feature">
        {t('section_title')}
      </Heading>
      <Window title="LCDesign">
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
            <div className="flex flex-col gap-4">
              <Heading level={3}>{t('tagline')}</Heading>
              <Text>{t('pitch')}</Text>
            </div>
            <TeaserScreen />
          </div>
          <div className="flex flex-wrap gap-2">
            {highlights.map((key) => (
              <Tag key={key}>{t(`highlights.${key}`)}</Tag>
            ))}
          </div>
          <Text>
            <Code>{INSTALL_COMMAND}</Code>
          </Text>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" isDefault asChild>
              <a href={SHOWCASE_URL} target="_blank" rel="noopener noreferrer">
                {t('cta')} <PixelIcon name="external" />
              </a>
            </Button>
            <Button asChild>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </Button>
            <Button variant="ghost" asChild>
              <a href={NPM_URL} target="_blank" rel="noopener noreferrer">
                npm
              </a>
            </Button>
          </div>
        </div>
      </Window>
    </section>
  );
}
