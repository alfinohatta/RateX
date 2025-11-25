import { Button } from '@/components/ui/button';
import { ArrowRight, Code } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-[calc(100dvh-56px)] w-full flex items-center justify-center text-foreground"
    >
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />

      {/* Grid background */}
      <div className="absolute inset-0 [perspective:1000px] transform-gpu">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_at_center,white_20%,transparent_75%)] opacity-50"/>
      </div>
      
      {/* Floating Shapes */}
      <div className="absolute inset-0 overflow-hidden transform-gpu" style={{ perspective: '1000px' }}>
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-[spin_20s_linear_infinite] [transform-style:preserve-3d] [transform:translateZ(-100px)]" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-accent/20 rounded-lg blur-3xl animate-[spin_25s_linear_infinite_reverse] [transform-style:preserve-3d] [transform:translateZ(-150px)_rotateX(45deg)]" />
         <div className="absolute top-1/3 right-1/2 w-24 h-24 bg-green-500/10 rounded-full blur-xl animate-[spin_15s_linear_infinite] [transform-style:preserve-3d] [transform:translateZ(-50px)]" />
      </div>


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
          <Button size="lg" className="relative overflow-hidden group bg-primary text-primary-foreground hover:bg-primary/90 transition-transform duration-300 hover:scale-105 shadow-lg hover:shadow-primary/50">
            <span className="absolute w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"/>
            Launch Trading Terminal <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="text-foreground hover:bg-primary/10 hover:text-foreground border-border bg-transparent backdrop-blur-sm transition-transform duration-300 hover:scale-105 hover:border-primary/80">
            <Code className="mr-2 h-5 w-5" /> Read the Specification
          </Button>
        </div>
      </div>
    </section>
  );
}
