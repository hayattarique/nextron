import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/shared/Reveal';
import { servicePath, type Content } from '@/content';
import gauge from '@/images/gauge.webp';

export default function Precision({ t }: { t: Content }) {
  const { precision } = t;

  return (
    <section className="dark overflow-hidden bg-background text-foreground">
      <div className="container-page grid lg:grid-cols-2 lg:gap-16">
        <Reveal className="pt-16 lg:py-28">
          <h2 className="display-2">{precision.title}</h2>
          <p className="lead mt-5">{precision.text}</p>
          <ol className="mt-8 grid gap-5 border-t pt-6 sm:grid-cols-3">
            {precision.steps.map(({ title, text }) => (
              <li key={title}>
                <h3 className="text-lg font-semibold text-primary">{title}</h3>
                <p className="mt-1 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
          <Link
            href={servicePath(t, 'calibration-services')}
            className="mt-7 inline-flex items-center gap-2 rounded-sm py-2 font-semibold underline-offset-4 hover:underline"
          >
            {precision.link} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </Reveal>

        {/* A still image of a pressure gauge. Only its small needle moves, in CSS, so it costs almost nothing. */}
        <div className="relative aspect-[5/4] overflow-hidden lg:aspect-auto">
          <div className="absolute top-[4%] right-0 aspect-[16/10] w-[174%] lg:top-[9%]">
            <Image
              src={gauge}
              alt={precision.image}
              fill
              sizes="(min-width: 64rem) 1020px, 174vw"
              placeholder="blur"
              className="object-cover"
            />
            <div className="absolute top-[30.4%] left-[71.33%] aspect-square w-[22.2%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
              <svg viewBox="-1 -1 2 2" className="gauge-needle size-full">
                <path d="M-.3-.036 0-.029 .86-.007V.007L0 .029-.3 .036Z" fill="#ff7a14" />
                <path d="M-.3 0H.86V.007L0 .029-.3 .036Z" fill="#d95300" />
                <circle r=".09" fill="#aab4c3" />
                <circle r=".055" fill="#2b3446" />
              </svg>
            </div>
          </div>
          {/* Blends the photo edges into the section */}
          <div className="absolute inset-0 bg-linear-to-r from-background via-transparent via-20% to-transparent" />
          <div className="absolute inset-0 bg-linear-to-l from-background via-transparent via-15% to-transparent" />
          <div className="absolute inset-0 bg-linear-to-t from-background via-transparent via-20% to-transparent" />
        </div>
      </div>
    </section>
  );
}
