import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary drop-shadow-md">
            Establish a Secure Communication Channel
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>This form is for formal, high-stakes inquiries only, including institutional partnerships, security vulnerability disclosures under our formal bounty program, and protocol integration proposals. All submissions are encrypted end-to-end. For general inquiries or community support, please engage via our designated public channels.</p>
          </div>
        </div>
        <div className="relative group [transform-style:preserve-3d]">
          <div className="absolute -inset-2 bg-gradient-to-br from-primary to-accent rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 animate-pulse"/>
          <Card className="max-w-2xl mx-auto shadow-2xl relative bg-card/80 backdrop-blur-sm border-white/10 [transform:translateZ(0)]">
              <CardHeader>
                  <CardTitle>Formal Inquiry Submission</CardTitle>
                  <CardDescription>Your message will be encrypted with the core team's public key and routed to the appropriate operational lead.</CardDescription>
              </CardHeader>
              <CardContent>
                  <form className="space-y-6">
                      <div className="space-y-2">
                        <Label>Nature of Inquiry</Label>
                        <RadioGroup defaultValue="partnerships" className="flex flex-col md:flex-row gap-4 pt-2">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="partnerships" id="r1" />
                            <Label htmlFor="r1">Institutional Partnership</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="integrations" id="r2" />
                            <Label htmlFor="r2">Protocol Integration</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="security" id="r4" />
                            <Label htmlFor="r4">Security Vulnerability</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="media" id="r3" />
                            <Label htmlFor="r3">Press/Media Inquiry</Label>
                          </div>
                        </RadioGroup>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                              <Label htmlFor="name">Organization or Alias</Label>
                              <Input id="name" placeholder="e.g. Paradigm, a16z Crypto" className="bg-background/50"/>
                          </div>
                          <div className="space-y-2">
                              <Label htmlFor="email">Verified Professional Email</Label>
                              <Input id="email" type="email" placeholder="contact@your-organization.com" className="bg-background/50"/>
                          </div>
                      </div>
                      <div className="space-y-2">
                          <Label htmlFor="pgp-key">Optional: Public PGP Key</Label>
                          <Textarea id="pgp-key" placeholder="-----BEGIN PGP PUBLIC KEY BLOCK-----..." rows={3} className="bg-background/50"/>
                      </div>
                      <div className="space-y-2">
                          <Label htmlFor="message">Message Detail</Label>
                          <Textarea id="message" placeholder="Provide a detailed and specific description of your inquiry. Include any relevant technical specifications, transaction hashes, or organizational details for verification." rows={5} className="bg-background/50"/>
                      </div>
                      <Button type="submit" className="w-full relative overflow-hidden group">
                        <span className="absolute w-full h-full bg-gradient-to-r from-primary via-accent to-primary bg-[length:400%_400%] animate-[gradient_3s_ease_infinite] opacity-50 group-hover:opacity-75 transition-opacity"/>
                        <span className="relative">Transmit Secure Inquiry</span>
                      </Button>
                  </form>
              </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
