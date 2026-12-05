'use client';

import { useSyncExternalStore } from 'react';
import { defaultDisplaySettings, readStoredSettings, writeStoredSettings } from './display-settings';
import type { DisplaySettings } from './display-settings';

const listeners = new Set<() => void>();
let currentSettings: DisplaySettings | null = null;

function getSnapshot(): DisplaySettings {
  currentSettings ??= readStoredSettings();
  return currentSettings;
}

function getServerSnapshot(): DisplaySettings {
  return defaultDisplaySettings;
}

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

export function updateDisplaySettings(change: Partial<DisplaySettings>): void {
  currentSettings = { ...getSnapshot(), ...change };
  writeStoredSettings(currentSettings);
  listeners.forEach((onChange) => onChange());
}

/** Theme and mode chosen by the visitor (defaults on the server). */
export function useDisplaySettings(): DisplaySettings {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
