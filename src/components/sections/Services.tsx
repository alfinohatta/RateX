import TradingSimulator from '@/components/shared/TradingSimulator';

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Our Services
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>We offer a suite of services designed to enhance your trading experience. From our risk-free trading simulator to advanced analytics, we provide the tools you need to succeed in the world of leveraged synthetic assets.</p>
          </div>
        </div>

        <TradingSimulator />
      </div>
    </section>
  );
}
