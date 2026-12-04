import Image, { type StaticImageData } from 'next/image';
import { ActionCard } from '@/components/shared/ActionCard';
import { Reveal } from '@/components/shared/Reveal';
import site from '@/images/hero-plant.webp';
import type { Content } from '@/content';
import fertilizer from '@/images/plant-fertilizer.webp';
import oilGas from '@/images/plant-oilgas.webp';
import petrochemical from '@/images/plant-petrochemical.webp';
import power from '@/images/plant-power.webp';
import refinery from '@/images/plant-refinery.webp';

/**
 * Photos are from pexels.com under the Pexels licence, in this order:
 * 31316362, 38602129, 20220795, 32399141, 29411309.
 */
const photos: Record<string, StaticImageData> = { oilgas: oilGas, petrochemical, power, refinery, fertilizer };

const sizes = '(min-width: 80rem) 400px, (min-width: 64rem) 32vw, (min-width: 40rem) 48vw, 92vw';
const card = 'dark relative isolate flex flex-col justify-end overflow-hidden rounded-xl text-foreground';

export default function Industries({ t: { industries, ui } }: { t: Content }) {
  return (
    <section id="industries" className="section-space">
      <div className="container-page">
        <Reveal className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <h2 className="display-2">{industries.title}</h2>
          <p className="lead">{industries.text}</p>
        </Reveal>

        <ul data-rise className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:mt-14 lg:grid-cols-3 lg:gap-5">
          {industries.items.map(({ id, name, text, image }) => (
            <li key={id} className={`${card} aspect-[4/5] p-4 max-sm:first:col-span-2 max-sm:first:aspect-[3/2] sm:p-6`}>
              <Image
                src={photos[id]}
                alt={image}
                fill
                sizes={sizes}
                placeholder="blur"
                quality={90}
                className="-z-10 object-cover object-[50%_25%]"
              />
              <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-background/95 via-background/70 via-50% to-transparent" />
              <h3 className="leading-snug font-semibold sm:text-xl sm:[font-stretch:108%]">{name}</h3>
              <p className="mt-2 hidden text-foreground/85 sm:block sm:min-h-[3lh] xl:min-h-[2lh]">{text}</p>
            </li>
          ))}
          <li className={`${card} p-6 max-sm:col-span-2 max-sm:pt-28 sm:aspect-[4/5]`}>
            <Image
              src={site}
              alt=""
              fill
              sizes="(min-width: 40rem) 800px, 150vw"
              placeholder="blur"
              className="-z-10 object-cover object-[22%_50%]"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/85 via-55% to-background/20" />
            <ActionCard {...industries.other} action={ui.consult} />
          </li>
        </ul>
      </div>
    </section>
  );
}
