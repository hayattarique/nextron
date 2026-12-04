import { ArrowRight } from 'lucide-react';
import { LiveImage } from '@/components/shared/LiveImage';
import { Button } from '@/components/ui/button';
import steam from '@/images/hero-plant-steam.webp';
import plant from '@/images/hero-plant.webp';

const stats = [
  { value: '20+', label: 'Years experience' },
  { value: '50+', label: 'Projects delivered' },
  { value: '99.8%', label: 'Uptime achieved' },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="dark relative isolate flex min-h-svh flex-col overflow-hidden bg-background text-foreground"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-[118vw] md:h-[86vw] lg:h-full">
        <LiveImage
          image={plant}
          steam={steam}
          video="/media/hero-plant.mp4"
          alt="Process plant at dusk with steam rising and a lit flare"
          sizes="(min-width: 64rem) max(100vw, 160vh), 160vw"
          position="object-[84%_50%] lg:object-[100%_50%]"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-t from-background from-8% via-background/70 via-32% to-transparent to-62% lg:from-0% lg:via-background/35 lg:via-25% lg:to-45%" />
        <div className="absolute inset-y-0 left-0 hidden w-3/5 bg-linear-to-r from-background/90 via-background/60 to-transparent lg:block" />
        <div className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-background/75 to-transparent" />
      </div>

      <div className="container-page flex flex-1 flex-col justify-end pt-[84vw] pb-10 md:pt-[62vw] lg:justify-center lg:pt-32 lg:pb-14">
        <h1 className="display-1">
          Skilled technicians. <span className="block text-primary">Fast response.</span>
        </h1>
        <p className="lead mt-5 max-w-[34rem] text-foreground/85! lg:mt-7 lg:max-w-[25rem] xl:max-w-[29rem]">
          Trained electrical and instrumentation crews for oil and gas, petrochemical and power plants, on site for
          normal operation, shutdowns and projects.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-10">
          <Button asChild size="xl">
            <a href="#contact">
              Request a consultation <ArrowRight />
            </a>
          </Button>
          <Button asChild size="xl" variant="outline">
            <a href="#services">View services</a>
          </Button>
        </div>
      </div>

      <dl className="container-page grid grid-cols-3 gap-4 pb-10 md:gap-10">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end border-t border-foreground/20 pt-5">
            <dt className="mt-1 text-sm text-muted-foreground md:text-base">{label}</dt>
            <dd className="text-2xl font-semibold tracking-tight [font-stretch:112%] md:text-4xl">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
