export type ResidenceCategory = 'All' | 'Sky Villas' | 'Garden Duplexes' | 'Penthouses';

export interface Residence {
  id: string;
  name: string;
  wing: string;
  category: Exclude<ResidenceCategory, 'All'>;
  priceDisplay: string;
  priceCr: number;
  carpetArea: string;
  carpetSqFt: number;
  deckArea: string;
  bedrooms: string;
  level: string;
  facing: string;
  reraId: string;
  status: 'Available' | 'Final Allocation' | 'Private Offer';
  ceilingHeight: string;
  parking: string;
  summary: string;
  architecturalNotes: string[];
  heroImage: string;
  gallery: string[];
}

export interface SpatialHotspot {
  id: string;
  x: number;
  y: number;
  indexLabel: string;
  title: string;
  material: string;
  specification: string;
  origin: string;
}

export type LightingMode = 'dusk' | 'night';

export interface FloorplanZone {
  id: string;
  name: string;
  dimensions: string;
  areaSqFt: string;
  orientation: string;
  description: string;
  svgRect: { x: number; y: number; width: number; height: number };
}

export interface AtelierMaterial {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  origin: string;
  ratingLabel: string;
  ratingValue: string;
  maintenance: string;
  description: string;
  textureImage: string;
  zones: string[];
  swatchGradient: string;
}

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=85';

export const SPATIAL_SHOWCASE_IMAGE =
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85';

export const LIGHTING_PREVIEW_IMAGE =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85';

export const SPATIAL_HOTSPOTS: SpatialHotspot[] = [
  {
    id: 'travertine',
    x: 34,
    y: 74,
    indexLabel: '01',
    title: 'Honed Travertine Flooring',
    material: 'Ivory Italian Limestone — Matte Open-Pore',
    specification: '1200 × 2400mm book-matched slabs over acoustic floating screed with recessed brass shadow gaps.',
    origin: 'Quarried in Tivoli, Italy',
  },
  {
    id: 'glazing',
    x: 68,
    y: 34,
    indexLabel: '02',
    title: 'Acoustic Low-Iron Glazing',
    material: 'Triple-Glazed 3.8m Floor-to-Ceiling',
    specification: 'Minimal 18mm anodized bronze sightlines achieving 44 dB acoustic attenuation and thermal envelope stability.',
    origin: 'Schüco Engineered System',
  },
  {
    id: 'climate',
    x: 52,
    y: 16,
    indexLabel: '03',
    title: 'Concealed VRV Climate System',
    material: 'Whisper-Quiet Linear Slot Diffusers',
    specification: 'Multi-zone Daikin inverter architecture integrated seamlessly into lime-plaster coffered soffits at 21 dBA.',
    origin: 'Individual Residence Plant',
  },
];

export const MATERIAL_LIBRARY: AtelierMaterial[] = [
  {
    id: 'honed-travertine',
    index: '01',
    name: 'Honed Travertine',
    subtitle: 'Ivory Italian Limestone — Matte Open-Pore',
    origin: 'Tivoli Quarry · Lazio, Italy',
    ratingLabel: 'Thermal / Slip Rating',
    ratingValue: 'R10 Matte · High Thermal Mass',
    maintenance: 'Factory-impregnated penetrating sealer; pH-neutral dry stone care.',
    description:
      'Vein-cut monumental slabs selected from a single quarry bench to maintain tonal continuity across formal galleries and private dressing suites.',
    textureImage:
      'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1400&q=85',
    zones: ['Formal Lounge', 'Master Suite', 'Private Deck'],
    swatchGradient: 'linear-gradient(135deg, #D9CFC1 0%, #B7AA96 52%, #8F816E 100%)',
  },
  {
    id: 'smoked-walnut',
    index: '02',
    name: 'Smoked Walnut',
    subtitle: 'Quarter-Sawn Engineered Millwork — Satin Oil',
    origin: 'FSC European Timber · Brescia, Italy',
    ratingLabel: 'Acoustic / Stability',
    ratingValue: '0.45 NRC · Kiln-Stabilized Core',
    maintenance: 'Hand-rubbed plant oil finish allowing effortless spot restoration.',
    description:
      'Deeply roasted heartwood grain matched across architectural pocket doors, concealed wardrobe elevations, and fluted arrival foyers.',
    textureImage:
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1400&q=85',
    zones: ['Master Suite', "Chef's Kitchen", 'Formal Lounge'],
    swatchGradient: 'linear-gradient(135deg, #564234 0%, #3A2B21 55%, #241A14 100%)',
  },
  {
    id: 'champagne-bronze',
    index: '03',
    name: 'Brushed Champagne Bronze',
    subtitle: 'Hand-Patina Architectural Hardware',
    origin: 'Foundry Cast · Kyoto & Milan',
    ratingLabel: 'Surface / Corrosion',
    ratingValue: 'PVD Living Finish · Coastal Grade',
    maintenance: 'Micro-waxed brass alloy engineered to mature gracefully against sea air.',
    description:
      'Tactile solid-metal lever handles, shadow-gap trims, and monolithic stair rails finished by hand to diffuse warm evening light without glare.',
    textureImage:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=85',
    zones: ["Chef's Kitchen", 'Private Deck', 'Formal Lounge'],
    swatchGradient: 'linear-gradient(135deg, #D5BC96 0%, #B89B72 50%, #7C6649 100%)',
  },
  {
    id: 'acoustic-glass',
    index: '04',
    name: 'Acoustic Low-Iron Glass',
    subtitle: 'Triple-Glazed 3.8m Floor-to-Ceiling',
    origin: 'Schüco System · Bielefeld, Germany',
    ratingLabel: 'Acoustic / Thermal',
    ratingValue: '44 dB Attenuation · U-Value 0.9',
    maintenance: 'Hydrophobic coastal exterior coating reducing mineral build-up.',
    description:
      'Ultra-clear laminated glazing panels eliminating green tint to preserve true horizon color from golden dusk through midnight illumination.',
    textureImage:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
    zones: ['Private Deck', 'Formal Lounge', 'Master Suite'],
    swatchGradient: 'linear-gradient(135deg, #3D454B 0%, #252A2E 52%, #15171A 100%)',
  },
];

