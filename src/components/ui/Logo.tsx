import { useId } from 'react';
import Image from 'next/image';
import logo from '@/logo/nextron-logo.png';
import { cn } from '@/lib/utils';

const signal = 'M189 171 272 129 306 78 341 171 364 115 542 78';

/** The logo, drawn for dark surfaces. Every few seconds a pulse runs along its signal line. */
export default function Logo({ className, preload = false }: { className?: string; preload?: boolean }) {
  const letters = useId();

  return (
    <span className={cn('relative block w-28', className)}>
      <Image src={logo} alt="Nextron Electrical & Instrumentation" sizes="200px" preload={preload} className="h-auto w-full" />
      <svg viewBox="0 0 640 369" fill="none" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
        <clipPath id={letters}>
          <path d="M142 229 256 0H337L378 66 355 112 305 60 228 229ZM311 229 378 0H470L387 229Z" />
        </clipPath>
        <g clipPath={`url(#${letters})`}>
          <path d="M-60 240 30 -10H110L20 240Z" fill="#fff" fillOpacity="0.55" className="logo-shine" />
        </g>
        <path d={signal} pathLength="1" stroke="#ffb52e" strokeOpacity="0.55" strokeWidth="26" className="logo-pulse" />
        <path d={signal} pathLength="1" stroke="#fff7dc" strokeWidth="9" className="logo-pulse" />
      </svg>
    </span>
  );
}
