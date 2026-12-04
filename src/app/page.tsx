import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Calibration from '@/components/sections/Calibration';
import Industries from '@/components/sections/Industries';
import WhyChoose from '@/components/sections/WhyChoose';
import Commitment from '@/components/sections/Commitment';
import Contact from '@/components/sections/Contact';
import { SectionErrorBoundary } from '@/components/ui/SectionErrorBoundary';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Calibration />
        <Industries />
        <WhyChoose />
        <Commitment />
        <SectionErrorBoundary><Contact /></SectionErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
