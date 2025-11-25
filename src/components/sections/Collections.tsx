import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const collectionItems = [
  {
    title: 'Volatility Arbitrage Instrument (sVOL)',
    description: 'Gain exposure to the implied volatility of the ETH/BTC pair. This synthetic instrument allows traders to take a long or short position on market volatility itself, priced through a proprietary on-chain options pricing model. It serves as a sophisticated tool for hedging against market turbulence or speculating on future price swings.'
  },
  {
    title: 'Dynamic Staking Yield Bond (sDYB)',
    description: 'A synthetic asset that tracks the weighted average staking yield across multiple Proof-of-Stake networks. This instrument tokenizes future yield, allowing you to speculate on the future profitability of staking or hedge your own staking operation\'s revenue. The yield rate is updated in real-time via a decentralized oracle network.'
  },
  {
    title: 'Decentralized Credit Default Swap (sCDS)',
    description: 'An on-chain instrument that allows users to hedge against the risk of a specific DeFi protocol failing or experiencing a critical exploit. This synthetic acts as a form of insurance, paying out if a pre-defined credit event occurs, providing a new layer of risk management for serious DeFi investors and integrators.'
  }
]

export default function Collections() {
  return (
    <section id="collections" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Programmable Financial Primitives
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>We provide access to financial instruments previously confined to the vaults of institutional trading desks. Our synthetic collections are not just assets; they are fully programmable financial primitives. They enable the creation of complex, automated strategies, sophisticated hedging mechanisms, and novel forms of market exposure, all with the unprecedented transparency and efficiency of DeFi.</p>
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
