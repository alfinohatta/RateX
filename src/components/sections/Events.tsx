import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const events = [
    {
        title: 'Technical AMA: The RateX 3D Dynamic Collateralization Engine',
        date: 'October 30, 2024 - Encrypted Livestream',
        description: 'A live, in-depth session with our Head of Research. We will deconstruct the mathematical framework behind our real-time volatility-based collateral adjustments and answer technical questions from the developer community. A deep understanding of financial calculus is recommended.'
    },
    {
        title: 'Governance Mandate: Q1 2025 Parameter Adjustments',
        date: 'November 20, 2024 - On-Chain Vote & Discord Town Hall',
        description: 'A critical governance event where token holders will vote on proposed adjustments to protocol risk parameters, including leverage caps and liquidation fees for new asset collections. The vote will be followed by a town hall to discuss the implications.'
    },
    {
        title: 'Workshop at ETHGlobal: Composable Risk Management Primitives',
        date: 'December 12, 2024 - Singapore',
        description: 'Our protocol engineers will lead a workshop for advanced developers on how to use RateX 3D\'s synthetic assets as primitives to build novel, complex financial products like delta-neutral farming strategies and exotic derivatives.'
    },
    {
        title: 'Security Summit: Post-Mortem on Simulated "Black Swan" Event',
        date: 'January 15, 2025 - Virtual Webinar',
        description: 'A transparent review of our latest internal security exercise, where we simulated a catastrophic market crash and oracle failure. We will present data on protocol performance, liquidation engine efficiency, and the successful execution of all fail-safes.'
    }
];

export default function Events() {
  return (
    <section id="events" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Protocol Evolution & Community Engagement
          </h2>
           <div className="mt-4 text-lg text-muted-foreground">
            <p>We adhere to a philosophy of "building in the open," a commitment that extends beyond open-source code. Our public forums, technical workshops, and governance calls are integral to the protocol's security and development. We invite experts and enthusiasts to participate, scrutinize our work, and contribute to the future of decentralized finance.</p>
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
