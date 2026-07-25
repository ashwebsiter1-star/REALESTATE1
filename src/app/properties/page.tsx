import { properties } from '@/data/properties';
import { PropertiesClient } from '@/components/properties/PropertiesClient';

export default function PropertiesPage() {
  return (
    <main>
      <PropertiesClient initialProperties={properties} />
    </main>
  );
}
