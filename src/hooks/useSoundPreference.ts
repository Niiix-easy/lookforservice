import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'lfs-sound-enabled';

/** Global sound preference with localStorage persistence */
export const useSoundPreference = () => {
  const [enabled, setEnabled] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored === null ? true : stored === 'true';
    } catch {
      return true;
    }
  });

  const toggle = useCallback(() => {
    setEnabled(prev => {
      const next = !prev;
      try { localStorage.setItem(STORAGE_KEY, String(next)); } catch {}
      return next;
    });
  }, []);

  return { soundEnabled: enabled, toggleSound: toggle };
};

/** Standalone check (for non-hook contexts like useScrollReveal) */
export function isSoundEnabled(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === null ? true : stored === 'true';
  } catch {
    return true;
  }
}
