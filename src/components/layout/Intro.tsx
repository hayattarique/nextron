import Image from 'next/image';
import logo from '@/logo/nextron-logo.png';

/**
 * Runs in the page before anything is painted. The intro plays on a new visit or a refresh, not when moving between
 * pages or languages. It waits for the logo, but never for more than 1.5 seconds, and a click skips it.
 */
function playIntro() {
  const root = document.documentElement;
  const visit = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  const fromThisSite = document.referrer.startsWith(location.origin + '/');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (visit?.type !== 'reload' && (visit?.type === 'back_forward' || fromThisSite)) return;

  const end = () => root.removeAttribute('data-intro');
  const limit = setTimeout(end, 1500);
  root.setAttribute('data-intro', 'wait');
  document.querySelector('.intro')!.addEventListener('click', end);
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector<HTMLImageElement>('.intro img')!.decode().then(() => {
      if (!root.hasAttribute('data-intro')) return;
      clearTimeout(limit);
      root.setAttribute('data-intro', 'play');
      setTimeout(end, 2900);
    }, end);
  });
}

/** The opening: a bar fills to 100% below the logo, which then dissolves as the page appears. */
export function Intro({ field }: { field: string }) {
  return (
    <>
      <div className="intro dark" aria-hidden="true" data-nosnippet>
        <div className="intro-sheet absolute inset-0" />
        <div className="relative flex w-[min(68vw,20rem)] flex-col items-center">
          <Image src={logo} alt="" sizes="320px" loading="eager" className="intro-logo h-auto w-full" />
          <div className="intro-rest mt-10 flex w-full flex-col items-center">
            <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
              <div className="intro-bar h-full rounded-full bg-primary" />
            </div>
            <p className="intro-percent mt-3 font-semibold text-primary tabular-nums" />
            <p className="mt-6 whitespace-nowrap text-foreground sm:text-lg">{field}</p>
            <div className="mt-4 flex gap-2">
              {[0, 0.2, 0.4].map((delay) => (
                <span key={delay} className="intro-dot size-2 rounded-full bg-primary" style={{ animationDelay: `${delay}s` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: `(${playIntro.toString()})()` }} />
    </>
  );
}
