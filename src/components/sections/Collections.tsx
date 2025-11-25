import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const collectionItems = [
  {
    title: 'Volatility Arbitrage Instrument (sVOL-GARCH)',
    description: 'A synthetic derivative that provides pure-play exposure to the GARCH-modeled, 30-day implied volatility of the ETH/USD pair. This instrument is priced algorithmically using a decentralized, multi-oracle feed of options data, enabling sophisticated traders to hedge vega risk or execute complex volatility arbitrage strategies without direct options exposure.'
  },
  {
    title: 'Dynamic Staking Yield Perpetual (sYIELD-PERP)',
    description: 'A perpetual swap contract on the aggregate staking yield of a basket of leading Proof-of-Stake networks. This instrument tokenizes future consensus-layer revenue streams, allowing validators and stakers to lock in future yields or speculate on the economic security trends of the broader PoS ecosystem. The funding rate is algorithmically adjusted based on the term structure of staking yields.'
  },
  {
    title: 'On-Chain Credit Default Swap (sCDS-AAVE-V3)',
    description: 'A single-name credit default swap that provides a hedge against a predefined credit event within the Aave V3 protocol, such as a material loss of funds due to smart contract failure. This instrument creates a new, capital-efficient layer of risk management for liquidity providers and institutions, allowing for the precise transfer of protocol-specific risk.'
  },
  {
    title: 'MEV-Resistant BTC/ETH Position (sMEV-Protected)',
    description: 'A synthetic representation of a BTC/ETH market position that is executed through a batch auction and commit-reveal scheme. This mechanism neutralizes front-running and sandwich attacks by obfuscating transaction order until after settlement, providing traders with guaranteed execution at a fair, time-weighted average price. It is designed for large-scale position entries and exits where minimizing market impact is critical.'
  }
]

export default function Collections() {
  return (
    <section id="collections" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Composable, Mission-Critical Financial Primitives
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>We provide a suite of institutional-grade, fully programmable financial primitives. These are not merely speculative assets; they are composable building blocks for constructing novel financial products, automating complex risk management strategies, and creating new forms of market exposure. Our synthetics operate with the full transparency and verifiable integrity of decentralized infrastructure, enabling a new paradigm of financial engineering.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
