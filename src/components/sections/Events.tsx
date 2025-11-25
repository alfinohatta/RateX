import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import GeneratedContent from '@/components/shared/GeneratedContent';

const events = [
    {
        title: 'Webinar: Intro to Leveraged Yield',
        date: 'October 25, 2024',
    },
    {
        title: 'AMA with the RateX Founders',
        date: 'November 10, 2024',
    },
    {
        title: 'DeFi World Conference 2024',
        date: 'December 1-3, 2024',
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
            <GeneratedContent sectionName="Events Intro" />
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
                        <GeneratedContent sectionName={`Event ${event.title}`} className="text-muted-foreground" />
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
