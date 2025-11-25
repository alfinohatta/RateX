import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

const jobOpenings = [
    {
        title: 'Protocol Security Researcher',
        location: 'Remote (Global, CET/EST Preferred)',
        description: 'Act as an adversarial thinker to identify potential economic exploits and security vulnerabilities within our smart contracts and protocol design. You will conduct formal verification, fuzzing, and code reviews.'
    },
    {
        title: 'Senior DevOps & Infrastructure Engineer',
        location: 'Remote (Global)',
        description: 'Design and manage our highly available, resilient infrastructure. You will be responsible for our validator nodes, oracle data pipelines, and internal monitoring systems, ensuring 100% uptime for our core services.'
    },
    {
        title: 'Quantitative Financial Analyst (DeFi)',
        location: 'Remote (Global)',
        description: 'Model and analyze the economic incentives of the RateX 3D protocol. You will research new financial primitives, develop risk management frameworks, and publish in-depth analyses for our community.'
    }
];

export default function Careers() {
  return (
    <section id="careers" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Join the Core Protocol Team
          </h2>
           <div className="mt-4 text-lg text-muted-foreground">
            <p>
              We are a distributed, world-class team of engineers, researchers, and financial experts dedicated to building the future of decentralized derivatives. We seek individuals with a deep passion for DeFi, a rigorous approach to problem-solving, and an unwavering commitment to quality.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                            Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
