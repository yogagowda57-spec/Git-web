export type UiTheme = 'editorial-cream' | 'charcoal-sand';

export const THEME_STORAGE_KEY = 'gitmaster_ui_theme';
export const DEFAULT_UI_THEME: UiTheme = 'editorial-cream';

export function getSavedTheme(): UiTheme {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'charcoal-sand') {
      return 'charcoal-sand';
    }
    return DEFAULT_UI_THEME;
  } catch {
    return DEFAULT_UI_THEME;
  }
}

export function applyTheme(theme: UiTheme): void {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = theme;
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function applySavedTheme(): UiTheme {
  const theme = getSavedTheme();
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = theme;
  }
  return theme;
}
