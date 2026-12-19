'use client';

import { useSyncExternalStore } from 'react';
import { Icon } from './icon';

const modes = ['light', 'dark', 'system'] as const;
type Theme = (typeof modes)[number];

function readTheme(): Theme {
  const value = document.documentElement.dataset.theme;
  return modes.includes(value as Theme) ? (value as Theme) : 'system';
}

function subscribe(callback: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key !== 'skills17-theme' && event.key !== null) return;
    const value = event.newValue;
    document.documentElement.setAttribute('data-theme', modes.includes(value as Theme) ? value! : 'system');
    callback();
  }
  window.addEventListener('skills17-theme-change', callback);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener('skills17-theme-change', callback);
    window.removeEventListener('storage', onStorage);
  };
}

export function ThemeSwitcher() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'system');

  function setTheme(mode: Theme) {
    document.documentElement.setAttribute('data-theme', mode);
    try {
      localStorage.setItem('skills17-theme', mode);
    } catch {
      // The selected theme still works when browser storage is unavailable.
    }
    window.dispatchEvent(new Event('skills17-theme-change'));
  }

  return (
    <div className="theme-switcher" role="group" aria-label="Color theme">
      {modes.map((mode) => (
        <button
          key={mode}
          type="button"
          title={`${mode[0].toUpperCase()}${mode.slice(1)} theme`}
          aria-label={`${mode[0].toUpperCase()}${mode.slice(1)} theme`}
          aria-pressed={theme === mode}
          onClick={() => setTheme(mode)}
        >
          <Icon name={mode === 'light' ? 'sun' : mode === 'dark' ? 'moon' : 'system'} />
          <span>
            {mode[0].toUpperCase()}
            {mode.slice(1)}
          </span>
        </button>
      ))}
    </div>
  );
}
