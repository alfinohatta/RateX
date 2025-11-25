import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const testimonials = [
  {
    name: 'Alex Johnson',
    title: 'Quantitative DeFi Trader',
    avatarId: 'testimonial-avatar-1',
    quote: 'The API access on the institutional plan is a game-changer. I\'ve integrated RateX 3D into my automated strategies, and the capital efficiency is simply unmatched in the market.',
  },
  {
    name: 'Samantha Lee',
    title: 'Crypto Community Influencer',
    avatarId: 'testimonial-avatar-2',
    quote: 'I was hesitant about leverage, but the trading simulator and clear documentation gave me the confidence to start. It\'s a powerful platform with incredible potential for growth.',
  },
  {
    name: 'Michael Chen',
    title: 'Head of a DAO Treasury',
    avatarId: 'testimonial-avatar-3',
    quote: 'We use RateX 3D to hedge our treasury assets and generate alpha. The platform\'s security and decentralized nature are critical for our operations. It\'s an indispensable tool for us.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Trusted by the Innovators of DeFi
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>From individual traders to large decentralized organizations, our users rely on RateX 3D for its power, security, and flexibility. Here’s what they have to say.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="shadow-lg transition-shadow duration-300 hover:shadow-xl">
              <CardContent className="pt-6">
                <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                <div className="flex items-center mt-6">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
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