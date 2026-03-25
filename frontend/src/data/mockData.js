// Centralized Mock Data for SOUNDWOLVES
// This file serves as the single source of truth for all mock data

// ============================================
// DJ DATA - Empty array, DJs register via the app
// ============================================
export const djs = [];

// Helper to get registered DJs from localStorage
export const getRegisteredDJs = () => {
  if (typeof window !== 'undefined') {
    return JSON.parse(localStorage.getItem('soundwolves_registered_djs') || '[]');
  }
  return [];
};

// ============================================
// EVENTS DATA - Future events in NY/NJ (2025-2026)
// ============================================
export const events = [
  {
    id: 1,
    title: 'Summer Kickoff Party',
    artist: 'TBA',
    artistId: null,
    venue: 'Sony Hall',
    address: '235 W 46th St, New York, NY 10036',
    city: 'New York',
    date: 'Jun 14, 2025',
    dateISO: '2025-06-14T21:00:00',
    time: '9:00 PM',
    endTime: '3:00 AM',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800',
    price: '$65',
    priceNum: 65,
    vipPrice: '$150',
    vipPriceNum: 150,
    tags: ['VIP Tables', 'Open Bar', 'Summer'],
    attendees: 0,
    capacity: 500,
    trending: true,
    category: 'edm',
    description: 'Kick off summer with the hottest party in NYC! VIP tables available, open bar from 9-11 PM. DJ lineup to be announced.',
    highlights: [
      'Premium Sound System',
      '2-Hour Open Bar (9-11PM)',
      'VIP Table Packages',
      'Summer Themed Decor',
      'Photo Booth'
    ],
    ticketLink: 'https://www.eventbrite.com',
    friendsAttending: [],
    ageRestriction: '21+'
  },
  {
    id: 2,
    title: 'Bollywood Nights NYC',
    artist: 'TBA',
    artistId: null,
    venue: 'Brooklyn Bowl',
    address: '61 Wythe Ave, Brooklyn, NY 11249',
    city: 'New York',
    date: 'Jul 19, 2025',
    dateISO: '2025-07-19T22:00:00',
    time: '10:00 PM',
    endTime: '4:00 AM',
    image: 'https://images.unsplash.com/photo-1744313930610-1649242d1fcd?w=800',
    price: '$55',
    priceNum: 55,
    vipPrice: '$125',
    vipPriceNum: 125,
    tags: ['Bollywood', 'Live DJ', 'Dancing'],
    attendees: 0,
    capacity: 600,
    trending: true,
    category: 'bollywood',
    description: 'The biggest Bollywood party in Brooklyn! Non-stop hits from classic to latest chart-toppers. Dress to impress!',
    highlights: [
      'All Bollywood Hits',
      'Professional Lighting',
      'VIP Sections Available',
      'Late Night Party Until 4AM',
      'Best Dressed Contest'
    ],
    ticketLink: 'https://www.eventbrite.com',
    friendsAttending: [],
    ageRestriction: '21+'
  },
  {
    id: 3,
    title: 'Jersey City Rooftop Sessions',
    artist: 'TBA',
    artistId: null,
    venue: 'Rooftop at Exchange Place',
    address: '30 Hudson St, Jersey City, NJ 07302',
    city: 'Jersey City',
    date: 'Aug 9, 2025',
    dateISO: '2025-08-09T18:00:00',
    time: '6:00 PM',
    endTime: '12:00 AM',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800',
    price: '$75',
    priceNum: 75,
    vipPrice: '$165',
    vipPriceNum: 165,
    tags: ['Rooftop', 'Sunset', 'Skyline Views'],
    attendees: 0,
    capacity: 300,
    trending: true,
    category: 'special',
    description: 'Experience sunset over Manhattan skyline with the best house and EDM beats. Premium cocktails and stunning views.',
    highlights: [
      'Manhattan Skyline Views',
      'Sunset Session (6-8PM)',
      'Premium Cocktail Menu',
      'House & EDM Music',
      'Intimate Atmosphere'
    ],
    ticketLink: 'https://www.eventbrite.com',
    friendsAttending: [],
    ageRestriction: '21+'
  },
  {
    id: 4,
    title: 'Punjabi Mela 2025',
    artist: 'TBA',
    artistId: null,
    venue: 'The Wellmont Theater',
    address: '5 Seymour St, Montclair, NJ 07042',
    city: 'New Jersey',
    date: 'Sep 20, 2025',
    dateISO: '2025-09-20T19:00:00',
    time: '7:00 PM',
    endTime: '2:00 AM',
    image: 'https://images.unsplash.com/photo-1744314080490-ed41f6319475?w=800',
    price: '$60',
    priceNum: 60,
    vipPrice: '$140',
    vipPriceNum: 140,
    tags: ['Punjabi', 'Bhangra', 'Live Music'],
    attendees: 0,
    capacity: 800,
    trending: false,
    category: 'punjabi',
    description: 'The ultimate Punjabi celebration in New Jersey! Bhangra beats, dhol drummers, and the best Punjabi anthems all night.',
    highlights: [
      'Live Dhol Performance',
      'Bhangra Dance Floor',
      'Punjabi Food Vendors',
      'Traditional & Modern Mix',
      'All Ages Welcome'
    ],
    ticketLink: 'https://www.eventbrite.com',
    friendsAttending: [],
    ageRestriction: 'All Ages'
  },
  {
    id: 5,
    title: 'Diwali Spectacular 2025',
    artist: 'TBA',
    artistId: null,
    venue: 'Sony Hall',
    address: '235 W 46th St, New York, NY 10036',
    city: 'New York',
    date: 'Oct 25, 2025',
    dateISO: '2025-10-25T21:00:00',
    time: '9:00 PM',
    endTime: '3:00 AM',
    image: 'https://images.unsplash.com/photo-1454321717968-d243ade71663?w=800',
    price: '$85',
    priceNum: 85,
    vipPrice: '$175',
    vipPriceNum: 175,
    tags: ['Diwali', 'Festival', 'VIP'],
    attendees: 0,
    capacity: 700,
    trending: true,
    category: 'bollywood',
    description: 'Celebrate the Festival of Lights in style! Grand Diwali party with Bollywood hits, traditional decor, and festive vibes.',
    highlights: [
      'Diwali Themed Decor',
      'Bollywood & EDM Mix',
      'Complimentary Sweets',
      'Sparkler Entry',
      'VIP Diwali Packages'
    ],
    ticketLink: 'https://www.eventbrite.com',
    friendsAttending: [],
    ageRestriction: '21+'
  }
];

