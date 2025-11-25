import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

const jobOpenings = [
    {
        title: 'Senior Blockchain Engineer',
        location: 'Remote',
        description: 'We are looking for a Senior Blockchain Engineer to help us build the future of decentralized finance. You will be responsible for designing, implementing, and maintaining our blockchain infrastructure.'
    },
    {
        title: 'Lead Product Designer (UX/UI)',
        location: 'Remote',
        description: 'We are looking for a Lead Product Designer to take charge of our user experience and interface. You will work closely with our product and engineering teams to create a world-class trading platform.'
    },
    {
        title: 'Community Manager',
        location: 'Remote / Global',
        description: 'We are seeking a Community Manager to engage with our growing community. You will be the face of RateX 3D, managing our social media channels, forums, and online events.'
    }
];

export default function Careers() {
  return (
    <section id="careers" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Join Our Team
          </h2>
           <div className="mt-4 text-lg text-muted-foreground">
            <p>
              We are looking for talented individuals to join our mission to revolutionize the world of decentralized finance. If you are passionate about blockchain, trading, and innovation, we would love to hear from you.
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
