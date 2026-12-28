import type { Project, Property } from '@/types';

export function projectToProperty(proj: Project): Property {
  const areaMatch = proj.areaRange.replace(/,/g, '').match(/\d+/);
  const approxArea = areaMatch ? Number(areaMatch[0]) : 1800;
  const bhkMatch = proj.configurations.join(' ').match(/\d+/);
  const approxBhk = bhkMatch ? Number(bhkMatch[0]) : 3;

  return {
    id: proj.id,
    title: proj.name,
    listingType: 'Buy',
    category: 'Apartment',
    sector: 'Residential',
    price: proj.startingPrice,
    pricePerSqFt: Math.round(proj.startingPrice / approxArea),
    bhk: approxBhk,
    bathrooms: Math.max(2, approxBhk),
    carpetArea: Math.round(approxArea * 0.85),
    builtUpArea: approxArea,
    areaUnit: 'sq.ft.',
    furnishing: 'Unfurnished',
    constructionStatus:
      proj.status === 'Upcoming' ? 'New Launch' : proj.status,
    possession: proj.possessionDate,
    postedBy: 'Builder',
    posterName: proj.builder,
    posterPhone: '+91 80 4120 8800',
    posterEmail: 'concierge@propverse.in',
    city: proj.city,
    state: proj.state,
    locality: proj.locality,
    pinCode: proj.pinCode,
    coordinates: [77.5946, 12.9716],
    images: proj.images,
    description: `${proj.description} Configurations: ${proj.configurations.join(', ')}. Range: ${proj.areaRange}.`,
    amenities: proj.amenities,
    specifications: {
      RERA: proj.reraId,
      Configurations: proj.configurations.join(', '),
      Possession: proj.possessionDate,
      Units: String(proj.totalUnits),
    },
    nearbyLandmarks: proj.highlights.map((h) => ({
      name: h,
      distance: 'On-site',
      type: 'Highlight',
    })),
    connectivity: [`${proj.locality}, ${proj.city}`],
    floorPlans: proj.floorPlans,
    isDemo: false,
    createdAt: '2026-01-01T00:00:00.000Z',
  };
}
