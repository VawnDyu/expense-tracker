import { useEffect } from 'react';

interface KeyboardShortcutsConfig {
  // Modal controls
  onEscapePress?: () => void;

  // Quick actions
  onAddTransaction?: () => void;
  onOpenSearch?: () => void;
  onOpenBudget?: () => void;
  onOpenHelp?: () => void;

  // Navigation
  onToggleTheme?: () => void;

  // Enable/disable shortcuts (useful when typing in inputs)
  isEnabled?: boolean;
}

export const useKeyboardShortcuts = (config: KeyboardShortcutsConfig) => {
  const { isEnabled = true } = config;

  useEffect(() => {
    if (!isEnabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Check if user is typing in an input, textarea, or contenteditable
      const target = event.target as HTMLElement;
      const isTyping =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable;

      // Escape key - always works, even when typing
      if (event.key === 'Escape' && config.onEscapePress) {
        event.preventDefault();
        config.onEscapePress();
        return;
      }

      // Don't trigger shortcuts when typing
      if (isTyping) return;

      // Check for modifier keys (Ctrl/Cmd)
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const modifier = isMac ? event.metaKey : event.ctrlKey;

      // Ctrl/Cmd + K: Search/Filter
      if (modifier && event.key === 'k') {
        event.preventDefault();
        config.onOpenSearch?.();
      }

      // Ctrl/Cmd + E: Add new transaction (Edit/Entry)
      else if (modifier && event.key === 'e') {
        event.preventDefault();
        config.onAddTransaction?.();
      }

      // Ctrl/Cmd + B: Open budget settings
      else if (modifier && event.key === 'b') {
        event.preventDefault();
        config.onOpenBudget?.();
      }

      // Ctrl/Cmd + /: Open help
      else if (modifier && event.key === '/') {
        event.preventDefault();
        config.onOpenHelp?.();
      }

      // Ctrl/Cmd + D: Toggle theme (Day/Dark)
      else if (modifier && event.key === 'd') {
        event.preventDefault();
        config.onToggleTheme?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [config, isEnabled]);
};