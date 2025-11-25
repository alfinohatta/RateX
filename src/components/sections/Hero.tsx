import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-[calc(100dvh-56px)] w-full flex items-center justify-center text-white"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/80" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl drop-shadow-md">
          Leveraged Synthetic Yield Exchange
        </h1>
        <div className="mt-6 max-w-3xl mx-auto text-lg text-primary-foreground/90 md:text-xl">
          <p>
            RateX is the world’s first leveraged synthetic yield exchange,
            offering a platform for users to trade leveraged synthetic assets
            with enhanced yield opportunities.
          </p>
        </div>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Start Trading <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="bg-transparent border-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
