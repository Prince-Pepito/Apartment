export interface Building {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  description: string;
  amenities: string[];
  image: string;
  totalUnits: number;
  availableUnits: number;
  latitude: number;
  longitude: number;
}

export interface Room {
  id: string;
  buildingId: string;
  unitNumber: string;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  price: number;
  description: string;
  amenities: string[];
  images: string[];
  available: boolean;
  floor: number;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  type: 'general' | 'maintenance' | 'promotion' | 'urgent';
}

export interface MaintenanceRequest {
  id: string;
  tenantId: string;
  propertyId: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  dateSubmitted: string;
  dateCompleted?: string;
}

export interface Transaction {
  id: string;
  tenantId: string;
  amount: number;
  type: 'rent' | 'deposit' | 'fee' | 'refund';
  date: string;
  status: 'completed' | 'pending' | 'failed';
  description: string;
}

export interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  buildingId: string;
  roomId: string;
  leaseStart: string;
  leaseEnd: string;
  rentAmount: number;
}

export const mockBuildings: Building[] = [
  {
    id: '1',
    name: 'Pepito\'s Downtown Tower',
    address: '123 Main Street',
    city: 'Seattle',
    state: 'WA',
    zipCode: '98101',
    description: 'Modern high-rise building in the heart of downtown Seattle. Features stunning city views, 24/7 security, rooftop terrace, and state-of-the-art fitness center. Perfect for urban professionals seeking luxury living.',
    amenities: ['24/7 Security', 'Rooftop Terrace', 'Fitness Center', 'Parking Garage', 'Concierge Service', 'Business Center', 'Package Room'],
    image: '',
    totalUnits: 12,
    availableUnits: 8,
    latitude: 47.6062,
    longitude: -122.3321,
  },
  {
    id: '2',
    name: 'Pepito\'s Waterfront Residence',
    address: '789 Harbor Drive',
    city: 'Seattle',
    state: 'WA',
    zipCode: '98109',
    description: 'Luxury waterfront building with panoramic water views. Features include heated pool, private marina access, and beautifully landscaped grounds. Experience coastal living at its finest.',
    amenities: ['Heated Pool', 'Marina Access', 'Private Beach', 'BBQ Area', 'Guest Parking', 'Bike Storage', 'Dog Park'],
    image: '',
    totalUnits: 10,
    availableUnits: 5,
    latitude: 47.6205,
    longitude: -122.3493,
  },
  {
    id: '3',
    name: 'Pepito\'s Garden Apartments',
    address: '456 Oak Avenue',
    city: 'Bellevue',
    state: 'WA',
    zipCode: '98004',
    description: 'Charming garden-style apartment community in quiet Bellevue neighborhood. Lush landscaping, community pool, and playground. Perfect for families and those seeking a peaceful setting.',
    amenities: ['Community Pool', 'Playground', 'Picnic Area', 'Pet Friendly', 'Laundry Facilities', 'Covered Parking', 'Gym'],
    image: '',
    totalUnits: 15,
    availableUnits: 10,
    latitude: 47.6101,
    longitude: -122.2015,
  },
];

