import type { ReactElement } from 'react';
import { displayBootScript } from '@/lib/display-settings';

/** Server-rendered pre-paint script that applies the saved theme (see display-settings.ts). */
export function DisplayBootScript(): ReactElement {
  return <script dangerouslySetInnerHTML={{ __html: displayBootScript }} />;
}
