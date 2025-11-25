import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqItems = [
  {
    question: 'How does RateX 3D prevent oracle manipulation and front-running?',
    answer: 'We employ a multi-faceted defense strategy. Price feeds are aggregated from multiple independent oracle networks and cross-referenced with on-chain TWAP (Time-Weighted Average Price) oracles from decentralized exchanges. Furthermore, our protocol integrates a commit-reveal scheme for trade execution, which makes it prohibitively expensive for miners or validators to front-run user transactions.'
  },
  {
    question: 'What differentiates your "dynamic collateralization" from standard models?',
    answer: 'Unlike static collateral ratios (e.g., a fixed 150%), our system uses a dynamic model that algorithmically adjusts the required collateral in real-time based on the observed volatility of the underlying asset. This is calculated using a GARCH (Generalized Autoregressive Conditional Heteroskedasticity) model, allowing for maximum capital efficiency during low-volatility periods while automatically increasing security during market turbulence.'
  },
  {
    question: 'Explain the liquidation process. What is the "partial liquidation" mechanism?',
    answer: 'When a position falls below its maintenance margin, our system triggers a partial liquidation, not a full one. An automated Dutch auction sells off just enough collateral to bring the position back to a healthy state. This minimizes market impact and prevents the cascading liquidations that plague other platforms. Liquidators are incentivized by a protocol-defined fee, ensuring the system remains solvent without socializing losses.'
  },
  {
    question: 'Can the protocol be upgraded, and what are the safeguards against malicious upgrades?',
    answer: 'Protocol upgrades are possible but are subject to a strict, multi-stage governance process. Any proposed change must pass a token-holder vote and is then subject to a mandatory time-lock period (typically 7-14 days). During this time-lock, users have the ability to review the proposed changes and exit their positions if they disagree, providing a critical safeguard against hostile or poorly-vetted upgrades.'
  },
  {
    question: 'Beyond audits, what other security measures are in place?',
    answer: 'Security is our highest priority. In addition to multiple top-tier audits, we maintain a substantial, ongoing bug bounty program with Immunefi to incentivize white-hat hackers. Our protocol is also fully insured against smart contract exploits through a decentralized insurance provider. Finally, we run continuous, adversarial simulations on a private testnet to identify and mitigate potential economic attack vectors before they can be exploited on mainnet.'
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Protocol Mechanics & Security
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
