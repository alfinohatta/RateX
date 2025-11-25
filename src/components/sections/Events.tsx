import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const events = [
    {
        title: 'Technical Deep Dive: The RateX 3D GARCH-Based Collateralization Model',
        date: 'October 30, 2024 - Encrypted Livestream & IPFS Archive',
        description: 'A graduate-level walkthrough of the Generalized Autoregressive Conditional Heteroskedasticity (GARCH) model underpinning our dynamic collateralization engine. Our Head of Research will derive the core mathematical formulas and demonstrate how real-time volatility inputs from our oracle network translate into algorithmic adjustments of margin requirements. A strong background in econometrics and stochastic calculus is assumed.'
    },
    {
        title: 'Governance Proposal Vote: RIP-007 - sVOL-GARCH Parameter Tuning',
        date: 'November 20, 2024 - On-Chain Vote & Technical Town Hall',
        description: 'A binding on-chain governance vote on RateX Improvement Proposal #7 (RIP-007), which proposes adjustments to the alpha and beta parameters of the sVOL-GARCH volatility instrument. This event is critical for token holders to directly influence the risk and sensitivity profile of our core derivatives. The vote will be followed by a technical town hall with our quantitative analysis team.'
    },
    {
        title: 'Developer Workshop at ETHGlobal: Building with Composable Primitives',
        date: 'December 12, 2024 - Singapore',
        description: 'An advanced, hands-on workshop for protocol developers. Our core engineers will guide participants through the process of using RateX 3D\'s synthetic assets as composable building blocks to construct novel structured products, such as delta-neutral yield farming strategies and exotic options. Proficiency in Solidity and experience with DeFi protocols are prerequisites.'
    },
    {
        title: 'Security Analysis: Post-Mortem of "Project Chimera" Red Team Exercise',
        date: 'January 15, 2025 - Virtual Webinar & Public Report Release',
        description: 'A fully transparent review of our latest internal security audit, "Project Chimera," a multi-week adversarial simulation conducted by a top-tier security firm. We will present detailed data on the protocol\'s performance under simulated extreme market conditions, including multi-block oracle failures and targeted economic attacks. The session will cover the successful triggering of all fail-safes and the resilience of our liquidation engine.'
    }
];

export default function Events() {
  return (
    <section id="events" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary drop-shadow-md">
            Open Development, Adversarial by Design
          </h2>
           <div className="mt-4 text-lg text-muted-foreground">
            <p>
              Our protocol evolves in the open, subject to constant, rigorous public scrutiny. We operate on a principle of "show, don't tell," where code is law and integrity is demonstrated through action—verifiable code, transparent security audits, and peer-reviewed research. We invite the global community of distributed systems engineers, security researchers, and financial theorists to challenge our work and participate directly in the protocol's evolution via on-chain governance.
            </p>
          </div>
        </div>
        <div className="max-w-4xl mx-auto space-y-8 [perspective:800px]">
            {events.map((event, index) => (
                <Card key={index} className="shadow-lg hover:shadow-primary/30 transition-all duration-300 transform hover:-translate-y-1 hover:rotate-x-2 border border-white/5 bg-card/80 backdrop-blur-sm">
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
