import type { LCDMode, LCDThemeId } from '@chocorot/lcdesign/themes';

/** The site is always Navy; visitors only choose light, dark or system. */
export const SITE_THEME: LCDThemeId = 'navy';

export interface DisplaySettings {
  mode: LCDMode;
}

export const displayModes: readonly LCDMode[] = ['light', 'dark', 'system'];

export const defaultDisplaySettings: DisplaySettings = { mode: 'system' };

const STORAGE_KEY = 'chocorot:display';

function isMode(value: unknown): value is LCDMode {
  return typeof value === 'string' && (displayModes as readonly string[]).includes(value);
}

/** Saved settings, checked; anything unknown (including an old saved theme) falls back to the default. */
export function readStoredSettings(): DisplaySettings {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}');
    if (typeof saved !== 'object' || saved === null) return defaultDisplaySettings;
    const record = saved as Record<string, unknown>;
    return { mode: isMode(record.mode) ? record.mode : defaultDisplaySettings.mode };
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
 * puts the saved mode (and the site theme) on <html> and on the provider and
 * screen it sits in, so a saved mode is never drawn in the default first.
 */
export const displayBootScript = `(function () {
  var theme = ${JSON.stringify(SITE_THEME)}, mode = ${JSON.stringify(defaultDisplaySettings.mode)};
  try {
    var saved = JSON.parse(localStorage.getItem(${JSON.stringify(STORAGE_KEY)}) || "{}") || {};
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
