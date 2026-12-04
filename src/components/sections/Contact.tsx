import { Clock, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react';
import { LazyContactForm } from '@/components/sections/LazyContactForm';
import { Reveal } from '@/components/shared/Reveal';
import { mapsHref, siteConfig, telHref, whatsappHref } from '@/lib/config';
import { cn } from '@/lib/utils';

const { address, careers, email, emergency, phone, phone2, whatsapp } = siteConfig.contact;
const link = 'inline-block rounded-sm py-2.5 underline-offset-4 transition-colors hover:text-brand hover:underline';

export default function Contact() {
  return (
    <section id="contact" className="dark section-space bg-background text-foreground">
      <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <Reveal>
          <h2 className="display-2">Tell us what your plant needs</h2>

          <a
            href={telHref(emergency || phone)}
            className="mt-10 flex items-center gap-4 rounded-xl border bg-card p-4 pr-6 transition-colors hover:border-primary"
          >
            <span className="relative grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground" aria-hidden="true">
              <span className="absolute inset-1 animate-ping rounded-full bg-primary/50" />
              <Phone className="relative size-5" />
            </span>
            <span>
              <span className="block text-muted-foreground">Emergency support, 24/7</span>
              <span className="block text-lg font-semibold whitespace-nowrap tabular-nums sm:text-xl">{emergency || phone}</span>
            </span>
          </a>

          <dl className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <Detail icon={Mail} label="Email">
              {[email, careers].filter(Boolean).map((inbox) => (
                <a key={inbox} href={`mailto:${inbox}`} className={cn(link, 'block w-fit')}>{inbox}</a>
              ))}
            </Detail>
            <Detail icon={Phone} label="Phone">
              {[phone, phone2].filter(Boolean).map((number) => (
                <a key={number} href={telHref(number)} className={cn(link, 'block w-fit whitespace-nowrap')}>{number}</a>
              ))}
              {whatsapp && (
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={link}>
                  Message on WhatsApp
                </a>
              )}
            </Detail>
            <Detail icon={MapPin} label="Office" className="sm:col-span-2 lg:col-span-1 xl:col-span-2">
              <a href={mapsHref} target="_blank" rel="noopener noreferrer" className={link}>
                {address.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </a>
            </Detail>
            <Detail icon={Clock} label="Office hours">
              <p className="py-2.5">
                Sunday to Thursday
                <br />
                8:00 AM to 8:00 PM
              </p>
            </Detail>
          </dl>
        </Reveal>

        <div className="rounded-xl border bg-card p-6 md:p-9">
          <LazyContactForm />
        </div>
      </div>
    </section>
  );
}

function Detail({
  icon: Icon,
  label,
  className,
  children,
}: {
  icon: LucideIcon;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn('relative pl-[3.75rem]', className)}>
      <dt className="text-sm text-muted-foreground">
        <span className="absolute top-0 left-0 grid size-11 place-items-center rounded-lg border bg-card text-primary" aria-hidden="true">
          <Icon className="size-5" />
        </span>
        {label}
      </dt>
      <dd>{children}</dd>
    </div>
  );
}
