import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Check } from 'lucide-react';

const pricingTiers = [
  {
    name: 'Explorer',
    price: '$0',
    description: 'Perfect for newcomers ready to explore the world of synthetic assets.',
    features: ['Up to 5x Leverage', 'Access to All Collections', 'Basic Trading Analytics', 'Community Support'],
  },
  {
    name: 'Professional',
    price: '$49',
    description: 'For active traders demanding advanced tools and higher limits.',
    features: ['Up to 15x Leverage', 'Advanced Real-time Analytics', 'Yield Optimization Engine', 'Priority Email Support'],
    isPopular: true,
  },
  {
    name: 'Institutional',
    price: 'Custom',
    description: 'Bespoke solutions for hedge funds, trading firms, and DAOs.',
    features: ['Up to 20x Leverage', 'Full API Access & Integration', 'Dedicated Account Manager', 'Custom Strategy Backtesting'],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Transparent and Flexible Pricing
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Our pricing is designed to scale with your needs. Start for free and unlock more powerful features as you grow. No hidden fees, no complex calculations—just straightforward value.</p>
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
                  {tier.name === 'Professional' && <span className="text-muted-foreground">/month</span>}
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
                  {tier.name === 'Institutional' ? 'Contact Sales' : 'Get Started'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}