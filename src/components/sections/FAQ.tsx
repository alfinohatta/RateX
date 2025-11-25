import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqItems = [
  {
    question: 'What are synthetic assets and why are they useful?',
    answer: 'Synthetic assets are on-chain derivatives that track the price of any real-world or digital asset. They give you price exposure without needing to own the underlying asset, enabling unique use cases like trading foreign exchange on-chain or shorting assets that are not natively available.'
  },
  {
    question: 'How is the leverage on RateX 3D collateralized?',
    answer: 'All positions on RateX are over-collateralized to ensure solvency of the protocol. We use a dynamic collateralization ratio that adjusts based on the volatility of the underlying asset and the leverage selected, which is a key part of our risk management system.'
  },
  {
    question: 'What are the fees for trading on the platform?',
    answer: 'We charge a small, transparent fee on each trade to maintain the platform and fund future development. The fee structure is clearly outlined in our documentation. There are no deposit or withdrawal fees.'
  },
  {
    question: 'Can I lose more than my initial deposit?',
    answer: 'No. Thanks to our robust liquidation engine, your maximum potential loss is capped at the collateral you deposit for a position. You will never be in debt to the protocol.'
  },
  {
    question: 'How does RateX 3D ensure the security of user funds?',
    answer: 'Security is our absolute priority. Our smart contracts are non-custodial, meaning you always retain control of your funds. The contracts have undergone multiple independent security audits from top-tier firms in the industry. Audit reports are publicly available.'
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Your Questions, Answered
          </h2>
        </div>
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg text-left hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}