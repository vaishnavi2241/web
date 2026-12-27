export type ListingType =
  | 'Buy'
  | 'Rent'
  | 'PG / Co-living'
  | 'Commercial'
  | 'Plots / Land'
  | 'New Projects';

export type PropertySector = 'All' | 'Residential' | 'Commercial' | 'Land' | 'PG / Co-living';

export type PropertyCategory =
  // Residential
  | 'Apartment'
  | 'Flat'
  | 'Independent House'
  | 'Villa'
  | 'Duplex House'
  | 'Penthouse'
  | 'Studio Apartment'
  | 'Builder Floor'
  | 'Row House'
  | 'Farmhouse'
  | 'Residential Plot'
  // Commercial
  | 'Office Space'
  | 'Retail Shop'
  | 'Showroom'
  | 'Commercial Building'
  | 'Business Centre'
  | 'Co-working Space'
  | 'Warehouse'
  | 'Industrial Building'
  | 'Commercial Land'
  | 'Restaurant / Cafe'
  | 'Commercial Space'
  // Land & Plots
  | 'Plot / Land'
  | 'Commercial Plot'
  | 'Agricultural Land'
  | 'Farm Land'
  | 'Industrial Plot'
  | 'Corner Plot'
  | 'Gated Community Plot'
  | 'Highway-facing Plot'
  | 'Township Plot'
  // PG
  | 'PG / Co-living';

export type FurnishingStatus = 'Furnished' | 'Semi-Furnished' | 'Unfurnished';

export type ConstructionStatus =
  | 'Ready to Move'
  | 'Under Construction'
  | 'New Launch'
  | 'Upcoming';

export type PostedBy = 'Owner' | 'Agent' | 'Builder';

export type VillaSubType =
  | 'Independent Villa'
  | 'Gated Community Villa'
  | 'Duplex Villa'
  | 'Modern Villa'
  | 'Traditional Villa'
  | 'Farm Villa'
  | 'Lake-view Villa'
  | 'Garden Villa'
  | 'Luxury Villa'
  | 'Affordable Villa';

export interface FloorPlanItem {
  label: string;
  area: string;
  rooms: string[];
  image: string;
}

export interface Property {
  id: string;
  title: string;
  listingType: ListingType;
  sector?: 'Residential' | 'Commercial' | 'Land' | 'PG / Co-living';
  category: PropertyCategory;
  price: number;
  pricePerSqFt?: number;
  bhk?: number;
  bathrooms?: number;
  balconies?: number;
  carpetArea: number;
  builtUpArea: number;
  areaUnit: 'sq.ft.' | 'sq.yd.' | 'acres' | 'cents';
  floor?: string;
  totalFloors?: number;
  furnishing: FurnishingStatus;
  constructionStatus: ConstructionStatus;
  possession: string;
  postedBy: PostedBy;
  posterName: string;
  posterPhone: string;
  posterEmail: string;
  city: string;
  state: string;
  locality: string;
  pinCode: string;
  coordinates: [number, number]; // [lng, lat]
  images: string[];
  description: string;
  amenities: string[];
  specifications: Record<string, string>;
  nearbyLandmarks: { name: string; distance: string; type: string }[];
  connectivity: string[];
  floorPlans?: FloorPlanItem[];
  isFeatured?: boolean;
  isPremium?: boolean;
  isDemo: boolean;
  isUserSubmitted?: boolean;
  createdAt: string;

  // Extended category-specific metadata for dynamic filtering
  facing?: 'North' | 'East' | 'South' | 'West' | 'North-East' | 'North-West' | 'South-East';
  parking?: string;
  ageOfProperty?: 'New / 0-1 Year' | '1-5 Years' | '5-10 Years' | '10+ Years';
  gatedCommunity?: boolean;

  // Villa-specific
  villaType?: VillaSubType;
  privateGarden?: boolean;
  privatePool?: boolean;
  privateTerrace?: boolean;
  servantRoom?: boolean;
  plotArea?: number;

  // Commercial-specific
  washrooms?: number;
  powerBackup?: boolean;
  mainRoadFacing?: boolean;
  businessZone?: 'IT / Tech Park' | 'CBD / Prime Retail' | 'Industrial / Logistics' | 'High Street';

  // Land / Plot-specific
  plotType?: string;
  cornerPlot?: boolean;
  roadWidth?: string;
  boundaryWall?: boolean;
  landUse?: 'Residential' | 'Commercial' | 'Agricultural' | 'Industrial' | 'Mixed-Use';
  approvalStatus?: string;
  developmentStatus?: 'Developed Layout' | 'Raw / Open Land' | 'Ready for Construction';
  waterElectricity?: boolean;
}

export interface Project {
  id: string;
  name: string;
  builder: string;
  city: string;
  state: string;
  locality: string;
  pinCode: string;
  startingPrice: number;
  maxPrice: number;
  configurations: string[];
  status: 'Upcoming' | 'New Launch' | 'Under Construction' | 'Ready to Move';
  possessionDate: string;
  reraId: string;
  totalUnits: number;
  areaRange: string;
  images: string[];
  description: string;
  amenities: string[];
  highlights: string[];
  floorPlans: FloorPlanItem[];
  isDemo: boolean;
}

export interface LocationSuggestion {
  label: string;
  city: string;
  state: string;
  locality?: string;
  pinCode?: string;
  tier: 'Metro' | 'Tier 1' | 'Tier 2' | 'Tier 3';
}

export interface CityHighlight {
  name: string;
  state: string;
  description: string;
  demoCount: number;
  image: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  summary: string;
  image: string;
}

export interface Inquiry {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyCity: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  type: 'Contact' | 'Callback';
  createdAt: string;
}

export interface SiteVisit {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyCity: string;
  name: string;
  phone: string;
  date: string;
  timeSlot: string;
  mode: 'In-Person' | 'Video Tour';
  notes?: string;
  status: 'Scheduled (Demo)' | 'Completed';
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  role: 'Buyer / Tenant' | 'Owner' | 'Agent / Broker';
  joinedAt: string;
}

export interface PropertyFilters {
  query: string;
  sector: PropertySector;
  listingType: ListingType | 'All';
  categories: PropertyCategory[];
  minPrice?: number;
  maxPrice?: number;
  bhk: number[];
  minArea?: number;
  maxArea?: number;
  areaUnit: '' | 'sq.ft.' | 'sq.yd.' | 'acres' | 'cents';
  furnishing: FurnishingStatus[];
  constructionStatus: ConstructionStatus[];
  postedBy: PostedBy[];
  amenities: string[];
  city: string;
  possession: string;
  sortBy: 'relevance' | 'price-asc' | 'price-desc' | 'newest';

  // Residential / Common
  minBathrooms?: number;
  minBalconies?: number;
  facing: string;
  gatedCommunity?: boolean;
  ageOfProperty: string;

  // Villa-specific
  villaTypes: VillaSubType[];
  privateGarden?: boolean;
  privatePool?: boolean;
  privateTerrace?: boolean;
  servantRoom?: boolean;

  // Commercial-specific
  mainRoadFacing?: boolean;
  powerBackup?: boolean;
  businessZone: string;

  // Land / Plot-specific
  cornerPlot?: boolean;
  boundaryWall?: boolean;
  waterElectricity?: boolean;
  landUse: string;
  developmentStatus: string;
}
