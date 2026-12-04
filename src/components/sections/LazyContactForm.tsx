'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

const ContactForm = dynamic(() => import('./ContactForm').then((module) => module.ContactForm), { ssr: false });

/** Loads the form shortly before it scrolls into view, holding its space so the page doesn't jump. */
export function LazyContactForm() {
  const ref = useRef<HTMLDivElement>(null);
  const [nearView, setNearView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNearView(true), {
      rootMargin: '800px',
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="min-h-[43.25rem] sm:min-h-[32rem]">
      {nearView && <ContactForm />}
    </div>
  );
}
