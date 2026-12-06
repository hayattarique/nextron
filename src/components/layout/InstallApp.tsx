'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Share } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Content } from '@/content';

/** Chrome's install prompt, kept until the visitor taps Install. */
type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> };

const DISMISSED = 'nx-install-dismissed';
/** How long "Not now" lasts before the card may show again. */
const QUIET_DAYS = 30;
/** How long a visitor is on the site before the card shows: never during the intro or straight away. */
const DELAY_MS = 12_000;

const isStandalone = () =>
  matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;

const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

function recentlyDismissed() {
  try {
    const at = Number(localStorage.getItem(DISMISSED));
    return at > 0 && Date.now() - at < QUIET_DAYS * 864e5;
  } catch {
    return false;
  }
}

/**
 * Offers the site as an app on phones and tablets. On Android the card's Install button opens Chrome's own install
 * dialog; on iPhone and iPad, where sites can't ask, it shows how to add it from the Share menu.
 * Also starts the service worker (public/sw.js) that keeps visited pages working offline.
 */
export function InstallApp({ t }: { t: Content['app'] }) {
  const [mode, setMode] = useState<'android' | 'ios' | null>(null);
  const prompt = useRef<InstallPrompt | null>(null);

  useEffect(() => {
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      const register = () => navigator.serviceWorker.register('/sw.js').catch(() => {});
      if (document.readyState === 'complete') register();
      else addEventListener('load', register, { once: true });
    }

    if (isStandalone() || recentlyDismissed() || !matchMedia('(pointer: coarse)').matches) return;

    let timer = 0;
    const showAs = (next: 'android' | 'ios') => {
      clearTimeout(timer);
      timer = window.setTimeout(function show() {
        // Wait for the intro to finish if it is still playing.
        if (document.documentElement.hasAttribute('data-intro')) timer = window.setTimeout(show, 1000);
        else setMode(next);
      }, DELAY_MS);
    };
    const onPrompt = (event: Event) => {
      event.preventDefault();
      prompt.current = event as InstallPrompt;
      showAs('android');
    };
    const onInstalled = () => {
      prompt.current = null;
      setMode(null);
    };

    addEventListener('beforeinstallprompt', onPrompt);
    addEventListener('appinstalled', onInstalled);
    if (isIos()) showAs('ios');
    return () => {
      clearTimeout(timer);
      removeEventListener('beforeinstallprompt', onPrompt);
      removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const close = () => {
    try {
      localStorage.setItem(DISMISSED, String(Date.now()));
    } catch {}
    setMode(null);
  };

  const install = async () => {
    const event = prompt.current;
    if (!event) return close();
    prompt.current = null;
    await event.prompt();
    const { outcome } = await event.userChoice;
    if (outcome === 'dismissed') close();
    else setMode(null);
  };

  if (!mode) return null;

  return (
    <aside
      aria-label={t.install}
      className="dark fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 mx-auto max-w-md rounded-xl border border-border bg-card p-4 text-card-foreground shadow-2xl shadow-black/40 motion-safe:animate-[nx-install-in_0.4s_ease-out]"
    >
      <div className="flex items-start gap-3.5">
        <Image src="/icons/icon-192.png" alt="" width={48} height={48} unoptimized className="size-12 shrink-0 rounded-xl" />
        <div className="min-w-0 flex-1">
          <p className="font-semibold leading-snug">{t.install}</p>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {mode === 'ios' ? (
              <>
                <Share aria-hidden className="me-1 inline size-4 -translate-y-px text-primary" />
                {t.iosText}
              </>
            ) : (
              t.installText
            )}
          </p>
        </div>
      </div>
      <div className="mt-3.5 flex justify-end gap-2">
        {mode === 'android' ? (
          <>
            <Button variant="ghost" onClick={close}>{t.later}</Button>
            <Button onClick={install} className="font-semibold">{t.installButton}</Button>
          </>
        ) : (
          <Button onClick={close} className="font-semibold">{t.iosButton}</Button>
        )}
      </div>
    </aside>
  );
}
