import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

const jobOpenings = [
    {
        title: 'Lead Protocol Engineer (Solidity/Rust)',
        location: 'Remote (Global, High Overlap with CET/EST)',
        description: 'Drive the core development of the RateX 3D protocol. You will be responsible for designing and implementing mission-critical smart contracts, optimizing gas efficiency, and architecting future protocol upgrades. Deep expertise in EVM internals and DeFi security is required.'
    },
    {
        title: 'Formal Verification Specialist',
        location: 'Remote (Global)',
        description: 'Apply rigorous mathematical methods to prove the correctness of our smart contracts. You will use tools like Coq, Isabelle/HOL, or Lean to formally model protocol behavior and guarantee the absence of critical vulnerabilities and economic exploits. A PhD or equivalent research experience in formal methods is highly preferred.'
    },
    {
        title: 'Quantitative Risk Analyst (DeFi)',
        location: 'Remote (Global)',
        description: 'Develop and maintain sophisticated risk models for our dynamic collateralization and liquidation systems. You will conduct stochastic simulations, analyze market volatility data, and publish research that informs protocol-level risk parameter adjustments. A strong background in financial engineering and data science is essential.'
    },
    {
        title: 'Senior Site Reliability Engineer (SRE)',
        location: 'Remote (Global)',
        description: 'Ensure the absolute reliability and performance of our off-chain infrastructure, including oracle data feeds, validator nodes, and API endpoints. You will build and maintain our automated monitoring, alerting, and incident response systems, aiming for zero-downtime service delivery.'
    }
];

export default function Careers() {
  return (
    <section id="careers" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Build at the Bleeding Edge of Finance
          </h2>
           <div className="mt-4 text-lg text-muted-foreground">
            <p>
              We are a globally distributed collective of elite engineers, cryptographers, and financial modelers dedicated to constructing the world's most secure and efficient financial infrastructure. We seek individuals with an obsessive focus on quality, a profound understanding of decentralized systems, and the intellectual drive to solve problems that have no precedent.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {jobOpenings.map((job, index) => (
                <Card key={index} className="flex flex-col shadow-lg hover:shadow-xl transition-shadow">
                    <CardHeader>
                        <CardTitle>{job.title}</CardTitle>
                        <CardDescription>{job.location}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <p className="text-muted-foreground">{job.description}</p>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full">
                            Submit Secure Application <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
