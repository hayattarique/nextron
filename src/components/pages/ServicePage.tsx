import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Contact from '@/components/sections/Contact';
import { KeepHyphens } from '@/components/shared/KeepHyphens';
import { Button } from '@/components/ui/button';
import { SectionErrorBoundary } from '@/components/ui/SectionErrorBoundary';
import { ar, en, pageMetadata, servicePath, type Content } from '@/content';
import { serviceImages } from '@/images/services';
import { businessId, siteConfig, whatsappHref } from '@/lib/config';

const findService = (t: Content, id: string) => t.services.items.find((service) => service.id === id);

export function serviceMetadata(t: Content, id: string) {
  const service = findService(t, id);
  if (!service) return {};
  return pageMetadata(t, (language) => servicePath(language, id), `${service.search.title} | Nextron`, service.search.text);
}

export function ServicePage({ t, id }: { t: Content; id: string }) {
  const service = findService(t, id);
  if (!service) notFound();
  const { src } = serviceImages[id];
  const others = t.services.items.filter((item) => item.id !== id);

  const url = (path: string) => new URL(path, siteConfig.url).href;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.search.title,
        serviceType: service.title,
        description: service.search.text,
        url: url(servicePath(t, id)),
        image: url(src.src),
        provider: { '@id': businessId },
        areaServed: [
          { '@type': 'City', name: 'Yanbu' },
          { '@type': 'Country', name: 'Saudi Arabia' },
        ],
        availableLanguage: ['en', 'ar'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: siteConfig.name, item: url(t.home) },
          { '@type': 'ListItem', position: 2, name: service.title },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Header nav={t.nav} ui={t.ui} home={t.home} translation={servicePath(t === en ? ar : en, id)} />
      <main>
        <section id="top" className="dark bg-background text-foreground">
          <div className="container-page grid items-center gap-8 pt-24 pb-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:pt-32 lg:pb-20">
            <div className="relative aspect-4/3 overflow-hidden rounded-xl lg:order-last">
              <Image
                src={src}
                alt={service.image}
                fill
                sizes="(min-width: 64rem) 640px, 92vw"
                placeholder="blur"
                preload
                fetchPriority="high"
                quality={90}
                className="object-cover"
              />
            </div>

            <div>
              <Link
                href={`${t.home}#services`}
                className="inline-flex items-center gap-2 rounded-sm py-2 font-medium text-foreground/85 transition-colors hover:text-primary"
              >
                <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
                {t.services.all}
              </Link>
              <h1 className="display-2 mt-3"><KeepHyphens text={service.title} /></h1>
              <p className="lead mt-5 text-foreground/85!">{service.overview}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="xl">
                  <a href="#contact">
                    {t.ui.consult} <ArrowRight className="rtl:rotate-180" />
                  </a>
                </Button>
                {siteConfig.contact.whatsapp && (
                  <Button asChild size="xl" variant="outline">
                    <a href={whatsappHref} target="_blank" rel="noopener noreferrer">{t.ui.whatsapp}</a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="section-space">
          <div data-rise className="container-page grid gap-12 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr] lg:gap-14">
            <List title={t.services.doTitle} items={service.details} />
            <List title={t.services.getTitle} items={service.capabilities} />
            <div className="rounded-xl border bg-card p-6 md:col-span-2 md:p-8 lg:col-span-1 lg:self-start">
              <h2 className="text-xl font-semibold [font-stretch:108%]">{t.services.sendTitle}</h2>
              <ol className="mt-5 space-y-3.5 text-muted-foreground">
                {service.send.map((item, index) => (
                  <li key={item} className="flex gap-3">
                    <span className="w-4 shrink-0 font-semibold text-brand tabular-nums">{index + 1}</span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <nav aria-labelledby="other-services" className="border-t bg-card py-14 md:py-20">
          <div className="container-page">
            <h2 id="other-services" className="text-2xl font-semibold [font-stretch:110%]">{t.services.others}</h2>
            <ul className="mt-6 grid border-t sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
              {others.map(({ id: otherId, title }) => (
                <li key={otherId} className="border-b">
                  <Link
                    href={servicePath(t, otherId)}
                    className="group flex h-full items-center justify-between gap-4 py-5 text-lg font-medium transition-colors hover:text-brand"
                  >
                    {title}
                    <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-brand rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <SectionErrorBoundary>
          <Contact t={t} />
        </SectionErrorBoundary>
      </main>
      <Footer t={t} />
    </>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="text-xl font-semibold [font-stretch:108%]">{title}</h2>
      <ul className="mt-5 space-y-3.5 text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <Check className="mt-1 size-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
