import { Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';
import Logo from '@/components/ui/Logo';
import { mapsHref, siteConfig, telHref } from '@/lib/config';
import { servicePath, type Content } from '@/content';

const { careers, email, phone, phone2 } = siteConfig.contact;
const socials = [
  { label: 'LinkedIn', href: siteConfig.social.linkedin },
  { label: 'Facebook', href: siteConfig.social.facebook },
].filter(({ href }) => href);
const contactLink = 'flex items-start gap-3 rounded-sm py-2.5 transition-colors hover:text-foreground';
const contactIcon = 'mt-0.5 size-5 shrink-0 text-primary';
const link = 'inline-block rounded-sm py-2.5 transition-colors hover:text-foreground';

export default function Footer({ t }: { t: Content }) {
  return (
    <footer className="dark border-t bg-background text-muted-foreground">
      <div className="container-page grid grid-cols-[2fr_3fr] gap-x-6 gap-y-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.6fr_1.2fr_1.5fr] lg:gap-12 lg:py-16">
        <div className="max-sm:col-span-2">
          <Logo className="w-44" play="view" />
          <p className="mt-6 max-w-[34ch]">
            {t.footer.text}
          </p>
        </div>

        <FooterColumn title={t.footer.explore}>
          {t.nav.map(({ id, label }) => (
            <li key={id}>
              <Link href={id === 'contact' ? '#contact' : `${t.home}#${id}`} className={link}>{label}</Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title={t.footer.services}>
          {t.services.items.map(({ id, title }) => (
            <li key={id}>
              <Link href={servicePath(t, id)} className={link}>{title}</Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title={t.footer.contact} className="max-sm:col-span-2">
          {[email, careers].filter(Boolean).map((inbox) => (
            <li key={inbox}>
              <a href={`mailto:${inbox}`} className={contactLink}>
                <Mail className={contactIcon} aria-hidden="true" />
                {inbox}
              </a>
            </li>
          ))}
          {[phone, phone2].filter(Boolean).map((number) => (
            <li key={number}>
              <a href={telHref(number)} className={contactLink}>
                <Phone className={contactIcon} aria-hidden="true" />
                <span dir="ltr">{number}</span>
              </a>
            </li>
          ))}
          <li>
            <a href={mapsHref} target="_blank" rel="noopener noreferrer" className={contactLink}>
              <MapPin className={contactIcon} aria-hidden="true" />
              <span>
                {t.contact.address.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </span>
            </a>
          </li>
          {socials.map(({ label, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className={link}>{label}</a>
            </li>
          ))}
        </FooterColumn>
      </div>

      <div className="container-page">
        <div className="flex flex-col gap-2 border-t py-7 text-sm md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {siteConfig.name}</p>
        <p>
          {t.footer.credit}{' '}
          <a href="https://esparksit.com" target="_blank" rel="noopener noreferrer" className={`${link} text-foreground`}>
            ESPARKS IT
          </a>
        </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h2 className="font-semibold text-foreground">{title}</h2>
      <ul className="mt-2">{children}</ul>
    </div>
  );
}
