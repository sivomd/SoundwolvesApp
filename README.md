# 🐺 SOUNDWOLVES

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC.svg)](https://tailwindcss.com/)

**The Intersection of Nightlife and Networking**

SOUNDWOLVES is a DJ social network and event discovery platform. DJs can register, build their profiles, and connect with venues, promoters, and fans across North America. Discover upcoming events, follow your favorite DJs, and unlock VIP experiences.

![SOUNDWOLVES Hero](https://customer-assets.emergentagent.com/job_dj-wolves-app/artifacts/tjj77kbh_SoundWolves.png)

---

## ✨ Features

### 🎧 For DJs
- **DJ Registration** - Create your professional profile in 3 easy steps
- **Profile Showcase** - Display your genres, cities, bio, social links, and pricing
- **Get Discovered** - Be visible to event organizers and fans
- **Instant Go-Live** - Profiles go live immediately after registration

### 🎵 For Event Goers
| Feature | Description |
|---------|-------------|
| **Event Discovery** | Browse upcoming nightlife events in NY/NJ |
| **City Filters** | Filter by New York, New Jersey, Brooklyn, Newark, Jersey City, Philadelphia |
| **Follow DJs** | Stay updated with your favorite DJs |
| **VIP Memberships** | Wolves Pass, Gold, and Black tier memberships |

### 🌟 Platform Features
- 🎨 **Premium Dark Theme** - Glassmorphism effects and golden accents
- 📱 **Mobile-First Design** - Fully responsive across all devices
- 🔔 **Toast Notifications** - Real-time feedback for all actions
- 🎫 **Multi-Tier Ticketing** - General, VIP, and Platinum options

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with Hooks
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/UI** - High-quality component library
- **Lucide React** - Beautiful icon library
- **localStorage** - Data persistence for DJ profiles

---

## 📦 Installation

### Prerequisites
- **Node.js** 18+ and Yarn
- **Git**

### Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/soundwolves.git
cd soundwolves

# Install frontend dependencies
cd frontend
yarn install

# Start development server
yarn start
```

The application will be available at **http://localhost:3000**

---

## 🗂️ Project Structure

```
soundwolves/
├── frontend/
│   ├── src/
│   │   ├── components/            # React components
│   │   │   └── ui/               # Shadcn UI base components
│   │   ├── data/
│   │   │   ├── mockData.js       # Events data (DJs from localStorage)
│   │   │   └── socialData.js     # Partner venues
│   │   ├── pages/
│   │   │   ├── Home.jsx          # Landing page
│   │   │   ├── Events.jsx        # Events listing
│   │   │   ├── DJs.jsx           # DJ directory
│   │   │   ├── DJRegister.jsx    # DJ registration form
│   │   │   ├── SocialNetworking.jsx # DJ social hub
│   │   │   └── ...
│   │   ├── App.js                # Router configuration
│   │   └── index.css             # Design system tokens
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

---

## 📱 Key Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero and trending events |
| `/events` | Browse all upcoming events with filters |
| `/djs` | DJ directory (shows registered DJs) |
| `/dj-register` | 3-step DJ registration form |
| `/social` | DJ social networking hub |
| `/membership` | Membership tiers and pricing |

---

## 🎧 DJ Registration

DJs can register through a simple 3-step process:

**Step 1: Basic Info**
- DJ Name / Stage Name
- Email Address
- Phone Number
- Tagline
- Profile Image URL

**Step 2: Professional Details**
- Music Genres (Bollywood, Punjabi, EDM, Hip Hop, House, etc.)
- Cities (New York, New Jersey, Brooklyn, etc.)
- Years of Experience
- Bio

**Step 3: Social & Pricing**
- Instagram Handle
- Website
- SoundCloud
- Pricing Range

Profiles go live immediately after registration!

---

## 🎭 Membership Tiers

| Tier | Price | Benefits |
|------|-------|----------|
| **Free** | $0 | Browse events, follow DJs, basic reminders |
| **Silver** | $9.99/mo | Early access, 10% discount |
| **Gold** | $19.99/mo | VIP early access (48hrs), 20% discount, backstage access |
| **Platinum** | $49.99/mo | VIP upgrades, concierge, exclusive events |

---

## 🚀 Deployment

### Build for Production
```bash
cd frontend
yarn build
```

### Deploy Options
- **Vercel** - Recommended for React apps
- **Netlify** - Easy static site hosting
- **AWS Amplify** - Full-featured hosting

---

## 📊 Current Status

This is a **frontend application** with localStorage for data persistence.

### ✅ Implemented
- DJ registration form (3 steps)
- DJ profiles stored in localStorage
- Social networking page for DJs
- 5 upcoming events in NY/NJ (2025)
- Premium partner venues
- Responsive design

### 🔮 Roadmap
- [ ] Backend API (FastAPI + MongoDB)
- [ ] User authentication
- [ ] Payment integration (Stripe)
- [ ] Real ticketing system
- [ ] Email notifications

---

## 📄 License

This project is licensed under the MIT License.

---

<div align="center">

**Built with ❤️ for the DJ community**

[Report Bug](https://github.com/yourusername/soundwolves/issues) • [Request Feature](https://github.com/yourusername/soundwolves/issues)

</div>
