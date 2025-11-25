import Image from 'next/image';
import GeneratedContent from '@/components/shared/GeneratedContent';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const partnerLogoIds = ['partner-logo-1', 'partner-logo-2', 'partner-logo-3', 'partner-logo-4'];

export default function Partners() {
    const partnerLogos = partnerLogoIds.map(id => PlaceHolderImages.find(img => img.id === id)).filter(Boolean);

  return (
    <section id="partners" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Our Partners
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <GeneratedContent sectionName="Partners" />
          </div>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {partnerLogos.map((logo) => (
            logo && (
                <div key={logo.id} className="relative h-16 w-40 filter grayscale hover:grayscale-0 transition-all duration-300">
                    <Image
                    src={logo.imageUrl}
                    alt={logo.description}
                    fill
                    className="object-contain"
                    data-ai-hint={logo.imageHint}
                    />
                </div>
            )
          ))}
        </div>
      </div>
    </section>
  );
}
