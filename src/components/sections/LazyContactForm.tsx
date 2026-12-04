'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import type { FormProps } from './ContactForm';

const ContactForm = dynamic(() => import('./ContactForm').then((module) => module.ContactForm), { ssr: false });

/** Loads the form shortly before it scrolls into view, holding its space so the page doesn't jump. */
export function LazyContactForm(props: FormProps) {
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
    <div ref={ref} className="flex min-h-[35.75rem] flex-1 flex-col sm:min-h-[26.375rem]">
      {nearView && <ContactForm {...props} />}
    </div>
  );
}
