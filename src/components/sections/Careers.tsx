import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

const jobOpenings = [
    {
        title: 'Lead Protocol Engineer (Solidity/Rust)',
        location: 'Remote (Global, High Overlap with CET/EST)',
        description: 'Architect and implement the core logic of the RateX 3D protocol. You will spearhead the development of our next-generation execution engine, optimize gas consumption through advanced assembly-level techniques, and design secure, upgradeable contract architectures. Requires authoritative expertise in EVM internals, cryptographic primitives, and demonstrated experience shipping mission-critical DeFi protocols.'
    },
    {
        title: 'Formal Verification Engineer (Isabelle/HOL, Coq)',
        location: 'Remote (Global)',
        description: 'Apply the highest standards of mathematical rigor to prove the correctness and security of our smart contract system. You will be responsible for creating formal models of the protocol, specifying critical invariants, and using automated theorem provers to guarantee the absence of logical, economic, and implementation-level bugs. A PhD in formal methods or equivalent industry experience is mandatory.'
    },
    {
        title: 'Quantitative Analyst (Market Microstructure & Risk)',
        location: 'Remote (Global)',
        description: 'Develop and continuously refine the sophisticated risk models that govern our dynamic collateralization, liquidation, and fee mechanisms. You will leverage advanced statistical methods (e.g., GARCH, stochastic calculus) to model asset volatility, simulate market behavior under stress, and author research that directly informs protocol risk parameterization via on-chain governance.'
    },
    {
        title: 'Zero-Knowledge Cryptography Researcher',
        location: 'Remote (Global)',
        description: 'Lead research and development into applying cutting-edge zero-knowledge proof systems (e.g., STARKs, SNARKs) to enhance protocol privacy and scalability. You will explore novel cryptographic schemes for private order books, shielded positions, and other privacy-preserving features. A track record of published research in top-tier cryptography venues is strongly preferred.'
    }
];

export default function Careers() {
  return (
    <section id="careers" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary drop-shadow-md">
            Build the Unbuildable
          </h2>
           <div className="mt-4 text-lg text-muted-foreground">
            <p>
              We are a decentralized research organization committed to solving the most challenging problems at the nexus of distributed systems, cryptography, and financial theory. We don’t offer jobs; we offer missions. We seek profoundly autonomous individuals who possess an obsessive drive for intellectual honesty and a proven capacity for creating category-defining open-source technology. Join us in engineering a financial system that is not only provably secure but verifiably fair and universally accessible.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 [perspective:1000px]">
            {jobOpenings.map((job, index) => (
                <Card key={index} className="flex flex-col bg-card/80 backdrop-blur-sm border-white/10 shadow-lg hover:shadow-primary/40 transition-all duration-300 transform hover:-translate-y-2 [transform-style:preserve-3d] hover:[transform:rotateX(5deg)_translateY(-8px)]">
                    <CardHeader>
                        <CardTitle>{job.title}</CardTitle>
                        <CardDescription>{job.location}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <p className="text-muted-foreground">{job.description}</p>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full bg-primary/10 border-primary/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-105">
                            Submit Encrypted Application <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
