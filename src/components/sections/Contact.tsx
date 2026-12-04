import { Mail, Phone } from 'lucide-react';
import { LazyContactForm } from '@/components/sections/LazyContactForm';
import { Reveal } from '@/components/shared/Reveal';
import type { Content } from '@/content';
import { siteConfig, telHref } from '@/lib/config';

const { email, emergency, phone } = siteConfig.contact;
const row = 'group flex w-fit items-center gap-4 rounded-md';
const badge = 'grid size-12 shrink-0 place-items-center rounded-full';

/** The quickest ways to reach Nextron. The footer right below lists every number, inbox and the address. */
export default function Contact({ t }: { t: Content }) {
  const { contact } = t;

  return (
    <section id="contact" className="dark section-space bg-background text-foreground">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <Reveal>
          <h2 className="display-2">{contact.title}</h2>

          <div className="mt-8 grid gap-6 lg:mt-12">
            <a href={telHref(emergency || phone)} className={row}>
              <span className={`${badge} bg-primary text-primary-foreground`} aria-hidden="true">
                <Phone className="size-5" />
              </span>
              <span>
                <span className="block text-sm text-muted-foreground">{contact.emergency}</span>
                <span className="block text-xl font-semibold whitespace-nowrap tabular-nums transition-colors group-hover:text-brand" dir="ltr">
                  {emergency || phone}
                </span>
              </span>
            </a>
            <a href={`mailto:${email}`} className={row}>
              <span className={`${badge} border text-primary`} aria-hidden="true">
                <Mail className="size-5" />
              </span>
              <span>
                <span className="block text-sm text-muted-foreground">{contact.email}</span>
                <span className="block text-xl font-semibold transition-colors group-hover:text-brand">{email}</span>
              </span>
            </a>
          </div>

          <p className="mt-8 text-muted-foreground">
            {contact.hoursTitle}
            <span className="block text-foreground">{contact.hours}</span>
          </p>
        </Reveal>

        <div className="flex flex-col rounded-xl border bg-card p-6 md:p-9">
          <LazyContactForm t={t.form} dir={t.dir} />
        </div>
      </div>
    </section>
  );
}
