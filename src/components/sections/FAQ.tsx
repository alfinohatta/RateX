import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqItems = [
  {
    question: 'How does the protocol defend against Oracle Manipulation and MEV-based front-running?',
    answer: 'Our defense is multi-layered. First, we ingest price data from multiple, cryptographically signed off-chain sources and aggregate them using a weighted median algorithm. This feed is then cross-referenced against a Time-Weighted Average Price (TWAP) from high-liquidity on-chain pools. For trade execution, we implement a commit-reveal scheme combined with batch auctions. This makes it economically non-viable for validators or MEV searchers to front-run or sandwich transactions, as the final execution price is not known at the time of transaction submission.'
  },
  {
    question: 'What is the mathematical basis for "dynamic collateralization" versus static ratios?',
    answer: 'Static collateral ratios are capital-inefficient and slow to react to changing market regimes. Our system employs a GARCH(1,1) model (Generalized Autoregressive Conditional Heteroskedasticity) that algorithmically re-calibrates margin requirements every block based on the observed volatility of the collateral asset. This allows the protocol to offer maximum leverage during periods of low volatility while automatically and preemptively increasing collateral requirements during market turbulence, thus maintaining solvency without manual intervention.'
  },
  {
    question: 'Explain the "Partial Liquidation Cascade Breaker." How does it prevent systemic risk?',
    answer: 'When a position becomes under-collateralized, our protocol does not trigger a full liquidation, which can create destructive price cascades. Instead, a "Partial Dutch Auction" is initiated, selling only the precise amount of collateral required to return the position to a healthy margin. This process minimizes market impact. Furthermore, our system implements a "circuit breaker" that throttles the total value of liquidations that can occur in a single block, preventing the kind of cascading events that have destabilized other DeFi lending and derivatives platforms.'
  },
  {
    question: 'What are the technical safeguards against malicious governance takeovers?',
    answer: 'Protocol upgrades are governed by a strict, multi-stage process that is enforced by immutable smart contracts. A proposal must first pass a super-majority on-chain vote by token holders. If passed, the proposed code change is deployed to a "caged" environment where it can be publicly audited, but its execution is paused by a mandatory, non-negotiable time-lock (typically 14 days). This provides a critical window for the community to scrutinize the upgrade and for users to exit the system if they detect malicious intent, providing a powerful defense against hostile governance.'
  },
  {
    question: 'Beyond formal verification and audits, what is your approach to ongoing security?',
    answer: 'Our security posture is continuous and adversarial. We maintain one of the industry\'s largest, permanent bug bounty programs through Immunefi, incentivizing continuous scrutiny from elite white-hat hackers. The protocol is also fully insured against smart contract failure and economic exploits by a consortium of decentralized insurance providers. Most critically, we run a "shadow mainnet"—a persistent, mirrored testnet where we deploy continuous, automated adversarial simulations designed to discover and exploit potential economic vulnerabilities before they ever reach production.'
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary drop-shadow-md">
            Architectural & Risk Systems Interrogation
          </h2>
        </div>
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-card/50 backdrop-blur-sm border border-white/10 rounded-lg shadow-lg transition-all duration-300 hover:border-primary/50 hover:shadow-primary/20">
                <AccordionTrigger className="p-6 text-lg text-left hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="px-6 text-base text-muted-foreground">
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
