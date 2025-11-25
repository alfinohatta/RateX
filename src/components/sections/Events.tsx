import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const events = [
    {
        title: 'Webinar: Intro to Leveraged Yield',
        date: 'October 25, 2024',
        description: 'Join us for a deep dive into the world of leveraged yield farming. Learn how to maximize your returns and manage risk on the RateX 3D platform.'
    },
    {
        title: 'AMA with the RateX Founders',
        date: 'November 10, 2024',
        description: 'An exclusive Ask Me Anything session with the founders of RateX 3D. Get your questions answered and learn about our vision for the future.'
    },
    {
        title: 'DeFi World Conference 2024',
        date: 'December 1-3, 2024',
        description: 'RateX 3D will be a keynote speaker at the DeFi World Conference. We will be discussing the future of synthetic assets and decentralized trading.'
    }
];

export default function Events() {
  return (
    <section id="events" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Events
          </h2>
           <div className="mt-4 text-lg text-muted-foreground">
            <p>Stay up to date with our latest events, webinars, and community calls. Join us to learn more about RateX 3D and the world of decentralized finance.</p>
          </div>
        </div>
        <div className="max-w-4xl mx-auto space-y-8">
            {events.map((event, index) => (
                <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
                    <CardHeader>
                        <CardTitle>{event.title}</CardTitle>
                        <CardDescription>{event.date}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{event.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
