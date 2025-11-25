import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import GeneratedContent from '@/components/shared/GeneratedContent';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const collectionIds = ['collection-1', 'collection-2', 'collection-3'];

export default function Collections() {
  const collectionImages = collectionIds.map(id => PlaceHolderImages.find(img => img.id === id)).filter(Boolean);

  return (
    <section id="collections" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Our Collections
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <GeneratedContent sectionName="Collections" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collectionImages.map((item, index) => (
            <Card key={index} className="overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
              {item && (
                 <div className="relative h-60 w-full">
                    <Image
                    src={item.imageUrl}
                    alt={item.description}
                    fill
                    className="object-cover"
                    data-ai-hint={item.imageHint}
                    />
                 </div>
              )}
              <CardHeader>
                <CardTitle>Synthetic Asset {index + 1}</CardTitle>
              </CardHeader>
              <CardContent>
                <GeneratedContent sectionName={`Collection Item ${index + 1}`} className="text-muted-foreground" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
