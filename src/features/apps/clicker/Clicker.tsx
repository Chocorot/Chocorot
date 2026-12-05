'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import type { ReactElement } from 'react';
import { useTranslations } from 'next-intl';
import {
  Button,
  Card,
  Dialog,
  DialogActions,
  DialogClose,
  DialogContent,
  DialogTrigger,
  Heading,
  PixelIcon,
  Text,
  Window,
} from '@chocorot/lcdesign';

const STORAGE_KEY = 'clicker-count';

function readSavedCount(): number {
  if (typeof window === 'undefined') return 0;
  const saved = Number.parseInt(localStorage.getItem(STORAGE_KEY) ?? '', 10);
  return Number.isNaN(saved) ? 0 : saved;
}

function subscribeToNothing(): () => void {
  return () => {};
}

/** False on the server and during hydration, true after: the score lives in the browser. */
function useIsClient(): boolean {
  return useSyncExternalStore(subscribeToNothing, () => true, () => false);
}

export function Clicker(): ReactElement | null {
  const t = useTranslations('Apps.Clicker');
  const isClient = useIsClient();
  const [count, setCount] = useState<number>(readSavedCount);

  useEffect(() => {
    if (isClient) localStorage.setItem(STORAGE_KEY, count.toString());
  }, [count, isClient]);

  // The saved score only exists in the browser: render nothing until it's read.
  if (!isClient) return null;

  return (
    <Window title={t('title')}>
      <div className="flex flex-col items-center gap-8 py-8">
        <Text className="site-muted">{t('subtitle')}</Text>

        <Card interactive asChild>
          <button type="button" onClick={() => setCount((previous) => previous + 1)} className="size-48">
            <span className="flex h-full flex-col items-center justify-center gap-2">
              <Heading level={1}>{count}</Heading>
              <Text>{t('clicks')}</Text>
            </span>
          </button>
        </Card>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" disabled={count === 0}>
              <PixelIcon name="refresh" /> {t('reset')}
            </Button>
          </DialogTrigger>
          <DialogContent title={t('reset')} description={t('reset_confirm')}>
            <DialogActions>
              <DialogClose asChild>
                <Button>{t('cancel')}</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button variant="primary" isDefault onClick={() => setCount(0)}>
                  {t('reset')}
                </Button>
              </DialogClose>
            </DialogActions>
          </DialogContent>
        </Dialog>

        <Text className="site-muted">{t('saved')}</Text>
      </div>
    </Window>
  );
}
