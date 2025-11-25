import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

const jobOpenings = [
    {
        title: 'Senior Smart Contract Engineer (Solidity)',
        location: 'Remote (Global)',
        description: 'Design, implement, and test robust and secure smart contracts that power the core of our protocol. Deep expertise in Solidity, gas optimization, and DeFi security is required.'
    },
    {
        title: 'Frontend Engineer (Next.js & Ethers.js)',
        location: 'Remote (Americas/Europe)',
        description: 'Build and maintain our user-facing trading application. You will be responsible for creating a beautiful, intuitive, and highly performant interface that interacts with our smart contracts.'
    },
    {
        title: 'Protocol Research Analyst',
        location: 'Remote (Global)',
        description: 'Analyze market trends, research new financial primitives, and help shape the future of the RateX 3D protocol. Strong background in finance and DeFi is essential.'
    }
];

export default function Careers() {
  return (
    <section id="careers" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Build the Future of Finance With Us
          </h2>
           <div className="mt-4 text-lg text-muted-foreground">
            <p>
              We are a small, dedicated team of builders passionate about creating a more open and equitable financial system. If you are a self-starter who thrives on solving complex problems, we want to hear from you.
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
                            View Opening <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}