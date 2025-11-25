import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import GeneratedContent from '@/components/shared/GeneratedContent';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    name: 'Alex Johnson',
    title: 'DeFi Trader',
    avatarId: 'testimonial-avatar-1',
    quote: 'RateX 3D has completely changed my trading strategy. The leveraged yield opportunities are unmatched, and the platform is incredibly intuitive.',
  },
  {
    name: 'Samantha Lee',
    title: 'Crypto Enthusiast',
    avatarId: 'testimonial-avatar-2',
    quote: 'As someone new to leveraged trading, RateX made the learning curve feel seamless. The risk management tools gave me the confidence to explore new strategies.',
  },
  {
    name: 'Michael Chen',
    title: 'Yield Farmer',
    avatarId: 'testimonial-avatar-3',
    quote: 'The efficiency and security of this decentralized exchange are top-notch. I\'ve seen significant returns on my synthetic assets thanks to RateX.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            What Our Users Say
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <GeneratedContent sectionName="Testimonials" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => {
            const avatarImage = PlaceHolderImages.find(img => img.id === testimonial.avatarId);
            return (
            <Card key={testimonial.name} className="shadow-lg transition-shadow duration-300 hover:shadow-xl">
              <CardContent className="pt-6">
                <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                <div className="flex items-center mt-6">
                  <Avatar className="h-12 w-12">
                    {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt={testimonial.name} data-ai-hint={avatarImage.imageHint}/>}
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )})}
        </div>
      </div>
    </section>
  );
}
