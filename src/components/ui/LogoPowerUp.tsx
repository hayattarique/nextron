'use client';

import { useEffect, useRef } from 'react';
import { canPlayMotion } from '@/lib/device';
import { backLayers, frontLayers, logoLayers } from '@/lib/logo-power-up';

/**
 * When the logo powers on:
 * - intro: on the opening screen (Intro.tsx), which waits for this logo to be ready
 * - view: the first time it scrolls into view
 * Without a value it never plays: it shows finished, and only the soft glow and the sparks run.
 */
export type LogoPlay = 'intro' | 'view';

const STATES = ['nx-ready', 'nx-wait', 'nx-play', 'nx-done', 'nx-idle', 'nx-paused'];

/** Tells the opening screen how to go on: with the logo powering on, or with the logo as it is. */
const announce = (how: 'power' | 'still') => document.dispatchEvent(new CustomEvent('nx-logo', { detail: how }));

/**
 * The moving layers of the logo, laid under and over the logo image. The image itself stays the real logo:
 * it is what search engines, screen readers, slow devices and people who prefer less motion get.
 */
export default function LogoPowerUp({ play }: { play?: LogoPlay }) {
  const backRef = useRef<HTMLSpanElement>(null);
  const frontRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const back = backRef.current!;
    const front = frontRef.current!;
    const root = back.parentElement!;
    const image = root.querySelector<HTMLImageElement>('.nx-static')!;
    const html = document.documentElement;
    const intro = play === 'intro';
    const still = () => {
      root.classList.remove('nx-wait');
      if (intro) {
        const done = () => announce('still');
        image.decode().then(done, done);
      }
    };

    // No opening screen on this visit: nothing to do.
    if (intro && !html.hasAttribute('data-intro')) return;
    if (!canPlayMotion()) {
      root.classList.add('nx-ready');
      still();
      return () => root.classList.remove(...STATES);
    }

    const box = root.getBoundingClientRect();
    const willPlay = intro || (play === 'view' && !(box.bottom > 0 && box.top < innerHeight));
    root.classList.toggle('nx-wait', willPlay);
    root.classList.add('nx-ready');

    let alive = true;
    let started = false;
    const stop: (() => void)[] = [];

    // The pieces are cut from the very file the logo image loaded (sized for the screen), so nothing more downloads.
    let src = '';
    image
      .decode()
      .then(() => {
        src = image.currentSrc || image.src;
        return logoLayers(src);
      })
      .then((layers) => {
        if (!alive) return;
        root.style.setProperty('--nx-logo', `url("${src}")`);
        back.innerHTML = `<span class="nx-art"><span class="nx-cam">${backLayers(layers)}</span></span>`;
        front.innerHTML = `<span class="nx-art"><span class="nx-cam">${frontLayers(layers)}</span></span>`;
        root.classList.add('nx-idle');
        if (!willPlay) root.classList.add('nx-done');

        const fit = () => root.clientWidth && root.style.setProperty('--nx-k', String(root.clientWidth / 640));
        fit();
        const resize = new ResizeObserver(fit);
        resize.observe(root);
        stop.push(() => resize.disconnect());

        const finish = (event: AnimationEvent) => {
          if (!(event.target as Element).classList.contains('nx-static')) return;
          root.classList.add('nx-done');
          root.classList.remove('nx-wait');
        };
        root.addEventListener('animationend', finish);
        stop.push(() => root.removeEventListener('animationend', finish));

        // On the opening screen it starts with the screen; anywhere else, once the screen is gone and it is in view.
        let inView = false;
        const start = () => {
          const ready = intro ? html.getAttribute('data-intro') === 'power' : inView && !html.hasAttribute('data-intro');
          if (started || !willPlay || !ready) return;
          started = true;
          root.classList.add('nx-play');
        };
        const screen = new MutationObserver(start);
        screen.observe(html, { attributes: true, attributeFilter: ['data-intro'] });
        stop.push(() => screen.disconnect());
        // Everything pauses while the logo is off screen.
        const view = new IntersectionObserver(
          ([entry]) => {
            inView = entry.isIntersecting;
            root.classList.toggle('nx-paused', !inView);
            start();
          },
          { threshold: 0.25 },
        );
        view.observe(root);
        stop.push(() => view.disconnect());

        if (intro) announce('power');
        start();
      })
      .catch(() => {
        if (alive) still();
      });

    return () => {
      alive = false;
      stop.forEach((fn) => fn());
      back.innerHTML = '';
      front.innerHTML = '';
      root.classList.remove(...STATES);
    };
  }, [play]);

  return (
    <>
      <span ref={backRef} aria-hidden="true" className="nx-layer nx-back" />
      <span ref={frontRef} aria-hidden="true" className="nx-layer nx-front" />
    </>
  );
}
