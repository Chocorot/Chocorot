'use client';

import dynamic from 'next/dynamic';
import type { ComponentType, ReactElement } from 'react';
import type { AppSlug } from '@/lib/apps';

const appTools: Record<AppSlug, ComponentType> = {
  'morse-beeper': dynamic(() => import('@/features/apps/morse-beeper/MorseBeeper').then((module) => module.MorseBeeper)),
  'pi-display': dynamic(() => import('@/features/apps/pi-display/PiDisplay').then((module) => module.PiDisplay)),
  clicker: dynamic(() => import('@/features/apps/clicker/Clicker').then((module) => module.Clicker)),
  'color-picker': dynamic(() => import('@/features/apps/color-picker/ColorPicker').then((module) => module.ColorPicker)),
  'q-art-scanner': dynamic(() => import('@/features/apps/q-art-scanner/QArtScanner').then((module) => module.QArtScanner)),
};

export function AppTool({ slug }: { slug: AppSlug }): ReactElement {
  const Tool: ComponentType = appTools[slug];
  return <Tool />;
}
