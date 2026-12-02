export type ThemeMode = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'vm-portfolio-theme';

export function resolveInitialTheme(storedValue?: string | null): ThemeMode {
  if (storedValue === 'light' || storedValue === 'dark') {
    return storedValue;
  }
  return 'dark';
}

export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

export function applyThemeToDocument(theme: ThemeMode, root: HTMLElement): void {
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}
