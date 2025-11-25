import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const collectionItems = [
  {
    title: 'Global Macro Basket',
    description: 'Go long on the US dollar while shorting emerging market currencies. This synthetic basket allows you to execute sophisticated forex strategies entirely on-chain, providing a powerful tool for hedging against geopolitical volatility or speculating on global economic shifts.'
  },
  {
    title: 'Real-Time Inflation Hedge',
    description: 'Gain exposure to a synthetic asset that tracks a basket of inflation-linked commodities and assets. This collection is dynamically rebalanced based on on-chain oracle data, offering a novel and responsive way to protect your portfolio\'s purchasing power against inflation.'
  },
  {
    title: 'Yield-Bearing Index Fund',
    description: 'Invest in a synthetic index that not only tracks the top DeFi blue-chip assets but also automatically stakes them in audited, high-yield protocols. This instrument combines capital appreciation with passive income generation, creating a powerful, single-token DeFi strategy.'
  }
]

export default function Collections() {
  return (
    <section id="collections" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Next-Generation Synthetic Instruments
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Move beyond conventional assets. Our curated collections are complex financial instruments simplified into a single, tradable token. These baskets allow you to express a nuanced market view, gain diversified exposure, or execute intricate hedges with unparalleled ease and capital efficiency.</p>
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
