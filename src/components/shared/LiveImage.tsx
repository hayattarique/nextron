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
 * A sharp still image with light layers on top: steam and flame as a small still, replaced by a short silent clip
 * while it is on screen. The layers are black apart from the steam, so "screen" blending leaves the image crisp.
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
  const [allowed, setAllowed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const root = ref.current;
    if (!root || !canPlayMotion()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const clip = root.querySelector('video');
        if (!entry.isIntersecting) return clip?.pause();
        if (clip) void clip.play().catch(() => {});
        else setAllowed(true);
      },
      { threshold: 0.4 },
    );
    // The first screen settles before any clip starts downloading.
    let timer: ReturnType<typeof setTimeout>;
    const start = () => {
      timer = setTimeout(() => observer.observe(root), priority ? 2500 : 0);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', start);
      observer.disconnect();
    };
  }, [priority]);

  // A device that can't keep up goes back to the still image.
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      const quality = ref.current?.querySelector('video')?.getVideoPlaybackQuality?.();
      if (quality && quality.totalVideoFrames > 24 && quality.droppedVideoFrames / quality.totalVideoFrames > 0.25) {
        setPlaying(false);
        setAllowed(false);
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
      {!playing && <Image src={steam} alt="" fill sizes={steamSizes} className={cn('object-cover mix-blend-screen', position)} />}
      {allowed && (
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
          onError={() => setAllowed(false)}
          className={cn(
            'absolute inset-0 size-full object-cover mix-blend-screen',
            position,
            playing ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}
    </div>
  );
}
