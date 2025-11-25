import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqItems = [
  {
    question: 'What are synthetic assets?',
    answer: 'Synthetic assets are derivatives that mimic the value of another asset. They allow you to gain exposure to an asset, such as gold or stocks, without owning the underlying asset itself.'
  },
  {
    question: 'How does leveraged trading work on RateX?',
    answer: 'Leveraged trading on RateX allows you to open positions that are larger than your initial capital. For example, with 10x leverage, a $100 investment controls $1000 worth of the asset. This can amplify both profits and losses.'
  },
  {
    question: 'What are the risks involved?',
    answer: 'Leveraged trading is a high-risk activity. While it can amplify your gains, it can also magnify your losses. It is important to understand the risks and use risk management tools, such as stop-loss orders.'
  },
  {
    question: 'Is RateX a decentralized platform?',
    answer: 'Yes, RateX 3D is a fully decentralized exchange built on blockchain technology. This means that you are always in control of your funds, and all trades are settled on-chain.'
  },
  {
    question: 'How do I get started with RateX 3D?',
    answer: 'To get started, you will need a compatible crypto wallet. Simply connect your wallet to the platform, deposit funds, and you can start trading synthetic assets with leverage.'
  },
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
