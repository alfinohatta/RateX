import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const events = [
    {
        title: 'Technical Deep Dive: The RateX 3D Engine',
        date: 'October 25, 2024',
        description: 'Join our lead protocol engineer for a technical webinar on the architecture of our synthetic asset and leverage engine. For developers and advanced users.'
    },
    {
        title: 'Community Town Hall & Roadmap Q4 2024',
        date: 'November 10, 2024',
        description: 'An open forum with the founding team to discuss recent progress and unveil our exciting roadmap for the final quarter of the year. Your feedback will shape our future.'
    },
    {
        title: 'ETHGlobal Istanbul: Workshop on Capital Efficiency',
        date: 'December 1-3, 2024',
        description: 'RateX 3D is hosting a hands-on workshop at ETHGlobal Istanbul. Learn to build capital-efficient DeFi applications using synthetic assets and leverage.'
    }
];

export default function Events() {
  return (
    <section id="events" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Connect With Us at Upcoming Events
          </h2>
           <div className="mt-4 text-lg text-muted-foreground">
            <p>We are active participants in the global DeFi community. Join our virtual and in-person events to learn, network, and help build the future of finance with us.</p>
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