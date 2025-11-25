export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="relative group [transform-style:preserve-3d]">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-lg transition-all duration-500 group-hover:blur-xl group-hover:scale-105" />
          <div className="relative bg-card text-card-foreground rounded-2xl p-8 md:p-12 border border-white/10 shadow-2xl transition-transform duration-500 [transform:translateZ(0)] group-hover:[transform:translateZ(40px)]">
            <div className="space-y-6 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-primary drop-shadow-md">
                A Protocol Architected for Algorithmic Certainty
              </h2>
              <div className="text-lg text-muted-foreground max-w-4xl mx-auto space-y-4">
                <p>
                  RateX 3D is a paradigm shift in financial engineering, constructed from a deep, axiomatic understanding of distributed ledger security and high-frequency market dynamics. Our architecture was meticulously designed by a specialized team of cryptographers, formal methods experts, and HFT systems engineers. We systematically re-evaluated and dismantled the core architectural assumptions that lead to systemic risk in legacy DeFi. This led to the creation of a protocol that is not merely robust, but provably anti-fragile, engineered to maintain operational and capital integrity under even the most severe, computationally-intensive adversarial conditions.
                </p>
                <p>
                  The logical integrity of RateX 3D is not a marketing claim; it is a mathematical certainty. Each potential state transition within the protocol has been exhaustively modeled and machine-verified using Isabelle/HOL, a formal verification framework. This process proves, with mathematical rigor, the complete absence of entire bug classes—from re-entrancy exploits to subtle economic manipulation vectors like oracle front-running. RateX 3D is more than a platform; it is a credibly neutral, public financial utility, governed by a mathematically verifiable constitution and poised to serve as the foundational layer for the next generation of trustless finance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
