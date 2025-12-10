'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, MapPin, Star, Home } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Discover Your Perfect Home',
  subtitle:
    'Premium properties in the most desirable neighborhoods. Let us help you find the home of your dreams.',
  ctaText: 'Explore Properties',
  ctaHref: '#properties',
  secondaryCtaText: 'Schedule Consultation',
  secondaryCtaHref: '#contact',
  backgroundImage:
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  backgroundAlt: 'Luxury home exterior with modern architecture',
  trustBadges: ['25+ Years Experience', '500+ Happy Families', 'Premium Locations'],
  featuredStats: [
    { label: 'Properties Sold', value: '1,200+' },
    { label: 'Client Satisfaction', value: '98%' },
    { label: 'Average Days on Market', value: '15' },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsVisible(true);
    }
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-background text-foreground overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={config.backgroundImage}
          alt={config.backgroundAlt}
          data-editable-src="backgroundImage"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center min-h-[80vh]">
          {/* Left Column - Main Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2">
              {config.trustBadges.map((badge, idx) => (
                <Badge
                  key={idx}
                  variant="secondary"
                  className="bg-card/80 text-card-foreground backdrop-blur-sm border-border/50"
                >
                  <span data-editable={`trustBadges[${idx}]`}>{badge}</span>
                </Badge>
              ))}
            </div>

            {/* Main Headline */}
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                <span data-editable="title">{config.title}</span>
              </h1>

              <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-2xl">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={handlePrimaryClick}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold group"
              >
                <Home className="w-5 h-5 mr-2" />
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="bg-card/80 text-card-foreground border-border/50 backdrop-blur-sm hover:bg-card px-8 py-6 text-lg"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Right Column - Stats Card */}
          <div
            className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <Card className="bg-card/90 text-card-foreground backdrop-blur-sm border-border/50 shadow-2xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-2 mb-6">
                  <Star className="w-6 h-6 text-accent fill-accent" />
                  <h3 className="text-xl font-semibold">Why Choose Us</h3>
                </div>

                <div className="grid gap-6">
                  {config.featuredStats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-4 bg-muted/50 rounded-lg border border-border/30"
                    >
                      <div>
                        <p className="text-sm text-muted-foreground">
                          <span data-editable={`featuredStats[${idx}].label`}>{stat.label}</span>
                        </p>
                        <p className="text-2xl font-bold text-primary">
                          <span data-editable={`featuredStats[${idx}].value`}>{stat.value}</span>
                        </p>
                      </div>
                      <MapPin className="w-8 h-8 text-accent" />
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-border/30">
                  <p className="text-sm text-muted-foreground text-center">
                    Trusted by families across premium neighborhoods
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background/80 to-transparent z-5" />
    </section>
  );
}
