import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

/** Content of the closing card in a grid: a heading, a few points and one button along the bottom. */
export function ActionCard({ title, points, action }: { title: string; points: string[]; action: string }) {
  return (
    <>
      <h3 className="text-xl font-semibold text-balance [font-stretch:108%]">{title}</h3>
      <ul className="mt-3 space-y-1.5 text-foreground/90">
        {points.map((point) => (
          <li key={point} className="flex gap-2.5">
            <Check className="mt-1 size-4 shrink-0 text-primary" strokeWidth={3} aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>
      <Button asChild size="xl" className="mt-5 w-full">
        <a href="#contact">
          {action} <ArrowRight className="rtl:rotate-180" />
        </a>
      </Button>
    </>
  );
}
