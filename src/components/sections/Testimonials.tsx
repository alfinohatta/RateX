import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const testimonials = [
  {
    name: 'Alexei Volkov',
    title: 'Head of DeFi, Hyperion Quantitative',
    avatarId: 'testimonial-avatar-1',
    quote: 'The atomicity of trades and the integrity of the oracle feeds on RateX 3D are unparalleled. Their WebSocket API provides the low-latency, granular data we need to execute our most sensitive arbitrage strategies. It\'s institutional-grade infrastructure for a decentralized world.',
  },
  {
    name: 'Dr. Anya Sharma',
    title: 'Author, "The Decentralized Mandate"',
    avatarId: 'testimonial-avatar-2',
    quote: 'I use RateX 3D as a case study for proper protocol design. The concept of isolated collateral and partial liquidations is a significant evolution in on-chain risk management. It demonstrates how to provide leverage without introducing systemic risk—a crucial lesson for the entire space.',
  },
  {
    name: 'DAO Treasury Committee',
    title: 'Nexus Protocol',
    avatarId: 'testimonial-avatar-3',
    quote: 'As fiduciaries of a multi-million dollar treasury, our primary mandate is capital preservation. RateX 3D\'s non-custodial architecture and exhaustive audit record made it the only acceptable venue for hedging our ETH and stablecoin holdings. The protocol\'s security posture is impeccable.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Trusted by the Architects of On-Chain Finance
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Our protocol is engineered for the most demanding participants in DeFi. We are battle-tested and validated by the quantitative funds, DAO treasuries, and security researchers who are actively building the future of finance. Read their unfiltered assessments of our protocol.</p>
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
