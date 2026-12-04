import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import { mapsHref, siteConfig, telHref } from '@/lib/config';
import { navLinks, services } from '@/lib/data';

const { address, careers, email, phone, phone2 } = siteConfig.contact;
const socials = [
  { label: 'LinkedIn', href: siteConfig.social.linkedin },
  { label: 'Facebook', href: siteConfig.social.facebook },
].filter(({ href }) => href);
const contactLink = 'flex items-start gap-3 rounded-sm py-2.5 transition-colors hover:text-foreground';
const contactIcon = 'mt-0.5 size-5 shrink-0 text-primary';
const link = 'inline-block rounded-sm py-2.5 transition-colors hover:text-foreground';

export default function Footer() {
  return (
    <footer className="dark border-t bg-background text-muted-foreground">
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.6fr_1.2fr_1.5fr]">
        <div>
          <Logo className="w-44" />
          <p className="mt-6 max-w-[34ch]">
            Electrical and instrumentation services for oil and gas, petrochemical and power plants.
          </p>
        </div>

        <FooterColumn title="Explore">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className={link}>{label}</a>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Services">
          {services.map(({ id, title }) => (
            <li key={id}>
              <a href="#services" className={link}>{title}</a>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Contact">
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
                {number}
              </a>
            </li>
          ))}
          <li>
            <a href={mapsHref} target="_blank" rel="noopener noreferrer" className={contactLink}>
              <MapPin className={contactIcon} aria-hidden="true" />
              <span>
                {address.map((line) => (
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
          Designed and developed by{' '}
          <a href="https://tariqhayat.com" target="_blank" rel="noopener noreferrer" className={`${link} text-foreground`}>
            Tarique Hayat
          </a>
        </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-semibold text-foreground">{title}</h2>
      <ul className="mt-2">{children}</ul>
    </div>
  );
}
