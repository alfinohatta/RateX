export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-1 gap-12 items-center">
          <div className="space-y-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary">
              Architected for Adversarial Environments, Verified by Formal Methods
            </h2>
            <div className="text-lg text-muted-foreground max-w-4xl mx-auto space-y-4">
               <p>
                RateX 3D is not an iteration; it is a complete reinvention of the synthetic derivatives landscape, born from first-principles research into market microstructure and distributed systems security. Our protocol was architected by a team of cryptographers, formal verification specialists, and systems engineers from the high-frequency trading sector. We identified and eliminated single points of failure endemic to existing DeFi protocols—specifically, oracle manipulation vectors, correlated liquidation cascades, and inefficient capital utilization. The result is a self-sustaining, hyper-resilient protocol that guarantees execution integrity and capital preservation, even under the most extreme, black-swan market conditions.
              </p>
              <p>
                Our system's determinism is not just promised; it is proven. Every state transition within our smart contract architecture has been formally modeled using Isabelle/HOL and verified against a comprehensive set of security and liveness properties. This exhaustive, machine-checked proof process guarantees the absence of entire classes of vulnerabilities, from re-entrancy to arithmetic overflow, and validates the economic soundness of our liquidation and collateralization models. RateX 3D operates as a credibly neutral, public financial utility, governed by a decentralized autonomous organization and designed to serve as the foundational layer for the future of on-chain finance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
