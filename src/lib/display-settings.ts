import { lcdThemes } from '@chocorot/lcdesign/themes';
import type { LCDMode, LCDThemeId } from '@chocorot/lcdesign/themes';

export interface DisplaySettings {
  theme: LCDThemeId;
  mode: LCDMode;
}

export const displayModes: readonly LCDMode[] = ['light', 'dark', 'system'];

export const defaultDisplaySettings: DisplaySettings = { theme: 'blue', mode: 'system' };

const STORAGE_KEY = 'chocorot:display';
const themeIds: readonly string[] = lcdThemes.map((theme) => theme.id);

function isThemeId(value: unknown): value is LCDThemeId {
  return typeof value === 'string' && themeIds.includes(value);
}

function isMode(value: unknown): value is LCDMode {
  return typeof value === 'string' && (displayModes as readonly string[]).includes(value);
}

/** Saved settings, every field checked; anything unknown falls back to the default. */
export function readStoredSettings(): DisplaySettings {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}');
    if (typeof saved !== 'object' || saved === null) return defaultDisplaySettings;
    const record = saved as Record<string, unknown>;
    return {
      theme: isThemeId(record.theme) ? record.theme : defaultDisplaySettings.theme,
      mode: isMode(record.mode) ? record.mode : defaultDisplaySettings.mode,
    };
  } catch {
    return defaultDisplaySettings;
  }
}

export function writeStoredSettings(settings: DisplaySettings): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Blocked storage: the choice just isn't remembered.
  }
}

/**
 * Runs while the HTML is parsed, before first paint and before hydration:
 * puts the saved theme on <html> and on the provider and screen it sits in,
 * so a saved theme is never drawn in the default colours first.
 */
export const displayBootScript = `(function () {
  var theme = ${JSON.stringify(defaultDisplaySettings.theme)}, mode = ${JSON.stringify(defaultDisplaySettings.mode)};
  try {
    var saved = JSON.parse(localStorage.getItem(${JSON.stringify(STORAGE_KEY)}) || "{}") || {};
    if (${JSON.stringify(themeIds)}.indexOf(saved.theme) >= 0) theme = saved.theme;
    if (${JSON.stringify(displayModes)}.indexOf(saved.mode) >= 0) mode = saved.mode;
  } catch (error) {}
  var screen = document.currentScript && document.currentScript.closest(".lcd-screen");
  var targets = [document.documentElement, screen, screen && screen.parentElement && screen.parentElement.closest(".lcd-root")];
  for (var i = 0; i < targets.length; i++) {
    if (!targets[i]) continue;
    targets[i].setAttribute("data-lcd-theme", theme);
    targets[i].setAttribute("data-lcd-mode", mode);
  }
})()`;
