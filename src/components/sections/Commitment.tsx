import { Award, BadgeCheck, Eye, Handshake, ShieldCheck, type LucideIcon } from 'lucide-react';
import { ActionCard } from '@/components/shared/ActionCard';
import { Reveal } from '@/components/shared/Reveal';
import { commitments } from '@/lib/data';

const icons: Record<string, LucideIcon> = { Award, BadgeCheck, Eye, Handshake, ShieldCheck };

export default function Commitment() {
  return (
    <section className="section-space">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <h2 className="display-2">The standards we hold ourselves to</h2>
        </Reveal>
        <ul className="mt-12 grid auto-rows-fr gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-3 lg:gap-5">
          {commitments.map(({ id, title, description, icon }) => {
            const Icon = icons[icon] ?? ShieldCheck;
            return (
              <li key={id} className="flex flex-col rounded-xl border bg-card p-6 md:p-7">
                <Icon className="size-8 text-brand" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-6 text-xl font-semibold [font-stretch:108%]">{title}</h3>
                <p className="mt-2 text-muted-foreground">{description}</p>
              </li>
            );
          })}
          <li className="dark flex flex-col justify-end rounded-xl bg-background p-6 text-foreground md:p-7">
            <ActionCard
              title="What you get on every job"
              points={['Safety-trained field crews', 'As-found and as-left reports', 'Full work documentation']}
            />
          </li>
        </ul>
      </div>
    </section>
  );
}
