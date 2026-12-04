import Image, { type StaticImageData } from 'next/image';
import { ActionCard } from '@/components/shared/ActionCard';
import { LiveImage } from '@/components/shared/LiveImage';
import { Reveal } from '@/components/shared/Reveal';
import site from '@/images/hero-plant.webp';
import type { Content } from '@/content';
import fertilizerSteam from '@/images/plant-fertilizer-steam.webp';
import fertilizer from '@/images/plant-fertilizer.webp';
import oilGasSteam from '@/images/plant-oilgas-steam.webp';
import oilGas from '@/images/plant-oilgas.webp';
import petrochemicalSteam from '@/images/plant-petrochemical-steam.webp';
import petrochemical from '@/images/plant-petrochemical.webp';
import powerSteam from '@/images/plant-power-steam.webp';
import power from '@/images/plant-power.webp';
import refinerySteam from '@/images/plant-refinery-steam.webp';
import refinery from '@/images/plant-refinery.webp';

const media: Record<string, { image: StaticImageData; steam: StaticImageData }> = {
  oilgas: { image: oilGas, steam: oilGasSteam },
  petrochemical: { image: petrochemical, steam: petrochemicalSteam },
  power: { image: power, steam: powerSteam },
  refinery: { image: refinery, steam: refinerySteam },
  fertilizer: { image: fertilizer, steam: fertilizerSteam },
};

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
              <LiveImage {...media[id]} video={`/media/plant-${id}.mp4`} alt={image} sizes={sizes} className="-z-10" />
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