export const mockRooms: Room[] = [
  // Pepito's Downtown Tower
  {
    id: '101',
    buildingId: '1',
    unitNumber: '501',
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 650,
    price: 1800,
    description: 'Cozy studio apartment with city views. Modern finishes, efficient layout.',
    amenities: ['City View', 'In-Unit Laundry', 'Balcony', 'Stainless Appliances'],
    images: [],
    available: true,
    floor: 5,
  },
  {
    id: '102',
    buildingId: '1',
    unitNumber: '802',
    bedrooms: 2,
    bathrooms: 2,
    squareFeet: 1200,
    price: 2500,
    description: 'Spacious 2-bedroom with hardwood floors and floor-to-ceiling windows.',
    amenities: ['Hardwood Floors', 'Floor-to-ceiling Windows', 'In-Unit Laundry', 'Walk-in Closet', 'Balcony'],
    images: [],
    available: true,
    floor: 8,
  },
  {
    id: '103',
    buildingId: '1',
    unitNumber: '1203',
    bedrooms: 2,
    bathrooms: 2,
    squareFeet: 1250,
    price: 2700,
    description: 'Premium corner unit with panoramic city views. Updated kitchen with granite countertops.',
    amenities: ['Corner Unit', 'Panoramic Views', 'Granite Countertops', 'In-Unit Laundry', 'Balcony'],
    images: [],
    available: true,
    floor: 12,
  },
  {
    id: '104',
    buildingId: '1',
    unitNumber: '1505',
    bedrooms: 3,
    bathrooms: 2.5,
    squareFeet: 1800,
    price: 3500,
    description: 'Luxury 3-bedroom penthouse-style unit. Chef\'s kitchen, spa bathrooms.',
    amenities: ['Penthouse Level', 'Chef Kitchen', 'Spa Bath', 'In-Unit Laundry', 'Large Terrace'],
    images: [],
    available: true,
    floor: 15,
  },

  // Pepito's Waterfront Residence
  {
    id: '201',
    buildingId: '2',
    unitNumber: '201',
    bedrooms: 2,
    bathrooms: 2,
    squareFeet: 1100,
    price: 2800,
    description: 'Beautiful waterfront unit with direct water views. Open floor plan.',
    amenities: ['Water View', 'Balcony', 'In-Unit Laundry', 'Fireplace'],
    images: [],
    available: true,
    floor: 2,
  },
  {
    id: '202',
    buildingId: '2',
    unitNumber: '405',
    bedrooms: 3,
    bathrooms: 2.5,
    squareFeet: 1600,
    price: 3800,
    description: 'Stunning 3-bedroom with panoramic water views. High-end finishes throughout.',
    amenities: ['Panoramic Water View', 'Gourmet Kitchen', 'Master Suite', 'In-Unit Laundry', 'Private Balcony'],
    images: [],
    available: true,
    floor: 4,
  },
  {
    id: '203',
    buildingId: '2',
    unitNumber: '601',
    bedrooms: 3,
    bathrooms: 3,
    squareFeet: 2000,
    price: 4500,
    description: 'Luxurious top-floor unit with breathtaking views. Premium upgrades.',
    amenities: ['Top Floor', 'Premium Upgrades', 'Walk-in Closets', 'In-Unit Laundry', 'Wraparound Balcony'],
    images: [],
    available: true,
    floor: 6,
  },
  {
    id: '204',
    buildingId: '2',
    unitNumber: '304',
    bedrooms: 2,
    bathrooms: 2,
    squareFeet: 1150,
    price: 2900,
    description: 'Bright and airy 2-bedroom with marina views. Recently renovated.',
    amenities: ['Marina View', 'Renovated Kitchen', 'In-Unit Laundry', 'Storage Unit'],
    images: [],
    available: false,
    floor: 3,
  },

  // Pepito's Garden Apartments
  {
    id: '301',
    buildingId: '3',
    unitNumber: 'A101',
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 750,
    price: 1600,
    description: 'Ground floor 1-bedroom with patio access. Perfect for first-time renters.',
    amenities: ['Patio', 'Garden Access', 'Storage', 'Dishwasher'],
    images: [],
    available: true,
    floor: 1,
  },
  {
    id: '302',
    buildingId: '3',
    unitNumber: 'B205',
    bedrooms: 2,
    bathrooms: 2,
    squareFeet: 1000,
    price: 2100,
    description: 'Spacious 2-bedroom with updated kitchen. Great natural light.',
    amenities: ['Updated Kitchen', 'Balcony', 'Extra Storage', 'Dishwasher'],
    images: [],
    available: true,
    floor: 2,
  },
  {
    id: '303',
    buildingId: '3',
    unitNumber: 'C302',
    bedrooms: 2,
    bathrooms: 2,
    squareFeet: 1050,
    price: 2200,
    description: 'Corner unit with lots of windows. Quiet location in the complex.',
    amenities: ['Corner Unit', 'Extra Windows', 'Walk-in Closet', 'Dishwasher'],
    images: [],
    available: true,
    floor: 3,
  },
  {
    id: '304',
    buildingId: '3',
    unitNumber: 'D401',
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1400,
    price: 2600,
    description: 'Family-friendly 3-bedroom near playground. Lots of storage space.',
    amenities: ['Near Playground', 'Large Storage', 'Patio', 'Dishwasher', 'Extra Parking'],
    images: [],
    available: true,
    floor: 4,
  },
];