export const RESIDENCES: Residence[] = [
  {
    id: 'veranda-west-08',
    name: 'The Veranda Residence',
    wing: 'West Pavilion · Level 08',
    category: 'Sky Villas',
    priceDisplay: '₹6.8 Cr',
    priceCr: 6.8,
    carpetArea: '3,420 sq. ft.',
    carpetSqFt: 3420,
    deckArea: '640 sq. ft. cantilevered deck',
    bedrooms: '4 Suites + Study',
    level: '08 / 24',
    facing: 'West · Sea Horizon',
    reraId: 'P51900048219',
    status: 'Available',
    ceilingHeight: '3.8 m clear slab',
    parking: '3 Private EV Bays',
    summary:
      'A single-floor sky residence anchored by a 42-foot continuous glazing span that frames the Arabian Sea dusk line without structural interruption.',
    architecturalNotes: [
      'Private keyed elevator foyer clad in smoked walnut and honed travertine.',
      'Cross-ventilated formal salon opening flush onto a timber-lined horizon deck.',
      'Separate wet spice kitchen and concealed service corridor with staff quarters.',
    ],
    heroImage:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85',
    ],
  },
  {
    id: 'courtyard-east-02',
    name: 'Courtyard Duplex I',
    wing: 'Garden Sanctuary · Level 02–03',
    category: 'Garden Duplexes',
    priceDisplay: '₹8.4 Cr',
    priceCr: 8.4,
    carpetArea: '4,180 sq. ft.',
    carpetSqFt: 4180,
    deckArea: '1,120 sq. ft. walled garden',
    bedrooms: '4 Suites + Library',
    level: '02–03 / 24',
    facing: 'East · Rain Tree Canopy',
    reraId: 'P51900048224',
    status: 'Final Allocation',
    ceilingHeight: '7.2 m double-height volume',
    parking: '4 Private EV Bays',
    summary:
      'Designed as an urban villa suspended amidst mature frangipani trees, uniting double-height living quarters with a private stone-walled lawn.',
    architecturalNotes: [
      'Sculptural cantilevered limestone stair linking day and private sleeping levels.',
      'Private plunge pool bordered by basalt coping and low-voltage garden wash lighting.',
      'Acoustic-rated library mezzanine overlooking the courtyard canopy.',
    ],
    heroImage:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85',
    ],
  },
  {
    id: 'solstice-south-15',
    name: 'Solstice Corner Villa',
    wing: 'South Tower · Level 15',
    category: 'Sky Villas',
    priceDisplay: '₹7.9 Cr',
    priceCr: 7.9,
    carpetArea: '3,860 sq. ft.',
    carpetSqFt: 3860,
    deckArea: '780 sq. ft. wrap-around terrace',
    bedrooms: '4 Suites + Media Lounge',
    level: '15 / 24',
    facing: 'South-West · Dual Exposure',
    reraId: 'P51900048231',
    status: 'Available',
    ceilingHeight: '3.9 m clear slab',
    parking: '3 Private EV Bays',
    summary:
      'Commanding a 270-degree corner geometry where warm dusk illumination travels uninterrupted from the dining gallery through the primary suite.',
    architecturalNotes: [
      'Bespoke Gaggenau show kitchen finished in brushed bronze and smoked walnut.',
      'Primary bath carved from monolithic Pietra Grey marble with freestanding soaking tub.',
      'Integrated Lutron HomeWorks evening dimming across all principal rooms.',
    ],
    heroImage:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=85',
    ],
  },
  {
    id: 'pavilion-north-04',
    name: 'Atrium Garden Duplex II',
    wing: 'North Courtyard · Level 04–05',
    category: 'Garden Duplexes',
    priceDisplay: '₹9.2 Cr',
    priceCr: 9.2,
    carpetArea: '4,510 sq. ft.',
    carpetSqFt: 4510,
    deckArea: '940 sq. ft. landscaped court',
    bedrooms: '5 Suites + Wine Vault',
    level: '04–05 / 24',
    facing: 'North-East · Botanical Court',
    reraId: 'P51900048238',
    status: 'Available',
    ceilingHeight: '7.0 m atrium void',
    parking: '4 Private EV Bays',
    summary:
      'Centered around an internal planted courtyard that brings calm ambient shadow and quiet rain acoustics deep into the heart of the residence.',
    architecturalNotes: [
      'Climate-controlled 320-bottle glass wine gallery beneath the sculptural stair.',
      'Hand-troweled lime plaster walls in warm mineral tones with zero harsh glare.',
      'Dedicated wellness room pre-wired for infrared sauna and cold plunge.',
    ],
    heroImage:
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1400&q=85',
    ],
  },
  {
    id: 'meridian-crown-23',
    name: 'The Meridian Penthouse',
    wing: 'Crown Collection · Level 23',
    category: 'Penthouses',
    priceDisplay: '₹12.6 Cr',
    priceCr: 12.6,
    carpetArea: '5,380 sq. ft.',
    carpetSqFt: 5380,
    deckArea: '1,480 sq. ft. sky terrace',
    bedrooms: '5 Suites + Private Salon',
    level: '23 / 24',
    facing: '360° Horizon · Unobstructed',
    reraId: 'P51900048245',
    status: 'Final Allocation',
    ceilingHeight: '4.4 m coffered slab',
    parking: '5 Private EV Bays',
    summary:
      'Occupying the entire twenty-third plate, The Meridian pairs gallery-scale wall expanses for art collectors with an elevated private lap pool.',
    architecturalNotes: [
      'Direct twin elevator core opening into a museum-lit travertine arrival gallery.',
      'Heated infinity-edge lap pool poised along the western sky parapet.',
      'Independent guest wing with private terrace and kitchenette.',
    ],
    heroImage:
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?auto=format&fit=crop&w=1400&q=85',
    ],
  },
  {
    id: 'aurelia-summit-24',
    name: 'Aurelia Summit Crown',
    wing: 'Crown Collection · Level 24',
    category: 'Penthouses',
    priceDisplay: '₹14.5 Cr',
    priceCr: 14.5,
    carpetArea: '6,120 sq. ft.',
    carpetSqFt: 6120,
    deckArea: '2,100 sq. ft. rooftop conservatory',
    bedrooms: '5 Suites + Observatory Deck',
    level: '24 / 24 (Apex)',
    facing: '360° Sea & Reserve Views',
    reraId: 'P51900048252',
    status: 'Private Offer',
    ceilingHeight: '4.8 m vaulted living gallery',
    parking: '6 Private EV Bays',
    summary:
      'The singular apex residence of Maison Solis—conceived as a serene private estate above the city with its own rooftop botanical conservatory.',
    architecturalNotes: [
      'Custom bronze-framed glass conservatory designed for year-round twilight dining.',
      'Dual primary dressing rooms crafted in saddle leather and smoked walnut.',
      'Private concierge vestibule with direct parcel vault and chilled pantry.',
    ],
    heroImage:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
    ],
  },
];

