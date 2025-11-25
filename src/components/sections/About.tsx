export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-1 gap-12 items-center">
          <div className="space-y-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary">
              Forged in Code, Secured by Math
            </h2>
            <div className="text-lg text-muted-foreground max-w-4xl mx-auto space-y-4">
               <p>
                RateX 3D is not merely a platform; it's a protocol born from first principles. Our team—a collective of quantitative analysts, security-obsessed engineers, and DeFi veterans—set out to solve the core challenges of on-chain derivatives: capital inefficiency, fragmentation, and user risk. We engineered a novel synthetic asset engine that provides deep liquidity and minimizes slippage, all while ensuring your collateral is secure and your potential losses are strictly limited to your initial deposit.
              </p>
              <p>
                Our philosophy is rooted in radical transparency and user empowerment. Every line of code is open-source, every mechanism is detailed in our whitepaper, and every position is managed by immutable smart contracts. We are committed to building a foundational piece of DeFi infrastructure that is not only powerful but also resilient, censorship-resistant, and governed by its community of users. Join us in building a truly open financial future.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
