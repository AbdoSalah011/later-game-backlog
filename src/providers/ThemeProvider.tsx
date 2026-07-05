import { useEffect, type ReactNode } from 'react';
import { useUiStore } from '@/store';

/**
 * Syncs the Zustand theme value to a `.dark` class on <html>.
 * This is what makes theme a zero-JS-logic CSS toggle at the component level —
 * components never branch on theme, they just read CSS variable tokens.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useUiStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return <>{children}</>;
}
