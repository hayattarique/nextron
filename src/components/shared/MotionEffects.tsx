'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { canPlayMotion } from '@/lib/device';

/**
 * Scroll effects for the whole page. The items of any `data-rise` list rise into place, and the gauge needle climbs
 * to its reading. Motion loads after the page has, and nothing is hidden until then, so the page never depends on it.
 */
export function MotionEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (!canPlayMotion()) return;
    const undo: (() => void)[] = [];
    let left = false;

    const start = async () => {
      const { animate, easeOut, inView, spring } = await import('@/lib/motion');
      if (left) return;
      const isBelow = (element: Element) => element.getBoundingClientRect().top > window.innerHeight;

      for (const item of document.querySelectorAll<HTMLElement>('[data-rise] > *')) {
        if (!isBelow(item)) continue;
        const show = () => item.style.removeProperty('opacity');
        item.style.opacity = '0';
        const stop = inView(
          item,
          () => {
            const row = [...item.parentElement!.children].filter((other) => (other as HTMLElement).offsetTop === item.offsetTop);
            void animate(
              item,
              { opacity: [0, 1], transform: ['translateY(2.5rem)', 'translateY(0rem)'] },
              { duration: 0.7, delay: row.indexOf(item) * 0.09, ease: easeOut },
            ).finished.then(() => {
              show();
              item.style.removeProperty('transform');
            });
          },
          { margin: '0px 0px -8% 0px' },
        );
        undo.push(stop, show);
      }

      const needle = document.querySelector<SVGElement>('.gauge-needle');
      if (needle && isBelow(needle)) {
        const rest = () => needle.removeAttribute('style');
        needle.style.animation = 'none';
        needle.style.transform = 'rotate(-225deg)';
        const stop = inView(
          needle,
          () => {
            void animate(
              needle,
              { transform: ['rotate(-225deg)', 'rotate(-66deg)'] },
              { type: spring, stiffness: 38, damping: 8, delay: 0.2 },
            ).finished.then(rest);
          },
          { amount: 0.6 },
        );
        undo.push(stop, rest);
      }
    };

    let timer: ReturnType<typeof setTimeout>;
    const wait = () => {
      timer = setTimeout(() => void start(), 300);
    };
    if (document.readyState === 'complete') wait();
    else window.addEventListener('load', wait, { once: true });

    return () => {
      left = true;
      clearTimeout(timer);
      window.removeEventListener('load', wait);
      undo.forEach((run) => run());
    };
  }, [pathname]);

  return null;
}
