import { HomeClient } from '@/components/home/HomeClient';
import { properties } from '@/data/properties';

export default function Home() {
  const featuredProperties = properties.filter(p => p.featured);

  return (
    <main>
      <HomeClient featuredProperties={featuredProperties} />
    </main>
  );
}
