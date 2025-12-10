'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, Home, Search, Building, Users, Phone, Star } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  logo: 'Elite Properties',
  tagline: 'Your Dream Home Awaits',
  ctaText: 'Get Started',
  ctaHref: '#contact',
  navigationItems: [
    { label: 'Featured Properties', href: '#featured-properties', icon: 'Home' },
    { label: 'All Listings', href: '#property-listings', icon: 'Building' },
    { label: 'Search', href: '#search', icon: 'Search' },
    { label: 'About Us', href: '#about', icon: 'Users' },
    { label: 'Contact', href: '#contact', icon: 'Phone' },
    { label: 'Testimonials', href: '#testimonials', icon: 'Star' },
  ],
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);

  const getIcon = (iconName: string) => {
    const icons = {
      Home: Home,
      Building: Building,
      Search: Search,
      Users: Users,
      Phone: Phone,
      Star: Star,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Home;
    return <IconComponent className="h-4 w-4" />;
  };

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section
      id="navigation"
      className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border sticky top-0 z-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
              <Building className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span data-editable="logo" className="text-lg font-bold text-foreground">
                {config.logo}
              </span>
              <span
                data-editable="tagline"
                className="text-xs text-muted-foreground hidden sm:block"
              >
                {config.tagline}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {config.navigationItems.map((item, idx) => (
              <Button
                key={idx}
                variant="ghost"
                onClick={() => handleNavClick(item.href)}
                data-editable-href={`navigationItems[${idx}].href`}
                data-href={item.href}
                className="text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200 flex items-center space-x-2 px-3 py-2"
              >
                {getIcon(item.icon)}
                <span data-editable={`navigationItems[${idx}].label`}>{item.label}</span>
              </Button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-foreground hover:bg-accent hover:text-accent-foreground"
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-card text-card-foreground w-80">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-2">
                    <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                      <Building className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col">
                      <span data-editable="logo" className="font-bold text-card-foreground">
                        {config.logo}
                      </span>
                      <span data-editable="tagline" className="text-xs text-muted-foreground">
                        {config.tagline}
                      </span>
                    </div>
                  </div>
                </div>

                <nav className="flex flex-col space-y-2">
                  {config.navigationItems.map((item, idx) => (
                    <Button
                      key={idx}
                      variant="ghost"
                      onClick={() => handleNavClick(item.href)}
                      data-editable-href={`navigationItems[${idx}].href`}
                      data-href={item.href}
                      className="justify-start text-card-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200 flex items-center space-x-3 px-4 py-3 h-auto"
                    >
                      {getIcon(item.icon)}
                      <span data-editable={`navigationItems[${idx}].label`}>{item.label}</span>
                    </Button>
                  ))}
                </nav>

                <div className="mt-8 pt-8 border-t border-border">
                  <Button
                    onClick={handleCTAClick}
                    data-editable-href="ctaHref"
                    data-href={config.ctaHref}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200"
                  >
                    <span data-editable="ctaText">{config.ctaText}</span>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </section>
  );
}
