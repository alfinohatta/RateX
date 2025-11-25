import GeneratedContent from '@/components/shared/GeneratedContent';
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
            <GeneratedContent sectionName="Services" />
          </div>
        </div>

        <TradingSimulator />
      </div>
    </section>
  );
}
