import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { KeepHyphens } from '@/components/shared/KeepHyphens';
import { Reveal } from '@/components/shared/Reveal';
import { servicePath, type Content } from '@/content';
import { serviceImages } from '@/images/services';
import { cn } from '@/lib/utils';

export default function Services({ t }: { t: Content }) {
  return (
    <section id="services" className="section-space bg-card">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <h2 className="display-2">{t.services.title}</h2>
        </Reveal>

        {/* On wide screens every image sits in the same frame beside the list. The row in use shows its own. */}
        <ul className="relative mt-8 md:mt-14 lg:pe-[calc(48%+3.5rem)]">
          {t.services.items.map(({ id, title, description, image }, index) => (
            <li key={id} className="border-b first:border-t">
              <Link href={servicePath(t, id)} className="group flex items-center gap-4 py-3 outline-offset-4 sm:gap-6 lg:py-6">
                <span
                  className={cn(
                    'relative size-18 shrink-0 overflow-hidden rounded-lg sm:size-24',
                    'lg:pointer-events-none lg:absolute lg:inset-y-0 lg:end-0 lg:size-auto lg:w-[48%] lg:rounded-xl',
                    index > 0 && 'lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100',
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
                  className="size-5 shrink-0 text-muted-foreground transition-[color,translate] group-hover:translate-x-1 group-hover:text-brand rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
