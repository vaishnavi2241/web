import type { CityHighlight, LocationSuggestion } from '@/types';

export const INDIAN_STATES_AND_UTS: string[] = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
];

export const LOCATION_SUGGESTIONS: LocationSuggestion[] = [
  // Bengaluru
  { label: 'Bengaluru, Karnataka', city: 'Bengaluru', state: 'Karnataka', tier: 'Metro' },
  { label: 'Indiranagar, Bengaluru (560038)', city: 'Bengaluru', state: 'Karnataka', locality: 'Indiranagar', pinCode: '560038', tier: 'Metro' },
  { label: 'Whitefield, Bengaluru (560066)', city: 'Bengaluru', state: 'Karnataka', locality: 'Whitefield', pinCode: '560066', tier: 'Metro' },
  { label: 'Koramangala, Bengaluru (560034)', city: 'Bengaluru', state: 'Karnataka', locality: 'Koramangala', pinCode: '560034', tier: 'Metro' },
  { label: 'Sadashivanagar, Bengaluru (560080)', city: 'Bengaluru', state: 'Karnataka', locality: 'Sadashivanagar', pinCode: '560080', tier: 'Metro' },
  // Mysuru
  { label: 'Mysuru, Karnataka', city: 'Mysuru', state: 'Karnataka', tier: 'Tier 2' },
  { label: 'Vijayanagar, Mysuru (570017)', city: 'Mysuru', state: 'Karnataka', locality: 'Vijayanagar', pinCode: '570017', tier: 'Tier 2' },
  { label: 'Gokulam, Mysuru (570002)', city: 'Mysuru', state: 'Karnataka', locality: 'Gokulam', pinCode: '570002', tier: 'Tier 2' },
  // Mumbai
  { label: 'Mumbai, Maharashtra', city: 'Mumbai', state: 'Maharashtra', tier: 'Metro' },
  { label: 'Bandra West, Mumbai (400050)', city: 'Mumbai', state: 'Maharashtra', locality: 'Bandra West', pinCode: '400050', tier: 'Metro' },
  { label: 'Worli, Mumbai (400018)', city: 'Mumbai', state: 'Maharashtra', locality: 'Worli', pinCode: '400018', tier: 'Metro' },
  { label: 'Powai, Mumbai (400076)', city: 'Mumbai', state: 'Maharashtra', locality: 'Powai', pinCode: '400076', tier: 'Metro' },
  // Pune
  { label: 'Pune, Maharashtra', city: 'Pune', state: 'Maharashtra', tier: 'Tier 1' },
  { label: 'Koregaon Park, Pune (411001)', city: 'Pune', state: 'Maharashtra', locality: 'Koregaon Park', pinCode: '411001', tier: 'Tier 1' },
  { label: 'Baner, Pune (411045)', city: 'Pune', state: 'Maharashtra', locality: 'Baner', pinCode: '411045', tier: 'Tier 1' },
  // Delhi NCR
  { label: 'Delhi NCR, Delhi', city: 'Delhi NCR', state: 'Delhi', tier: 'Metro' },
  { label: 'Vasant Vihar, New Delhi (110057)', city: 'Delhi NCR', state: 'Delhi', locality: 'Vasant Vihar', pinCode: '110057', tier: 'Metro' },
  { label: 'Golf Course Road, Gurugram (122002)', city: 'Delhi NCR', state: 'Haryana', locality: 'Golf Course Road', pinCode: '122002', tier: 'Metro' },
  { label: 'Sector 150, Noida (201310)', city: 'Delhi NCR', state: 'Uttar Pradesh', locality: 'Sector 150', pinCode: '201310', tier: 'Metro' },
  // Hyderabad
  { label: 'Hyderabad, Telangana', city: 'Hyderabad', state: 'Telangana', tier: 'Metro' },
  { label: 'Jubilee Hills, Hyderabad (500033)', city: 'Hyderabad', state: 'Telangana', locality: 'Jubilee Hills', pinCode: '500033', tier: 'Metro' },
  { label: 'Gachibowli, Hyderabad (500032)', city: 'Hyderabad', state: 'Telangana', locality: 'Gachibowli', pinCode: '500032', tier: 'Metro' },
  // Chennai
  { label: 'Chennai, Tamil Nadu', city: 'Chennai', state: 'Tamil Nadu', tier: 'Metro' },
  { label: 'Boat Club Road, Chennai (600028)', city: 'Chennai', state: 'Tamil Nadu', locality: 'Boat Club Road', pinCode: '600028', tier: 'Metro' },
  { label: 'OMR, Chennai (600097)', city: 'Chennai', state: 'Tamil Nadu', locality: 'OMR', pinCode: '600097', tier: 'Metro' },
  // Kolkata
  { label: 'Kolkata, West Bengal', city: 'Kolkata', state: 'West Bengal', tier: 'Metro' },
  { label: 'Ballygunge, Kolkata (700019)', city: 'Kolkata', state: 'West Bengal', locality: 'Ballygunge', pinCode: '700019', tier: 'Metro' },
  { label: 'New Town, Kolkata (700156)', city: 'Kolkata', state: 'West Bengal', locality: 'New Town', pinCode: '700156', tier: 'Metro' },
  // Ahmedabad
  { label: 'Ahmedabad, Gujarat', city: 'Ahmedabad', state: 'Gujarat', tier: 'Tier 1' },
  { label: 'Sindhu Bhavan Road, Ahmedabad (380054)', city: 'Ahmedabad', state: 'Gujarat', locality: 'Sindhu Bhavan Road', pinCode: '380054', tier: 'Tier 1' },
  // Jaipur
  { label: 'Jaipur, Rajasthan', city: 'Jaipur', state: 'Rajasthan', tier: 'Tier 2' },
  { label: 'C-Scheme, Jaipur (302001)', city: 'Jaipur', state: 'Rajasthan', locality: 'C-Scheme', pinCode: '302001', tier: 'Tier 2' },
  // Kochi
  { label: 'Kochi, Kerala', city: 'Kochi', state: 'Kerala', tier: 'Tier 2' },
  { label: 'Marine Drive, Kochi (682031)', city: 'Kochi', state: 'Kerala', locality: 'Marine Drive', pinCode: '682031', tier: 'Tier 2' },
  // Lucknow
  { label: 'Lucknow, Uttar Pradesh', city: 'Lucknow', state: 'Uttar Pradesh', tier: 'Tier 2' },
  { label: 'Gomti Nagar, Lucknow (226010)', city: 'Lucknow', state: 'Uttar Pradesh', locality: 'Gomti Nagar', pinCode: '226010', tier: 'Tier 2' },
  // Indore
  { label: 'Indore, Madhya Pradesh', city: 'Indore', state: 'Madhya Pradesh', tier: 'Tier 2' },
  { label: 'Vijay Nagar, Indore (452010)', city: 'Indore', state: 'Madhya Pradesh', locality: 'Vijay Nagar', pinCode: '452010', tier: 'Tier 2' },
  // Chandigarh
  { label: 'Chandigarh, Chandigarh', city: 'Chandigarh', state: 'Chandigarh', tier: 'Tier 2' },
  { label: 'Sector 9, Chandigarh (160009)', city: 'Chandigarh', state: 'Chandigarh', locality: 'Sector 9', pinCode: '160009', tier: 'Tier 2' },
  // Additional Tier 2 / Tier 3
  { label: 'Panaji, Goa (403001)', city: 'Goa', state: 'Goa', locality: 'Panaji', pinCode: '403001', tier: 'Tier 3' },
  { label: 'Dehradun, Uttarakhand (248001)', city: 'Dehradun', state: 'Uttarakhand', locality: 'Rajpur Road', pinCode: '248001', tier: 'Tier 3' },
  { label: 'Coimbatore, Tamil Nadu (641018)', city: 'Coimbatore', state: 'Tamil Nadu', locality: 'Race Course', pinCode: '641018', tier: 'Tier 2' },
  { label: 'Guwahati, Assam (781005)', city: 'Guwahati', state: 'Assam', locality: 'GS Road', pinCode: '781005', tier: 'Tier 2' },
  { label: 'Bhubaneswar, Odisha (751013)', city: 'Bhubaneswar', state: 'Odisha', locality: 'Patia', pinCode: '751013', tier: 'Tier 2' },
];

