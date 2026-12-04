'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import type { Content } from '@/content';
import { cn } from '@/lib/utils';

const languages = [
  { lang: 'en', label: 'English', short: 'EN' },
  { lang: 'ar', label: 'العربية', short: 'عربي' },
];

/** Both languages, always visible, with the current one filled in. */
function LanguageSwitch({ current, translation, label }: { current: string; translation: string; label: string }) {
  return (
    <div role="group" aria-label={label} dir="ltr" className="flex shrink-0 rounded-md border border-foreground/30 p-0.5 text-sm font-medium">
      {languages.map(({ lang, label: name, short }) => {
        const text = (
          <>
            <span aria-hidden className="sm:hidden">{short}</span>
            <span className="max-sm:sr-only">{name}</span>
          </>
        );
        const shape = cn(lang === 'ar' && 'sm:text-base', 'flex h-10 min-w-10 items-center justify-center rounded-[5px] px-2 sm:px-2.5 whitespace-nowrap lg:h-8');
        return lang === current ? (
          <span key={lang} lang={lang} aria-current="true" className={cn(shape, 'bg-foreground text-background')}>{text}</span>
        ) : (
          <a key={lang} lang={lang} hrefLang={lang} href={translation} className={cn(shape, 'transition-colors hover:bg-foreground/10')}>{text}</a>
        );
      })}
    </div>
  );
}

type Props = {
  nav: Content['nav'];
  ui: Content['ui'];
  /** Set on inner pages, where section links lead back to the home page. */
  home?: string;
  /** This page in the other language. */
  translation: string;
};

export default function Header({ nav, ui, home = '', translation }: Props) {
  // Every page has its own contact section.
  const links = nav.map(({ id, label }) => ({ id, label, href: id === 'contact' ? '#contact' : `${home}#${id}` }));
  const current = translation.startsWith('/ar') ? 'en' : 'ar';
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { id } = entry.target;
          if (entry.isIntersecting) setActive(id);
          else setActive((current) => (current === id ? '' : current));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    nav.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [nav]);

  return (
    <header
      className={cn(
        'dark fixed inset-x-0 top-0 z-40 border-b text-foreground',
        scrolled ? 'border-border bg-background' : 'border-transparent bg-origin-border bg-linear-to-b from-background/85 to-background/0',
      )}
    >
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <Link href={home || '#top'} aria-label={ui.homeLink} className="rounded-md">
          <Logo preload />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map(({ id, href, label }) => (
            <Link
              key={id}
              href={href}
              aria-current={active === id ? 'location' : undefined}
              className={cn(
                'relative rounded-md px-3.5 py-2 text-[0.9375rem] font-medium whitespace-nowrap transition-colors hover:text-foreground',
                'after:absolute after:inset-x-3.5 after:bottom-0.5 after:h-0.5 after:origin-left after:bg-primary after:transition-transform after:duration-300',
                active === id ? 'text-foreground after:scale-x-100' : 'text-muted-foreground after:scale-x-0',
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 lg:gap-3">
          <LanguageSwitch current={current} translation={translation} label={ui.language} />
          <Button asChild size="lg" className="font-semibold max-lg:hidden">
            <a href="#contact">{ui.contact}</a>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="size-11 lg:hidden" aria-label={ui.openMenu}>
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side={current === 'ar' ? 'left' : 'right'} className="dark text-foreground">
              <SheetHeader>
                <SheetTitle className="sr-only">{ui.menu}</SheetTitle>
                <SheetDescription className="sr-only">{ui.menuHint}</SheetDescription>
                <Logo />
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col px-4">
                {links.map(({ id, href, label }) => (
                  <SheetClose asChild key={id}>
                    <Link href={href} className="border-b py-4 text-lg font-medium">
                      {label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Button asChild size="xl" className="mt-3">
                    <a href="#contact">{ui.contact}</a>
                  </Button>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
