import React, { createContext, useContext, useState, useCallback } from 'react';
import { Theme } from '@types/schema';

/**
 * Theme Context
 * Enables Over-The-Air (OTA) runtime theming injection
 * All components sample this context to apply dynamic visual configurations
 */

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  updateThemeProperty: (key: keyof Theme, value: string) => void;
}

const defaultTheme: Theme = {
  primary: '#FF9933',
  secondary: '#FF6B6B',
  background: '#FFF5E6',
  text: '#000000',
  accent: '#4CAF50',
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider: React.FC<{
  children: React.ReactNode;
  initialTheme?: Theme;
}> = ({ children, initialTheme = defaultTheme }) => {
  const [theme, setThemeState] = useState<Theme>(initialTheme);

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
  }, []);

  const updateThemeProperty = useCallback(
    (key: keyof Theme, value: string) => {
      setThemeState((prevTheme) => ({
        ...prevTheme,
        [key]: value,
      }));
    },
    []
  );

  const value: ThemeContextValue = {
    theme,
    setTheme,
    updateThemeProperty,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

/**
 * Hook to access theme context
 */
export const useTheme = (): Theme => {
  const context = useContext(ThemeContext);
  if (!context) {
    console.warn(
      '[useTheme] ThemeContext not found. Ensure ThemeProvider is wrapping your component tree.'
    );
    return defaultTheme;
  }
  return context.theme;
};

/**
 * Hook to update theme
 */
export const useUpdateTheme = (): {
  setTheme: (theme: Theme) => void;
  updateThemeProperty: (key: keyof Theme, value: string) => void;
} => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error(
      '[useUpdateTheme] ThemeContext not found. Ensure ThemeProvider is wrapping your component tree.'
    );
  }
  return {
    setTheme: context.setTheme,
    updateThemeProperty: context.updateThemeProperty,
  };
};

export default ThemeContext;
