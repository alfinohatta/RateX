import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-[calc(100dvh-56px)] w-full flex items-center justify-center text-white"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl drop-shadow-md">
          Unlock Unprecedented Yields with Leveraged Synthetics
        </h1>
        <div className="mt-6 max-w-3xl mx-auto text-lg text-primary-foreground/90 md:text-xl">
          <p>
            Dive into the future of decentralized finance with RateX 3D. We provide a sophisticated, secure, and intuitive platform for trading synthetic assets with up to 20x leverage. Magnify your potential returns and explore new frontiers in yield generation.
          </p>
        </div>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Launch App <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="bg-transparent border-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground">
            Explore Docs
          </Button>
        </div>
      </div>
    </section>
  );
}