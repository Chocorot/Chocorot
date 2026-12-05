'use client';

import type { ReactElement } from 'react';
import '@chocorot/lcdesign/lcd.css';
import '@/styles/globals.css';
import { ErrorDisplay } from '@/components/atoms/ErrorDisplay';
import { StandaloneScreen } from '@/components/lcd/StandaloneScreen';

/** Replaces the root layout, so it imports the styles itself. English only. */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}): ReactElement {
  return (
    <StandaloneScreen lang="en">
      <ErrorDisplay
        code="500"
        title="System Exception"
        description="A critical error occurred. The developer's server encountered an unexpected state."
        buttonText="Retry Connection"
        onRetry={() => reset()}
      />
    </StandaloneScreen>
  );
}
