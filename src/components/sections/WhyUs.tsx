import { ClipboardCheck, Clock, FileText, Handshake, ShieldCheck, Users, type LucideIcon } from 'lucide-react';
import { ActionCard } from '@/components/shared/ActionCard';
import { Reveal } from '@/components/shared/Reveal';
import type { Content } from '@/content';

const icons: Record<string, LucideIcon> = {
  safety: ShieldCheck,
  speed: Clock,
  people: Users,
  quality: ClipboardCheck,
  reports: FileText,
  partner: Handshake,
};

export default function WhyUs({ t: { why, ui } }: { t: Content }) {
  return (
    <section id="why-choose" className="section-space bg-card">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.45fr] lg:grid-rows-[auto_1fr] lg:gap-x-20">
        <Reveal>
          <h2 className="display-2">{why.title}</h2>
        </Reveal>

        <ul data-rise className="grid gap-6 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12 lg:row-span-2 lg:content-between">
          {why.items.map(({ icon, title, text }) => {
            const Icon = icons[icon];
            return (
              <li key={title} className="max-sm:grid max-sm:grid-cols-[2rem_1fr] max-sm:gap-x-4">
                <Icon className="size-8 text-brand" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="text-xl font-semibold [font-stretch:108%] sm:mt-5">{title}</h3>
                <p className="mt-1 text-muted-foreground max-sm:col-start-2 sm:mt-2">{text}</p>
              </li>
            );
          })}
        </ul>

        <div className="dark rounded-xl bg-background p-6 text-foreground md:p-8">
          <dl className="mb-7 grid grid-cols-2 gap-6 border-b pb-7">
            {why.results.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-muted-foreground">{label}</dt>
                <dd className="text-4xl font-semibold tracking-tight [font-stretch:112%]">{value}</dd>
              </div>
            ))}
          </dl>
          <ActionCard {...why.job} action={ui.consult} />
        </div>
      </div>
    </section>
  );
}
