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
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Engage with the Core Team
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>This channel is reserved for formal inquiries, including institutional partnerships, protocol integration proposals, and security vulnerability disclosures. For all other matters, including technical support and general discussion, please engage with our active community on Discord.</p>
          </div>
        </div>
        <Card className="max-w-2xl mx-auto shadow-2xl">
            <CardHeader>
                <CardTitle>Secure Contact Channel</CardTitle>
                <CardDescription>Your message will be encrypted and routed to the appropriate operational lead.</CardDescription>
            </CardHeader>
            <CardContent>
                <form className="space-y-6">
                    <div className="space-y-2">
                      <Label>Nature of Inquiry</Label>
                      <RadioGroup defaultValue="partnerships" className="flex flex-col md:flex-row gap-4 pt-2">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="partnerships" id="r1" />
                          <Label htmlFor="r1">Institutional Partnerships</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="integrations" id="r2" />
                          <Label htmlFor="r2">Protocol Integrations</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="security" id="r4" />
                          <Label htmlFor="r4">Security Disclosure</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="media" id="r3" />
                          <Label htmlFor="r3">Media/Press</Label>
                        </div>
                      </RadioGroup>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name or Alias</Label>
                            <Input id="name" placeholder="Satoshi Nakamoto" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Professional Email</Label>
                            <Input id="email" type="email" placeholder="satoshi@gmx.com" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea id="message" placeholder="Provide a detailed description of your inquiry. Include any relevant technical documentation or organizational details." rows={5} />
                    </div>
                    <Button type="submit" className="w-full">Submit Secure Inquiry</Button>
                </form>
            </CardContent>
        </Card>
      </div>
    </section>
  );
}
