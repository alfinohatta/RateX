import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqItems = [
  {
    question: 'How are the prices for synthetic assets determined?',
    answer: 'Our synthetic asset prices are anchored to high-fidelity, tamper-resistant price feeds from multiple leading oracle providers. We use a time-weighted average price (TWAP) model to protect against short-term oracle manipulation and flash loan attacks, ensuring the protocol reflects fair market value.'
  },
  {
    question: 'What is a "dynamic collateralization ratio" and why does it matter?',
    answer: 'Unlike platforms that use a static collateral ratio, RateX 3D employs a dynamic system that algorithmically adjusts the required collateral based on the real-time volatility of the underlying asset. This means higher collateral during market turbulence and lower collateral in stable conditions, maximizing capital efficiency without sacrificing security.'
  },
  {
    question: 'What happens during a liquidation event? Are there penalties?',
    answer: 'If a position becomes undercollateralized, our automated liquidation engine sells just enough collateral to bring the position back to a healthy ratio. Liquidators are incentivized by a small fee, which is taken from the position\'s collateral. This fee is the only penalty; there are no platform-wide socialized losses.'
  },
  {
    question: 'Can I provide liquidity to the protocol and earn fees?',
    answer: 'Yes. Our architecture includes a dedicated liquidity pool for each synthetic asset market. By depositing collateral into these pools, you can become a liquidity provider (LP) and earn a proportional share of the trading fees generated from that market, creating a passive income stream.'
  },
  {
    question: 'How has the protocol been audited and tested?',
    answer: 'Security is paramount. Our smart contracts have undergone rigorous, multi-phase audits from three separate top-tier security firms. Furthermore, we maintain a permanent, incentivized bug bounty program through Immunefi and have conducted extensive internal testing, including simulations of black swan market events.'
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Technical & Economic Inquiries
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
