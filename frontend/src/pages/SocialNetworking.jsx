import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Music, MapPin, Star, Mic2, Headphones, TrendingUp, ArrowRight, Sparkles, Crown, Calendar, Instagram, Globe, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { socialVenues } from '@/data/socialData';

export const SocialNetworking = () => {
  const [registeredDJs, setRegisteredDJs] = useState([]);

  useEffect(() => {
    // Load registered DJs from localStorage
    const djs = JSON.parse(localStorage.getItem('soundwolves_registered_djs') || '[]');
    setRegisteredDJs(djs);
  }, []);

  const features = [
    {
      icon: Mic2,
      title: 'Showcase Your Sound',
      description: 'Create a stunning profile with your music samples, videos, and portfolio'
    },
    {
      icon: Calendar,
      title: 'Get Booked',
      description: 'Connect with event organizers and venues looking for talent'
    },
    {
      icon: Users,
      title: 'Build Your Network',
      description: 'Connect with other DJs, promoters, and industry professionals'
    },
    {
      icon: TrendingUp,
      title: 'Grow Your Brand',
      description: 'Gain visibility and followers across the SOUNDWOLVES community'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=1920"
            alt="DJ Social Network"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-purple-500/20" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <Badge className="mb-6 bg-primary/20 text-primary border-primary/30 backdrop-blur-sm px-4 py-2">
            <Sparkles className="w-4 h-4 mr-2" />
            The DJ Social Network
          </Badge>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight">
            <span className="text-white">Connect.</span>
            <br />
            <span className="text-gradient-gold">Create.</span>
            <br />
            <span className="text-gradient-wolf">Collaborate.</span>
          </h1>

          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join the premier social network for DJs. Build your profile, showcase your talent, 
            and connect with venues, promoters, and fans across North America.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link to="/dj-register">
              <Button size="lg" variant="premium" className="shadow-lg shadow-primary/25">
                <UserPlus className="w-5 h-5 mr-2" />
                Register as DJ
              </Button>
            </Link>
            <Link to="/djs">
              <Button size="lg" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                <Users className="w-5 h-5 mr-2" />
                Browse DJs
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              <span className="text-gray-300"><strong className="text-white">{registeredDJs.length}</strong> Registered DJs</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="text-gray-300"><strong className="text-white">6</strong> Cities</span>
            </div>
            <div className="flex items-center gap-2">
              <Music className="w-5 h-5 text-primary" />
              <span className="text-gray-300"><strong className="text-white">10+</strong> Genres</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              Why Join <span className="text-gradient-gold">SOUNDWOLVES</span>?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to take your DJ career to the next level
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm hover-lift">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-lg font-display font-bold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Registered DJs Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold mb-2">
                Registered <span className="text-gradient-wolf">DJs</span>
              </h2>
              <p className="text-muted-foreground">Meet our growing community of talented DJs</p>
            </div>
            <Link to="/djs">
              <Button variant="ghost">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          {registeredDJs.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {registeredDJs.slice(0, 6).map((dj) => (
                <Card key={dj.id} className="group overflow-hidden border-border/50 hover-lift cursor-pointer">
                  <div className="flex gap-5 p-5">
                    <div className="relative flex-shrink-0">
                      <div className="w-20 h-20 rounded-xl overflow-hidden ring-2 ring-primary/20 group-hover:ring-primary transition-all">
                        <img
                          src={dj.image || 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=200'}
                          alt={dj.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                        <Star className="w-3 h-3 text-white fill-current" />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-display font-bold mb-1 group-hover:text-primary transition-colors">
                        {dj.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2 line-clamp-1">{dj.tagline || dj.specialty}</p>
                      
                      <div className="flex flex-wrap gap-1 mb-3">
                        {(dj.genres || []).slice(0, 2).map((genre, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {genre}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span>{(dj.cities || [])[0] || 'NY/NJ'}</span>
                        </div>
                        {dj.instagram && (
                          <a 
                            href={`https://instagram.com/${dj.instagram.replace('@', '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 hover:text-primary"
                          >
                            <Instagram className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-border/50 bg-card/50">
              <CardContent className="py-16 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
                  <Headphones className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-3">Be the First to Join!</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  No DJs have registered yet. Be a pioneer and claim your spot in the SOUNDWOLVES community.
                </p>
                <Link to="/dj-register">
                  <Button variant="premium" size="lg">
                    <UserPlus className="w-5 h-5 mr-2" />
                    Register Now
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Premium Venues Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              Premium <span className="text-gradient-gold">Partner Venues</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get booked at the hottest venues in New York and New Jersey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {socialVenues.map((venue) => (
              <Card key={venue.id} className="group overflow-hidden border-border/50 hover-lift">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={venue.image}
                    alt={venue.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  <Badge className="absolute top-3 left-3 bg-primary/90 text-primary-foreground">
                    {venue.type}
                  </Badge>
                </div>
                <CardContent className="p-5">
                  <h3 className="text-lg font-display font-bold mb-1 group-hover:text-primary transition-colors">
                    {venue.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <MapPin className="w-4 h-4" />
                    <span>{venue.location}</span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{venue.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-vip opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <img 
              src="https://customer-assets.emergentagent.com/job_dj-wolves-app/artifacts/tjj77kbh_SoundWolves.png" 
              alt="SoundWolves Logo"
              className="h-16 mx-auto mb-6 object-contain animate-glow"
            />
            <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4">
              Ready to Join the <span className="text-gradient-gold">Pack</span>?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Create your DJ profile today and start connecting with venues, promoters, and fans across the SOUNDWOLVES network.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dj-register">
                <Button variant="premium" size="lg">
                  <Crown className="w-5 h-5 mr-2" />
                  Register as DJ
                </Button>
              </Link>
              <Link to="/events">
                <Button variant="outline" size="lg">
                  Browse Events
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SocialNetworking;
