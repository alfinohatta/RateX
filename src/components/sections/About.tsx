export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-1 gap-12 items-center">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary">
              About RateX 3D
            </h2>
            <p className="text-lg text-muted-foreground">
              RateX is the world’s first leveraged synthetic yield exchange,
              offering a platform for users to trade leveraged synthetic assets
              with enhanced yield opportunities. We focus on explaining key
              aspects related to RateX, such as leveraged trading, synthetic
              assets, risk management, and the benefits of the platform.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
