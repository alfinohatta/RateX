import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-[calc(100dvh-56px)] w-full flex items-center justify-center text-foreground"
    >
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />


      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl drop-shadow-md">
          Provably Secure Synthetics. Unparalleled Capital Efficiency.
        </h1>
        <div className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground md:text-xl">
          <p>
            RateX 3D is a decentralized protocol for trading leveraged synthetic assets, engineered with a level of security and mathematical rigor previously exclusive to institutional finance. Our formally verified smart contract architecture and dynamic, volatility-adjusted collateralization model allow for up to 20x leverage with zero counterparty risk. Execute sophisticated trading strategies with absolute certainty, backed by cryptographic proof.
          </p>
        </div>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Launch Trading Terminal <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="text-primary-foreground hover:bg-primary hover:text-primary-foreground border-primary bg-primary/10 hover:border-primary/80">
            Read the Formal Specification
          </Button>
        </div>
      </div>
    </section>
  );
}
