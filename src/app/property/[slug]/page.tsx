import { notFound } from 'next/navigation';
import { properties } from '@/data/properties';
import { PropertyDetailClient } from '@/components/property/PropertyDetailClient';

interface PageProps {
  params: {
    slug: string;
  };
}

export default async function PropertyPage({ params }: PageProps) {
  // Since params is technically a promise in Next.js 15, we await it.
  const { slug } = await params;
  
  const property = properties.find(p => p.slug === slug);

  if (!property) {
    notFound();
  }

  return (
    <main>
      <PropertyDetailClient property={property} />
    </main>
  );
}
