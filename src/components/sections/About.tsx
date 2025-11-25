export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-1 gap-12 items-center">
          <div className="space-y-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary">
              Pioneering the Future of Decentralized Trading
            </h2>
            <div className="text-lg text-muted-foreground max-w-4xl mx-auto space-y-4">
               <p>
                At RateX 3D, we are driven by a singular mission: to democratize access to advanced financial instruments. We believe that every trader, from the curious novice to the seasoned professional, deserves the opportunity to participate in high-yield strategies that were once the exclusive domain of institutional players.
              </p>
              <p>
                Founded by a team of DeFi natives and financial engineering experts, RateX 3D was born from the need for a more capital-efficient and flexible trading environment. Our platform is built on the principles of decentralization, security, and transparency, ensuring that you are always in complete control of your assets. We are relentlessly innovating to push the boundaries of what's possible in the synthetic assets space.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}