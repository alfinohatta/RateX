export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-1 gap-12 items-center">
          <div className="space-y-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary">
              Engineered from First Principles, Verified by Cryptography
            </h2>
            <div className="text-lg text-muted-foreground max-w-4xl mx-auto space-y-4">
               <p>
                RateX 3D is the culmination of a rigorous, research-driven approach to decentralized finance. Our team—comprising specialists in cryptographic security, quantitative finance, and high-frequency trading systems—re-architected the synthetic derivatives model from the ground up. We identified critical failure points in existing DeFi protocols, such as cascading liquidations, oracle dependency risks, and inefficient capital allocation. Our response is a novel, state-of-the-art protocol that isolates risk at the position level and utilizes a multi-layered oracle aggregation system to ensure price feed integrity, even under extreme market duress.
              </p>
              <p>
                Our core philosophy is built upon the pillars of mathematical proof, algorithmic transparency, and user sovereignty. The entire system operates on a deterministic state machine governed by immutable smart contracts, formally verified to be free of common exploit vectors. We do not just build a platform; we are cultivating a credibly neutral financial primitive designed for resilience and longevity. This is an open-source, community-governed infrastructure poised to become a foundational layer for a new generation of decentralized financial products.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
