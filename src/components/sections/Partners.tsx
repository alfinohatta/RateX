const partnerLogos = [
  { id: 'partner-logo-1', name: 'Chainlink Oracle Network' },
  { id: 'partner-logo-2', name: 'ConsenSys Diligence' },
  { id: 'partner-logo-3', name: 'Polychain Capital' },
  { id: 'partner-logo-4', name: 'Nansen On-Chain Analytics' },
  { id: 'partner-logo-5', name: 'Immunefi Security' },
];

export default function Partners() {
  return (
    <section id="partners" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Our Core Infrastructure & Security Partners
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>A decentralized protocol's resilience is a function of its ecosystem. We have forged deep integrations with the undisputed leaders in blockchain infrastructure, security auditing, and on-chain intelligence. These partnerships are not marketing affiliations; they are foundational pillars that ensure the security, reliability, and integrity of RateX 3D.</p>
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
