const partnerLogos = [
  { id: 'partner-logo-1', name: 'TechNova' },
  { id: 'partner-logo-2', name: 'QuantumLeap' },
  { id: 'partner-logo-3', name: 'Nexus' },
  { id: 'partner-logo-4', name: 'InnovateX' },
];

export default function Partners() {
  return (
    <section id="partners" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Our Partners
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>We are proud to collaborate with leading companies in the blockchain and finance industries. Our partners play a crucial role in our ecosystem, helping us to provide a secure and robust trading platform.</p>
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
