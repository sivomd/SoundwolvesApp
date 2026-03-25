import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Music, MapPin, Instagram, Globe, DollarSign, FileText, Upload, Check, Sparkles, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

const genres = [
  'Bollywood', 'Punjabi', 'EDM', 'Hip Hop', 'House', 'Techno', 
  'Bhangra', 'Trap', 'R&B', 'Reggaeton', 'Top 40', 'Afrobeats'
];

const cities = ['New York', 'New Jersey', 'Brooklyn', 'Jersey City', 'Newark', 'Philadelphia'];

export const DJRegister = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    // Basic Info
    name: '',
    email: '',
    phone: '',
    tagline: '',
    
    // Professional Info
    bio: '',
    experience: '',
    selectedGenres: [],
    selectedCities: [],
    
    // Social & Pricing
    instagram: '',
    website: '',
    soundcloud: '',
    priceMin: '',
    priceMax: '',
    
    // Profile Image URL
    image: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleGenre = (genre) => {
    setFormData(prev => ({
      ...prev,
      selectedGenres: prev.selectedGenres.includes(genre)
        ? prev.selectedGenres.filter(g => g !== genre)
        : [...prev.selectedGenres, genre]
    }));
  };

  const toggleCity = (city) => {
    setFormData(prev => ({
      ...prev,
      selectedCities: prev.selectedCities.includes(city)
        ? prev.selectedCities.filter(c => c !== city)
        : [...prev.selectedCities, city]
    }));
  };

  const validateStep = (stepNum) => {
    switch(stepNum) {
      case 1:
        if (!formData.name || !formData.email) {
          toast.error('Please fill in your name and email');
          return false;
        }
        if (!formData.email.includes('@')) {
          toast.error('Please enter a valid email address');
          return false;
        }
        return true;
      case 2:
        if (formData.selectedGenres.length === 0) {
          toast.error('Please select at least one genre');
          return false;
        }
        if (formData.selectedCities.length === 0) {
          toast.error('Please select at least one city');
          return false;
        }
        return true;
      case 3:
        return true;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(prev => prev + 1);
    }
  };

  const prevStep = () => setStep(prev => prev - 1);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Generate a unique ID
    const djId = `dj_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const djProfile = {
      id: djId,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      tagline: formData.tagline || `${formData.selectedGenres.slice(0, 2).join(' • ')} DJ`,
      specialty: formData.selectedGenres.slice(0, 3).join(' • '),
      genres: formData.selectedGenres,
      cities: formData.selectedCities,
      bio: formData.bio || `Professional DJ specializing in ${formData.selectedGenres.slice(0, 2).join(' and ')} music.`,
      experience: formData.experience,
      image: formData.image || 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=400',
      coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200',
      socialMedia: {
        instagram: formData.instagram,
        instagramUrl: formData.instagram ? `https://instagram.com/${formData.instagram.replace('@', '')}` : '',
        website: formData.website,
        soundcloud: formData.soundcloud
      },
      priceRange: formData.priceMin && formData.priceMax 
        ? `$${formData.priceMin} - $${formData.priceMax}` 
        : 'Contact for pricing',
      rating: 5.0,
      totalBookings: 0,
      totalReviews: 0,
      followers: '0',
      followersCount: 0,
      upcomingShows: 0,
      verified: false,
      registeredAt: new Date().toISOString(),
      musicSamples: [],
      reviews: [],
      availability: {}
    };

    // Save to localStorage
    const existingDJs = JSON.parse(localStorage.getItem('soundwolves_registered_djs') || '[]');
    existingDJs.push(djProfile);
    localStorage.setItem('soundwolves_registered_djs', JSON.stringify(existingDJs));

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    
    toast.success('Welcome to SOUNDWOLVES!', {
      description: 'Your DJ profile is now live!'
    });

    // Navigate to DJs page to see the new profile
    navigate('/djs');
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
            <Sparkles className="w-3 h-3 mr-1" />
            DJ Registration
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-display font-bold mb-2">
            Join the <span className="text-gradient-gold">Pack</span>
          </h1>
          <p className="text-muted-foreground">
            Create your DJ profile and start getting booked
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                step >= s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                {step > s ? <Check className="w-5 h-5" /> : s}
              </div>
              {s < 3 && (
                <div className={`w-16 sm:w-24 h-1 mx-2 rounded transition-all ${
                  step > s ? 'bg-primary' : 'bg-muted'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step 1: Basic Info */}
        {step === 1 && (
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">DJ Name / Stage Name *</label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g., DJ Phoenix"
                  className="bg-background/50"
                  data-testid="dj-name-input"
                />
              </div>
              
              <div>
                <label className="text-sm font-medium mb-2 block">Email Address *</label>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  className="bg-background/50"
                  data-testid="dj-email-input"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Phone Number</label>
                <Input
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+1 (555) 000-0000"
                  className="bg-background/50"
                  data-testid="dj-phone-input"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Tagline</label>
                <Input
                  name="tagline"
                  value={formData.tagline}
                  onChange={handleInputChange}
                  placeholder="e.g., Mixing Culture & Bass"
                  className="bg-background/50"
                  data-testid="dj-tagline-input"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Profile Image URL</label>
                <Input
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="https://example.com/your-photo.jpg"
                  className="bg-background/50"
                  data-testid="dj-image-input"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Paste a link to your profile photo (Instagram, website, etc.)
                </p>
              </div>

              <Button onClick={nextStep} className="w-full" variant="premium" data-testid="next-step-btn">
                Continue
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Professional Info */}
        {step === 2 && (
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Music className="w-5 h-5 text-primary" />
                Professional Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm font-medium mb-3 block">Select Your Genres *</label>
                <div className="flex flex-wrap gap-2">
                  {genres.map((genre) => (
                    <Badge
                      key={genre}
                      variant={formData.selectedGenres.includes(genre) ? 'default' : 'outline'}
                      className={`cursor-pointer transition-all ${
                        formData.selectedGenres.includes(genre) 
                          ? 'bg-primary text-primary-foreground' 
                          : 'hover:bg-primary/20'
                      }`}
                      onClick={() => toggleGenre(genre)}
                      data-testid={`genre-${genre.toLowerCase()}`}
                    >
                      {genre}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-3 block">Cities You Perform In *</label>
                <div className="flex flex-wrap gap-2">
                  {cities.map((city) => (
                    <Badge
                      key={city}
                      variant={formData.selectedCities.includes(city) ? 'default' : 'outline'}
                      className={`cursor-pointer transition-all ${
                        formData.selectedCities.includes(city) 
                          ? 'bg-primary text-primary-foreground' 
                          : 'hover:bg-primary/20'
                      }`}
                      onClick={() => toggleCity(city)}
                      data-testid={`city-${city.toLowerCase().replace(' ', '-')}`}
                    >
                      <MapPin className="w-3 h-3 mr-1" />
                      {city}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Years of Experience</label>
                <Input
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  placeholder="e.g., 5 years"
                  className="bg-background/50"
                  data-testid="dj-experience-input"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Bio / About You</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  placeholder="Tell us about your DJ journey, style, and what makes you unique..."
                  className="w-full min-h-[120px] px-3 py-2 rounded-md bg-background/50 border border-input text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                  data-testid="dj-bio-input"
                />
              </div>

              <div className="flex gap-3">
                <Button onClick={prevStep} variant="outline" className="flex-1">
                  Back
                </Button>
                <Button onClick={nextStep} className="flex-1" variant="premium" data-testid="next-step-btn">
                  Continue
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Social & Pricing */}
        {step === 3 && (
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" />
                Social & Pricing
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Instagram Handle</label>
                <div className="relative">
                  <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    name="instagram"
                    value={formData.instagram}
                    onChange={handleInputChange}
                    placeholder="@yourusername"
                    className="bg-background/50 pl-10"
                    data-testid="dj-instagram-input"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Website</label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    placeholder="https://yourwebsite.com"
                    className="bg-background/50 pl-10"
                    data-testid="dj-website-input"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">SoundCloud</label>
                <div className="relative">
                  <Headphones className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    name="soundcloud"
                    value={formData.soundcloud}
                    onChange={handleInputChange}
                    placeholder="https://soundcloud.com/yourusername"
                    className="bg-background/50 pl-10"
                    data-testid="dj-soundcloud-input"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Pricing Range (per event)</label>
                <div className="flex gap-3 items-center">
                  <div className="relative flex-1">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      name="priceMin"
                      type="number"
                      value={formData.priceMin}
                      onChange={handleInputChange}
                      placeholder="Min"
                      className="bg-background/50 pl-10"
                      data-testid="dj-price-min-input"
                    />
                  </div>
                  <span className="text-muted-foreground">to</span>
                  <div className="relative flex-1">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      name="priceMax"
                      type="number"
                      value={formData.priceMax}
                      onChange={handleInputChange}
                      placeholder="Max"
                      className="bg-background/50 pl-10"
                      data-testid="dj-price-max-input"
                    />
                  </div>
                </div>
              </div>

              {/* Summary Preview */}
              <div className="p-4 rounded-lg bg-muted/50 border border-border/50">
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  Profile Preview
                </h4>
                <div className="space-y-2 text-sm">
                  <p><strong>Name:</strong> {formData.name || 'Your DJ Name'}</p>
                  <p><strong>Tagline:</strong> {formData.tagline || formData.selectedGenres.slice(0, 2).join(' • ') + ' DJ'}</p>
                  <p><strong>Genres:</strong> {formData.selectedGenres.join(', ') || 'Select genres'}</p>
                  <p><strong>Cities:</strong> {formData.selectedCities.join(', ') || 'Select cities'}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={prevStep} variant="outline" className="flex-1">
                  Back
                </Button>
                <Button 
                  onClick={handleSubmit} 
                  className="flex-1" 
                  variant="premium"
                  disabled={isSubmitting}
                  data-testid="submit-registration-btn"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin mr-2">⏳</span>
                      Creating Profile...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Complete Registration
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default DJRegister;
