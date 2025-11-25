import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import GeneratedContent from '@/components/shared/GeneratedContent';
import { ArrowRight } from 'lucide-react';

const jobOpenings = [
    {
        title: 'Senior Blockchain Engineer',
        location: 'Remote',
    },
    {
        title: 'Lead Product Designer (UX/UI)',
        location: 'Remote',
    },
    {
        title: 'Community Manager',
        location: 'Remote / Global',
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
            <GeneratedContent sectionName="Careers Intro" />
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
                        <GeneratedContent sectionName={`Job Description for ${job.title}`} className="text-muted-foreground" />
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
