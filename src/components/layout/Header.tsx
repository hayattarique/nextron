'use client';

import { useEffect, useState } from 'react';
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
import { navLinks } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          if (entry.isIntersecting) setActive(href);
          else setActive((current) => (current === href ? '' : current));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    navLinks.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={cn(
        'dark fixed inset-x-0 top-0 z-40 border-b text-foreground transition-colors duration-300',
        scrolled ? 'border-border bg-background' : 'border-transparent',
      )}
    >
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <a href="#top" aria-label="Nextron, back to top" className="rounded-md">
          <Logo preload />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? 'location' : undefined}
              className={cn(
                'relative rounded-md px-3.5 py-2 text-[0.9375rem] font-medium whitespace-nowrap transition-colors hover:text-foreground',
                'after:absolute after:inset-x-3.5 after:bottom-0.5 after:h-0.5 after:origin-left after:bg-primary after:transition-transform after:duration-300',
                active === href ? 'text-foreground after:scale-x-100' : 'text-muted-foreground after:scale-x-0',
              )}
            >
              {label}
            </a>
          ))}
          <Button asChild size="lg" className="ml-4 font-semibold">
            <a href="#contact">Get in touch</a>
          </Button>
        </nav>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="size-11 lg:hidden" aria-label="Open menu">
              <Menu className="size-6" />
            </Button>
          </SheetTrigger>
          <SheetContent className="dark text-foreground">
            <SheetHeader>
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Links to each part of the page</SheetDescription>
              <Logo />
            </SheetHeader>
            <nav aria-label="Mobile" className="flex flex-col px-4">
              {navLinks.map(({ href, label }) => (
                <SheetClose asChild key={href}>
                  <a href={href} className="border-b py-4 text-lg font-medium">
                    {label}
                  </a>
                </SheetClose>
              ))}
              <SheetClose asChild>
                <Button asChild size="xl" className="mt-6">
                  <a href="#contact">Get in touch</a>
                </Button>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
