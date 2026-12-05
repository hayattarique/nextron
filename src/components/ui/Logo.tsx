import Image from 'next/image';
import logo from '@/logo/nextron-logo.png';
import LogoPowerUp, { type LogoPlay } from '@/components/ui/LogoPowerUp';
import { cn } from '@/lib/utils';

/**
 * The logo, drawn for dark surfaces. It powers on piece by piece (see LogoPowerUp), then its bolt and tagline
 * keep a soft glow and a spark runs along them every few seconds.
 */
export default function Logo({ className, preload = false, play }: { className?: string; preload?: boolean; play?: LogoPlay }) {
  return (
    <span className={cn('nx-logo relative isolate block w-28', className)} data-play={play}>
      <Image src={logo} alt="Nextron Electrical & Instrumentation" sizes="320px" preload={preload} className="nx-static relative z-[1] h-auto w-full" />
      <LogoPowerUp play={play} />
    </span>
  );
}