export const POPULAR_CITIES: CityHighlight[] = [
  {
    name: 'Mumbai',
    state: 'Maharashtra',
    description: 'Sea-facing residences, Worli penthouses & Bandra heritage.',
    demoCount: 420,
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Bengaluru',
    state: 'Karnataka',
    description: 'Modern glass-facade towers, Indiranagar villas & tech-park avenues.',
    demoCount: 385,
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Delhi NCR',
    state: 'Delhi / Haryana / UP',
    description: 'Lutyens-inspired bungalows, Gurugram sky-residences & Noida.',
    demoCount: 340,
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Hyderabad',
    state: 'Telangana',
    description: 'Jubilee Hills stone estates, Financial District towers & plots.',
    demoCount: 270,
    image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Pune',
    state: 'Maharashtra',
    description: 'Koregaon Park sanctuaries, Baner duplexes & hillside retreats.',
    demoCount: 245,
    image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Chennai',
    state: 'Tamil Nadu',
    description: 'Boat Club Road boutique homes, coastal apartments & OMR hubs.',
    demoCount: 195,
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Mysuru',
    state: 'Karnataka',
    description: 'Heritage-modern courtyard homes, Gokulam & Vijayanagar.',
    demoCount: 150,
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Jaipur',
    state: 'Rajasthan',
    description: 'Courtyard villas, heritage-inspired estates & emerging corridors.',
    demoCount: 165,
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Kochi',
    state: 'Kerala',
    description: 'Waterfront apartments, Marine Drive views & tropical homes.',
    demoCount: 140,
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Chandigarh',
    state: 'Chandigarh',
    description: 'Modernist sector homes, manicured boulevards & serene living.',
    demoCount: 125,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80',
  },
];

export const POPULAR_LOCALITIES = [
  { name: 'Indiranagar', city: 'Bengaluru', avgRate: '₹16,800 / sq.ft.', trend: '+8.4%' },
  { name: 'Bandra West', city: 'Mumbai', avgRate: '₹54,200 / sq.ft.', trend: '+6.1%' },
  { name: 'Golf Course Road', city: 'Delhi NCR', avgRate: '₹24,500 / sq.ft.', trend: '+11.2%' },
  { name: 'Jubilee Hills', city: 'Hyderabad', avgRate: '₹14,900 / sq.ft.', trend: '+9.5%' },
  { name: 'Koregaon Park', city: 'Pune', avgRate: '₹15,400 / sq.ft.', trend: '+7.3%' },
  { name: 'Boat Club Road', city: 'Chennai', avgRate: '₹28,000 / sq.ft.', trend: '+5.8%' },
  { name: 'C-Scheme', city: 'Jaipur', avgRate: '₹9,200 / sq.ft.', trend: '+10.1%' },
  { name: 'Gomti Nagar', city: 'Lucknow', avgRate: '₹6,800 / sq.ft.', trend: '+12.0%' },
];
