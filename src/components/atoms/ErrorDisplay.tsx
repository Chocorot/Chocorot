'use client';

import type { ReactElement } from 'react';
import { Button, Heading, PixelIcon, Text, Window } from '@chocorot/lcdesign';

interface ErrorDisplayProps {
  code: string;
  title: string;
  description: string;
  buttonText: string;
  /** Plain href: these screens can render outside the locale layout. */
  href?: string;
  onRetry?: () => void;
}

/** Error screen as a classic Mac alert window. */
export function ErrorDisplay({ code, title, description, buttonText, href = '/', onRetry }: ErrorDisplayProps): ReactElement {
  return (
    <Window title={code} className="w-full max-w-120">
      <div className="flex flex-col items-start gap-4 p-2">
        <div className="flex items-center gap-3">
          <PixelIcon name="alert" />
          <Heading level={2}>{title}</Heading>
        </div>
        <Text>{description}</Text>
        {onRetry ? (
          <Button isDefault onClick={onRetry}>
            <PixelIcon name="refresh" /> {buttonText}
          </Button>
        ) : (
          <Button isDefault asChild>
            <a href={href}>
              <PixelIcon name="home" /> {buttonText}
            </a>
          </Button>
        )}
      </div>
    </Window>
  );
}
