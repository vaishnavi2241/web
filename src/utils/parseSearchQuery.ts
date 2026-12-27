import type { ListingType, PropertyCategory } from '@/types';

const CITY_ALIASES: Record<string, string> = {
  bangalore: 'Bengaluru',
  bengaluru: 'Bengaluru',
  mysore: 'Mysuru',
  mysuru: 'Mysuru',
  gurgaon: 'Gurugram',
  gurugram: 'Gurugram',
  bombay: 'Mumbai',
  mumbai: 'Mumbai',
  calcutta: 'Kolkata',
  kolkata: 'Kolkata',
  madras: 'Chennai',
  chennai: 'Chennai',
  cochin: 'Kochi',
  kochi: 'Kochi',
  trivandrum: 'Thiruvananthapuram',
  pune: 'Pune',
  hyderabad: 'Hyderabad',
  jaipur: 'Jaipur',
  lucknow: 'Lucknow',
  indore: 'Indore',
  chandigarh: 'Chandigarh',
  ahmedabad: 'Ahmedabad',
  goa: 'Goa',
  udaipur: 'Udaipur',
  coimbatore: 'Coimbatore',
  guwahati: 'Guwahati',
  bhubaneswar: 'Bhubaneswar',
  dehradun: 'Dehradun',
  noida: 'Noida',
  delhi: 'Delhi NCR',
};

const STOP_WORDS = new Set([
  'in',
  'at',
  'near',
  'for',
  'the',
  'a',
  'an',
  'of',
  'with',
  'and',
  'or',
  'properties',
  'property',
  'homes',
  'home',
  'houses',
  'house',
  'sale',
  'buy',
  'rent',
  'lease',
  'under',
  'below',
  'within',
  'upto',
  'up',
  'to',
  'lakhs',
  'lakh',
  'lac',
  'lacs',
  'cr',
  'crore',
  'crores',
  'rs',
  'inr',
  'rupees',
  'bhk',
]);

export interface ParsedVoiceQuery {
  cleanedQuery: string;
  listingType?: ListingType;
  category?: PropertyCategory;
  bhk?: number;
  maxPrice?: number;
  city?: string;
}

export function parseNaturalSearchQuery(raw: string): ParsedVoiceQuery {
  const text = raw.trim();
  if (!text) return { cleanedQuery: '' };

  const lower = text.toLowerCase();
  const result: ParsedVoiceQuery = { cleanedQuery: text };

  // Intent detection
  if (/\b(for rent|rent|rental|lease|to let)\b/.test(lower)) {
    result.listingType = 'Rent';
  } else if (/\b(pg|co-living|coliving|hostel|paying guest)\b/.test(lower)) {
    result.listingType = 'PG / Co-living';
  } else if (/\b(for sale|buy|purchase)\b/.test(lower)) {
    result.listingType = 'Buy';
  }

  // BHK detection
  const bhkMatch = lower.match(/\b(\d)\s*\+?\s*bhk\b/);
  if (bhkMatch) {
    result.bhk = Number(bhkMatch[1]);
  }

  // Budget detection (e.g. "under 50 lakhs", "below 2 cr")
  const budgetMatch = lower.match(/(?:under|below|upto|up to|within)\s*(\d+(?:\.\d+)?)\s*(lakhs?|lacs?|cr|crores?)/);
  if (budgetMatch) {
    const val = parseFloat(budgetMatch[1]);
    const unit = budgetMatch[2];
    if (unit.startsWith('cr')) {
      result.maxPrice = Math.round(val * 10000000);
    } else {
      result.maxPrice = Math.round(val * 100000);
    }
  }

  // Category detection
  if (/\bvillas?\b/.test(lower)) {
    result.category = 'Villa';
  } else if (/\bflats?\b/.test(lower)) {
    result.category = 'Flat';
  } else if (/\bapartments?\b/.test(lower)) {
    result.category = 'Apartment';
  } else if (/\bpenthouse\b/.test(lower)) {
    result.category = 'Penthouse';
  } else if (/\bduplex\b/.test(lower)) {
    result.category = 'Duplex House';
  } else if (/\bstudio\b/.test(lower)) {
    result.category = 'Studio Apartment';
  } else if (/\bfarmhouse\b/.test(lower)) {
    result.category = 'Farmhouse';
  } else if (/\bcommercial\b/.test(lower)) {
    result.listingType = result.listingType || 'Commercial';
  } else if (/\b(plots?|land|agricultural)\b/.test(lower)) {
    result.listingType = result.listingType || 'Plots / Land';
  }

  // City alias detection
  for (const [alias, canonical] of Object.entries(CITY_ALIASES)) {
    if (new RegExp(`\\b${alias}\\b`, 'i').test(lower)) {
      result.city = canonical;
      break;
    }
  }

  // Build clean location/keyword tokens
  const tokens = lower
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => {
      if (!t || STOP_WORDS.has(t)) return false;
      if (bhkMatch && t === bhkMatch[1]) return false;
      if (budgetMatch && t === budgetMatch[1]) return false;
      if (/^(flat|flats|apartment|apartments|villa|villas|plot|plots|residential|commercial)$/.test(t)) {
        return false;
      }
      return true;
    })
    .map((t) => CITY_ALIASES[t] || t);

  result.cleanedQuery = result.city || tokens.join(' ').trim() || '';
  return result;
}
