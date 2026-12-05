import Logo from '@/components/ui/Logo';

/**
 * Runs in the page before anything is painted. The intro plays on a new visit or a refresh, not when moving between
 * pages or languages. It waits for the logo, but never for more than 1.5 seconds, and a click skips it.
 * The logo says how to go on (LogoPowerUp.tsx): 'power' when it can power on, 'still' when it shows as it is.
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
  document.addEventListener(
    'nx-logo',
    (event) => {
      if (root.getAttribute('data-intro') !== 'wait') return;
      clearTimeout(limit);
      const power = (event as CustomEvent).detail === 'power';
      root.setAttribute('data-intro', power ? 'power' : 'play');
      setTimeout(end, 2900);
    },
    { once: true },
  );
}

/** The opening: the logo powers on while a bar fills to 100% below it, then it dissolves as the page appears. */
export function Intro({ field }: { field: string }) {
  return (
    <>
      <div className="intro dark" aria-hidden="true" data-nosnippet>
        <div className="intro-sheet absolute inset-0" />
        <div className="relative flex w-[min(68vw,20rem)] flex-col items-center">
          <Logo preload play="intro" className="intro-logo w-full" />
          <div className="intro-rest mt-10 flex w-full flex-col items-center">
            <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
              <div className="intro-bar h-full rounded-full bg-primary" />
            </div>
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
