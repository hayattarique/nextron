import Image from 'next/image';
import { Reveal } from '@/components/shared/Reveal';
import gauge from '@/images/gauge.webp';

export default function Calibration() {
  return (
    <section className="dark section-space overflow-hidden bg-[#00061c] text-foreground">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Reveal>
          <h2 className="display-2">Precision in every signal</h2>
          <p className="lead mt-6">
            Instruments drift. A five-point check compares each one with a certified reference from 4 to 20 mA. We
            record what we found, correct it, and document how we left it.
          </p>
        </Reveal>

        {/* A still image of a pressure gauge. Only its small needle moves, in CSS, so it costs almost nothing. */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <div className="absolute top-0 right-0 aspect-[16/10] h-[135%]">
            <Image
              src={gauge}
              alt="Pressure gauge reading just over 9 bar"
              fill
              sizes="(min-width: 64rem) 900px, 162vw"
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
          <div className="absolute inset-0 bg-linear-to-r from-[#00061c] via-transparent via-30% to-transparent" />
          <div className="absolute inset-0 bg-linear-to-l from-[#00061c] via-transparent via-15% to-transparent" />
          <div className="absolute inset-0 bg-linear-to-t from-[#00061c] via-transparent via-25% to-transparent" />
        </div>
      </div>
    </section>
  );
}
