import { useState, useEffect, useRef } from 'react';
import { loadTheme, saveTheme } from '../utils/storage';

export const useTheme = () => {
  const [isDark, setIsDark] = useState(() => {
    const loaded = loadTheme();
    return loaded;
  });
  const isInitialMount = useRef(true);

  // Apply theme to document on mount and when it changes
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Save theme to localStorage (skip initial mount)
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    saveTheme(isDark);
  }, [isDark]);

  const toggleTheme = async () => {
    // Check if browser supports View Transitions API
    const supportsViewTransitions = 'startViewTransition' in document;

    if (supportsViewTransitions) {
      // Use View Transitions API for smooth animation (modern browsers)
      (document as any).startViewTransition(() => {
        setIsDark(!isDark);
      });
    } else {
      // Fallback: Add transitioning class for CSS animations
      document.documentElement.classList.add('theme-transitioning');

      // Toggle theme
      setIsDark(!isDark);

      // Remove class after transition completes
      setTimeout(() => {
        document.documentElement.classList.remove('theme-transitioning');
      }, 300);
    }
  };

  return { isDark, toggleTheme };
};