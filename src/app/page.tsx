import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Collections from '@/components/sections/Collections';
import Pricing from '@/components/sections/Pricing';
import Testimonials from '@/components/sections/Testimonials';
import Partners from '@/components/sections/Partners';
import Events from '@/components/sections/Events';
import FAQ from '@/components/sections/FAQ';
import Careers from '@/components/sections/Careers';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Collections />
        <Pricing />
        <Testimonials />
        <Partners />
        <Events />
        <FAQ />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
