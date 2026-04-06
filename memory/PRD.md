# SOUNDWOLVES - Product Requirements Document

## Original Problem Statement
SOUNDWOLVES is a premium, mobile-first web application - a dedicated DJ Social Network and event management platform. Real DJs can register, create profiles, and network. Events are strictly NY/NJ area with all dates in 2026.

## Core Requirements
- DJ Registration and profile management
- Social Networking section connecting DJs with premium NJ/NY venues
- Event discovery and ticket management (NY/NJ, 2026 dates)
- Dark, high-energy premium UI aesthetic
- Full backend with FastAPI + MongoDB
- Dual authentication: JWT (email/password) + Emergent Google Auth

## Architecture
- **Frontend**: React + Tailwind CSS + shadcn/ui (port 3000)
- **Backend**: FastAPI + Motor (async MongoDB) (port 8001)
- **Database**: MongoDB (test_database)
- **Auth**: JWT tokens in httpOnly cookies + Google OAuth via Emergent

## What's Been Implemented

### Phase 1 - Frontend Prototype (Completed)
- Home page with hero section, search, CTA
- Events page with filtering and search
- DJs directory page
- DJ Registration multi-step form
- Social Networking page (premium venues)
- Tickets page with ticket tier selection
- Membership page
- Profile page
- Event Detail and DJ Detail pages
- Navbar with mobile responsive menu
- BottomNav for mobile
- LiveChat widget
- Dark premium UI theme with gold accents

### Phase 2 - Backend & Database (Completed April 6, 2026)
- FastAPI backend with full API routes (/api prefix)
- MongoDB collections: users, djs, events, login_attempts
- Auth system: JWT (email/password) with httpOnly cookies
- Google OAuth via Emergent Auth integration
- DJ Registration API (POST /api/djs) - public endpoint
- Events API with seed data (1 confirmed + 4 coming soon)
- Admin account seeded on startup
- Brute force protection on login
- Frontend fully connected to backend APIs
- localStorage removed for DJ and event data

### Techno Takeover Event (Confirmed & Locked)
- Date: April 24, 2026
- Venue: XL Nightlife, 323 Broad St, Elizabeth, NJ
- DJs: STOON, OM, ZLATI, SHIVGA
- Time: 9 PM - 2 AM, Doors Open: 9 PM
- Sponsors: Bollywood Bash, SoundWolves, MSE Production House, JSF Productions, Green Leaf, Gooey Gestures, Batuka
- Real flyer image displayed on Events, Home, Tickets, EventDetail pages
- Status: CONFIRMED, FEATURED

### Coming Soon Events (4 events)
- Summer Kickoff Party - Jun 14, 2026 - Sony Hall, NYC
- Bollywood Nights NYC - Jul 19, 2026 - Brooklyn Bowl, Brooklyn
- Jersey City Rooftop Sessions - Aug 9, 2026 - Rooftop at Exchange Place, JC
- Diwali Spectacular 2026 - Oct 25, 2026 - Sony Hall, NYC

## API Endpoints
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /api/health | No | Health check |
| POST | /api/auth/register | No | Register user (email/password) |
| POST | /api/auth/login | No | Login (returns JWT cookies) |
| POST | /api/auth/logout | No | Clear auth cookies |
| GET | /api/auth/me | Yes | Get current user |
| POST | /api/auth/refresh | Yes | Refresh access token |
| POST | /api/auth/google/callback | No | Exchange Google session_id |
| GET | /api/events | No | List all events |
| GET | /api/events/featured | No | Get featured event |
| GET | /api/events/{event_id} | No | Get event by ID |
| GET | /api/djs | No | List all DJs |
| GET | /api/djs/{dj_id} | No | Get DJ by ID |
| POST | /api/djs | No | Register new DJ |

## Database Schema
### users collection
- user_id (string, unique), email, name, password_hash, role, auth_provider, picture, created_at

### djs collection
- dj_id (string, unique), name, email, phone, tagline, specialty, genres[], cities[], bio, experience, image, coverImage, socialMedia{}, priceRange, rating, verified, registeredAt

### events collection
- event_id (string, unique), title, artist, performers[], venue, address, city, state, date, dateISO, time, endTime, doorTime, image, flyerImage, price, priceNum, vipPrice, tags[], status (confirmed/coming_soon), featured, category, description, highlights[], sponsors[], ticketTiers[], ageRestriction

## Backlog (P0-P2)

### P0 - Next Priority
- Payment integration (Stripe) for ticket purchases
- Event booking confirmation flow

### P1
- DJ profile editing (authenticated DJs can update their profile)
- Admin dashboard for event management
- Real-time notifications for DJ bookings
- Music sample uploads for DJ profiles

### P2
- Direct messaging between DJs
- Review/rating system for DJs
- Video portfolio support
- Mobile app considerations
- Email notifications (SendGrid/Resend)

## Test Results
- Backend: 24/24 tests passed (100%)
- Frontend: All UI flows verified (100%)
- Test report: /app/test_reports/iteration_1.json
