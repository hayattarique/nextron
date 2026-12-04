import Image from 'next/image';
import logo from '@/logo/nextron-logo.png';
import { cn } from '@/lib/utils';

/** The logo is drawn for dark surfaces. */
export default function Logo({ className, preload = false }: { className?: string; preload?: boolean }) {
  return (
    <Image
      src={logo}
      alt="Nextron Electrical & Instrumentation"
      sizes="200px"
      preload={preload}
      className={cn('h-auto w-28', className)}
    />
  );
}
