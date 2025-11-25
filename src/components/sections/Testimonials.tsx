import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const testimonials = [
  {
    name: 'Dr. Evelyn Reed',
    title: 'Founder, Quant-Chain Capital',
    avatarId: 'testimonial-avatar-1',
    quote: 'The WebSocket API provided by RateX 3D is best-in-class. Low-latency, reliable data streams are essential for our algorithmic strategies. Their infrastructure has become a core dependency for our on-chain market-making operations.',
  },
  {
    name: 'Javier "Santi" Santos',
    title: 'DeFi Power User & Educator',
    avatarId: 'testimonial-avatar-2',
    quote: 'I teach my community to manage risk intelligently. The isolated collateral and predictable liquidation model on RateX 3D make it an excellent tool for demonstrating advanced hedging techniques without exposing users to catastrophic losses. It\'s power with safety rails.',
  },
  {
    name: 'Kenji Tanaka',
    title: 'Lead Strategist, Nexus Treasury',
    avatarId: 'testimonial-avatar-3',
    quote: 'As a DAO, our primary concern is security and decentralization. RateX 3D\'s non-custodial nature and extensive audit history were non-negotiable for us. We now use it to hedge our multi-million dollar stablecoin exposure against de-pegging events.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            From the Pioneers at the Forefront
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Our protocol is battle-tested by the most demanding users in decentralized finance—from quantitative hedge funds to the treasuries of leading DAOs. Hear why they choose RateX 3D to execute their most critical strategies.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="shadow-lg transition-shadow duration-300 hover:shadow-xl">
              <CardContent className="pt-6">
                <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                <div className="flex items-center mt-6">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
