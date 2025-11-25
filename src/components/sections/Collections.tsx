import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const collectionItems = [
  {
    title: 'Global Indices Synthetics',
    description: 'Gain leveraged exposure to the world\'s leading financial indices. Trade on the performance of markets like the S&P 500 or NASDAQ 100 without the complexity of traditional brokerage accounts. Perfect for hedging or macroeconomic speculation.'
  },
  {
    title: 'Decentralized Blue Chips',
    description: 'Speculate on the stalwarts of the DeFi ecosystem. This collection includes synthetic assets tracking the value of top-tier projects, offering a capital-efficient way to invest in the foundation of decentralized finance.'
  },
  {
    title: 'Emerging Tech & AI Basket',
    description: 'Get in on the ground floor of innovation. This synthetic asset tracks a curated basket of promising tokens from the artificial intelligence and emerging technology sectors, offering diversified exposure to the next wave of digital disruption.'
  }
]

export default function Collections() {
  return (
    <section id="collections" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Curated Synthetic Asset Collections
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Go beyond single assets with our expertly curated synthetic collections. These instruments offer diversified, leveraged exposure to entire market sectors, enabling you to execute complex strategies with a single trade.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collectionItems.map((item, index) => (
            <Card key={index} className="overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}