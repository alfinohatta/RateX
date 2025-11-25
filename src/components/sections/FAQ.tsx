import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import GeneratedContent from '@/components/shared/GeneratedContent';

const faqItems = [
  'What are synthetic assets?',
  'How does leveraged trading work on RateX?',
  'What are the risks involved?',
  'Is RateX a decentralized platform?',
  'How do I get started with RateX 3D?',
];

export default function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg text-left hover:no-underline">
                  {item}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  <GeneratedContent sectionName={`FAQ: ${item}`} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
