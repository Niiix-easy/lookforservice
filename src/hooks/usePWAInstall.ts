import { useState, useEffect, useCallback } from 'react';

let deferredPrompt: any = null;

export const usePWAInstall = (autoPrompt = false) => {
  const [canInstall, setCanInstall] = useState(false);
  const isStandalone = typeof window !== 'undefined' && window.matchMedia('(display-mode: standalone)').matches;

  const install = useCallback(async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    setCanInstall(false);
  }, []);

  useEffect(() => {
    if (isStandalone) return;
    const handler = (e: Event) => {
      e.preventDefault();
      deferredPrompt = e;
      setCanInstall(true);
    };
    window.addEventListener('beforeinstallprompt', handler);

    const installed = () => setCanInstall(false);
    window.addEventListener('appinstalled', installed);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('appinstalled', installed);
    };
  }, [isStandalone]);

  // Auto-prompt: show native install dialog automatically
  useEffect(() => {
    if (!autoPrompt || !canInstall || isStandalone) return;
    const alreadyPrompted = sessionStorage.getItem('pwa-auto-prompted');
    if (alreadyPrompted) return;
    sessionStorage.setItem('pwa-auto-prompted', '1');
    install();
  }, [autoPrompt, canInstall, isStandalone, install]);

  return { canInstall, install, isStandalone };
};
