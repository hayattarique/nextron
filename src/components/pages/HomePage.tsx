import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Hero from '@/components/sections/Hero';
import Industries from '@/components/sections/Industries';
import Precision from '@/components/sections/Precision';
import Services from '@/components/sections/Services';
import WhyUs from '@/components/sections/WhyUs';
import { SectionErrorBoundary } from '@/components/ui/SectionErrorBoundary';
import { ar, en, type Content } from '@/content';

export function HomePage({ t }: { t: Content }) {
  return (
    <>
      <Header nav={t.nav} ui={t.ui} translation={t === en ? ar.home : en.home} />
      <main>
        <Hero t={t} />
        <About t={t} />
        <Services t={t} />
        <Precision t={t} />
        <Industries t={t} />
        <WhyUs t={t} />
        <SectionErrorBoundary>
          <Contact t={t} />
        </SectionErrorBoundary>
      </main>
      <Footer t={t} />
    </>
  );
}
