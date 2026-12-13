'use client';

import { useEffect } from 'react';
import type { ComponentProps, FocusEvent, ReactElement } from 'react';
import { Link, useRouter } from '@/i18n/routing';
import { mayPrefetch, useDebouncedPrefetch } from '@/hooks/useDebouncedPrefetch';

interface IntentLinkProps extends Omit<ComponentProps<typeof Link>, 'href'> {
  href: string;
  warmOnTouch?: boolean;
}

export function IntentLink({ href, warmOnTouch = false, ...props }: IntentLinkProps): ReactElement {
  const { startPrefetch, cancelPrefetch } = useDebouncedPrefetch();
  const router = useRouter();

  useEffect(() => {
    if (!warmOnTouch || !window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

    let delay: number | undefined;
    let idle: number | undefined;
    const prefetch = (): void => {
      if (document.visibilityState === 'visible' && mayPrefetch()) router.prefetch(href);
    };
    const afterLoad = (): void => {
      delay = window.setTimeout(() => {
        if (typeof window.requestIdleCallback === 'function') {
          idle = window.requestIdleCallback(prefetch);
        } else {
          prefetch();
        }
      }, 2000);
    };

    if (document.readyState === 'complete') afterLoad();
    else window.addEventListener('load', afterLoad, { once: true });

    return () => {
      window.removeEventListener('load', afterLoad);
      window.clearTimeout(delay);
      if (idle !== undefined) window.cancelIdleCallback(idle);
    };
  }, [href, router, warmOnTouch]);

  return (
    <Link
      {...props}
      href={href}
      prefetch={false}
      onMouseEnter={() => startPrefetch(href)}
      onMouseLeave={cancelPrefetch}
      onFocus={(event: FocusEvent<HTMLAnchorElement>) => {
        if (event.currentTarget.matches(':focus-visible')) startPrefetch(href);
      }}
      onBlur={cancelPrefetch}
    />
  );
}
