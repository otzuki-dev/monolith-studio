'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type Theme = 'industrial' | 'swiss' | 'bunker' | 'megalith';

export const themes: { id: Theme; name: string; descriptor: string }[] = [
  { id: 'industrial', name: 'Industrial', descriptor: 'HUD viewport / dark field system' },
  { id: 'swiss', name: 'Swiss', descriptor: 'Alabaster monograph / index table' },
  { id: 'bunker', name: 'Bunker', descriptor: 'Declassified field dossier' },
  { id: 'megalith', name: 'Megalith', descriptor: 'Sandstone archaic solstice lab' },
];

export const themeIds = themes.map((item) => item.id);

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'industrial',
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('industrial');

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (current && themeIds.includes(current as Theme)) {
      setThemeState(current as Theme);
    }
  }, []);

  const setTheme = useCallback((next: Theme) => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('monolith-theme', next);
    } catch {
      // Storage can be blocked; the visual switch still applies for this session.
    }
    setThemeState(next);
  }, []);

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
