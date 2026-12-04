'use client';

import { useEffect, useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { cn } from '@/lib/utils';

const steamSizes = '640px';

type Connection = { saveData?: boolean; effectiveType?: string };

/** Motion is an extra. Slow devices, slow networks and people who prefer less motion keep the still image. */
function canPlayMotion() {
  const { connection, deviceMemory, hardwareConcurrency } = navigator as Navigator & {
    connection?: Connection;
    deviceMemory?: number;
  };
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (connection?.saveData || /2g/.test(connection?.effectiveType ?? '')) return false;
  return (deviceMemory ?? 8) > 2 && (hardwareConcurrency ?? 8) > 2;
}

/**
 * A sharp still image with steam and flame on top, as a short silent clip that fades in and plays while on screen.
 * Devices that can't play it get a still of the steam instead, so nobody sees moving steam stand still first.
 * Both layers are black apart from the steam, so "screen" blending leaves the image crisp.
 */
export function LiveImage({
  image,
  steam,
  video,
  alt,
  sizes,
  className,
  position = 'object-[50%_25%]',
  priority = false,
}: {
  image: StaticImageData;
  steam: StaticImageData;
  video: string;
  alt: string;
  sizes: string;
  className?: string;
  position?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [steamLayer, setSteamLayer] = useState<'none' | 'still' | 'clip'>('none');
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (!canPlayMotion()) {
      // Read after the first paint: the server can't know what this device can play.
      const frame = requestAnimationFrame(() => setSteamLayer('still'));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const clip = root.querySelector('video');
        if (!entry.isIntersecting) return clip?.pause();
        if (clip) void clip.play().catch(() => {});
        else setSteamLayer('clip');
      },
      { threshold: 0.4 },
    );
    // The main image gets on screen first, then the clips. A longer wait would make the steam arrive late.
    let timer: ReturnType<typeof setTimeout>;
    const start = () => {
      timer = setTimeout(() => observer.observe(root), priority ? 300 : 0);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', start);
      observer.disconnect();
    };
  }, [priority]);

  // Some phones refuse to play clips, for example in Low Power Mode.
  useEffect(() => {
    if (steamLayer !== 'clip') return;
    ref.current
      ?.querySelector('video')
      ?.play()
      .catch((error: DOMException) => error.name === 'NotAllowedError' && setSteamLayer('still'));
  }, [steamLayer]);

  // A device that can't keep up goes back to the still image.
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      const quality = ref.current?.querySelector('video')?.getVideoPlaybackQuality?.();
      if (quality && quality.totalVideoFrames > 24 && quality.droppedVideoFrames / quality.totalVideoFrames > 0.25) {
        setPlaying(false);
        setSteamLayer('still');
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, [playing]);

  return (
    <div ref={ref} className={cn('absolute inset-0 isolate', className)}>
      <Image
        src={image}
        alt={alt}
        fill
        sizes={sizes}
        placeholder="blur"
        preload={priority}
        fetchPriority={priority ? 'high' : undefined}
        quality={90}
        className={cn('object-cover', position)}
      />
      {steamLayer === 'still' && <Image src={steam} alt="" fill sizes={steamSizes} className={cn('object-cover mix-blend-screen', position)} />}
      {steamLayer === 'clip' && (
        // Steam and flames stay near the top, so the lower part of the clip is never drawn.
        <div className="absolute inset-x-0 top-0 h-[70%] overflow-hidden">
          <video
            src={video}
            muted
            loop
            autoPlay
            playsInline
            disablePictureInPicture
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setPlaying(true)}
            onError={() => setSteamLayer('still')}
            className={cn(
              'absolute inset-x-0 top-0 h-[calc(100%/0.7)] w-full object-cover mix-blend-screen transition-opacity duration-700',
              position,
              playing ? 'opacity-100' : 'opacity-0',
            )}
          />
        </div>
      )}
    </div>
  );
}