export const mockAnnouncements: Announcement[] = [
  {
    id: '1',
    title: 'Spring Promotion: First Month Free!',
    content: 'Sign a lease before March 31st and get your first month of rent free! Apply now to secure your dream apartment. Limited availability.',
    date: '2026-02-15',
    type: 'promotion',
  },
  {
    id: '2',
    title: 'Scheduled Maintenance - Water Shut Off',
    content: 'Water service will be temporarily interrupted on February 25th from 9 AM to 2 PM for routine maintenance. Please plan accordingly. We apologize for any inconvenience.',
    date: '2026-02-20',
    type: 'maintenance',
  },
  {
    id: '3',
    title: 'New Fitness Center Opening',
    content: 'We are excited to announce the opening of our brand new fitness center at the Downtown Tower! State-of-the-art equipment, yoga studio, and locker rooms. Grand opening March 1st.',
    date: '2026-02-18',
    type: 'general',
  },
  {
    id: '4',
    title: 'Parking Policy Update',
    content: 'Effective March 1st, all vehicles must display parking permits. Guest parking is available in designated areas. Contact the office to obtain your permit.',
    date: '2026-02-10',
    type: 'general',
  },
];

export const mockMaintenanceRequests: MaintenanceRequest[] = [
  {
    id: '1',
    tenantId: 'tenant1',
    propertyId: '102',
    title: 'Leaking Faucet in Kitchen',
    description: 'The kitchen faucet has been dripping constantly for the past week. Need repair.',
    status: 'in-progress',
    priority: 'medium',
    dateSubmitted: '2026-02-18',
  },
  {
    id: '2',
    tenantId: 'tenant1',
    propertyId: '102',
    title: 'Heating Not Working',
    description: 'Thermostat is set but no heat is coming through. Very cold in apartment.',
    status: 'completed',
    priority: 'high',
    dateSubmitted: '2026-02-10',
    dateCompleted: '2026-02-11',
  },
  {
    id: '3',
    tenantId: 'tenant1',
    propertyId: '102',
    title: 'Light Bulb Replacement',
    description: 'Light bulb in hallway needs replacement. Cannot reach it myself.',
    status: 'pending',
    priority: 'low',
    dateSubmitted: '2026-02-20',
  },
];

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    tenantId: 'tenant1',
    amount: 2500,
    type: 'rent',
    date: '2026-02-01',
    status: 'completed',
    description: 'February 2026 Rent',
  },
  {
    id: '2',
    tenantId: 'tenant1',
    amount: 2500,
    type: 'rent',
    date: '2026-01-01',
    status: 'completed',
    description: 'January 2026 Rent',
  },
  {
    id: '3',
    tenantId: 'tenant1',
    amount: 2500,
    type: 'deposit',
    date: '2025-12-15',
    status: 'completed',
    description: 'Security Deposit',
  },
  {
    id: '4',
    tenantId: 'tenant1',
    amount: 50,
    type: 'fee',
    date: '2026-01-15',
    status: 'completed',
    description: 'Pet Fee',
  },
];

export const mockTenant: Tenant = {
  id: 'tenant1',
  name: 'John Smith',
  email: 'john.smith@email.com',
  phone: '(555) 123-4567',
  buildingId: '1',
  roomId: '102',
  leaseStart: '2025-12-15',
  leaseEnd: '2026-12-15',
  rentAmount: 2500,
};