export const FLOORPLAN_ZONES: FloorplanZone[] = [
  {
    id: 'master-suite',
    name: 'Master Suite',
    dimensions: "24' × 18'",
    areaSqFt: '432 sq. ft.',
    orientation: 'West Exposure',
    description: 'Corner sanctuary with recessed drapery pockets, walk-in limestone dressing room, and direct sunset deck access.',
    svgRect: { x: 40, y: 40, width: 175, height: 155 },
  },
  {
    id: 'formal-lounge',
    name: 'Formal Lounge',
    dimensions: "32' × 22'",
    areaSqFt: '704 sq. ft.',
    orientation: 'South-West Panorama',
    description: 'Column-free gathering volume anchored by book-matched travertine floors and 3.8m acoustic sliding glass walls.',
    svgRect: { x: 225, y: 40, width: 255, height: 155 },
  },
  {
    id: 'private-deck',
    name: 'Private Deck',
    dimensions: "42' × 11'",
    areaSqFt: '462 sq. ft.',
    orientation: 'Cantilevered Edge',
    description: 'Deep weather-protected outdoor veranda lined in Burmese teak with integrated low-glare handrail illumination.',
    svgRect: { x: 40, y: 205, width: 440, height: 80 },
  },
  {
    id: 'chefs-kitchen',
    name: "Chef's Kitchen",
    dimensions: "18' × 16'",
    areaSqFt: '288 sq. ft.',
    orientation: 'East Exposure',
    description: 'Monolithic honed stone island equipped with concealed Gaggenau appliances and adjoining private dry pantry.',
    svgRect: { x: 490, y: 40, width: 130, height: 245 },
  },
];

export const TIME_SLOTS = [
  '04:15 PM',
  '05:15 PM',
  '05:45 PM (Dusk)',
  '06:30 PM (Twilight)',
  '07:30 PM (Nocturne)',
];
