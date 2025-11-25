import TradingSimulator from '@/components/shared/TradingSimulator';

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            A Suite of Verifiably Secure Trading Infrastructure
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Our platform provides more than just a venue for execution; it is a comprehensive suite of tools engineered for analytical precision and verifiable performance. From a risk-free simulator for battle-testing strategies against historical market data to real-time on-chain analytics and automated risk management, every component is designed to provide a distinct, quantifiable advantage. We provide the provably secure infrastructure for alpha generation; you provide the strategy.</p>
          </div>
        </div>

        <TradingSimulator />
      </div>
    </section>
  );
}
