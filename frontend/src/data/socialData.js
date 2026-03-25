// Social Networking Data - Premium Venues in NY/NJ
// Partner venues for DJ bookings and events

export const socialVenues = [
  {
    id: 1,
    name: 'The Ainsworth',
    type: 'Upscale Lounge',
    location: 'Hoboken, NJ',
    address: '92 River St, Hoboken, NJ 07030',
    image: 'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=800',
    description: 'Sophisticated lounge with craft cocktails and private event spaces perfect for intimate gatherings.',
    amenities: ['Private Rooms', 'Craft Cocktails', 'Valet Parking'],
    featured: true
  },
  {
    id: 2,
    name: 'Rooftop at Exchange Place',
    type: 'Rooftop Venue',
    location: 'Jersey City, NJ',
    address: '30 Hudson St, Jersey City, NJ 07302',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800',
    description: 'Stunning Manhattan skyline views. The perfect backdrop for unforgettable DJ sets and events.',
    amenities: ['Skyline Views', 'Private Events', 'Premium Bar'],
    featured: true
  },
  {
    id: 3,
    name: 'Brooklyn Bowl',
    type: 'Live Music Venue',
    location: 'Brooklyn, NY',
    address: '61 Wythe Ave, Brooklyn, NY 11249',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800',
    description: 'Iconic Brooklyn venue combining bowling, live music, and great food. A legendary spot for DJs.',
    amenities: ['Live Stage', 'Bowling', 'Restaurant'],
    featured: true
  },
  {
    id: 4,
    name: 'Sony Hall',
    type: 'Premium Nightclub',
    location: 'New York, NY',
    address: '235 W 46th St, New York, NY 10036',
    image: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=800',
    description: 'Times Square premier nightlife destination with state-of-the-art sound and lighting systems.',
    amenities: ['VIP Tables', 'Sound System', 'Light Shows'],
    featured: true
  },
  {
    id: 5,
    name: 'Maritime Parc',
    type: 'Waterfront Venue',
    location: 'Jersey City, NJ',
    address: '84 Audrey Zapp Dr, Jersey City, NJ 07305',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800',
    description: 'Iconic Liberty State Park venue with Statue of Liberty views. Where memorable events are created.',
    amenities: ['Statue of Liberty Views', 'Private Events', 'Award-Winning Chef'],
    featured: true
  },
  {
    id: 6,
    name: 'PRYSM Nightclub',
    type: 'EDM Club',
    location: 'Newark, NJ',
    address: '18 Park Pl, Newark, NJ 07102',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800',
    description: 'Newark\'s premier EDM destination featuring world-class DJs and immersive light shows.',
    amenities: ['LED Walls', 'VIP Sections', 'Premium Sound'],
    featured: true
  }
];

export const getVenueById = (id) => socialVenues.find(v => v.id === parseInt(id));
export const getFeaturedVenues = () => socialVenues.filter(v => v.featured);
