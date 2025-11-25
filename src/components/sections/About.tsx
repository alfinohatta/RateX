import Image from 'next/image';
import GeneratedContent from '@/components/shared/GeneratedContent';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function About() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-visual');

  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-primary">
              About RateX 3D
            </h2>
            <GeneratedContent
              sectionName="About"
              className="text-lg text-muted-foreground"
            />
          </div>
          <div className="w-full h-80 relative rounded-lg overflow-hidden shadow-2xl transition-transform duration-300 hover:scale-105">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="object-cover"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
