import { Check } from 'lucide-react';
import { Reveal } from '@/components/shared/Reveal';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { services } from '@/lib/data';

function CheckList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-semibold">{title}</h4>
      <ul className="mt-3 space-y-2.5 text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5">
            <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="section-space bg-card">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <h2 className="display-2">Electrical and instrumentation services for critical operations</h2>
        </Reveal>

        <Accordion type="single" collapsible defaultValue={services[0].id} className="mt-12 border-t md:mt-16">
          {services.map((service) => (
            <AccordionItem key={service.id} value={service.id}>
              <AccordionTrigger className="group items-center py-6 hover:no-underline md:py-7 [&>svg]:size-5">
                <span className="grid flex-1 gap-2 md:grid-cols-[2fr_3fr] md:items-baseline md:gap-10">
                  <span className="text-xl font-semibold transition-colors [font-stretch:108%] group-hover:text-brand md:text-2xl">
                    {service.title}
                  </span>
                  <span className="text-base font-normal text-muted-foreground">{service.description}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="grid gap-8 pb-10 text-base sm:grid-cols-2 md:pl-[calc(40%+0.6rem)]">
                <CheckList title="What we do" items={service.details} />
                <CheckList title="What you get" items={service.capabilities} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
