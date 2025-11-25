import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Check } from 'lucide-react';

const pricingTiers = [
  {
    name: 'Genesis',
    price: 'Free',
    description: 'For every trader starting their journey into leveraged synthetics.',
    features: ['Up to 5x Leverage', 'Access to All Core Collections', 'Standard Trading Analytics', 'Discord Community Support'],
  },
  {
    name: 'Velocity',
    price: '$79',
    description: 'For the high-frequency trader who needs superior tools and deeper insights.',
    features: ['Up to 20x Leverage', 'Real-time Market Data Streams', 'Advanced Yield Optimization Engine', 'Priority Support via Intercom'],
    isPopular: true,
  },
  {
    name: 'Apex',
    price: 'Bespoke',
    description: 'Tailored solutions for institutions, funds, and professional trading desks.',
    features: ['Negotiable Leverage Caps', 'Dedicated API & WebSocket Endpoints', 'On-chain Strategy Backtesting Environment', '24/7 Dedicated Technical Liaison'],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Access Tiers for Every Strategy
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Our model is designed to provide value at every level. Whether you're making your first leveraged trade or deploying complex automated strategies, there's a tier built for you. We focus on transparent, value-based pricing without surprises.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col shadow-lg transition-transform duration-300 hover:scale-105 ${tier.isPopular ? 'border-primary shadow-primary/20' : ''}`}>
              <CardHeader className="text-center">
                {tier.isPopular && <div className="text-sm font-bold text-primary mb-2">MOST POPULAR</div>}
                <CardTitle className="text-2xl">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="text-center mb-6">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  {tier.name === 'Velocity' && <span className="text-muted-foreground">/month</span>}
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
                  {tier.name === 'Apex' ? 'Contact Institutional Sales' : 'Begin Trading'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
