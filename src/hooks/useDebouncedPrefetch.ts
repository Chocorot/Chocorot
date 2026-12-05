'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from '@/i18n/routing';

/** Wait this long on hover before prefetching, so a passing mouse doesn't spam requests. */
const PREFETCH_DELAY_MS = 80;

interface DebouncedPrefetch {
  startPrefetch: (href: string) => void;
  cancelPrefetch: () => void;
}

/** Prefetch a route after the pointer rests on its link for 80 ms. */
export function useDebouncedPrefetch(): DebouncedPrefetch {
  const router = useRouter();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelPrefetch = (): void => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
  };

  const startPrefetch = (href: string): void => {
    cancelPrefetch();
    timeoutRef.current = setTimeout(() => router.prefetch(href), PREFETCH_DELAY_MS);
  };

  useEffect(() => cancelPrefetch, []);

  return { startPrefetch, cancelPrefetch };
}
