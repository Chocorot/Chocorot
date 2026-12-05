'use client';

import { useState } from 'react';
import type { ReactElement } from 'react';
import { useTranslations } from 'next-intl';
import { Button, Card, CardBody, Field, IconButton, PixelIcon, Text, Textarea, Window } from '@chocorot/lcdesign';
import { useMorseAudio } from '@/hooks/useMorseAudio';
import { textToMorse } from '@/utils/morse';

/** "HELLO" in Morse, shown faint until the visitor types something. */
const MORSE_PLACEHOLDER = '.... . .-.. .-.. ---';

export function MorseBeeper(): ReactElement {
  const t = useTranslations('Apps.MorseBeeper');
  const appNames = useTranslations('Apps');
  const [text, setText] = useState<string>('');
  const { playMorse, playTone, ensureContext } = useMorseAudio();
  const morse = textToMorse(text);

  const beepOnce = (): void => {
    const context = ensureContext();
    playTone(context.currentTime, 0.1, 800);
  };

  return (
    <Window title={appNames('beeper')}>
      <div className="flex flex-col gap-6">
        <Field label={t('placeholder')} hint={t('characters', { count: text.length })}>
          <Textarea value={text} onChange={(event) => setText(event.target.value)} rows={4} />
        </Field>

        <Card flat>
          <CardBody>
            <Text className={`break-all text-center ${morse ? '' : 'site-muted'}`}>{morse || MORSE_PLACEHOLDER}</Text>
          </CardBody>
        </Card>

        <div className="flex flex-wrap gap-4">
          <Button variant="primary" isDefault onClick={() => playMorse(morse)} disabled={!morse}>
            <PixelIcon name="play" /> {t('play')}
          </Button>
          <Button onPointerDown={beepOnce}>
            <PixelIcon name="sound" /> {t('manual')}
          </Button>
          <IconButton label={t('clear')} onClick={() => setText('')} disabled={!text} className="ml-auto">
            <PixelIcon name="trash" />
          </IconButton>
        </div>

        <Text className="site-muted">{t('tip')}</Text>
      </div>
    </Window>
  );
}
