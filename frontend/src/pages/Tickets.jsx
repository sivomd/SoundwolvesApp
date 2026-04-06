import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Ticket, Calendar, MapPin, Clock, CheckCircle2, Crown, Star, Gift, Lock } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { api } from '@/lib/api';

export const Tickets = () => {
  const navigate = useNavigate();
  const [selectedTickets, setSelectedTickets] = useState({});
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/api/events')
      .then(data => setEvents(data))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, []);

  const confirmedEvents = events.filter(e => e.status === 'confirmed');
  const comingSoonEvents = events.filter(e => e.status === 'coming_soon');

  const handleQuantityChange = (eventId, tierId, value) => {
    const newQuantity = Math.max(0, (selectedTickets[`${eventId}-${tierId}`] || 0) + value);
    setSelectedTickets(prev => ({
      ...prev,
      [`${eventId}-${tierId}`]: newQuantity
    }));
  };

  const handleAddToCart = (event, tier, quantity) => {
    if (quantity === 0) {
      toast.error('Please select at least one ticket');
      return;
    }
    toast.success(`Added ${quantity} x ${tier.name} to cart!`);
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 pb-24 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-8" data-testid="tickets-page">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-display font-bold mb-3">
            My <span className="text-gradient-gold">Tickets</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Manage your event tickets and bookings
          </p>
        </div>

        <Tabs defaultValue="browse" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="upcoming" className="flex items-center gap-2">
              <Ticket className="w-4 h-4" />
              My Tickets
            </TabsTrigger>
            <TabsTrigger value="browse" className="flex items-center gap-2" data-testid="browse-events-tab">
              <Calendar className="w-4 h-4" />
              Browse Events
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-6">
            <Card className="p-12 text-center">
              <Ticket className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-display font-bold mb-2">No Upcoming Tickets</h3>
              <p className="text-muted-foreground mb-6">
                Browse events and book your next experience
              </p>
              <Button variant="premium" onClick={() => navigate('/events')} data-testid="explore-events-btn">
                Explore Events
              </Button>
            </Card>
          </TabsContent>

          <TabsContent value="browse" className="space-y-6">
            {/* Confirmed Events with Ticket Tiers */}
            {confirmedEvents.map((event) => (
              <Card key={event.event_id} className="overflow-hidden border-primary/30" data-testid={`ticket-event-${event.event_id}`}>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={event.flyerImage || event.image}
                    alt={event.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-green-500/90 text-white backdrop-blur-sm">
                      <Star className="w-3 h-3 mr-1" />
                      CONFIRMED
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-6 right-6">
                    <h3 className="text-2xl font-display font-bold mb-1">{event.title}</h3>
                    <p className="text-sm text-primary font-medium">{event.artist}</p>
                  </div>
                </div>

                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>{event.time} - {event.endTime}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span>{event.venue}, {event.city}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    {(event.ticketTiers || []).map((tier, index) => {
                      const ticketKey = `${event.event_id}-${index}`;
                      const quantity = selectedTickets[ticketKey] || 0;
                      return (
                        <Card key={index} className="border-border/50">
                          <CardHeader className="pb-3">
                            <div className="flex items-start justify-between">
                              <div>
                                <CardTitle className="text-lg flex items-center gap-2">
                                  {tier.name}
                                  {index === 1 && <Crown className="w-4 h-4 text-primary" />}
                                </CardTitle>
                                <p className="text-sm text-muted-foreground mt-1">
                                  {tier.available} tickets available
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-2xl font-bold text-primary">${tier.price}</p>
                                <p className="text-xs text-muted-foreground">per person</p>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <ul className="space-y-2 text-sm">
                              {(tier.perks || []).map((perk, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                                  <span>{perk}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="flex items-center justify-between pt-3">
                              <div className="flex items-center gap-3">
                                <Button
                                  variant="outline" size="icon" className="h-8 w-8"
                                  onClick={() => handleQuantityChange(event.event_id, index, -1)}
                                  disabled={quantity === 0}
                                  data-testid={`ticket-minus-${index}`}
                                >-</Button>
                                <span className="w-8 text-center font-semibold">{quantity}</span>
                                <Button
                                  variant="outline" size="icon" className="h-8 w-8"
                                  onClick={() => handleQuantityChange(event.event_id, index, 1)}
                                  disabled={quantity >= tier.available}
                                  data-testid={`ticket-plus-${index}`}
                                >+</Button>
                              </div>
                              <Button
                                variant={index === 1 ? 'premium' : 'default'}
                                disabled={quantity === 0}
                                onClick={() => handleAddToCart(event, tier, quantity)}
                                data-testid={`add-to-cart-${index}`}
                              >
                                Add to Cart ${(tier.price * quantity).toFixed(2)}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Coming Soon Events */}
            {comingSoonEvents.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-display font-bold flex items-center gap-2">
                  <Lock className="w-5 h-5 text-amber-500" />
                  Coming Soon
                </h3>
                {comingSoonEvents.map((event) => (
                  <Card key={event.event_id} className="overflow-hidden border-border/50 opacity-70">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">Coming Soon</Badge>
                          </div>
                          <h4 className="text-lg font-display font-bold">{event.title}</h4>
                          <p className="text-sm text-muted-foreground">{event.venue} - {event.date}</p>
                        </div>
                        <p className="text-sm text-muted-foreground">Tickets TBA</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Referral Card */}
        <Card className="mt-8 glass-card border-accent/30">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <Gift className="w-8 h-8 text-accent flex-shrink-0" />
              <div className="flex-1">
                <h3 className="text-lg font-display font-bold mb-1">
                  Refer Friends, Earn Rewards
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Get $20 credit for every friend who makes their first purchase
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText(`${window.location.origin}?ref=user123`);
                    toast.success('Referral link copied to clipboard!');
                  }}
                  data-testid="share-referral-btn"
                >
                  Share Referral Link
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Tickets;
