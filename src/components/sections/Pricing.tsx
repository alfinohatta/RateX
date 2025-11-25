import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Check } from 'lucide-react';

const pricingTiers = [
  {
    name: 'Protocol Access',
    price: '0.03% Taker',
    description: 'Direct, on-chain access for all traders. No subscriptions, no upfront costs.',
    features: ['Up to 20x Leverage', 'Access to All Synthetic Markets', 'Standard API & WebSocket Access', 'Community-Led Support'],
  },
  {
    name: 'Pro Trader',
    price: '$150',
    description: 'For active traders requiring enhanced analytics and priority data streams.',
    features: ['All Protocol Features', 'Real-time Mempool Data Access', 'On-Chain Strategy Backtesting Engine', 'Priority API Rate Limits'],
    isPopular: true,
  },
  {
    name: 'Institutional',
    price: 'Bespoke',
    description: 'Dedicated infrastructure and support for funds, market makers, and trading desks.',
    features: ['Custom Leverage & Collateral Options', 'Dedicated, Low-Latency API Endpoints', '24/7 Engineering Support & Liaison', 'Co-located Infrastructure Options'],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Transparent, On-Chain Pricing
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Our fee structure is transparent, programmatic, and designed for fairness. Core trading fees are governed by the protocol itself. For professional and institutional traders requiring dedicated resources, we offer tiers that provide specialized tools and infrastructure without compromising the core principles of open access.</p>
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
                   {tier.name === 'Protocol Access' && <span className="text-muted-foreground">/ 0.01% Maker</span>}
                </div>
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <Check className="h-5 w-5 text-green-500 mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={tier.isPopular ? 'default' : 'outline'}>
                  {tier.name === 'Institutional' ? 'Contact Sales' : 'Start Trading'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