// ============================================
// CITIES DATA
// ============================================
export const cities = ['New York', 'New Jersey', 'Brooklyn', 'Newark', 'Jersey City', 'Philadelphia'];

// ============================================
// CATEGORIES DATA
// ============================================
export const categories = [
  { id: 'all', name: 'All Events' },
  { id: 'trending', name: 'Trending' },
  { id: 'bollywood', name: 'Bollywood' },
  { id: 'punjabi', name: 'Punjabi' },
  { id: 'edm', name: 'EDM' },
  { id: 'special', name: 'Special Events' }
];

// ============================================
// MEMBERSHIP TIERS
// ============================================
export const membershipTiers = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    features: [
      'Browse all events',
      'Follow favorite DJs',
      'Basic event reminders',
      'Community access'
    ]
  },
  {
    id: 'silver',
    name: 'Silver',
    price: 9.99,
    features: [
      'All Free features',
      'Early access to tickets',
      'Exclusive discounts (10%)',
      'Priority customer support',
      'Monthly newsletter'
    ]
  },
  {
    id: 'gold',
    name: 'Gold',
    price: 19.99,
    popular: true,
    features: [
      'All Silver features',
      'VIP early access (48hrs)',
      'Exclusive discounts (20%)',
      'Free guest list entries',
      'Backstage meet & greets',
      'Exclusive merch drops'
    ]
  },
  {
    id: 'platinum',
    name: 'Platinum',
    price: 49.99,
    features: [
      'All Gold features',
      'Complimentary VIP upgrades',
      'Personal concierge service',
      'Exclusive members-only events',
      'Annual VIP table credit',
      'Direct DJ booking access'
    ]
  }
];

// ============================================
// MOCK USER DATA
// ============================================
export const mockUser = {
  id: 'user_001',
  name: 'Guest User',
  email: 'guest@soundwolves.com',
  avatar: 'https://images.unsplash.com/photo-1764014482589-14845f224990?w=200',
  location: 'New York, NY',
  memberSince: 'Jan 2025',
  tier: 'Free',
  stats: {
    eventsAttended: 0,
    following: 0,
    referrals: 0,
    points: 0
  },
  preferences: {
    genres: ['Bollywood', 'EDM', 'Punjabi'],
    cities: ['New York', 'Brooklyn', 'New Jersey']
  },
  favoriteEvents: [],
  followingDJs: [],
  bookingHistory: [],
  friends: [],
  reminders: []
};

// ============================================
// HELPER FUNCTIONS
// ============================================
export const getDJById = (id) => {
  const registeredDJs = getRegisteredDJs();
  return registeredDJs.find(dj => dj.id === id || dj.id === parseInt(id));
};

export const getEventById = (id) => events.find(event => event.id === parseInt(id));
export const getEventsByDJ = (djId) => events.filter(event => event.artistId === djId);
export const getEventsByCity = (city) => events.filter(event => event.city === city);
export const getEventsByCategory = (category) => category === 'all' 
  ? events 
  : category === 'trending' 
    ? events.filter(e => e.trending) 
    : events.filter(e => e.category === category);
export const getTrendingEvents = () => events.filter(event => event.trending);
export const getUpcomingEvents = () => {
  const now = new Date();
  return events.filter(event => new Date(event.dateISO) > now).sort((a, b) => new Date(a.dateISO) - new Date(b.dateISO));
};

// Calculate time remaining until event
export const getTimeRemaining = (dateISO) => {
  const now = new Date();
  const eventDate = new Date(dateISO);
  const diff = eventDate - now;
  
  if (diff <= 0) return { expired: true };
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  
  return { days, hours, minutes, seconds, expired: false };
};

// Get recommended events based on user preferences
export const getRecommendedEvents = (userPreferences) => {
  return events.filter(event => {
    const matchesGenre = userPreferences.genres.some(genre => 
      event.category.toLowerCase().includes(genre.toLowerCase()) ||
      event.tags.some(tag => tag.toLowerCase().includes(genre.toLowerCase()))
    );
    const matchesCity = userPreferences.cities.includes(event.city);
    return matchesGenre || matchesCity;
  }).slice(0, 6);
};
