import { cn } from '@/lib/utils';

/** Settles content into place as it scrolls into view. Pure CSS, see globals.css. */
export function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('reveal', className)}>{children}</div>;
}
