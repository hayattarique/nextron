'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { KeepHyphens } from '@/components/shared/KeepHyphens';
import { serviceImages } from '@/images/services';
import { canPlayMotion } from '@/lib/device';
import { cn } from '@/lib/utils';

type Item = { id: string; href: string; title: string; description: string; image: string };

/**
 * On wide screens every image sits in the same frame beside the list. Pointing at a row wipes its image in and moves
 * the marker to it. Phones show each image as a thumbnail.
 */
export function ServiceList({ items }: { items: Item[] }) {
  const [{ active, previous }, setShown] = useState({ active: 0, previous: 0 });
  const list = useRef<HTMLUListElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const motion = useRef<typeof import('@/lib/motion')>(undefined);

  const show = (index: number) => setShown((now) => (now.active === index ? now : { active: index, previous: now.active }));

  /** Loads Motion when a pointer first reaches the list. The first swap may happen without it. */
  const loadMotion = () => {
    if (!motion.current && canPlayMotion()) void import('@/lib/motion').then((module) => (motion.current = module));
  };

  useLayoutEffect(() => {
    const row = list.current?.children[active] as HTMLElement | undefined;
    if (!row || !marker.current) return;
    const place = { transform: `translateY(${row.offsetTop}px)`, height: `${row.offsetHeight}px` };
    if (!motion.current || active === previous) {
      Object.assign(marker.current.style, place);
      return;
    }
    const { animate, easeOut, spring } = motion.current;
    animate(marker.current, place, { type: spring, stiffness: 320, damping: 32 });
    if (window.matchMedia('(min-width: 64rem)').matches) {
      animate(
        row.querySelector('[data-image]')!,
        { clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'] },
        { duration: 0.55, ease: easeOut },
      );
    }
  }, [active, previous]);

  // Text wraps differently as the window changes size, so the marker is measured again.
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      const row = list.current?.children[active] as HTMLElement | undefined;
      if (row && marker.current) {
        Object.assign(marker.current.style, { transform: `translateY(${row.offsetTop}px)`, height: `${row.offsetHeight}px` });
      }
    });
    if (list.current) observer.observe(list.current);
    return () => observer.disconnect();
  }, [active]);

  return (
    <div className="relative mt-8 md:mt-14" onPointerEnter={loadMotion} onFocus={loadMotion}>
      <span ref={marker} aria-hidden="true" className="absolute -start-5 top-0 hidden w-1 rounded-full bg-primary lg:block" />
      <ul ref={list} className="lg:pe-[calc(48%+3.5rem)]">
        {items.map(({ id, href, title, description, image }, index) => (
          <li key={id} className="border-b first:border-t" onPointerEnter={() => show(index)} onFocus={() => show(index)}>
            <Link href={href} className="group flex items-center gap-4 py-3 outline-offset-4 sm:gap-6 lg:py-6">
              <span
                data-image
                className={cn(
                  'relative size-18 shrink-0 overflow-hidden rounded-lg sm:size-24',
                  'lg:pointer-events-none lg:absolute lg:inset-y-0 lg:end-0 lg:size-auto lg:w-[48%] lg:rounded-xl',
                  index === active ? 'lg:z-2' : index === previous ? 'lg:z-1' : 'lg:opacity-0',
                )}
              >
                <Image
                  src={serviceImages[id].src}
                  alt={image}
                  fill
                  sizes="(min-width: 64rem) 900px, 160px"
                  placeholder="blur"
                  className={cn('object-cover', serviceImages[id].position)}
                />
              </span>
              <span className="flex-1">
                <span className="block text-lg leading-snug font-semibold transition-colors [font-stretch:108%] group-hover:text-brand md:text-xl">
                  <KeepHyphens text={title} />
                </span>
                <span className="mt-1.5 hidden text-muted-foreground sm:block">{description}</span>
              </span>
              <ArrowRight
                className="size-5 shrink-0 text-muted-foreground transition-[color,translate] max-[22.49rem]:hidden group-hover:translate-x-1 group-hover:text-brand rtl:rotate-180 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
