import type { ReactElement } from 'react';
import { ErrorDisplay } from '@/components/atoms/ErrorDisplay';
import { StandaloneScreen } from '@/components/lcd/StandaloneScreen';

/** Outside any locale, so no translations: English only. */
export default function RootNotFound(): ReactElement {
  return (
    <StandaloneScreen lang="en">
      <ErrorDisplay
        code="404"
        title="Page Not Found"
        description="The page you are looking for does not exist or has been moved. (Chunk error: Void detected)"
        buttonText="Go Home"
        href="/"
      />
    </StandaloneScreen>
  );
}
