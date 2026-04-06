import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Calendar, MapPin, Users, Filter, Search, TrendingUp, Crown, Clock, Lock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { EventCountdown } from '@/components/EventCountdown';
import { api } from '@/lib/api';

const FLYER_URL = "https://customer-assets.emergentagent.com/job_5c73e449-56d1-470a-8d5f-07596fee4dab/artifacts/8csz0f26_Flyer%202.png";

const categories = [
  { id: 'all', name: 'All Events' },
  { id: 'confirmed', name: 'Confirmed' },
  { id: 'techno', name: 'Techno' },
  { id: 'bollywood', name: 'Bollywood' },
  { id: 'edm', name: 'EDM' },
  { id: 'special', name: 'Special Events' }
];

const cities = ['New York', 'Brooklyn', 'Elizabeth', 'Jersey City', 'Newark'];

export const Events = () => {
  const [searchParams] = useSearchParams();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState(searchParams.get('filter') || 'all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');

  useEffect(() => {
    api.get('/api/events')
      .then(data => setEvents(data))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, []);

  const featuredEvent = events.find(e => e.status === 'confirmed' && e.featured);
  const comingSoonEvents = events.filter(e => e.status === 'coming_soon');

  const filteredEvents = events.filter(event => {
    const matchesSearch = searchQuery === '' ||
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedFilter === 'all' ||
      (selectedFilter === 'confirmed' && event.status === 'confirmed') ||
      event.category === selectedFilter;
    const matchesCity = selectedCity === 'all' || event.city === selectedCity;
    return matchesSearch && matchesCategory && matchesCity;
  }).sort((a, b) => new Date(a.dateISO) - new Date(b.dateISO));

  if (loading) {
    return (
      <div className="min-h-screen pt-20 pb-24 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-8" data-testid="events-page">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-display font-bold mb-3">
            Discover <span className="text-gradient-gold">Events</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Find the hottest nightlife experiences in NY/NJ
          </p>
        </div>

        {/* Featured Event Banner */}
        {featuredEvent && (
          <Link to={`/event/${featuredEvent.event_id}`} data-testid="featured-event-banner">
            <Card className="group overflow-hidden border-primary/30 mb-10 hover-lift cursor-pointer">
              <div className="relative">
                <div className="flex flex-col lg:flex-row">
                  <div className="relative lg:w-1/2 h-64 lg:h-auto overflow-hidden">
                    <img
                      src={featuredEvent.flyerImage || featuredEvent.image}
                      alt={featuredEvent.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <Badge className="bg-green-500/90 text-white backdrop-blur-sm">
                        <Star className="w-3 h-3 mr-1" />
                        CONFIRMED
                      </Badge>
                      <Badge className="bg-primary/90 text-primary-foreground backdrop-blur-sm">
                        FEATURED
                      </Badge>
                    </div>
                  </div>
                  <div className="lg:w-1/2 p-6 lg:p-8 flex flex-col justify-center">
                    <Badge className="w-fit mb-3 bg-primary/20 text-primary border-primary/30">
                      <Calendar className="w-3 h-3 mr-1" />
                      {featuredEvent.date}
                    </Badge>
                    <h2 className="text-3xl lg:text-4xl font-display font-bold mb-2 group-hover:text-primary transition-colors">
                      {featuredEvent.title}
                    </h2>
                    <p className="text-xl text-primary mb-4">{featuredEvent.artist}</p>
                    <div className="space-y-2 mb-6 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span>{featuredEvent.venue} - {featuredEvent.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span>Doors Open: {featuredEvent.doorTime || featuredEvent.time} | {featuredEvent.time} - {featuredEvent.endTime}</span>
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
              </div>
            </Card>
          </Link>
        )}

        {/* Search & Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search events, venues..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="events-search-input"
              />
            </div>
            <Select value={selectedFilter} onValueChange={setSelectedFilter}>
              <SelectTrigger className="w-full sm:w-48" data-testid="events-category-filter">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger className="w-full sm:w-44" data-testid="events-city-filter">
                <MapPin className="w-4 h-4 mr-2" />
                <SelectValue placeholder="City" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>{city}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            Showing {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground mb-4">No events found</p>
            <Button variant="outline" onClick={() => {
              setSearchQuery('');
              setSelectedFilter('all');
              setSelectedCity('all');
            }}>
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="events-grid">
            {filteredEvents.map((event) => {
              const isComingSoon = event.status === 'coming_soon';
              return (
                <Link key={event.event_id} to={isComingSoon ? '#' : `/event/${event.event_id}`}
                  onClick={isComingSoon ? (e) => e.preventDefault() : undefined}
                >
                  <Card className={`group overflow-hidden border-border/50 h-full ${isComingSoon ? 'opacity-75' : 'hover-lift cursor-pointer'}`}
                    data-testid={`event-card-${event.event_id}`}
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={event.image}
                        alt={event.title}
                        className={`w-full h-full object-cover transition-transform duration-500 ${isComingSoon ? 'blur-[2px]' : 'group-hover:scale-110'}`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                        {isComingSoon ? (
                          <Badge className="bg-amber-500/90 text-white backdrop-blur-sm">
                            <Lock className="w-3 h-3 mr-1" />
                            Coming Soon
                          </Badge>
                        ) : (
                          <Badge className="bg-green-500/90 text-white backdrop-blur-sm">
                            <Star className="w-3 h-3 mr-1" />
                            Confirmed
                          </Badge>
                        )}
                      </div>
                    </div>

                    <CardContent className="p-5 space-y-3">
                      <div>
                        <h3 className="text-xl font-display font-bold mb-1 group-hover:text-primary transition-colors line-clamp-1">
                          {event.title}
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          {isComingSoon ? 'Lineup TBA' : event.artist}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="truncate">{event.venue} - {event.city}</span>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span>{event.date}</span>
                      </div>

                      {!isComingSoon && (
                        <EventCountdown dateISO={event.dateISO} eventTitle={event.title} compact />
                      )}

                      <div className="pt-3 flex items-center justify-between border-t border-border/50">
                        {isComingSoon ? (
                          <p className="text-sm text-muted-foreground">Details coming soon</p>
                        ) : (
                          <>
                            <div>
                              <p className="text-xs text-muted-foreground">From</p>
                              <p className="text-2xl font-bold text-primary">{event.price}</p>
                            </div>
                            <Button variant="premium" size="sm">
                              Get Tickets
                            </Button>
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
