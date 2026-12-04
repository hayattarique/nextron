import { Reveal } from '@/components/shared/Reveal';

const stages = [
  { title: 'Supply', text: 'Instrument technicians, electrical supervisors and field crews, ready for site work.' },
  { title: 'Calibrate', text: 'Field instruments and control valves, checked with certified equipment.' },
  { title: 'Verify', text: 'Signals, interlocks and loops proven before the plant starts up.' },
  { title: 'Maintain', text: 'Fault diagnostics, shutdown support and emergency breakdown response.' },
];

export default function About() {
  return (
    <section id="about" className="section-space">
      <div className="container-page">
        <Reveal className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <h2 className="display-2">One E&amp;I contractor, from first mobilization to steady running</h2>
          <div className="lead space-y-4">
            <p>
              Nextron Electrical &amp; Instrumentation is a specialist contractor for work where precision, reliability
              and compliance are non-negotiable.
            </p>
            <p>We support EPC contractors, operating companies and maintenance teams through every stage.</p>
          </div>
        </Reveal>

        <div className="relative mt-16 md:mt-24">
          {/* The signal line connecting each stage */}
          <div
            aria-hidden="true"
            className="signal-line absolute top-[0.4375rem] left-0 hidden h-0.5 w-full origin-left bg-linear-to-r from-brand to-primary lg:block"
          />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {stages.map(({ title, text }) => (
              <li key={title} className="relative">
                <span
                  aria-hidden="true"
                  className="block size-4 rounded-full border-[3px] border-brand bg-background"
                />
                <h3 className="mt-5 text-xl font-semibold [font-stretch:108%]">{title}</h3>
                <p className="mt-2 max-w-[30ch] text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
