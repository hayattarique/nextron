import { Reveal } from '@/components/shared/Reveal';
import type { Content } from '@/content';

export default function About({ t: { about } }: { t: Content }) {
  return (
    <section id="about" className="section-space">
      <div className="container-page">
        <Reveal className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <h2 className="display-2">{about.title}</h2>
          <div className="lead space-y-4">
            {about.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <div className="relative mt-10 md:mt-20">
          {/* The signal line connecting each stage */}
          <div
            aria-hidden="true"
            className="signal-line absolute start-0 top-[0.4375rem] hidden h-0.5 w-full origin-left bg-linear-to-r from-brand to-primary lg:block rtl:origin-right rtl:bg-linear-to-l"
          />
          <ol data-rise className="grid gap-6 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-8">
            {about.stages.map(({ title, text }) => (
              <li key={title} className="relative max-sm:grid max-sm:grid-cols-[1rem_1fr] max-sm:gap-x-4">
                <span
                  aria-hidden="true"
                  className="block size-4 rounded-full border-[3px] border-brand bg-background max-sm:mt-1.5"
                />
                <h3 className="text-xl font-semibold [font-stretch:108%] sm:mt-5">{title}</h3>
                <p className="mt-1 text-muted-foreground max-sm:col-start-2 sm:mt-2">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
