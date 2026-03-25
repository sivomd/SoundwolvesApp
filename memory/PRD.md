# SOUNDWOLVES - Product Requirements Document

## Original Problem Statement
Create a premium, mobile-first web application called "SOUNDWOLVES" - a DJ social network and event discovery platform. DJs can register, build their profiles, and get booked for events. Event-goers can discover upcoming nightlife events and connect with DJs.

## Target Audience
- **DJs**: Professional and emerging DJs looking to build their brand and get booked
- **Event-goers**: Young professionals seeking nightlife experiences in NY/NJ area
- **Event Organizers**: Looking to discover and book talented DJs

## Core Requirements

### DJ Social Network
1. **DJ Registration**
   - 3-step registration form
   - Profile goes live immediately
   - Fields: Name, email, phone, tagline, genres, cities, bio, social links, pricing

2. **DJ Directory**
   - Browse all registered DJs
   - Search by name, genre, city
   - Filter by verified, following
   - Follow/unfollow functionality

3. **Social Networking Page**
   - Hub for DJ community
   - Why join benefits
   - Partner venue showcases

### Event Discovery
- Browse upcoming events in NY/NJ
- Filter by city, category, price
- Event details with ticketing info
- Trending events section

### Design System
- Dark, premium aesthetic
- Gold/amber gradients for branding
- Mobile-first responsive design
- Glassmorphism effects

---

## What's Been Implemented

### ✅ Completed (January 2026)

**DJ Registration System**
- [x] 3-step registration form (`/dj-register`)
- [x] Basic info: name, email, phone, tagline, image URL
- [x] Professional details: genres, cities, experience, bio
- [x] Social & pricing: Instagram, website, SoundCloud, price range
- [x] Profiles stored in localStorage
- [x] Immediate go-live after registration

**Social Networking Section**
- [x] New `/social` page replacing old cyber social
- [x] "Connect. Create. Collaborate." branding
- [x] DJ registration CTA
- [x] Partner venues showcase
- [x] Statistics display (registered DJs count)

**Updated DJs Page**
- [x] Shows registered DJs from localStorage
- [x] "No DJs registered yet" empty state
- [x] "Register as DJ" button
- [x] Search and filter functionality

**Events Update**
- [x] Removed old dated events
- [x] 5 new future events (Jun-Oct 2025)
- [x] Events in NY/NJ area
- [x] Artist shows as "TBA" (ready for DJ assignment)

**Removed Features**
- [x] Conference popup removed
- [x] Cyber Social section removed
- [x] Mock DJ data removed
- [x] Old cyber events data removed

---

## Prioritized Backlog

### P0 (Critical - Deployment)
- [ ] Configure production environment variables
- [ ] Create production build (`yarn build`)
- [ ] Deploy frontend to hosting provider (Vercel/Netlify)

### P1 (High Priority)
- [ ] Backend API development (FastAPI)
- [ ] Database integration (MongoDB)
- [ ] User authentication system
- [ ] Real DJ profile storage

### P2 (Medium Priority)
- [ ] Payment integration (Stripe) for memberships
- [ ] Event booking system
- [ ] DJ booking requests
- [ ] Email notifications

### P3 (Low Priority)
- [ ] Music sample uploads
- [ ] Video portfolio
- [ ] Real-time chat
- [ ] Mobile apps

---

## Technical Architecture

```
/app
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   └── ui/         # shadcn/ui base components
│   │   ├── data/           # Data files
│   │   │   ├── mockData.js # Events, helpers
│   │   │   └── socialData.js # Partner venues
│   │   ├── pages/          # Route pages
│   │   │   ├── DJRegister.jsx
│   │   │   ├── SocialNetworking.jsx
│   │   │   └── ...
│   │   ├── App.js          # Router configuration
│   │   └── index.css       # Design system tokens
│   └── package.json
```

### Tech Stack
- **Frontend**: React 18, React Router DOM
- **Styling**: Tailwind CSS with custom design tokens
- **UI Library**: shadcn/ui components
- **State**: React hooks (useState, useEffect)
- **Storage**: localStorage for DJ profiles

---

## Key Files Reference

| File | Purpose |
|------|---------|
| `/frontend/src/pages/DJRegister.jsx` | 3-step DJ registration form |
| `/frontend/src/pages/SocialNetworking.jsx` | DJ social network hub |
| `/frontend/src/pages/DJs.jsx` | DJ directory (shows registered DJs) |
| `/frontend/src/data/mockData.js` | Events data, helper functions |
| `/frontend/src/data/socialData.js` | Partner venues data |

---

## Data Storage

### DJ Profiles (localStorage)
Key: `soundwolves_registered_djs`
```json
[
  {
    "id": "dj_timestamp_randomstring",
    "name": "DJ Name",
    "email": "email@example.com",
    "tagline": "Mixing Culture & Bass",
    "genres": ["Bollywood", "EDM"],
    "cities": ["New York", "Brooklyn"],
    "bio": "Professional DJ...",
    "socialMedia": {
      "instagram": "@handle",
      "website": "https://...",
      "soundcloud": "https://..."
    },
    "priceRange": "$500 - $1000",
    "image": "https://...",
    "registeredAt": "2025-01-01T00:00:00.000Z"
  }
]
```

---

## Notes

- **All DJ data is stored in localStorage** - Ready for backend integration
- **Login is simulated** - Any credentials work
- **Payments are prototyped** - No real transactions
- **Events have TBA artists** - Ready for DJ assignment when backend is built
