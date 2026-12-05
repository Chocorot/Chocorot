'use client';

import { useSyncExternalStore } from 'react';
import type { ReactElement } from 'react';
import { displayBootScript } from '@/lib/display-settings';

function subscribeToNothing(): () => void {
  return () => {};
}

/**
 * Pre-paint script that applies the saved mode (see display-settings.ts).
 * Rendered for the server HTML and kept through hydration (true on the server
 * and while hydrating). A later client-side mount (switching language remounts
 * the locale layout) renders nothing: the mode is already in memory there, and
 * a script React creates itself never runs and makes React warn.
 */
export function DisplayBootScript(): ReactElement | null {
  const isServerMarkup = useSyncExternalStore(subscribeToNothing, () => false, () => true);
  if (!isServerMarkup) return null;
  return <script dangerouslySetInnerHTML={{ __html: displayBootScript }} />;
}
