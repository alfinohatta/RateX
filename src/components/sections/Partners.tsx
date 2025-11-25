const partnerLogos = [
  { id: 'partner-logo-1', name: 'Chainlink Oracle Network', description: 'For providing decentralized, tamper-resistant data feeds critical for our pricing and collateralization models.' },
  { id: 'partner-logo-2', name: 'ConsenSys Diligence', description: 'For conducting exhaustive, multi-phase smart contract audits and formal verification consulting.' },
  { id: 'partner-logo-3', name: 'Polychain Capital', description: 'As a lead strategic backer and active participant in our decentralized governance and network security.' },
  { id: 'partner-logo-4', name: 'Nansen On-Chain Analytics', description: 'For supplying deep on-chain intelligence that informs our real-time risk assessment and market analysis tools.' },
  { id: 'partner-logo-5', name: 'Immunefi Security', description: 'For managing our industry-leading bug bounty program, ensuring continuous adversarial security testing.' },
];

export default function Partners() {
  return (
    <section id="partners" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Foundational Pillars of Protocol Integrity
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>A decentralized protocol's resilience is a direct function of its underlying infrastructure and ecosystem. We have established deep, technical integrations with the undisputed leaders in blockchain infrastructure, formal security auditing, and on-chain intelligence. These are not superficial marketing affiliations; they are foundational partnerships that underwrite the security, reliability, and integrity of the RateX 3D protocol.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
          {partnerLogos.map((logo) => (
            <div key={logo.id} className="p-6 border rounded-lg bg-background/50">
              <h3 className="text-2xl font-semibold text-foreground">{logo.name}</h3>
              <p className="mt-2 text-muted-foreground">{logo.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
