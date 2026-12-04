import { ServiceList } from '@/components/sections/ServiceList';
import { Reveal } from '@/components/shared/Reveal';
import { servicePath, type Content } from '@/content';

export default function Services({ t }: { t: Content }) {
  return (
    <section id="services" className="section-space bg-card">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <h2 className="display-2">{t.services.title}</h2>
        </Reveal>
        <ServiceList
          items={t.services.items.map(({ id, title, description, image }) => ({
            id,
            title,
            description,
            image,
            href: servicePath(t, id),
          }))}
        />
      </div>
    </section>
  );
}
