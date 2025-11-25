import { generateSectionContent } from '@/ai/flows/generate-section-content';
import { Skeleton } from '@/components/ui/skeleton';
import { Suspense } from 'react';

type GeneratedContentProps = {
  sectionName: string;
  className?: string;
};

async function ContentFetcher({
  sectionName,
  className,
}: GeneratedContentProps) {
  try {
    const result = await generateSectionContent({ sectionName });
    return <p className={className}>{result.content}</p>;
  } catch (error) {
    console.error(`Failed to generate content for ${sectionName}:`, error);
    return (
      <p className={className}>
        Welcome to the {sectionName} section. Here you will find more
        information about RateX 3D and our offerings. Explore to learn more.
      </p>
    );
  }
}

export default function GeneratedContent(props: GeneratedContentProps) {
  return (
    <Suspense
      fallback={<Skeleton className={`h-24 w-full ${props.className}`} />}
    >
      <ContentFetcher {...props} />
    </Suspense>
  );
}
