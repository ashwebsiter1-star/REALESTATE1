export interface Property {
  id: string;
  slug: string;
  title: string;
  status: 'FOR SALE' | 'SOLD' | 'RENT';
  propertyType: 'Individual House' | 'Villa' | 'Plot' | 'Commercial' | 'Agricultural Land' | 'Plantation';
  purpose: 'Buy' | 'Land' | 'Invest';
  location: string;
  district: string;
  price: string;
  priceValue: number; // for sorting
  priceOnRequest?: boolean;
  negotiable?: boolean;
  bedrooms?: number;
  bathrooms?: number;
  area?: string;
  areaUnit?: string;
  facing?: string;
  propertyAge?: string;
  approval?: string;
  roadWidth?: string;
  loanAvailable?: boolean;
  description: string;
  features: string[];
  amenities: string[];
  nearbyLandmarks: string[];
  images: string[];
  video?: string;
  instagramUrl?: string;
  featured: boolean;
  createdAt: string;
  
  // Agricultural specific
  acreage?: string;
  soilType?: string;
  waterSource?: string;
  roadAccess?: string;
  crops?: string;
  plantationType?: string;
  existingIncomeDescription?: string;
}

export const properties: Property[] = [
  {
    id: 'MGR-001',
    slug: 'budget-individual-house-airport-road',
    title: 'Budget Individual House',
    status: 'FOR SALE',
    propertyType: 'Individual House',
    purpose: 'Buy',
    location: 'Airport Road',
    district: 'Rajahmundry',
    price: '₹25 Lakhs',
    priceValue: 2500000,
    negotiable: true,
    bedrooms: 1,
    bathrooms: 2, // 1 attached + 1 common based on data
    area: '53',
    areaUnit: 'Sq. Yards',
    facing: 'West Facing',
    propertyAge: '3-year-old resale',
    description: 'A budget-friendly individual house located conveniently near Airport Road. Perfect for small families or first-time buyers seeking an affordable entry into the Rajahmundry property market.',
    features: ['Large Hall', 'Kitchen', 'Separate Borewell', 'Washing Machine Point', 'Common Bathroom'],
    amenities: ['Water Supply', 'Electricity'],
    nearbyLandmarks: ['600m to Airport Road', '4 KM to Tirumala School', '6 KM to Airport'],
    images: ['https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    featured: false,
    createdAt: '2026-07-01T00:00:00Z'
  },
  {
    id: 'MGR-002',
    slug: 'premium-agricultural-land-nidadavole',
    title: 'Premium Agricultural Land',
    status: 'FOR SALE',
    propertyType: 'Agricultural Land',
    purpose: 'Invest',
    location: 'Near Nidadavole',
    district: 'West Godavari',
    price: 'Price on Request',
    priceValue: 0,
    priceOnRequest: true,
    description: 'Prime agricultural land featuring Godavari Delta soil, currently yielding paddy, banana, and a lily nursery. Excellent investment opportunity with direct tar-road facing access.',
    features: ['Godavari Delta soil', 'Separate borewell'],
    amenities: ['Water Supply'],
    nearbyLandmarks: ['5 KM to Nidadavole', '3 KM to D. Mupparam', '1 KM to Pandalaparru'],
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    featured: true,
    createdAt: '2026-07-05T00:00:00Z',
    acreage: '3 Acres',
    roadAccess: '3-road junction, Tar-road facing',
    crops: 'Paddy, Banana, Lily Nursery',
    waterSource: 'Separate borewell'
  },
  {
    id: 'MGR-003',
    slug: '3bhk-premium-luxury-villa-divancheruvu',
    title: '3BHK Premium Luxury Villa',
    status: 'FOR SALE',
    propertyType: 'Villa',
    purpose: 'Buy',
    location: 'Divancheruvu',
    district: 'Rajahmundry',
    price: 'Price on Request',
    priceValue: 0,
    priceOnRequest: true,
    bedrooms: 3,
    description: 'A stunning 3BHK premium luxury villa located in a 50-acre gated community opposite GIET University. Fully furnished and ready to move in, offering world-class amenities and 24x7 security.',
    features: ['Fully furnished', 'Ready to Move', 'Solar Fencing', 'CCTV'],
    amenities: ['Clubhouse', 'Gym', 'Cricket Ground', 'Temple', 'Children\'s Park', '24×7 Security'],
    nearbyLandmarks: ['Opposite GIET University'],
    images: ['https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1613490908592-5d933bebd69e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    featured: true,
    createdAt: '2026-07-10T00:00:00Z'
  },
  {
    id: 'MGR-004',
    slug: 'oil-palm-plantation-nidadavolu',
    title: '2.10 Acre Oil Palm Plantation',
    status: 'FOR SALE',
    propertyType: 'Plantation',
    purpose: 'Invest',
    location: 'Near Nidadavolu',
    district: 'West Godavari',
    price: '₹70 Lakhs',
    priceValue: 7000000,
    negotiable: true,
    description: 'A highly productive 2.10-acre oil palm plantation with brinjal intercrop and coconut trees. Features direct road access and a shared borewell, presenting a lucrative agricultural investment.',
    features: ['Direct Road Access', 'Shared Borewell'],
    amenities: [],
    nearbyLandmarks: ['5 KM from Nidadavolu'],
    images: ['https://images.unsplash.com/photo-1595804369527-3197607730e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    featured: false,
    createdAt: '2026-07-12T00:00:00Z',
    acreage: '2.10 Acres',
    waterSource: 'Shared Borewell',
    plantationType: 'Oil Palm',
    crops: 'Brinjal Intercrop, Coconut Trees'
  },
  {
    id: 'MGR-005',
    slug: '2bhk-individual-house-kolamuru',
    title: '2BHK Individual House',
    status: 'FOR SALE',
    propertyType: 'Individual House',
    purpose: 'Buy',
    location: 'Kolamuru',
    district: 'Rajahmundry',
    price: '₹48 Lakhs',
    priceValue: 4800000,
    negotiable: true,
    bedrooms: 2,
    area: '119',
    areaUnit: 'Sq. Yards',
    facing: 'East Facing',
    approval: 'RUD Approved',
    roadWidth: '40 Ft CC Road',
    loanAvailable: true,
    description: 'Premium construction 2BHK individual house in Kolamuru. East facing and RUD approved, sitting on a 40 Ft CC road. Up to 80% home loan available.',
    features: ['Premium Construction', 'Up to 80% Home Loan'],
    amenities: ['Water Supply', 'Electricity'],
    nearbyLandmarks: ['500m to Airport Road'],
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    featured: true,
    createdAt: '2026-07-15T00:00:00Z'
  },
  {
    id: 'MGR-006',
    slug: 'prime-commercial-site-gsl',
    title: 'Prime Commercial Site',
    status: 'FOR SALE',
    propertyType: 'Commercial',
    purpose: 'Invest',
    location: 'Opposite GSL Medical College',
    district: 'Rajahmundry',
    price: 'Price on Request',
    priceValue: 0,
    priceOnRequest: true,
    description: 'An exceptional commercial site located directly opposite GSL Medical College. Ideal for shops, offices, or other commercial projects and investments.',
    features: ['High Visibility', 'Main Road Facing'],
    amenities: [],
    nearbyLandmarks: ['Opposite GSL Medical College'],
    images: ['https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    featured: true,
    createdAt: '2026-07-20T00:00:00Z'
  }
];
