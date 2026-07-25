"use client";
import { Property } from '@/data/properties';
import { Hero } from './Hero';
import { TrustStrip } from './TrustStrip';
import { FeaturedCarousel } from './FeaturedCarousel';
import { DiscoverySection } from './DiscoverySection';
import { SignatureSelector } from './SignatureSelector';
import { EditorialProcess } from './EditorialProcess';
import { Locations } from './Locations';
import { FinalCTA } from './FinalCTA';

interface HomeClientProps {
  featuredProperties: Property[];
}

export function HomeClient({ featuredProperties }: HomeClientProps) {
  return (
    <div className="home-wrapper">
      <Hero featuredProperty={featuredProperties[0]} />
      <TrustStrip />
      <FeaturedCarousel properties={featuredProperties} />
      <DiscoverySection />
      <SignatureSelector />
      <EditorialProcess />
      <Locations />
      <FinalCTA />
    </div>
  );
}
