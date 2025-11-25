import TradingSimulator from '@/components/shared/TradingSimulator';

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            A Suite of Institutional-Grade Trading Tools
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Our platform is more than a trading venue; it's a comprehensive suite of tools engineered for precision and performance. From a risk-free simulator for battle-testing strategies to real-time on-chain analytics and automated yield optimization, every component is designed to provide a distinct analytical advantage. We deliver the infrastructure for alpha generation; you provide the intellect.</p>
          </div>
        </div>

        <TradingSimulator />
      </div>
    </section>
  );
}
