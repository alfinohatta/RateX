import TradingSimulator from '@/components/shared/TradingSimulator';

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            A New Paradigm of Trading Services
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Our platform offers a comprehensive suite of services designed to empower your trading journey. We provide the tools for sophisticated strategies, deep market insights, and robust risk management, all within a decentralized framework. Explore our flagship simulator to begin.</p>
          </div>
        </div>

        <TradingSimulator />
      </div>
    </section>
  );
}