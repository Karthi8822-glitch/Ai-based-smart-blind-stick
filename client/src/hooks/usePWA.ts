import { useEffect, useState, useCallback } from 'react';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

export type InstallPlatform = 'chromium' | 'ios' | 'macos-safari' | 'unsupported';

function detectStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const displayModeStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: window-controls-overlay)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches;
  const iosStandalone = Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
  return displayModeStandalone || iosStandalone;
}

function detectPlatform(): InstallPlatform {
  if (typeof window === 'undefined') return 'unsupported';
  const ua = window.navigator.userAgent;
  const isIOS =
    /iPad|iPhone|iPod/i.test(ua) ||
    (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
  if (isIOS) return 'ios';

  const isSafari = /Safari/i.test(ua) && !/Chrome|CriOS|FxiOS|Edg|EdgiOS|OPR|Android/i.test(ua);
  const isMac = /Macintosh|Mac OS X/i.test(ua);
  if (isMac && isSafari) return 'macos-safari';

  return 'unsupported';
}

export function usePWA() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(() => detectStandalone());
  const [platform, setPlatform] = useState<InstallPlatform>(() => detectPlatform());
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [isInstalling, setIsInstalling] = useState<boolean>(false);

  useEffect(() => {
    const updateStandalone = () => setIsInstalled(detectStandalone());

    const mqlStandalone = window.matchMedia('(display-mode: standalone)');
    const mqlWco = window.matchMedia('(display-mode: window-controls-overlay)');
    mqlStandalone.addEventListener?.('change', updateStandalone);
    mqlWco.addEventListener?.('change', updateStandalone);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setPlatform('chromium');
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setIsInstalled(true);
    };

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Sync initial state on mount
    updateStandalone();
    setIsOnline(navigator.onLine);

    return () => {
      mqlStandalone.removeEventListener?.('change', updateStandalone);
      mqlWco.removeEventListener?.('change', updateStandalone);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const promptInstall = useCallback(async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    if (!deferredPrompt) return 'unavailable';
    setIsInstalling(true);
    try {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
        setIsInstalled(true);
      }
      return outcome;
    } catch {
      return 'dismissed';
    } finally {
      setIsInstalling(false);
    }
  }, [deferredPrompt]);

  const canInstall = !isInstalled && (deferredPrompt !== null || platform === 'ios' || platform === 'macos-safari');

  return {
    canInstall,
    hasNativePrompt: deferredPrompt !== null,
    isInstalled,
    isInstalling,
    isOnline,
    platform,
    promptInstall,
  };
}
