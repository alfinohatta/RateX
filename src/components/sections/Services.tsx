import TradingSimulator from '@/components/shared/TradingSimulator';

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            An Arsenal for the Modern Trader
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Our protocol offers a meticulously crafted suite of services designed to give you a competitive edge. From our risk-free Trading Simulator that allows you to test-drive complex strategies, to our advanced analytics and yield optimization tools, every feature is built to enhance your decision-making and maximize your capital's potential. We provide the institutional-grade tools; you command the strategy.</p>
          </div>
        </div>

        <TradingSimulator />
      </div>
    </section>
  );
}
