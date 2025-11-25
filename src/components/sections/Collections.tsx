import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const collectionItems = [
  {
    title: 'Synthetic Asset 1',
    description: 'This is the first synthetic asset in our collection. It tracks the value of a popular commodity, allowing for leveraged trading without holding the underlying asset.'
  },
  {
    title: 'Synthetic Asset 2',
    description: 'Our second synthetic asset provides exposure to a basket of DeFi tokens. It\'s a great way to speculate on the growth of the decentralized finance ecosystem.'
  },
  {
    title: 'Synthetic Asset 3',
    description: 'The third asset is a synthetic index of top blockchain platforms. Trade the performance of the broader crypto market with a single instrument.'
  }
]

export default function Collections() {
  return (
    <section id="collections" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Our Collections
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Explore our curated collections of synthetic assets. These instruments are designed to provide traders with unique opportunities for leveraged exposure to a variety of markets, from cryptocurrencies to traditional commodities.</p>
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
