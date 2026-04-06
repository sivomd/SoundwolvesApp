import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Zap, MapPin, Calendar, Users, Star, ArrowRight, Crown, Sparkles, Clock, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { EventCountdown } from '@/components/EventCountdown';
import { TrendingMusicReleases } from '@/components/TrendingMusicReleases';
import { api } from '@/lib/api';

export const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredEvent, setFeaturedEvent] = useState(null);
  const [comingSoonEvents, setComingSoonEvents] = useState([]);

  useEffect(() => {
    api.get('/api/events').then(data => {
      const featured = data.find(e => e.status === 'confirmed' && e.featured);
      const comingSoon = data.filter(e => e.status === 'coming_soon');
      setFeaturedEvent(featured);
      setComingSoonEvents(comingSoon);
    }).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen" data-testid="home-page">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1764510383709-14be6ec28548"
          >
            <source src="https://customer-assets.emergentagent.com/job_dj-wolves-app/artifacts/bfu02llz_SoundWolves%20%281%29.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in">
          <Badge className="mb-4 bg-primary/20 text-primary border-primary/30 backdrop-blur-sm">
            <Sparkles className="w-3 h-3 mr-1" />
            The Cultural Nightlife Operating System
          </Badge>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight">
            The Intersection of <span className="text-gradient-gold">Nightlife</span>
            <br />
            and <span className="text-gradient-wolf">Networking</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Discover exclusive events, book legendary DJs, and unlock VIP experiences across the hottest NY/NJ venues
          </p>

          <div className="max-w-2xl mx-auto glass-card p-2 rounded-xl mb-6">
            <div className="flex flex-col sm:flex-row gap-2">
              <Input
                type="text"
                placeholder="Search events, DJs, venues..."
                className="flex-1 bg-background/50 border-border/50"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') window.location.href = `/events?search=${searchQuery}`;
                }}
                data-testid="home-search-input"
              />
              <Link to={`/events?search=${searchQuery}`}>
                <Button variant="premium" size="lg" data-testid="home-explore-btn">
                  <Zap className="w-5 h-5 mr-2" />
                  Explore Now
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">DJ Social Network</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">NY/NJ Events</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">Premium Venues</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Event - Techno Takeover */}
      {featuredEvent && (
        <section className="py-12 border-b border-border/50" data-testid="featured-event-section">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-3 mb-6">
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                <Star className="w-3 h-3 mr-1" />
                CONFIRMED EVENT
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-display font-bold">
                Next <span className="text-gradient-gold">Event</span>
              </h2>
            </div>

            <Link to={`/event/${featuredEvent.event_id}`} data-testid="featured-event-link">
              <Card className="group overflow-hidden border-primary/30 hover-lift cursor-pointer">
                <div className="flex flex-col md:flex-row">
                  <div className="relative md:w-2/5 h-72 md:h-auto overflow-hidden">
                    <img
                      src={featuredEvent.flyerImage || featuredEvent.image}
                      alt={featuredEvent.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-center">
                    <h3 className="text-3xl md:text-4xl font-display font-bold mb-2 group-hover:text-primary transition-colors">
                      {featuredEvent.title}
                    </h3>
                    <p className="text-xl text-primary font-semibold mb-4">{featuredEvent.artist}</p>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="font-medium">{featuredEvent.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>Doors: {featuredEvent.doorTime || featuredEvent.time} | {featuredEvent.time} - {featuredEvent.endTime}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>{featuredEvent.venue} - {featuredEvent.address}</span>
                      </div>
                    </div>
                    <EventCountdown dateISO={featuredEvent.dateISO} eventTitle={featuredEvent.title} compact />
                    <div className="flex items-center gap-4 mt-4">
                      <div>
                        <p className="text-xs text-muted-foreground">From</p>
                        <p className="text-2xl font-bold text-primary">{featuredEvent.price}</p>
                      </div>
                      <Button variant="premium" size="lg" data-testid="featured-get-tickets-btn">
                        Get Tickets
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          </div>
        </section>
      )}

      {/* Coming Soon Events */}
      {comingSoonEvents.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl sm:text-4xl font-display font-bold mb-2">
                  Upcoming <span className="text-gradient-gold">Events</span>
                </h2>
                <p className="text-muted-foreground">More events coming to NY/NJ</p>
              </div>
              <Link to="/events">
                <Button variant="ghost" className="hidden sm:flex">
                  View All
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="coming-soon-events">
              {comingSoonEvents.map((event) => (
                <Card key={event.event_id} className="overflow-hidden border-border/50 opacity-75">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover blur-[2px]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-amber-500/90 text-white backdrop-blur-sm">
                        <Lock className="w-3 h-3 mr-1" />
                        Coming Soon
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4 space-y-2">
                    <h3 className="text-lg font-display font-bold line-clamp-1">{event.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span>{event.venue}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      <span>{event.date}</span>
                    </div>
                    <p className="text-xs text-muted-foreground pt-2">Details coming soon</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Trending Music Releases */}
      <TrendingMusicReleases limit={6} />

      {/* Membership CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-vip opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <img
              src="https://customer-assets.emergentagent.com/job_dj-wolves-app/artifacts/tjj77kbh_SoundWolves.png"
              alt="SoundWolves Logo"
              className="h-20 mx-auto mb-6 object-contain animate-glow"
            />
            <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4">
              Join the <span className="text-gradient-gold">Wolves Pack</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Unlock exclusive VIP experiences, early access to tickets, backstage passes, and connect with the hottest nightlife community
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/membership">
                <Button variant="premium" size="lg">
                  <Crown className="w-5 h-5 mr-2" />
                  Get Wolves Pass
                </Button>
              </Link>
              <Link to="/dj-register">
                <Button variant="outline" size="lg">
                  Register as DJ
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
