import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Calendar, MapPin, Users, Clock, TrendingUp, Crown, Heart, Ticket, ExternalLink, Navigation, Star, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { EventCountdown } from '@/components/EventCountdown';
import { SocialShare } from '@/components/SocialShare';
import { api } from '@/lib/api';

export const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    api.get(`/api/events/${id}`)
      .then(data => {
        setEvent(data);
        const favorites = JSON.parse(localStorage.getItem('soundwolves_favorite_events') || '[]');
        setIsFavorited(favorites.includes(id));
      })
      .catch(() => {
        toast.error('Event not found');
        navigate('/events');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('soundwolves_favorite_events') || '[]');
    let newFavorites;
    if (isFavorited) {
      newFavorites = favorites.filter(fav => fav !== id);
      toast.info('Removed from favorites');
    } else {
      newFavorites = [...favorites, id];
      toast.success('Added to favorites!');
    }
    localStorage.setItem('soundwolves_favorite_events', JSON.stringify(newFavorites));
    setIsFavorited(!isFavorited);
  };

  const openMaps = () => {
    if (event?.address) {
      window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.address)}`, '_blank');
    }
  };

  if (loading || !event) {
    return (
      <div className="min-h-screen pt-20 pb-24 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  const isComingSoon = event.status === 'coming_soon';

  if (isComingSoon) {
    return (
      <div className="min-h-screen pt-20 pb-24 md:pb-8" data-testid="event-detail-coming-soon">
        <div className="relative h-[40vh] min-h-[300px] overflow-hidden">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover blur-[3px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute top-4 left-4">
            <Badge className="bg-amber-500/90 text-white backdrop-blur-sm">
              <Lock className="w-3 h-3 mr-1" />
              Coming Soon
            </Badge>
          </div>
        </div>
        <div className="container mx-auto px-4 -mt-16 relative z-10">
          <Card className="border-border/50 max-w-2xl mx-auto">
            <CardContent className="p-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-display font-bold mb-4">{event.title}</h1>
              <div className="flex items-center justify-center gap-4 text-sm mb-6">
                <span className="flex items-center gap-2"><MapPin className="w-4 h-4" />{event.venue}</span>
                <span className="flex items-center gap-2"><Calendar className="w-4 h-4" />{event.date}</span>
              </div>
              <p className="text-muted-foreground mb-8">Details for this event will be announced soon. Stay tuned!</p>
              <Button variant="outline" onClick={() => navigate('/events')}>Back to Events</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-8" data-testid="event-detail-page">
      {/* Hero Image */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img
          src={event.flyerImage || event.image}
          alt={event.title}
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />

        <div className="absolute top-4 right-4 flex gap-2">
          <Button variant="ghost" size="icon" className="glass-card hover:bg-background/50" onClick={toggleFavorite}>
            <Heart className={`w-5 h-5 ${isFavorited ? 'fill-destructive text-destructive' : ''}`} />
          </Button>
          <SocialShare title={`${event.title} - SOUNDWOLVES`} description={event.description} />
        </div>

        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <Badge className="bg-green-500/90 text-white backdrop-blur-sm">
            <Star className="w-3 h-3 mr-1" />
            Confirmed
          </Badge>
          {(event.tags || []).slice(0, 2).map((tag) => (
            <Badge key={tag} className="bg-primary/90 text-primary-foreground backdrop-blur-sm">
              <Crown className="w-3 h-3 mr-1" />
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-border/50">
              <CardContent className="p-6 sm:p-8">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-4">{event.title}</h1>

                <p className="text-xl text-primary font-semibold mb-4">{event.artist}</p>

                {event.performers && event.performers.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {event.performers.map((p) => (
                      <Badge key={p} variant="secondary">{p}</Badge>
                    ))}
                  </div>
                )}

                <div className="mb-6">
                  <EventCountdown dateISO={event.dateISO} eventTitle={event.title} />
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Date</p>
                      <p className="font-semibold">{event.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Time</p>
                      <p className="font-semibold">{event.time} - {event.endTime}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 col-span-2 sm:col-span-1">
                    <MapPin className="w-5 h-5 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground">Venue</p>
                      <p className="font-semibold">{event.venue}</p>
                      <p className="text-xs text-muted-foreground">{event.address}</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={openMaps} data-testid="open-maps-btn">
                      <Navigation className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Capacity</p>
                      <p className="font-semibold">{event.capacity}</p>
                    </div>
                  </div>
                </div>

                {event.ageRestriction && (
                  <Badge variant="outline" className="mb-6">{event.ageRestriction}</Badge>
                )}

                <Separator className="my-6" />

                <div>
                  <h2 className="text-2xl font-display font-bold mb-4">About This Event</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">{event.description}</p>
                </div>

                {event.highlights && event.highlights.length > 0 && (
                  <div>
                    <h3 className="text-xl font-display font-bold mb-4">Event Highlights</h3>
                    <ul className="space-y-3">
                      {event.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <div className="w-2 h-2 rounded-full bg-primary" />
                          </div>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {event.sponsors && event.sponsors.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-xl font-display font-bold mb-4">Sponsors & Partners</h3>
                    <div className="flex flex-wrap gap-2">
                      {event.sponsors.map((sponsor) => (
                        <Badge key={sponsor} variant="outline">{sponsor}</Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Ticket Booking */}
          <div className="lg:col-span-1">
            <Card className="border-border/50 sticky top-24">
              <CardContent className="p-6 space-y-6">
                <div>
                  <h3 className="text-2xl font-display font-bold mb-4">Get Your Tickets</h3>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-muted/50 border border-border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">General Admission</span>
                        <Badge variant="secondary">Available</Badge>
                      </div>
                      <p className="text-3xl font-bold text-primary">{event.price}</p>
                    </div>
                    {event.vipPrice && event.vipPrice !== 'TBA' && (
                      <div className="p-4 rounded-lg bg-primary/10 border border-primary/30">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm flex items-center gap-2">
                            <Crown className="w-4 h-4 text-primary" />
                            VIP Experience
                          </span>
                          <Badge className="bg-primary/20 text-primary border-primary/30">Limited</Badge>
                        </div>
                        <p className="text-3xl font-bold text-primary">{event.vipPrice}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* External Ticket Links */}
                {event.ticketLinks && event.ticketLinks.length > 0 ? (
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground font-medium">Purchase on:</p>
                    {event.ticketLinks.map((link) => (
                      <a
                        key={link.platform}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                        data-testid={`ticket-link-${link.platform.toLowerCase()}`}
                      >
                        <Button variant={link.platform === 'Eventbrite' ? 'premium' : 'outline'} size="lg" className="w-full">
                          <Ticket className="w-5 h-5 mr-2" />
                          Buy on {link.platform}
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </Button>
                      </a>
                    ))}
                  </div>
                ) : (
                  <Link to="/tickets">
                    <Button variant="premium" size="lg" className="w-full" data-testid="buy-tickets-btn">
                      <Ticket className="w-5 h-5 mr-2" />
                      Buy Tickets
                    </Button>
                  </Link>
                )}

                <Separator />

                <div>
                  <h4 className="font-semibold mb-3">Share this event</h4>
                  <SocialShare
                    title={`${event.title} - SOUNDWOLVES`}
                    description={event.description}
                    variant="buttons"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
