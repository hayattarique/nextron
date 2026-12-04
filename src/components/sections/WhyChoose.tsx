import Image from 'next/image';
import { Reveal } from '@/components/shared/Reveal';
import { Button } from '@/components/ui/button';
import flange from '@/images/gauge-flange.webp';
import { siteConfig, whatsappHref } from '@/lib/config';
import { whyChooseItems } from '@/lib/data';

const results = [
  { value: 'Zero', label: 'Lost time incidents' },
  { value: '100%', label: 'Client satisfaction' },
];

export default function WhyChoose() {
  return (
    <section id="why-choose" className="section-space bg-card">
      <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
        <div>
          <Reveal>
            <h2 className="display-2">A crew you can count on when it matters</h2>
            <Image
              src={flange}
              alt="Bolted pipe flange beside a pressure gauge"
              sizes="(min-width: 80rem) 510px, (min-width: 64rem) 42vw, 92vw"
              placeholder="blur"
              className="mt-10 aspect-[16/10] w-full rounded-xl object-cover object-[50%_60%]"
            />
            <dl className="mt-8 grid grid-cols-2 gap-6">
              {results.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-muted-foreground">{label}</dt>
                  <dd className="text-4xl font-semibold tracking-tight text-brand [font-stretch:112%]">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="xl">
                <a href="#contact">Request a consultation</a>
              </Button>
              {siteConfig.contact.whatsapp && (
                <Button asChild size="xl" variant="outline">
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                    Message on WhatsApp
                  </a>
                </Button>
              )}
            </div>
          </Reveal>
        </div>

        <ul className="flex flex-col justify-between border-t">
          {whyChooseItems.map(({ id, title, description }) => (
            <li key={id} className="flex flex-1 flex-col justify-center border-b py-7">
              <h3 className="text-xl font-semibold [font-stretch:108%]">{title}</h3>
              <p className="mt-2 max-w-[58ch] text-muted-foreground">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
