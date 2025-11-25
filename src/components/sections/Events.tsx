import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const events = [
    {
        title: 'Protocol Deep Dive: The Liquidation Engine',
        date: 'October 25, 2024 - Virtual Webinar',
        description: 'Join our core developers for a granular exploration of our novel liquidation mechanism. We will cover the mathematical models, fail-safes, and gas optimization techniques that keep our protocol solvent under extreme market stress.'
    },
    {
        title: 'Community Governance Call: Q1 2025 Roadmap',
        date: 'November 15, 2024 - Discord Stage',
        description: 'This is a crucial governance call where token holders will vote on key development priorities for the upcoming quarter, including proposals for new synthetic asset collections and adjustments to fee structures.'
    },
    {
        title: 'Devcon Southeast Asia: Building Capital-Efficient Structured Products',
        date: 'December 8, 2024 - Bangkok, Thailand',
        description: 'RateX 3D will be leading a technical workshop for developers. Learn how to compose our synthetic asset primitives to create your own structured products, such as automated delta-neutral strategies and yield-generating vaults.'
    }
];

export default function Events() {
  return (
    <section id="events" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Join the Conversation, Shape the Protocol
          </h2>
           <div className="mt-4 text-lg text-muted-foreground">
            <p>We believe in building in public. Our virtual and in-person events are opportunities for our community to engage directly with the core team, contribute to the protocol's evolution, and connect with other innovators in the space.</p>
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
