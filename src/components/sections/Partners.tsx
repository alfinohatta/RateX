const partnerLogos = [
  { id: 'partner-logo-1', name: 'OracleNet' },
  { id: 'partner-logo-2', name: 'ChainSecure' },
  { id: 'partner-logo-3', name: 'DeFi Labs' },
  { id: 'partner-logo-4', name: 'Vertex Ventures' },
];

export default function Partners() {
  return (
    <section id="partners" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Our Ecosystem Partners
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Building the future of finance is a collaborative effort. We are proud to work with leading oracle providers, security auditors, and venture funds who share our vision for a more open and efficient financial system.</p>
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