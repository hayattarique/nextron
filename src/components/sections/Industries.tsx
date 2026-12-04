import Image, { type StaticImageData } from 'next/image';
import { ActionCard } from '@/components/shared/ActionCard';
import { LiveImage } from '@/components/shared/LiveImage';
import { Reveal } from '@/components/shared/Reveal';
import site from '@/images/hero-plant.webp';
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
import { industries } from '@/lib/data';

const media: Record<string, { image: StaticImageData; steam: StaticImageData; video: string; alt: string }> = {
  'oil-gas-processing': { image: oilGas, steam: oilGasSteam, video: '/media/plant-oilgas.mp4', alt: 'Gas processing plant at dusk with a lit flare' },
  petrochemical: { image: petrochemical, steam: petrochemicalSteam, video: '/media/plant-petrochemical.mp4', alt: 'Spherical storage tanks at dusk' },
  'power-generation': { image: power, steam: powerSteam, video: '/media/plant-power.mp4', alt: 'Combined cycle power units with steam rising' },
  refineries: { image: refinery, steam: refinerySteam, video: '/media/plant-refinery.mp4', alt: 'Refinery columns lit at dusk' },
  'fertilizer-chemical': { image: fertilizer, steam: fertilizerSteam, video: '/media/plant-fertilizer.mp4', alt: 'Fertilizer tower and silos at dusk' },
};

const sizes = '(min-width: 80rem) 400px, (min-width: 64rem) 32vw, (min-width: 40rem) 48vw, 92vw';
const card = 'relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-xl p-6';

export default function Industries() {
  return (
    <section id="industries" className="section-space">
      <div className="container-page">
        <Reveal className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <h2 className="display-2">Built for plants that can&apos;t afford to stop</h2>
          <p className="lead">
            Every sector has its own risks and rules. We work to API, IEC, NEC and ISA standards, and to your own
            specifications.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-3 lg:gap-5">
          {industries.map(({ id, name, description }) => (
            <li key={id} className={`dark text-foreground ${card}`}>
              <LiveImage
                {...media[id]}
                sizes={sizes}
                className="-z-10"
              />
              <div className="absolute inset-x-0 bottom-0 -z-10 h-3/5 bg-linear-to-t from-background via-background/80 to-transparent" />
              <h3 className="text-xl font-semibold [font-stretch:108%]">{name}</h3>
              <p className="mt-2 min-h-[2lh] text-foreground/85 sm:min-h-[3lh] xl:min-h-[2lh]">{description}</p>
            </li>
          ))}
          <li className={`dark text-foreground ${card}`}>
            <Image
              src={site}
              alt=""
              fill
              sizes="(min-width: 40rem) 800px, 150vw"
              placeholder="blur"
              className="-z-10 object-cover object-[22%_50%]"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/85 via-55% to-background/20" />
            <ActionCard
              title="Running a different kind of plant?"
              points={[
                'Shutdown and project crews',
                'Calibration and loop checks',
                'Installation and testing',
                'Maintenance and repairs',
                '24/7 emergency response',
              ]}
            />
          </li>
        </ul>
      </div>
    </section>
  );
}
