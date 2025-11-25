import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const testimonials = [
  {
    name: 'Alexei Volkov',
    title: 'Head of DeFi, Hyperion Quantitative',
    avatarId: 'testimonial-avatar-1',
    quote: 'The atomicity of trades and the integrity of the multi-source oracle feeds on RateX 3D are non-negotiable for our operations. Their WebSocket API provides the low-latency, granular market data we require to execute our most time-sensitive, cross-venue arbitrage strategies. This is institutional-grade infrastructure built for a decentralized world.',
  },
  {
    name: 'Dr. Anya Sharma',
    title: 'Formal Verification Researcher & Author',
    avatarId: 'testimonial-avatar-2',
    quote: 'I reference the RateX 3D architecture in my lectures on secure protocol design. The implementation of isolated collateral pools and partial, auction-based liquidations represents a significant evolution in on-chain risk management. It\'s a masterclass in how to provide high leverage without introducing systemic, correlated risk—a crucial lesson for the entire DeFi ecosystem.',
  },
  {
    name: 'DAO Treasury Committee',
    title: 'Nexus Protocol (NEX)',
    avatarId: 'testimonial-avatar-3',
    quote: 'As fiduciaries managing a significant on-chain treasury, our primary mandate is capital preservation and risk mitigation. RateX 3D\'s non-custodial architecture, combined with its exhaustive formal verification and multiple independent audits, made it the only acceptable venue for executing our hedging strategies. The protocol\'s security posture is, without exaggeration, impeccable.',
  },
   {
    name: 'Julian Hayes',
    title: 'Independent Security Researcher',
    avatarId: 'testimonial-avatar-4',
    quote: 'I have audited dozens of protocols. The RateX 3D team\'s commitment to transparency and their proactive, adversarial approach to security is rare. Their public post-mortems on internal red-team exercises and their substantial, ongoing bug bounty program demonstrate a maturity that is severely lacking in this space. They build as if they are constantly under attack—which is the only correct way to build.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Validated by the Pioneers of On-Chain Finance
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Our protocol is engineered to meet the exacting standards of the most demanding participants in decentralized finance. We are battle-tested and validated by the quantitative funds, DAO treasuries, and leading security researchers who are not just using DeFi, but actively building its future. Below are their unfiltered assessments of our protocol's architecture and security.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="shadow-lg transition-shadow duration-300 hover:shadow-xl flex flex-col">
              <CardContent className="pt-6 flex-1 flex flex-col">
                <p className="text-muted-foreground italic flex-1">"{testimonial.quote}"</p>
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
