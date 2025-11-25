import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Check } from 'lucide-react';

const pricingTiers = [
  {
    name: 'Protocol Access',
    price: '0.03% Taker',
    description: 'Direct, non-custodial, on-chain access for all users. Fees are programmatic and governed by the protocol.',
    features: ['Up to 20x Leverage on All Assets', 'Permissionless On-Chain Execution', 'Public API & WebSocket Access', 'Community & Governance Forum Access'],
  },
  {
    name: 'Pro Trader',
    price: '$150',
    description: 'For active traders and quants requiring superior data fidelity and execution analytics.',
    features: ['All Protocol Features', 'Real-time Mempool & Order Flow Data', 'On-Chain Strategy Backtesting Engine', 'Guaranteed High-Throughput API Limits'],
    isPopular: true,
  },
  {
    name: 'Institutional & API',
    price: 'Bespoke',
    description: 'Dedicated, co-located infrastructure and bespoke services for funds and market makers.',
    features: ['Customizable Leverage & Collateral Models', 'Ultra-Low-Latency Dedicated API Endpoints', '24/7 Technical & Quant Support Liaison', 'Direct Market Data & Co-location Options'],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            A Transparent, Programmatic Fee Structure
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Our fee model is built on the principles of transparency and fairness. Core trading fees are determined algorithmically by the protocol itself and are subject to adjustment via on-chain governance. For professionals requiring dedicated resources, we offer tiers that provide specialized infrastructure and data access without compromising the protocol's core tenet of open, permissionless access for all.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col shadow-lg transition-transform duration-300 hover:scale-105 ${tier.isPopular ? 'border-primary shadow-primary/20' : ''}`}>
              <CardHeader className="text-center">
                {tier.isPopular && <div className="text-sm font-bold text-primary mb-2">PRO-TRADER</div>}
                <CardTitle className="text-2xl">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="text-center mb-6">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  {tier.name === 'Pro Trader' && <span className="text-muted-foreground">/month</span>}
                   {tier.name === 'Protocol Access' && <span className="text-muted-foreground">/ 0.01% Maker Rebate</span>}
                </div>
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={tier.isPopular ? 'default' : 'outline'}>
                  {tier.name === 'Institutional & API' ? 'Contact Sales' : 'Launch Terminal'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
