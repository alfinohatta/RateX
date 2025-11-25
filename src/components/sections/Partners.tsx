const partnerLogos = [
  { id: 'partner-logo-1', name: 'Quantum Oracle Solutions' },
  { id: 'partner-logo-2', name: 'Aegis Security Audits' },
  { id: 'partner-logo-3', name: 'Infinita Capital' },
  { id: 'partner-logo-4', name: 'Etherflow Analytics' },
  { id: 'partner-logo-5', name: 'Node Guardians Inc.' },
];

export default function Partners() {
  return (
    <section id="partners" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            The Pillars of Our Ecosystem
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>A resilient protocol cannot be built in a silo. We collaborate with the industry's most trusted names in oracle services, smart contract auditing, venture capital, and on-chain data analytics to ensure the integrity, security, and performance of RateX 3D.</p>
          </div>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {partnerLogos.map((logo) => (
            <div key={logo.id} className="text-2xl font-semibold text-muted-foreground filter grayscale hover:grayscale-0 transition-all duration-300">
              {logo.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
